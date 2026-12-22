// 导入名单到 Supabase，可重复执行
// 用法：node import-students.js
require('dotenv').config();
const db = require('./db');
const studentPwd = require('./lib/student-pwd');

const ROSTER = [
    ['陈舒琦', '0120250005'],
    ['李如羡', '0120250051'],
    ['林幸梓', '0120250105'],
    ['蔡泽敏', '0120250157'],
    ['吴思悦', '0120250164'],
    ['蔡忻汐', '0120250193'],
    ['杨韵诗', '0120250236'],
    ['林希', '0120250271'],
    ['吴婉文', '0120250301'],
    ['段璎', '0120250342'],
    ['王嘉利', '0120250343'],
    ['孙星禾', '0120250413'],
    ['谢韬', '0120250415'],
    ['林旋珍', '0120250421'],
    ['杨玉林', '0120250461'],
    ['舒明辉', '0120250466'],
    ['江培坤', '0120250472'],
    ['邱庆鑫', '0120250507'],
    ['林梓满', '0120250508'],
    ['黄浩涵', '0120250515'],
    ['洪鑫艺', '0120250525'],
    ['余俊豪', '0120250600'],
    ['陈锦东', '0120250625'],
    ['李金峰', '0120250637'],
    ['闫俊', '0120250645'],
    ['陈鑫鸿', '0120250648'],
    ['吴骏鑫', '0120250652'],
    ['申斯奕', '0120250663'],
    ['唐怀东', '0120250665'],
    ['邵超余', '0120250726'],
    ['詹卓杰', '0120250774'],
    ['张宇', '0120250826'],
    ['刘锦荣', '0120250827'],
    ['文玉祚', '0120250830'],
    ['苏文伟', '0120250845'],
    ['郑立宇', '0120250850'],
    ['林楷雄', '0120250851'],
    ['陈志旭', '0120250856'],
    ['李子航', '0120250861'],
    ['陈嘉铨', '0120250960'],
    ['陈奕宇', '0120250980'],
    ['欧宇轩', '0120251009'],
    ['邱一帆', '0120251105'],
    ['陈焕基', '0120251145'],
    ['李应祖', '0120251149'],
    ['陆炜棋', '0120251150'],
    ['魏山虎', '0120251198'],
    ['张培坤', '0120251199'],
];

async function main() {
    if (!db.configured()) {
        console.error('未配置 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY，请先填写 .env');
        process.exit(1);
    }

    const existing = await db.select('students', { select: 'id,stu_no,name,pwd' });
    const byName = {};
    const byStuNo = {};
    for (const s of existing) {
        byName[s.name] = s;
        byStuNo[s.stu_no] = s;
    }

    let added = 0;
    let backfilled = 0;
    const skipped = [];
    const conflicts = [];

    for (const [rawName, rawNo] of ROSTER) {
        const name = rawName.replace(/\s+/g, '');
        const stuNo = rawNo.replace(/\s+/g, '');
        const sameName = byName[name];
        if (sameName && sameName.stu_no === stuNo) {
            // 老记录没有密码时补上初始密码的哈希（学号后六位）
            if (!sameName.pwd) {
                const defPwd = studentPwd.defaultPassword(stuNo);
                await db.update('students', { pwd: await studentPwd.hash(defPwd, true), pwd_enc: studentPwd.encryptPlain(defPwd) }, { id: sameName.id });
                backfilled += 1;
            }
            skipped.push(`${name} ${stuNo}`);
            continue;
        }
        const sameStuNo = byStuNo[stuNo];
        if (sameStuNo) {
            conflicts.push(`学号 ${stuNo} 已被 ${sameStuNo.name} 占用，名单中为 ${name}`);
            continue;
        }
        if (sameName) {
            conflicts.push(`${name} 已有学号 ${sameName.stu_no}，与名单中的 ${stuNo} 不一致`);
            continue;
        }
        const defPwd = studentPwd.defaultPassword(stuNo);
        const rows = await db.insert('students', {
            stu_no: stuNo, name: name, created_at: new Date().toISOString(),
            pwd: await studentPwd.hash(defPwd, true),
            pwd_enc: studentPwd.encryptPlain(defPwd)
        });
        byName[name] = rows[0];
        byStuNo[stuNo] = rows[0];
        added += 1;
    }

    const total = await db.count('students');
    console.log(`名单 ${ROSTER.length} 人：新增 ${added}，已存在跳过 ${skipped.length}（其中补默认密码 ${backfilled}），冲突 ${conflicts.length}`);
    conflicts.forEach((c) => console.log('  冲突：' + c));
    console.log(`当前 students 表共 ${total} 条记录`);
}

main().catch((e) => {
    console.error('导入失败：' + e.message);
    process.exit(1);
});
