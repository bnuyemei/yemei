"""
把本地 data/db.sqlite 的学生、闯关、提问、测评数据迁移到 Supabase。

用法（项目根目录）：
    python migrate-sqlite.py

说明：
- 用 Python 自带的 sqlite3 读取旧库，不需要编译 better-sqlite3
- 学生按 stu_no + name 去重，已存在则复用线上 id，不会重复插入
- attempts / usage_logs / hint_logs / quiz_attempts 只在目标表为空时导入，避免重复
"""
import json
import os
import sqlite3
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.abspath(__file__))
DB_FILE = os.path.join(ROOT, 'data', 'db.sqlite')
ENV_FILE = os.path.join(ROOT, '.env')


def load_env():
    env = {}
    if os.path.exists(ENV_FILE):
        with open(ENV_FILE, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith('#') or '=' not in line:
                    continue
                k, v = line.split('=', 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    url = env.get('COZE_SUPABASE_URL') or env.get('SUPABASE_URL') or ''
    key = env.get('COZE_SUPABASE_SERVICE_ROLE_KEY') or env.get('SUPABASE_SERVICE_ROLE_KEY') or ''
    if not url or not key:
        print('缺少 SUPABASE_URL 或 SUPABASE_SERVICE_ROLE_KEY，请先填写 .env')
        sys.exit(1)
    base = url.rstrip('/')
    if not base.endswith('/rest/v1'):
        base += '/rest/v1'
    return base, key


BASE, KEY = load_env()


def headers(extra=None):
    h = {
        'apikey': KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation',
    }
    if KEY.startswith('eyJ'):
        h['Authorization'] = 'Bearer ' + KEY
    if extra:
        h.update(extra)
    return h


def request(method, table, params=None, body=None, extra_headers=None):
    url = BASE + '/' + table
    if params:
        url += '?' + urllib.parse.urlencode(params)
    data = None if body is None else json.dumps(body, ensure_ascii=False).encode('utf-8')
    req = urllib.request.Request(url, data=data, method=method, headers=headers(extra_headers))
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            raw = res.read().decode('utf-8')
            return json.loads(raw) if raw else None
    except urllib.error.HTTPError as e:
        detail = e.read().decode('utf-8', 'ignore')
        raise RuntimeError('Supabase %s %s 失败：%s' % (method, table, detail[:300]))


def count(table):
    # limit=1 只取 Content-Range，避免拉全表
    url = BASE + '/' + table + '?' + urllib.parse.urlencode({'select': '*', 'limit': 1})
    req = urllib.request.Request(url, method='GET', headers=headers({'Prefer': 'count=exact'}))
    with urllib.request.urlopen(req, timeout=30) as res:
        cr = res.headers.get('content-range', '')
    total = cr.split('/')[-1]
    return int(total) if total.isdigit() else 0


def to_iso(v):
    """旧库里 created_at 有的是毫秒时间戳，有的是中文格式，统一转 ISO"""
    if v is None or v == '':
        return None
    s = str(v).strip()
    if s.isdigit():
        n = int(s)
        if n > 1e12:
            n = n / 1000
        return datetime.fromtimestamp(n, tz=timezone.utc).isoformat()
    for fmt in ('%Y/%m/%d %H:%M:%S', '%Y-%m-%d %H:%M:%S', '%Y/%m/%d %H:%M', '%Y-%m-%d %H:%M'):
        try:
            return datetime.strptime(s, fmt).astimezone().isoformat()
        except ValueError:
            continue
    return s


def main():
    if not os.path.exists(DB_FILE):
        print('找不到 data/db.sqlite，无需迁移')
        return

    src = sqlite3.connect(DB_FILE)
    src.row_factory = sqlite3.Row

    # 1. 学生：按 stu_no + name 复用线上 id
    old_students = src.execute(
        'SELECT id, stu_no, name, created_at FROM students ORDER BY id'
    ).fetchall()
    online = request('GET', 'students', {'select': 'id,stu_no,name'}) or []
    id_map = {}
    added = 0
    for s in old_students:
        hit = next((o for o in online if o['stu_no'] == s['stu_no'] and o['name'] == s['name']), None)
        if hit:
            id_map[s['id']] = hit['id']
            continue
        rows = request('POST', 'students', body={
            'stu_no': s['stu_no'],
            'name': s['name'],
            'created_at': to_iso(s['created_at']),
        })
        id_map[s['id']] = rows[0]['id']
        added += 1
    print('学生：旧库 %d 人，新增 %d 人，其余已存在' % (len(old_students), added))

    # 2. 其余表：目标为空才导入，避免重复
    def migrate(table, columns, transform=None):
        if count(table) > 0:
            print('%s：线上已有数据，跳过（避免重复）' % table)
            return
        rows = src.execute('SELECT %s FROM %s ORDER BY id' % (','.join(columns), table)).fetchall()
        payload = []
        for r in rows:
            item = {c: r[c] for c in columns}
            if transform:
                item = transform(item)
            payload.append(item)
        if not payload:
            print('%s：旧库没有数据' % table)
            return
        # 分批写入，单次请求别太大
        step = 200
        for i in range(0, len(payload), step):
            request('POST', table, body=payload[i:i + step])
        print('%s：导入 %d 条' % (table, len(payload)))

    def map_student(item):
        item['student_id'] = id_map[item['student_id']]
        if 'created_at' in item:
            item['created_at'] = to_iso(item['created_at'])
        return item

    migrate('attempts', [
        'student_id', 'module_no', 'passed', 'stars', 'attempt_no', 'hints_level',
        'code_a', 'code_b', 'result_detail', 'fail_reason', 'created_at'
    ], map_student)

    migrate('usage_logs', [
        'student_id', 'module_no', 'source', 'tokens', 'latency_ms', 'created_at'
    ], map_student)

    migrate('hint_logs', ['student_id', 'module_no', 'level', 'created_at'], map_student)

    migrate('quiz_attempts', [
        'student_id', 'section_id', 'score', 'correct_count', 'total_count',
        'duration_sec', 'detail', 'created_at'
    ], map_student)

    # 3. 大模型设置
    settings = src.execute('SELECT key, value FROM settings').fetchall()
    for s in settings:
        request('POST', 'settings', {'on_conflict': 'key'}, body=[{
            'key': s['key'], 'value': s['value']
        }], extra_headers={'Prefer': 'return=representation,resolution=merge-duplicates'})
    print('settings：同步 %d 项' % len(settings))

    src.close()
    print('\n迁移完成。可以运行 node server.js 验证。')


if __name__ == '__main__':
    main()
