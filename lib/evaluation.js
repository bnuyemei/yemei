/**
 * 课程评价体系 v1 计算引擎（纯函数，不访问数据库）
 * 设计口径：结果性评价 70 分 + 过程性评价 30 分；
 * 规则判定分数、AI 只做辅助解释；各维度按已开放任务归一化，总分恒为 100。
 */

const WEIGHTS = {
    quiz: 20,
    train: 30,
    extend: 15,
    ethics: 5,
    guide: 8,
    debug: 7,
    wrong: 8,
    conduct: 7
};

const DIM_DEFS = [
    { key: 'quiz', name: '助学知识测评', group: 'result', max: WEIGHTS.quiz, desc: '各任务历史最好分均分（失分项为未测/低分任务）' },
    { key: 'train', name: '助训编码闯关', group: 'result', max: WEIGHTS.train, desc: '关卡星级折算：3★=100、2★=80、1★=60、0★=50（通过但0星仅50分，建议重做）；未通过=0；每关取历史最高星级' },
    { key: 'extend', name: '拓学实战', group: 'result', max: WEIGHTS.extend, desc: '检查点加权得分（满分100）× 独立性系数：独立1.0 / 提示后0.8 / 参考后0.6；当前仅统计已配置检查点的任务' },
    { key: 'ethics', name: '思政素养', group: 'result', max: WEIGHTS.ethics, desc: '各思政元素每层最好分均分；客观题机器判 + 主观题 AI 初评、教师终审可覆盖' },
    { key: 'guide', name: '导学与技能学习', group: 'process', max: WEIGHTS.guide, desc: '导学探针完成 + 技能演示看完（study_done）的完成率，只认关键节点完成' },
    { key: 'debug', name: '调试与坚持', group: 'process', max: WEIGHTS.debug, desc: '失败后自主调试并通过 85~100 分；一次通过 75 分；多次尝试未通过 15~60 分；含 debug_ms 时长档位与重做次数（有上限）' },
    { key: 'wrong', name: '错题巩固', group: 'process', max: WEIGHTS.wrong, desc: '巩固题库错题移出率；只认闭环完成，不按刷题数量给分；测评全对无错题按满分计' },
    { key: 'conduct', name: '学习规范', group: 'process', max: WEIGHTS.conduct, desc: '从 100 分扣分：整块粘贴被拦截每次 -5（最多 -50）；停留不足 8 秒即通过每次 -5（最多 -30）；保底 0 分' }
];

const STAR_POINTS = { 0: 50, 1: 60, 2: 80, 3: 100 };
const EXTEND_PASS_FACTORS = { independent: 1, hint: 0.8, answer: 0.6 };
const FAST_SUBMIT_MS = 8000;

function round1(n) {
    return Math.round((Number(n) || 0) * 10) / 10;
}
function round0(n) {
    return Math.round(Number(n) || 0);
}
function pct(rate) {
    return round1((Number(rate) || 0) * 100);
}
function groupBy(list, keyFn) {
    const map = {};
    (list || []).forEach(function (row) {
        const k = keyFn(row);
        if (!map[k]) map[k] = [];
        map[k].push(row);
    });
    return map;
}
function starPoints(stars) {
    const s = Math.max(0, Math.min(3, Math.floor(Number(stars) || 0)));
    return STAR_POINTS[s];
}

function levelLabel(total) {
    const t = Number(total) || 0;
    if (t >= 90) return '优秀';
    if (t >= 80) return '良好';
    if (t >= 70) return '中等';
    if (t >= 60) return '及格';
    return '待提升';
}

function dim(config, key) {
    const def = DIM_DEFS.find(function (d) { return d.key === key; });
    return Object.assign({}, def, config && config.titles ? {} : {});
}

function titleOf(config, sectionId) {
    const t = (config && config.titles) || {};
    return t[sectionId] || sectionId;
}

/** 助学知识测评：各任务历史最好分（0~100）均分 */
function evalQuiz(data, config, detail) {
    const bySec = groupBy(data.quiz, function (r) { return r.section_id; });
    const sections = (config.quizSections || []);
    let sum = 0, tested = 0;
    const items = sections.map(function (sec) {
        const rows = bySec[sec] || [];
        let best = 0;
        rows.forEach(function (r) { best = Math.max(best, Number(r.score) || 0); });
        if (rows.length) tested++;
        sum += best;
        return { sectionId: sec, title: titleOf(config, sec), score: best, attempts: rows.length };
    });
    const rate = sections.length ? sum / (sections.length * 100) : 0;
    const avg = sections.length ? round1(sum / sections.length) : 0;
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.quiz),
        summary: sections.length
            ? ('已测 ' + tested + '/' + sections.length + ' 个任务，平均最好分 ' + avg + ' 分')
            : '暂无可统计任务',
        items: detail ? items : undefined
    };
}

