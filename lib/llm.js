/* 大模型调用与配置：从 server.js 抽出，所有外部模型/检索请求收口于此 */
require('dotenv').config();
const db = require('../db');

// 大模型默认配置：教师面板里的设置会覆盖这里的值
// 兼容任何 OpenAI 协议的服务：
//   智谱   baseUrl: https://open.bigmodel.cn/api/paas/v4   model: glm-4-flash
//   DeepSeek baseUrl: https://api.deepseek.com/v1          model: deepseek-chat
//   通义   baseUrl: https://dashscope.aliyuncs.com/compatible-mode/v1  model: qwen-plus
const LLM_DEFAULTS = {
    enabled: process.env.LLM_ENABLED === '1',       // 总开关，默认关闭
    baseUrl: process.env.LLM_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4',
    model: process.env.LLM_MODEL || 'glm-4-flash',
    apiKey: process.env.LLM_API_KEY || '',
    timeoutMs: 12000,
    maxTokens: 600,
    temperature: 0.6,
    dailyQuotaPerStudent: 30                       // 每生每关每天提问上限
};

async function getSetting(key, fallback) {
    const rows = await db.select('settings', { key: 'eq.' + key, select: 'value', limit: 1 });
    return rows.length ? rows[0].value : fallback;
}

// 历史脏数据兜底：曾把 JS 的 null 转成字符串存进 settings，导致「看起来已配置」但请求全 401
function cleanStr(v) {
    const s = String(v == null ? '' : v).trim();
    if (!s || s === 'null' || s === 'undefined' || s === 'none') return '';
    return s;
}

async function getLLMConfig() {
    return {
        enabled: (await getSetting('llm_enabled', '0')) === '1',
        baseUrl: cleanStr(await getSetting('llm_base_url', LLM_DEFAULTS.baseUrl)) || LLM_DEFAULTS.baseUrl,
        model: cleanStr(await getSetting('llm_model', LLM_DEFAULTS.model)) || LLM_DEFAULTS.model,
        apiKey: cleanStr(await getSetting('llm_api_key', '')) || cleanStr(LLM_DEFAULTS.apiKey),
        timeoutMs: LLM_DEFAULTS.timeoutMs,
        maxTokens: LLM_DEFAULTS.maxTokens,
        temperature: LLM_DEFAULTS.temperature,
        dailyQuotaPerStudent: LLM_DEFAULTS.dailyQuotaPerStudent
    };
}

/* ==================== 大模型调用 ====================
 * 部署说明：
 *   教师面板上的「大模型开关」= 真正停掉模型调用，不是断外网。
 *   关掉开关后，/api/chat 立即走 ruleReply 本地规则库，callLLM 根本不会被触发，
 *   整个 Node 进程不会尝试对任何外部模型接口发起 fetch。
 *   学生正常访问、规则库问答、CSV 导出、登录等所有其它对外网络请求均不受影响。
 */
