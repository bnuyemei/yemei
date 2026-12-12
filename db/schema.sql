-- 闯关助手 · Supabase (PostgreSQL) 表结构
-- 全部 IF NOT EXISTS，可在 Supabase SQL Editor 里重复执行

CREATE TABLE IF NOT EXISTS students (
  id         bigserial PRIMARY KEY,
  stu_no     varchar(32) NOT NULL,
  name       varchar(50) NOT NULL,
  class_name varchar(50) NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (stu_no, name)
);
-- 已有表补列（可重复执行）：学生班级，教师端可按班级筛选
ALTER TABLE students ADD COLUMN IF NOT EXISTS class_name varchar(50) NOT NULL DEFAULT '';
-- 学生软删除：删除只归档不物理删除，避免级联清空成绩与行为记录（active 在读 / archived 已移出）
ALTER TABLE students ADD COLUMN IF NOT EXISTS status varchar(12) NOT NULL DEFAULT 'active';
CREATE INDEX IF NOT EXISTS idx_students_status ON students(status);

-- 敏感操作审计：删除/恢复学生等留痕，出问题可追查操作时间与对象
CREATE TABLE IF NOT EXISTS audit_logs (
  id         bigserial PRIMARY KEY,
  action     varchar(32) NOT NULL,
  actor      varchar(50) NOT NULL DEFAULT '',
  target_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
  detail     jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at);

CREATE TABLE IF NOT EXISTS attempts (
  id            bigserial PRIMARY KEY,
  student_id    bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id    varchar(20) NOT NULL DEFAULT 'p3-1',
  module_no     int NOT NULL,
  passed        int NOT NULL DEFAULT 0,
  stars         int NOT NULL DEFAULT 0,
  attempt_no    int NOT NULL DEFAULT 1,
  hints_level   int NOT NULL DEFAULT 0,
  debug_ms      int NOT NULL DEFAULT 0,
  dwell_ms      int NOT NULL DEFAULT 0,
  code_a        text,
  code_b        text,
  result_detail text,
  fail_reason   text,
  created_at    timestamptz NOT NULL DEFAULT now()
);
-- 已有表补列（可重复执行）：闯关记录归属的任务小节，历史数据默认归 p3-1
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS section_id varchar(20) NOT NULL DEFAULT 'p3-1';
-- 已有表补列（可重复执行）：上次失败提交到本次提交的间隔（毫秒），用于统计报错后自主调试时长
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS debug_ms int NOT NULL DEFAULT 0;
-- 已有表补列（可重复执行）：本次提交前在该关实际停留的时长（毫秒）
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS dwell_ms int NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS idx_attempts_student ON attempts(student_id, module_no);