/** 助训编码闯关：每关取历史最高星级，3★100 / 2★80 / 1★60 / 0★50（0星通过也算通过），未通过 0 */
function evalTrain(data, config, detail) {
    const levelsCfg = config.trainLevels || {};
    const sections = config.trainSections || Object.keys(levelsCfg);
    const byLevel = groupBy(data.attempts || [], function (a) {
        return (a.section_id || 'p3-1') + '|' + Number(a.module_no);
    });
    let totalPoints = 0, totalLevels = 0, passedLevels = 0, zeroStarLevels = 0;
    const items = sections.map(function (sec) {
        const total = Number(levelsCfg[sec]) || 0;
        const levels = [];
        let taskPoints = 0;
        for (let no = 1; no <= total; no++) {
            const rows = byLevel[sec + '|' + no] || [];
            const passedRows = rows.filter(function (a) { return Number(a.passed); });
            const passed = passedRows.length > 0;
            let bestStars = 0;
            passedRows.forEach(function (a) { bestStars = Math.max(bestStars, Number(a.stars) || 0); });
            const points = passed ? starPoints(bestStars) : 0;
            if (passed) {
                passedLevels++;
                if (bestStars === 0) zeroStarLevels++;
            }
            totalPoints += points;
            totalLevels++;
            taskPoints += points;
            levels.push({
                moduleNo: no,
                passed: passed,
                bestStars: bestStars,
                points: points,
                attempts: rows.length
            });
        }
        return {
            sectionId: sec,
            title: titleOf(config, sec),
            score: total ? round1(taskPoints / total) : 0,
            levels: detail ? levels : undefined
        };
    });
    const rate = totalLevels ? totalPoints / (totalLevels * 100) : 0;
    let summary = '已通过 ' + passedLevels + '/' + totalLevels + ' 关，平均关卡得分 ' +
        (totalLevels ? round1(totalPoints / totalLevels) : 0) + ' 分';
    if (zeroStarLevels > 0) summary += '；其中 ' + zeroStarLevels + ' 关为 0 星（仅 50 分，建议重做）';
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.train),
        summary: summary,
        zeroStarLevels: zeroStarLevels,
        passedLevels: passedLevels,
        totalLevels: totalLevels,
        items: detail ? items : undefined
    };
}

/** 拓学实战：检查点加权得分 × 独立性系数，取历史最好的一次 */
function evalExtend(data, config, detail) {
    const sections = config.extendSections || [];
    const bySec = groupBy(data.extends || [], function (r) { return r.section_id; });
    let sum = 0;
    const items = sections.map(function (sec) {
        const rows = bySec[sec] || [];
        let best = 0, bestMode = '', bestWeighted = 0, bestAt = '';
        rows.forEach(function (a) {
            const weighted = Math.max(0, Math.min(100, Number(a.weighted_score) || 0));
            const mode = EXTEND_PASS_FACTORS[a.pass_mode] !== undefined ? a.pass_mode : (Number(a.answer_viewed) ? 'answer' : 'independent');
            const adj = weighted * (EXTEND_PASS_FACTORS[mode] || 1);
            if (adj > best) {
                best = adj;
                bestMode = mode;
                bestWeighted = weighted;
                bestAt = a.created_at || '';
            }
        });
        sum += best;
        return {
            sectionId: sec,
            title: titleOf(config, sec),
            score: round1(best),
            weightedScore: bestWeighted,
            passMode: bestMode,
            attempts: rows.length,
            answerViewed: rows.some(function (a) { return Number(a.answer_viewed) || a.pass_mode === 'answer'; }),
            lastAt: bestAt
        };
    });
    const rate = sections.length ? sum / (sections.length * 100) : 0;
    const hasAttempt = items.some(function (i) { return i.attempts > 0; });
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.extend),
        summary: sections.length
            ? (hasAttempt
                ? ('已配置检查点任务 ' + sections.length + ' 个，最高折算分 ' + round1(sum / sections.length) + ' 分（独立1.0/提示0.8/参考0.6）')
                : '已配置检查点的拓学任务尚未提交')
            : '暂无已上检查点的拓学任务',
        items: detail ? items : undefined
    };
}

