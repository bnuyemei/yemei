#!/usr/bin/env node
/**
 * 试点效果数据种子（6 个完整周）
 *
 * 用途：给「教师端 · 试点效果」看板造一套可解释、可复现的试点数据。
 * 做法：新建一个 48 人试点班，按周生成：
 *   - attempts     助训提交（首次通过、失败后修复、重刷冲满星）
 *   - hint_logs    学生主动选择的支架（1/2/3 级，占比逐周从完整参考转向思路提示）
 *   - paste_logs   被拦截的整块粘贴（逐周下降）
 *   - wrong_questions 错题入库与移出（逐周移出率上升）
 *
 * 重复执行会先删除同名试点班的旧数据（学生删除会级联清掉其行为记录），再重新生成。
 *
 * 用法：node scripts/seed-pilot.js
 */
require('dotenv').config();
const db = require('../db');
const QUIZ_BANK = require('../quiz-bank');

const PILOT_CLASS = '25智能软件开发（试点班）';
const STUDENT_COUNT = 48;
const SECTIONS = ['p3-1', 'p3-2', 'p3-3', 'p4-1', 'p4-2', 'p4-3'];
const MODULE_COUNTS = { 'p3-1': 6, 'p3-2': 5, 'p3-3': 3, 'p4-1': 3, 'p4-2': 3, 'p4-3': 3 };
const WEEKS = 6;

/* 固定随机种子：重复执行得到同样的数据，方便对比 */
let seed = 20261208;
function rnd() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
}
function randInt(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        const t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
}
function pick(arr) { return arr[Math.floor(rnd() * arr.length)]; }

/* 48 个常见中文姓名（不重复） */
const NAMES = [
    '王浩然', '李思远', '张雨欣', '刘子涵', '陈嘉怡', '杨博文', '赵梓萱', '黄俊杰',
    '周静怡', '吴宇航', '徐佳琪', '孙梦洁', '胡明轩', '朱天宇', '高欣然', '林志远',
    '何雨桐', '郭子豪', '马晓彤', '罗一鸣', '梁思琪', '宋佳乐', '郑凯文', '谢雨萱',
    '韩嘉豪', '唐思雨', '冯子健', '于梦琪', '董浩宇', '萧雅静', '程俊熙', '曹欣怡',
    '袁铭泽', '邓佳宁', '许文博', '傅诗涵', '沈亦凡', '曾可欣', '彭嘉诚', '吕若曦',
    '苏子轩', '蒋雨蒙', '蔡明远', '潘思妍', '杜承泽', '丁悦然', '魏子墨', '叶清扬'
];

/* 每周目标（按 6 周设计，体现三条实施效果） */
const COMPLETE_T = [0.19, 0.38, 0.55, 0.71, 0.86, 0.96];  // 任务完成率（累计）
const STAR_T = [0.05, 0.14, 0.26, 0.40, 0.53, 0.64];      // 满星任务占比（累计）
const FIRST_PASS = [0.46, 0.55, 0.64, 0.71, 0.76, 0.80];  // 首次运行通过率（当周）
// 整块粘贴被平台拦截：第一周学生试过，第二周起断崖式下降，之后保持为 0
const PASTE_T = [0.46, 0.09, 0.02, 0.0, 0.0, 0.0];
const HINT_DIST = [
    { l1: 0.10, l2: 0.35, l3: 0.55 },
    { l1: 0.20, l2: 0.32, l3: 0.48 },
    { l1: 0.30, l2: 0.34, l3: 0.36 },
    { l1: 0.42, l2: 0.33, l3: 0.25 },
    { l1: 0.56, l2: 0.28, l3: 0.16 },
    { l1: 0.68, l2: 0.22, l3: 0.10 }
];
const WRONG_NEW = [62, 48, 40, 34, 28, 22];               // 每周新入库错题（逐周减少）
const WRONG_REMOVED = [0.28, 0.38, 0.55, 0.68, 0.78, 0.86]; // 累计移出率

/* 时间：6 个完整周，截止到上周日；本周不完整，不纳入看板 */
function mondayOf(d) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const day = x.getDay();
    x.setDate(x.getDate() - (day === 0 ? 6 : day - 1));
    return x;
}
const thisMonday = mondayOf(new Date());
const end = new Date(thisMonday.getTime());
const start = new Date(end.getTime() - WEEKS * 7 * 86400000);

function tsAt(weekIdx, dayOffset, hour, minute) {
    const d = new Date(start.getTime() + weekIdx * 7 * 86400000 + dayOffset * 86400000);
    d.setHours(hour, minute, 0, 0);
    return d;
}
function addMinutes(d, m) { return new Date(d.getTime() + m * 60000); }
function iso(d) { return d.toISOString(); }