CREATE TABLE IF NOT EXISTS usage_logs (
  id         bigserial PRIMARY KEY,
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id varchar(20) NOT NULL DEFAULT 'p3-1',
  module_no  int NOT NULL,
  source     varchar(10),
  tokens     int NOT NULL DEFAULT 0,
  latency_ms int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- 已有表补列（可重复执行）：AI 用量归属的任务小节
ALTER TABLE usage_logs ADD COLUMN IF NOT EXISTS section_id varchar(20) NOT NULL DEFAULT 'p3-1';
CREATE INDEX IF NOT EXISTS idx_usage_day ON usage_logs(student_id, module_no, created_at);

CREATE TABLE IF NOT EXISTS hint_logs (
  id         bigserial PRIMARY KEY,
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id varchar(20) NOT NULL DEFAULT 'p3-1',
  module_no  int NOT NULL,
  level      int NOT NULL,
  origin     varchar(10) NOT NULL DEFAULT 'self',
  created_at timestamptz NOT NULL DEFAULT now()
);
-- 已有表补列（可重复执行）：提示日志归属的任务小节
ALTER TABLE hint_logs ADD COLUMN IF NOT EXISTS section_id varchar(20) NOT NULL DEFAULT 'p3-1';
-- 已有表补列（可重复执行）：提示来源 self=学生主动选择 / auto=连续失败后系统自动推送
ALTER TABLE hint_logs ADD COLUMN IF NOT EXISTS origin varchar(10) NOT NULL DEFAULT 'self';

-- 助训重刷轮次：学生点「重新来过」开始新一轮，星级封顶只看本轮用过的提示
CREATE TABLE IF NOT EXISTS train_rounds (
  id         bigserial PRIMARY KEY,
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id varchar(20) NOT NULL,
  module_no  int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_train_round ON train_rounds(student_id, section_id, module_no, created_at DESC);
ALTER TABLE train_rounds DISABLE ROW LEVEL SECURITY;

-- 助训模式（challenge 闯关连续解锁 / free 自由通关不锁关），按学生×任务小节独立记忆
CREATE TABLE IF NOT EXISTS train_modes (
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id varchar(20) NOT NULL,
  mode       varchar(10) NOT NULL DEFAULT 'challenge',
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, section_id)
);

CREATE TABLE IF NOT EXISTS settings (
  key   varchar(50) PRIMARY KEY,
  value text NOT NULL
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id            bigserial PRIMARY KEY,
  student_id    bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id    varchar(20) NOT NULL,
  score         int NOT NULL,
  correct_count int NOT NULL,
  total_count   int NOT NULL,
  duration_sec  int NOT NULL DEFAULT 0,
  detail        text,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_quiz_student ON quiz_attempts(student_id, section_id);

-- 思政小课堂：AI 生成的故事（全班共享最新一条，带 student_id 用于每日生成配额）
CREATE TABLE IF NOT EXISTS ethics_stories (
  id         bigserial PRIMARY KEY,
  student_id bigint REFERENCES students(id) ON DELETE SET NULL,
  section_id varchar(20) NOT NULL,
  layer      varchar(20) NOT NULL,
  story      text NOT NULL,
  source     varchar(10) NOT NULL DEFAULT 'llm',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ethics_story ON ethics_stories(section_id, layer, id DESC);

-- 思政小课堂：素材库（教师审核入库，学生端只读取已上架）
-- 一套素材 = 真实事件 + 情境故事 + 3 道题，同生同灭，存一条记录
CREATE TABLE IF NOT EXISTS ethics_materials (
  id                bigserial PRIMARY KEY,
  material_key      varchar(64) NOT NULL,
  section_id        varchar(20) NOT NULL,
  layer             varchar(20) NOT NULL,
  unit_id           varchar(20) NOT NULL,
  title             varchar(200) NOT NULL,
  target_point      varchar(120) NOT NULL DEFAULT '',
  real_title        text NOT NULL DEFAULT '',
  real_body         text NOT NULL DEFAULT '',
  real_org          varchar(120) NOT NULL DEFAULT '',
  real_source_title text NOT NULL DEFAULT '',
  real_date         varchar(20) NOT NULL DEFAULT '',
  real_url          text NOT NULL DEFAULT '',
  real_verified_at  varchar(20) NOT NULL DEFAULT '',
  real_media_type   varchar(10) NOT NULL DEFAULT '',
  real_media_url    text NOT NULL DEFAULT '',
  story_title       text NOT NULL DEFAULT '',
  story_body        text NOT NULL DEFAULT '',
  question          text NOT NULL DEFAULT '',
  quiz              jsonb NOT NULL DEFAULT '[]'::jsonb,
  status            varchar(12) NOT NULL DEFAULT 'draft',
  source_type       varchar(20) NOT NULL DEFAULT 'teacher',
  reviewed_by       varchar(50) NOT NULL DEFAULT '',
  reviewed_at       timestamptz,
  sort_order        int NOT NULL DEFAULT 0,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),
  UNIQUE (material_key)
);
CREATE INDEX IF NOT EXISTS idx_ethics_material ON ethics_materials(section_id, layer, status, sort_order);
-- 已有表补列（可重复执行）：真实故事配图/视频
ALTER TABLE ethics_materials ADD COLUMN IF NOT EXISTS real_media_type varchar(10) NOT NULL DEFAULT '';
ALTER TABLE ethics_materials ADD COLUMN IF NOT EXISTS real_media_url text NOT NULL DEFAULT '';

-- 思政小课堂：每层测试成绩
CREATE TABLE IF NOT EXISTS ethics_attempts (
  id            bigserial PRIMARY KEY,
  student_id    bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id    varchar(20) NOT NULL,
  layer         varchar(20) NOT NULL,
  unit_id       varchar(20),
  score         int NOT NULL,
  correct_count int NOT NULL,
  total_count   int NOT NULL,
  detail        text,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ethics_student ON ethics_attempts(student_id, section_id);
-- 已有表补列（可重复执行）
ALTER TABLE ethics_attempts ADD COLUMN IF NOT EXISTS unit_id varchar(20);

-- ==================== 平台使用数据采集（智慧课程改革数据看板） ====================
-- 只记次数与归属，不存任何对话原文，长期留存

-- 小智助教对话流水：一个消息气泡 / 思政一次AI生成 = 1 行
CREATE TABLE IF NOT EXISTS coach_dialogues (
  id         bigserial PRIMARY KEY,
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id varchar(20) NOT NULL DEFAULT '',
  scene      varchar(20) NOT NULL,
  origin     varchar(12) NOT NULL DEFAULT 'preset',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_dialogue_scene ON coach_dialogues(scene, created_at);
CREATE INDEX IF NOT EXISTS idx_dialogue_student ON coach_dialogues(student_id, created_at);

-- 平台事件流水：页面访问 + 关键动作（功能级埋点）
CREATE TABLE IF NOT EXISTS event_logs (
  id         bigserial PRIMARY KEY,
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id varchar(20) NOT NULL DEFAULT '',
  kind       varchar(12) NOT NULL,
  name       varchar(40) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_event_kind ON event_logs(kind, name, created_at);
CREATE INDEX IF NOT EXISTS idx_event_student ON event_logs(student_id, created_at);

-- 粘贴行为日志：助训代码区只允许在 TODO 挖空区粘贴，
-- 整块粘贴（带页面骨架/挖空结束标记）或粘到挖空区外都会被拦截并记录。
CREATE TABLE IF NOT EXISTS paste_logs (
  id          bigserial PRIMARY KEY,
  student_id  bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id  varchar(20) NOT NULL DEFAULT 'p3-1',
  module_no   int NOT NULL DEFAULT 1,
  allowed     int NOT NULL DEFAULT 1,
  reason      varchar(20) NOT NULL DEFAULT '',
  line_count  int NOT NULL DEFAULT 0,
  char_count  int NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_paste_student ON paste_logs(student_id, created_at);
CREATE INDEX IF NOT EXISTS idx_paste_section ON paste_logs(section_id, module_no, allowed);

-- ==================== 助学 · 个人错题库（精准补救闭环） ====================
-- 测评答错的题按学生 + 小节沉淀；错题练习连续答对 target 次后由学生确认移出；
-- 移出后若后续测评再次答错，自动重新入库（回流）。
CREATE TABLE IF NOT EXISTS wrong_questions (
  id               bigserial PRIMARY KEY,
  student_id       bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  section_id       varchar(20) NOT NULL,
  qid              varchar(20) NOT NULL,
  topic            varchar(10) NOT NULL DEFAULT '',
  stem             text NOT NULL DEFAULT '',
  options          jsonb NOT NULL DEFAULT '[]'::jsonb,
  answer           int NOT NULL DEFAULT 0,
  explain          text NOT NULL DEFAULT '',
  wrong_count      int NOT NULL DEFAULT 1,
  streak           int NOT NULL DEFAULT 0,
  status           varchar(12) NOT NULL DEFAULT 'active',
  last_wrong_at    timestamptz,
  last_practice_at timestamptz,
  removed_at       timestamptz,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, section_id, qid)
);
CREATE INDEX IF NOT EXISTS idx_wrong_student ON wrong_questions(student_id, status, section_id);
ALTER TABLE wrong_questions DISABLE ROW LEVEL SECURITY;

-- ==================== 学情分析（AI 学习报告） ====================
-- 一人一条：metrics 存后端算好的统计指标，ai_text 存 AI 解读（只解读不计算）
-- data_hash 是过程数据的指纹，数据变了报告才需要重新生成
CREATE TABLE IF NOT EXISTS learning_reports (
  id         bigserial PRIMARY KEY,
  student_id bigint NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  metrics    jsonb NOT NULL DEFAULT '{}'::jsonb,
  ai_text    jsonb NOT NULL DEFAULT '{}'::jsonb,
  data_hash  varchar(40) NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id)
);
CREATE INDEX IF NOT EXISTS idx_report_student ON learning_reports(student_id);
ALTER TABLE learning_reports DISABLE ROW LEVEL SECURITY;

-- 学生反馈问卷：匿名收集（不存学号/姓名），班级由学生手选，answers 存 10 道选择题答案
CREATE TABLE IF NOT EXISTS survey_responses (
  id         bigserial PRIMARY KEY,
  class_name varchar(50) NOT NULL DEFAULT '',
  answers    jsonb NOT NULL DEFAULT '{}'::jsonb,
  open_text  text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_survey_created ON survey_responses(created_at);
CREATE INDEX IF NOT EXISTS idx_survey_class ON survey_responses(class_name, created_at);

-- 后端统一用 service_role 访问，权限边界在 Express 里
ALTER TABLE students DISABLE ROW LEVEL SECURITY;
ALTER TABLE coach_dialogues DISABLE ROW LEVEL SECURITY;
ALTER TABLE event_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE attempts DISABLE ROW LEVEL SECURITY;
ALTER TABLE usage_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE hint_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts DISABLE ROW LEVEL SECURITY;
ALTER TABLE ethics_stories DISABLE ROW LEVEL SECURITY;
ALTER TABLE ethics_attempts DISABLE ROW LEVEL SECURITY;
ALTER TABLE ethics_materials DISABLE ROW LEVEL SECURITY;
ALTER TABLE survey_responses DISABLE ROW LEVEL SECURITY;
ALTER TABLE paste_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs DISABLE ROW LEVEL SECURITY;