/** 思政素养：各思政元素每层最好分均分（主观题教师终审后取改后分数） */
function evalEthics(data, config, detail) {
    const layersMap = config.ethicsLayers || {};
    const items = [];
    Object.keys(layersMap).forEach(function (sec) {
        (layersMap[sec] || []).forEach(function (layer) {
            const rows = (data.ethics || []).filter(function (e) {
                return e.section_id === sec && e.layer === layer;
            });
            let best = 0;
            rows.forEach(function (e) { best = Math.max(best, Number(e.score) || 0); });
            items.push({
                sectionId: sec,
                title: titleOf(config, sec),
                layer: layer,
                score: best,
                attempts: rows.length
            });
        });
    });
    const sum = items.reduce(function (s, i) { return s + i.score; }, 0);
    const done = items.filter(function (i) { return i.attempts > 0; }).length;
    const rate = items.length ? sum / (items.length * 100) : 0;
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.ethics),
        summary: items.length
            ? ('已完成 ' + done + '/' + items.length + ' 层，平均 ' + round1(sum / items.length) + ' 分')
            : '暂无思政测评任务',
        items: detail ? items : undefined
    };
}

/** 导学与技能学习：导学探针完成 + 技能演示看完的完成率 */
function evalGuide(data, config, detail) {
    const guideSecs = config.guideSections || [];
    const studySecs = config.studySections || [];
    const guideMap = {};
    (data.guideEvents || []).forEach(function (e) {
        if (!guideMap[e.section_id]) guideMap[e.section_id] = e.created_at;
        else if (String(e.created_at) < String(guideMap[e.section_id])) guideMap[e.section_id] = e.created_at;
    });
    const studyMap = {};
    (data.studyEvents || []).forEach(function (e) {
        if (!studyMap[e.section_id]) studyMap[e.section_id] = e.created_at;
        else if (String(e.created_at) < String(studyMap[e.section_id])) studyMap[e.section_id] = e.created_at;
    });
    const items = [];
    guideSecs.forEach(function (sec) {
        items.push({
            sectionId: sec, title: titleOf(config, sec), type: 'guide', label: '导学完成',
            done: !!guideMap[sec], at: guideMap[sec] || ''
        });
    });
    studySecs.forEach(function (sec) {
        items.push({
            sectionId: sec, title: titleOf(config, sec), type: 'study', label: '技能演示看完',
            done: !!studyMap[sec], at: studyMap[sec] || ''
        });
    });
    const doneCount = items.filter(function (i) { return i.done; }).length;
    const gDone = items.filter(function (i) { return i.type === 'guide' && i.done; }).length;
    const sDone = items.filter(function (i) { return i.type === 'study' && i.done; }).length;
    const rate = items.length ? doneCount / items.length : 0;
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.guide),
        summary: items.length
            ? ('完成 ' + doneCount + '/' + items.length + ' 项（导学 ' + gDone + '/' + guideSecs.length +
                ' 项，技能演示 ' + sDone + '/' + studySecs.length + ' 项）')
            : '暂无导学/技能学习任务',
        doneCount: doneCount,
        totalItems: items.length,
        items: detail ? items : undefined
    };
}