async function callLLM(payload) {
    const cfg = await getLLMConfig();
    // enabled=false 或 apiKey 为空：直接走本地规则库，不发出网请求
    if (!cfg.enabled || !cfg.apiKey) return null;

    const started = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), payload.timeoutMs || cfg.timeoutMs);

    try {
        const url = cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions';
        const body = {
            model: cfg.model,
            messages: payload.messages,
            temperature: payload.temperature === undefined ? cfg.temperature : payload.temperature,
            max_tokens: payload.maxTokens || cfg.maxTokens
        };
        // 火山方舟（豆包）和 DeepSeek 官方默认开"深度思考"，一行答案会先烧上千个思考 token、耗时 30 秒以上；
        // 实时答疑必须关掉，否则会全部撞上 12 秒超时跌回规则库
        if (/volces\.com|api\.deepseek\.com/.test(cfg.baseUrl)) body.thinking = { type: 'disabled' };
        // DeepSeek V4 系列新增 effort 参数（low/high/max，默认 high）。thinking 字段仅作兼容，
        // 显式传 low 才能真正关掉深度思考，避免一行答案先烧几百个思考 token
        if (/api\.deepseek\.com/.test(cfg.baseUrl)) body.effort = 'low';
        // 智谱 GLM 内置联网检索工具；检索结果会随响应一起返回，便于核对素材出处
        if (payload.search) {
            body.tools = [{ type: 'web_search', web_search: { enable: true, search_result: true } }];
        }
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + cfg.apiKey
            },
            body: JSON.stringify(body),
            signal: controller.signal
        });
        if (!res.ok) {
            // 打日志便于排查：401=Key 错，400=模型名/参数错，429=余额或频率限制
            console.error('[llm] HTTP ' + res.status + ' ' + (await res.text()).slice(0, 200));
            return null;
        }
        const data = await res.json();
        const reply = data && data.choices && data.choices[0] && data.choices[0].message
            ? String(data.choices[0].message.content || '').trim()
            : '';
        if (!reply) return null;
        const search = Array.isArray(data.web_search) ? data.web_search.map(function (s) {
            return {
                title: String((s && s.title) || ''),
                link: String((s && s.link) || ''),
                content: String((s && s.content) || '')
            };
        }).filter(function (s) { return s.link || s.title; }) : [];
        return {
            reply,
            tokens: (data.usage && data.usage.total_tokens) || 0,
            latencyMs: Date.now() - started,
            search: search
        };
    } catch (e) {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

/* 联网检索：博查搜索 API（与模型无关，教师面板配置 Key）
   provider=zhipu 时不用这里，直接走智谱 GLM 内置 web_search 工具 */
async function searchWeb(query) {
    const provider = (await getSetting('search_provider', '')) || '';
    const key = cleanStr(await getSetting('search_api_key', ''));
    if (provider !== 'bocha' || !key) return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
        const res = await fetch('https://api.bochaai.com/v1/web-search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + key
            },
            body: JSON.stringify({ query: query, summary: true, count: 8, page: 1 }),
            signal: controller.signal
        });
        if (!res.ok) return null;
        const data = await res.json();
        const list = data && data.data && data.data.webPages && Array.isArray(data.data.webPages.value)
            ? data.data.webPages.value : [];
        return list.map(function (x) {
            return {
                title: String((x && x.name) || ''),
                link: String((x && x.url) || ''),
                content: String((x && (x.summary || x.snippet)) || '')
            };
        }).filter(function (x) { return x.link; });
    } catch (e) {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

/* 火山方舟（豆包）联网检索：走 Responses API + 内置 web_search 工具
   需要账号先在方舟控制台开通「联网搜索」插件，否则返回 ToolNotOpen */
async function callArkResponses(systemText, userText, maxTokens) {
    const cfg = await getLLMConfig();
    if (!cfg.enabled || !cfg.apiKey) return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90000);
    try {
        const url = cfg.baseUrl.replace(/\/+$/, '') + '/responses';
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + cfg.apiKey
            },
            body: JSON.stringify({
                model: cfg.model,
                instructions: systemText,
                input: [{ role: 'user', content: [{ type: 'input_text', text: userText }] }],
                tools: [{ type: 'web_search' }],
                max_output_tokens: maxTokens || 2400
            }),
            signal: controller.signal
        });
        const raw = await res.text();
        if (!res.ok) {
            const notOpen = /ToolNotOpen/.test(raw);
            return {
                error: notOpen ? 'tool-not-open' : 'ark-' + res.status,
                message: notOpen
                    ? '豆包账号还没有开通「联网搜索」插件，请到火山方舟控制台开通后重试'
                    : '方舟接口返回 ' + res.status
            };
        }
        const data = JSON.parse(raw);
        const texts = [];
        (data.output || []).forEach(function (o) {
            (o.content || []).forEach(function (c) { if (c.text) texts.push(String(c.text)); });
        });
        const reply = texts.join('\n').trim();
        if (!reply) return null;
        return {
            reply,
            tokens: (data.usage && data.usage.total_tokens) || 0,
            latencyMs: 0,
            search: []
        };
    } catch (e) {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

/* 为思政素材生成检索词：直接用思政点标题搜会跑偏，先让模型按领域限定改写。
   同一思政点每次生成时从不同场景角度切入，并避开已入库素材用过的报道，
   否则同一套输入会产出同样的检索词，博查每次都返回同一批结果。 */
const SEARCH_ANGLES = [
    '职业院校师生参加技能大赛或实训项目',
    '开源社区协作与代码贡献',
    '企业项目组的技术选型与代码评审',
    '实习生在真实业务中解决棘手问题',
    '团队面对紧急上线或线上故障排查',
    '老旧系统改造与技术债清理',
    '跨岗位协作中的沟通与担当',
    '节能降碳、绿色计算等倡议在一线落地',
    '毕业设计或课程项目里的取舍',
    '新人带教与团队知识沉淀'
];

async function buildSearchQueries(bank, layer, direction, usedTitles) {
    // 随机挑 2 个角度，保证同一思政点每次的检索词不重样
    const angles = [];
    while (angles.length < 2) {
        const a = SEARCH_ANGLES[Math.floor(Math.random() * SEARCH_ANGLES.length)];
        if (angles.indexOf(a) < 0) angles.push(a);
    }
    const sys = '你是检索词设计助手。任务：为“查找真实人物事迹报道”设计 3 条中文检索语句。' +
        '要求：每条不超过 20 字；必须包含一个领域限定词（前端开发、Web 开发、软件开发、程序员、开源项目、职业院校 之一）；' +
        '必须包含能体现价值主张的关键词（如节约、复用、担当、诚信、匠心的同义表达）；' +
        '3 条检索词分别从下面给定的场景角度切入，不要写成同义句；' +
        '检索词要面向正规媒体与官方网站（政府、高校、国企、新闻媒体），不要指向文库、博客、论坛、外包报价站；不要序号、不要解释，只输出 JSON 数组。';
    const usr = [
        '教学任务（仅作背景参考，检索词围绕思政点价值主张，不要带具体知识点术语如“计算属性”“v-if”）：' + bank.title,
        '思政点：' + layer.name + ' · ' + layer.point,
        '价值主张：' + (layer.value || layer.anchor),
        '场景：' + (direction || '前端开发实习、项目组协作、需求评审、代码复用'),
        '本次请从这些角度切入：' + angles.join('；') + '。',
        (usedTitles && usedTitles.length
            ? '以下报道已用于其它素材，请换角度、换事件，不要重复选题：' + usedTitles.slice(0, 8).join('；') + '。'
            : ''),
        '输出格式：["检索词1","检索词2","检索词3"]'
    ].filter(Boolean).join('\n');
    const r = await callLLM({
        messages: [{ role: 'system', content: sys }, { role: 'user', content: usr }],
        maxTokens: 200,
        timeoutMs: 20000,
        temperature: 0.9
    });
    if (!r) return [];
    const s = String(r.reply).replace(/```/g, '');
    const a = s.indexOf('[');
    const b = s.lastIndexOf(']');
    if (a < 0 || b <= a) return [];
    try {
        const arr = JSON.parse(s.slice(a, b + 1));
        return Array.isArray(arr)
            ? arr.map(function (x) { return String(x || '').trim(); }).filter(Boolean).slice(0, 3)
            : [];
    } catch (e) {
        return [];
    }
}


module.exports = { LLM_DEFAULTS, getSetting, getLLMConfig, callLLM, searchWeb, callArkResponses, buildSearchQueries, cleanStr };