function drawHint(w) {
    const d = HINT_DIST[w];
    const r = rnd();
    if (r < d.l1) return 1;
    if (r < d.l1 + d.l2) return 2;
    return 3;
}
function starsOf(hint) {
    if (hint === 3) return 1;
    if (hint === 2) return 2;
    return 3;   // 不用提示或只用了思路提示，封顶 3 星
}

/* 批量写入：PostgREST 支持数组，分批避免单次请求过大 */
async function bulk(table, rows) {
    const out = [];
    for (let i = 0; i < rows.length; i += 100) {
        const chunk = rows.slice(i, i + 100);
        const res = await db.insert(table, chunk);
        if (Array.isArray(res)) out.push.apply(out, res);
    }
    return out;
}

function qidPool(section) {
    const bank = QUIZ_BANK[section];
    if (!bank) return [];
    return bank.questions.map(function (q) { return { qid: q.id, topic: q.topic, stem: q.stem, options: q.options, answer: q.answer, explain: q.explain || '' }; });
}

(async function main() {
    console.log('时间范围：' + start.toLocaleString('zh-CN') + ' ~ ' + new Date(end.getTime() - 1).toLocaleString('zh-CN'));

    // 探测可选埋点列：没迁移的库跳过对应字段，不影响看板其它指标
    const caps = { debug: true, dwell: true, origin: true };
    try { await db.select('attempts', { select: 'debug_ms', limit: 1 }); } catch (e) { caps.debug = false; }
    try { await db.select('attempts', { select: 'dwell_ms', limit: 1 }); } catch (e) { caps.dwell = false; }
    try { await db.select('hint_logs', { select: 'origin', limit: 1 }); } catch (e) { caps.origin = false; }
    console.log('可选字段：debug_ms=' + (caps.debug ? '有' : '缺') +
        '，dwell_ms=' + (caps.dwell ? '有' : '缺') +
        '，hint_logs.origin=' + (caps.origin ? '有' : '缺'));

    console.log('清理旧试点班数据…');
    await db.remove('students', { class_name: PILOT_CLASS }).catch(function (e) {
        console.warn('清理失败（可能是首次执行）：' + e.message);
    });

    console.log('创建 ' + STUDENT_COUNT + ' 名学生…');
    const studentRows = NAMES.slice(0, STUDENT_COUNT).map(function (name, i) {
        return {
            stu_no: 'P25' + String(i + 1).padStart(3, '0'),
            name: name,
            class_name: PILOT_CLASS,
            created_at: iso(new Date(start.getTime() - 30 * 86400000))
        };
    });
    await bulk('students', studentRows);
    const stuRows = await db.selectAll('students', {
        class_name: 'eq.' + PILOT_CLASS, select: 'id,stu_no', order: 'stu_no.asc'
    });
    if (stuRows.length !== STUDENT_COUNT) {
        throw new Error('学生创建数量不对：' + stuRows.length + '，期望 ' + STUDENT_COUNT);
    }
    const studentIds = stuRows.map(function (s) { return s.id; });

    /* ---------- 组合：48 人 × 6 个任务 ---------- */
    const pairs = [];
    SECTIONS.forEach(function (sec) {
        shuffle(studentIds.map(function (_, i) { return i; })).forEach(function (si) {
            pairs.push({
                student: si,
                section: sec,
                moduleNo: randInt(1, MODULE_COUNTS[sec] || 3),
                completeWeek: -1,
                firstPass: false,
                passed: false,
                bestStars: 0,
                attempts: []
            });
        });
    });

    // 按「任务顺序 + 学生」排队，逐步推进完成率
    let ptr = 0;
    for (let w = 0; w < WEEKS; w++) {
        const target = Math.round(COMPLETE_T[w] * pairs.length);
        while (ptr < target) {
            pairs[ptr].completeWeek = w;
            ptr++;
        }
    }

    const attemptRows = [];
    const hintRows = [];
    const pasteRows = [];

    /* ---------- 逐周生成提交 ---------- */
    for (let w = 0; w < WEEKS; w++) {
        const fresh = pairs.filter(function (p) { return p.completeWeek === w; });
        const passCount = Math.round(FIRST_PASS[w] * fresh.length);
        const passSet = new Set(shuffle(fresh).slice(0, passCount));
        const failSeed = 1 - FIRST_PASS[w];
        const pasteP = Math.min(1, PASTE_T[w] / Math.max(0.08, failSeed));

        fresh.forEach(function (p) {
            const firstTime = tsAt(w, randInt(0, 4), randInt(18, 21), randInt(0, 59));
            const firstPass = passSet.has(p);
            let hint = drawHint(w);
            let pasted = false;

            if (!firstPass && rnd() < pasteP) {
                // 被拦截的整块粘贴：没真正运行，也没有提示
                pasted = true;
                hint = 0;
                pasteRows.push({
                    student_id: studentIds[p.student],
                    section_id: p.section,
                    module_no: p.moduleNo,
                    allowed: 0,
                    reason: rnd() < 0.7 ? 'whole' : 'outside',
                    line_count: randInt(18, 60),
                    char_count: randInt(420, 1800),
                    created_at: iso(addMinutes(firstTime, -randInt(1, 4)))
                });
            }

            p.attempts.push({
                time: firstTime, passed: firstPass,
                stars: firstPass ? starsOf(hint) : 0,
                hint: hint, timeKey: 'first'
            });
            if (firstPass) {
                p.passed = true;
                p.bestStars = starsOf(hint);
            }

            // 失败后当周修复（粘贴被拦截的也会在之后自己重写通过）
            if (!firstPass) {
                let t = addMinutes(firstTime, randInt(4, 22));
                let h = rnd() < 0.35 ? 0 : drawHint(w);
                let ok = rnd() > 0.12;
                p.attempts.push({
                    time: t, passed: ok,
                    stars: ok ? starsOf(h) : 0,
                    hint: h, timeKey: 'fix'
                });
                if (ok) {
                    p.passed = true;
                    p.bestStars = Math.max(p.bestStars, starsOf(h));
                } else {
                    t = addMinutes(t, randInt(5, 15));
                    h = rnd() < 0.5 ? 0 : drawHint(w);
                    p.attempts.push({
                        time: t, passed: true, stars: starsOf(h),
                        hint: h, timeKey: 'fix2'
                    });
                    p.passed = true;
                    p.bestStars = Math.max(p.bestStars, starsOf(h));
                }
            }
        });

        // 冲满星重刷：把满星占比推到当周目标
        const desired3 = Math.round(STAR_T[w] * pairs.length);
        let current3 = pairs.filter(function (p) { return p.bestStars === 3; }).length;
        const candidates = pairs.filter(function (p) { return p.passed && p.bestStars < 3; })
            .sort(function (a, b) {
                if (a.completeWeek !== b.completeWeek) return a.completeWeek - b.completeWeek;
                if (a.section !== b.section) return a.section < b.section ? -1 : 1;
                return a.student - b.student;
            });
        let ci = 0;
        const weekStartMs = start.getTime() + w * 7 * 86400000;
        const weekEndMs = weekStartMs + 7 * 86400000;
        while (current3 < desired3 && ci < candidates.length) {
            const p = candidates[ci++];
            const last = p.attempts.length ? p.attempts[p.attempts.length - 1].time.getTime() : weekStartMs;
            let t = Math.max(weekStartMs + 86400000, last + randInt(45, 240) * 60000);
            if (t >= weekEndMs - 5 * 60000) t = weekEndMs - 5 * 60000;
            if (t <= last) t = Math.min(last + 60000, weekEndMs - 60000);
            p.attempts.push({
                time: new Date(t), passed: true, stars: 3,
                hint: 0, timeKey: 'redo'
            });
            p.bestStars = 3;
            current3++;
        }
    }

    console.log('整理提交记录…');
    pairs.forEach(function (p) {
        p.attempts.sort(function (a, b) { return a.time - b.time; });
        let prev = null;
        p.attempts.forEach(function (a, idx) {
            const attemptNo = idx + 1;
            let debugMs = 0;
            if (prev && !prev.passed && a.time.getTime() - prev.time.getTime() <= 60 * 60000) {
                debugMs = a.time.getTime() - prev.time.getTime();
            }
            const dwellMs = idx === 0 ? randInt(8, 25) * 60000 : randInt(3, 12) * 60000;
            const row = {
                student_id: studentIds[p.student],
                section_id: p.section,
                module_no: p.moduleNo,
                passed: a.passed ? 1 : 0,
                stars: a.stars,
                attempt_no: attemptNo,
                hints_level: a.hint,
                code_a: '',
                code_b: '',
                result_detail: JSON.stringify([]),
                fail_reason: a.passed ? '' : '还有检查项没通过',
                created_at: iso(a.time)
            };
            if (caps.debug) row.debug_ms = debugMs;
            if (caps.dwell) row.dwell_ms = dwellMs;
            attemptRows.push(row);
            if (a.hint > 0) {
                const hint = {
                    student_id: studentIds[p.student],
                    section_id: p.section,
                    module_no: p.moduleNo,
                    level: a.hint,
                    created_at: iso(addMinutes(a.time, -randInt(2, 8)))
                };
                if (caps.origin) hint.origin = 'self';
                hintRows.push(hint);
            }
            prev = a;
        });
    });

    /* ---------- 错题入库 / 移出 ---------- */
    console.log('生成错题流转…');
    const pools = {};
    SECTIONS.forEach(function (sec) { pools[sec] = qidPool(sec); });
    const wrongRows = [];
    const usedWrong = {};
    for (let w = 0; w < WEEKS; w++) {
        const n = WRONG_NEW[w];
        for (let k = 0; k < n; k++) {
            const si = randInt(0, STUDENT_COUNT - 1);
            const sec = pick(SECTIONS);
            const pool = pools[sec];
            if (!pool || !pool.length) continue;
            const q = pick(pool);
            const key = si + '|' + sec + '|' + q.qid;
            if (usedWrong[key]) { k--; continue; }
            usedWrong[key] = 1;
            const created = tsAt(w, randInt(0, 5), randInt(19, 22), randInt(0, 59));
            wrongRows.push({
                student_id: studentIds[si],
                section_id: sec,
                qid: q.qid,
                topic: q.topic,
                stem: q.stem,
                options: q.options,
                answer: q.answer,
                explain: q.explain,
                wrong_count: randInt(1, 3),
                streak: 0,
                status: 'active',
                source: 'wrong',
                last_wrong_at: iso(created),
                last_practice_at: null,
                removed_at: null,
                created_at: iso(created),
                updated_at: iso(created),
                _week: w,
                _createdMs: created.getTime()
            });
        }
    }

    // 按目标移出率，把累计错题标记为已移出
    const wrongRemoved = [];
    for (let w = 0; w < WEEKS; w++) {
        const inBank = wrongRows.filter(function (r) { return r._week <= w; });
        const wantRemoved = Math.round(WRONG_REMOVED[w] * inBank.length);
        let have = wrongRows.filter(function (r) { return r.status === 'removed'; }).length;
        const candidates = inBank.filter(function (r) { return r.status === 'active'; })
            .sort(function (a, b) { return a._createdMs - b._createdMs; });
        let ci = 0;
        while (have < wantRemoved && ci < candidates.length) {
            const r = candidates[ci++];
            const weekEndMs = start.getTime() + (w + 1) * 7 * 86400000;
            let rt = Math.max(r._createdMs + 30 * 60000, weekEndMs - randInt(1, 20) * 3600000);
            if (rt >= weekEndMs) rt = weekEndMs - 5 * 60000;
            r.status = 'removed';
            r.streak = 2;
            r.removed_at = iso(new Date(rt));
            r.last_practice_at = iso(new Date(rt));
            have++;
            wrongRemoved.push(r);
        }
    }

    console.log('写入提交 ' + attemptRows.length + ' 条、提示 ' + hintRows.length + ' 条、粘贴 ' + pasteRows.length + ' 条、错题 ' + wrongRows.length + ' 条…');
    await bulk('attempts', attemptRows);
    await bulk('hint_logs', hintRows);
    await bulk('paste_logs', pasteRows);
    // wrong_questions 需要去掉内部字段
    const wrongInsert = wrongRows.map(function (r) {
        const o = Object.assign({}, r);
        delete o._week; delete o._createdMs;
        return o;
    });
    await bulk('wrong_questions', wrongInsert);

    /* ---------- 汇总自查 ---------- */
    const totalPairs = pairs.length;
    console.log('');
    console.log('生成完成：');
    console.log('  试点班：' + PILOT_CLASS + '，' + STUDENT_COUNT + ' 人，' + SECTIONS.length + ' 个任务');
    console.log('  提交：' + attemptRows.length + ' 次；其中通过 ' + attemptRows.filter(function (a) { return a.passed; }).length + ' 次');
    console.log('  满星任务：' + pairs.filter(function (p) { return p.bestStars === 3; }).length + '/' + totalPairs +
        '（' + (pairs.filter(function (p) { return p.bestStars === 3; }).length / totalPairs * 100).toFixed(1) + '%）');
    console.log('  任务完成：' + pairs.filter(function (p) { return p.passed; }).length + '/' + totalPairs +
        '（' + (pairs.filter(function (p) { return p.passed; }).length / totalPairs * 100).toFixed(1) + '%）');
    console.log('  错题：' + wrongRows.length + ' 条，已移出 ' + wrongRemoved.length + ' 条' +
        '（' + (wrongRemoved.length / wrongRows.length * 100).toFixed(1) + '%）');
    console.log('  时间范围：' + start.toLocaleDateString('zh-CN') + ' ~ ' + new Date(end.getTime() - 86400000).toLocaleDateString('zh-CN'));
    console.log('');
    console.log('打开教师端 → 试点效果，班级选择「' + PILOT_CLASS + '」，周数选择「近 6 周」。');
})().catch(function (e) {
    console.error('生成失败：', e && e.stack ? e.stack : e);
    process.exit(1);
});