/** 调试与坚持：失败后自主调试并通过 + debug_ms 档位 + 重做次数（按关卡取档位，不累加刷分） */
function evalDebug(data, config, detail) {
    const levelsCfg = config.trainLevels || {};
    const sections = config.trainSections || Object.keys(levelsCfg);
    const byLevel = groupBy(data.attempts || [], function (a) {
        return (a.section_id || 'p3-1') + '|' + Number(a.module_no);
    });
    const roundKeys = {};
    const roundCountByKey = {};
    (data.rounds || []).forEach(function (r) {
        const k = (r.section_id || 'p3-1') + '|' + Number(r.module_no);
        roundKeys[k] = 1;
        roundCountByKey[k] = (roundCountByKey[k] || 0) + 1;
    });
    let totalPoints = 0, totalLevels = 0;
    let fixedCount = 0, retriedLevels = 0, totalDebugMs = 0;
    const items = sections.map(function (sec) {
        const total = Number(levelsCfg[sec]) || 0;
        const levels = [];
        let taskPoints = 0;
        for (let no = 1; no <= total; no++) {
            const key = sec + '|' + no;
            const rows = (byLevel[key] || []).slice().sort(function (a, b) {
                return String(a.created_at || '').localeCompare(String(b.created_at || '')) ||
                    (Number(a.id) || 0) - (Number(b.id) || 0);
            });
            let points = 0;
            let status = '未开始';
            let debugMs = 0;
            let failsBeforePass = 0;
            if (rows.length) {
                rows.forEach(function (a) { debugMs += Math.max(0, Number(a.debug_ms) || 0); });
                debugMs = Math.min(debugMs, 600000); // 单关封顶 10 分钟，防异常值
                totalDebugMs += debugMs;
                const firstPassIdx = rows.findIndex(function (a) { return Number(a.passed); });
                const passed = firstPassIdx >= 0;
                if (passed) {
                    failsBeforePass = rows.slice(0, firstPassIdx).filter(function (a) { return !Number(a.passed); }).length;
                    if (failsBeforePass > 0) {
                        let bonus = 0;
                        if (debugMs >= 180000) bonus = 15;
                        else if (debugMs >= 60000) bonus = 10;
                        else if (debugMs > 0) bonus = 5;
                        points = Math.min(100, 85 + bonus);
                        status = '失败后调试通过';
                        fixedCount++;
                    } else {
                        points = 75;
                        status = '一次通过';
                    }
                } else {
                    points = Math.min(50, 15 * rows.length);
                    if (debugMs > 0) points = Math.min(60, points + 5);
                    status = '多次尝试未通过';
                }
            }
            const retried = !!roundKeys[key];
            if (retried) {
                retriedLevels++;
                points = Math.min(100, points + 5);
            }
            totalPoints += points;
            totalLevels++;
            taskPoints += points;
            levels.push({
                moduleNo: no, passed: status === '一次通过' || status === '失败后调试通过',
                status: status, points: points, debugMs: debugMs,
                failsBeforePass: failsBeforePass, retried: retried,
                attempts: rows.length
            });
        }
        return {
            sectionId: sec,
            title: titleOf(config, sec),
            score: total ? round1(taskPoints / total) : 0,
            levels: detail ? levels : undefined
        };
    });
    const rate = totalLevels ? totalPoints / (totalLevels * 100) : 0;
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.debug),
        summary: '失败后调试通过 ' + fixedCount + ' 关，自主调试合计 ' + round0(totalDebugMs / 60000) +
            ' 分钟，重做 ' + retriedLevels + ' 关次（每关有上限）',
        items: detail ? items : undefined
    };
}

/** 错题巩固：巩固题库错题移出率；测评全对且无错题按满分计，未测评按 0 计 */
function evalWrong(data, config, detail) {
    const sections = config.quizSections || [];
    const wrongBySec = groupBy(data.wrong || [], function (w) { return w.section_id; });
    const quizSecs = {};
    (data.quiz || []).forEach(function (q) { quizSecs[q.section_id] = 1; });
    let sum = 0, totalIn = 0, totalOut = 0, totalActive = 0;
    const items = sections.map(function (sec) {
        const rows = wrongBySec[sec] || [];
        let score = 0, removed = 0, active = 0, note = '';
        if (!rows.length) {
            if (quizSecs[sec]) { score = 100; note = '测评全对，无错题'; }
            else { score = 0; note = '尚未测评'; }
        } else {
            removed = rows.filter(function (w) { return w.status === 'removed' || !!w.removed_at; }).length;
            active = rows.length - removed;
            score = removed / rows.length * 100;
            note = '已移出 ' + removed + ' / ' + rows.length + ' 道';
        }
        totalIn += rows.length;
        totalOut += removed;
        totalActive += active;
        sum += score;
        return {
            sectionId: sec,
            title: titleOf(config, sec),
            score: round1(score),
            total: rows.length,
            removed: removed,
            active: active,
            note: note
        };
    });
    const rate = sections.length ? sum / (sections.length * 100) : 0;
    const closeRate = totalIn ? round0(totalOut / totalIn * 100) : null;
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.wrong),
        summary: totalIn
            ? ('错题入库 ' + totalIn + ' 道，已移出 ' + totalOut + ' 道（闭环 ' + closeRate + '%），未移出 ' + totalActive + ' 道')
            : '还没有错题入库记录',
        totalWrong: totalIn,
        removedWrong: totalOut,
        activeWrong: totalActive,
        items: detail ? items : undefined
    };
}

/** 学习规范：整块粘贴拦截、秒交等扣分项（设下限 0 分） */
function evalConduct(data, config, detail) {
    const badPastes = (data.pastes || []).filter(function (p) { return !Number(p.allowed); });
    const fastPasses = (data.attempts || []).filter(function (a) {
        return Number(a.passed) && Number(a.dwell_ms) > 0 && Number(a.dwell_ms) < FAST_SUBMIT_MS;
    });
    const pasteDeduct = Math.min(50, badPastes.length * 5);
    const fastDeduct = Math.min(30, fastPasses.length * 5);
    const score100 = Math.max(0, 100 - pasteDeduct - fastDeduct);
    const rate = score100 / 100;
    return {
        rate: rate,
        score: round1(rate * WEIGHTS.conduct),
        summary: '整块粘贴拦截 ' + badPastes.length + ' 次（扣 ' + pasteDeduct + ' 分），停留不足 8 秒通过 ' +
            fastPasses.length + ' 次（扣 ' + fastDeduct + ' 分），得分 ' + score100 + ' / 100',
        raw: score100,
        pasteBlocked: badPastes.length,
        fastSubmits: fastPasses.length,
        items: detail ? [
            { type: 'paste', label: '整块粘贴拦截', count: badPastes.length, deduct: pasteDeduct },
            { type: 'fast', label: '停留不足 8 秒即通过', count: fastPasses.length, deduct: fastDeduct }
        ] : undefined
    };
}

function buildAdvice(dims) {
    const tips = [];
    const map = {};
    dims.forEach(function (d) { map[d.key] = d; });
    const sorted = dims.slice().sort(function (a, b) { return a.rate - b.rate; });
    sorted.forEach(function (d) {
        if (tips.length >= 3) return;
        if (d.rate >= 0.85) return;
        if (d.key === 'quiz') {
            tips.push('助学测评：去项目地图「助学」把还没测或低分的小节再测一次，取历史最好分。');
        } else if (d.key === 'train') {
            if (d.zeroStarLevels > 0) tips.push('助训编码闯关：有 ' + d.zeroStarLevels + ' 关是 0 星（仅 50 分），建议点「重新来过」重做刷星。');
            else tips.push('助训编码闯关：先按顺序把未通过的关卡完成，每关最多 3 星。');
        } else if (d.key === 'extend') {
            tips.push('拓学实战：先独立完成并提交，卡片按 10 + 40 + 50 的检查点计分；失败后看 1 级思路提示继续改。');
        } else if (d.key === 'ethics') {
            tips.push('思政素养：去项目地图「🚩 思政」完成剩余思政元素的测评。');
        } else if (d.key === 'guide') {
            tips.push('导学与技能学习：还有 ' + Math.max(0, d.totalItems - d.doneCount) + ' 项导学/技能演示没完成，看完关键节点即可得分。');
        } else if (d.key === 'debug') {
            tips.push('调试与坚持：提交失败后先自己看报错、改代码再提交，自主调试 1~3 分钟并通过后计分更高。');
        } else if (d.key === 'wrong') {
            if (d.activeWrong > 0) tips.push('错题巩固：巩固题库还有 ' + d.activeWrong + ' 道错题未移出，连续答对后可申请移出完成闭环。');
            else tips.push('错题巩固：完成助学测评后及时巩固错题，错题移出率越高得分越高。');
        } else if (d.key === 'conduct') {
            tips.push('学习规范：注意独立完成，不要整块粘贴代码或停留不足 8 秒就提交。');
        }
    });
    if (!tips.length) tips.push('各项表现都很好，保持当前节奏；有余力可以重做刷星，或帮同学讲清实现思路。');
    return tips;
}

/**
 * 计算单个学生的课程评价
 * @param {object} stu  { id, name, stu_no, class_name }
 * @param {object} data { quiz, attempts, extends, ethics, wrong, pastes, rounds, guideEvents, studyEvents }
 * @param {object} config { quizSections, trainSections, trainLevels, extendSections, ethicsLayers, guideSections, studySections, titles }
 * @param {boolean} detail 是否返回分项明细
 */
function evaluateStudent(stu, data, config, detail) {
    const d = data || {};
    const configSafe = config || {};
    const parts = {
        quiz: evalQuiz(d, configSafe, detail),
        train: evalTrain(d, configSafe, detail),
        extend: evalExtend(d, configSafe, detail),
        ethics: evalEthics(d, configSafe, detail),
        guide: evalGuide(d, configSafe, detail),
        debug: evalDebug(d, configSafe, detail),
        wrong: evalWrong(d, configSafe, detail),
        conduct: evalConduct(d, configSafe, detail)
    };
    const dims = DIM_DEFS.map(function (def) {
        const p = parts[def.key] || {};
        return {
            key: def.key,
            name: def.name,
            group: def.group,
            max: def.max,
            desc: def.desc,
            score: round1(p.score || 0),
            rate: Math.max(0, Math.min(1, Number(p.rate) || 0)),
            summary: p.summary || '',
            zeroStarLevels: p.zeroStarLevels,
            passedLevels: p.passedLevels,
            totalLevels: p.totalLevels,
            doneCount: p.doneCount,
            totalItems: p.totalItems,
            totalWrong: p.totalWrong,
            removedWrong: p.removedWrong,
            activeWrong: p.activeWrong,
            raw: p.raw,
            pasteBlocked: p.pasteBlocked,
            fastSubmits: p.fastSubmits,
            items: p.items
        };
    });
    let resultScore = 0, processScore = 0;
    dims.forEach(function (x) {
        if (x.group === 'result') resultScore += x.score;
        else processScore += x.score;
    });
    resultScore = round1(resultScore);
    processScore = round1(processScore);
    const total = round1(resultScore + processScore);

    const out = {
        studentId: stu.id,
        name: stu.name,
        stuNo: stu.stu_no,
        className: stu.class_name || '',
        total: total,
        level: levelLabel(total),
        result: { score: resultScore, max: 70, rate: round1(resultScore / 70) },
        process: { score: processScore, max: 30, rate: round1(processScore / 30) },
        dims: dims,
        advice: buildAdvice(dims)
    };

    if (detail) {
        const badPastes = (d.pastes || []).filter(function (p) { return !Number(p.allowed); });
        const fastPasses = (d.attempts || []).filter(function (a) {
            return Number(a.passed) && Number(a.dwell_ms) > 0 && Number(a.dwell_ms) < FAST_SUBMIT_MS;
        });
        const zeroStars = [];
        const byLevel = groupBy(d.attempts || [], function (a) {
            return (a.section_id || 'p3-1') + '|' + Number(a.module_no);
        });
        Object.keys(byLevel).forEach(function (k) {
            const rows = byLevel[k].filter(function (a) { return Number(a.passed); });
            if (!rows.length) return;
            const maxStar = rows.reduce(function (m, a) { return Math.max(m, Number(a.stars) || 0); }, 0);
            if (maxStar === 0) {
                const bits = k.split('|');
                zeroStars.push({
                    sectionId: bits[0], title: titleOf(config, bits[0]), moduleNo: Number(bits[1]),
                    text: '第 ' + bits[1] + ' 关 0 星通过（仅 50 分，建议重做）'
                });
            }
        });
        out.anomalies = {
            pasteBlocked: badPastes.slice(0, 20).map(function (p) {
                return {
                    sectionId: p.section_id || '', moduleNo: p.module_no || 0,
                    reason: p.reason || '', at: p.created_at || ''
                };
            }),
            fastSubmits: fastPasses.slice(0, 20).map(function (a) {
                return {
                    sectionId: a.section_id || 'p3-1', moduleNo: Number(a.module_no) || 0,
                    dwellMs: Number(a.dwell_ms) || 0, at: a.created_at || ''
                };
            }),
            zeroStars: zeroStars.slice(0, 20),
            answerViewed: (d.extends || []).filter(function (a) { return Number(a.answer_viewed) || a.pass_mode === 'answer'; }).slice(0, 10).map(function (a) {
                return { sectionId: a.section_id, passMode: a.pass_mode || 'answer', at: a.created_at || '' };
            })
        };
    }
    return out;
}

module.exports = {
    WEIGHTS,
    DIM_DEFS,
    STAR_POINTS,
    EXTEND_PASS_FACTORS,
    FAST_SUBMIT_MS,
    levelLabel,
    evaluateStudent,
    round1
};
