// 60 天每日计划（2026-12-27 周日 — 2027-02-24 周三，共 60 天）与打卡/缺卡/周末补卡纯函数
// 60 个知识点节点（计网 18、数据结构 22、数据库 20）按「计网 → 数据结构 → 数据库」教材顺序排入 60 天：
// 每天固定 1 个节点（周日同样排新节点），不单独留复盘/缓冲日；缺卡统一进入周末补卡清单，在周六日补做。
// 学位英语每日任务：除春节豁免日外每天按滚动队列排 1 项（15—25 分钟），不再单独留空档日。
import type { CheckinEntry, CheckinMap } from '../state/study';
import {
  CURRENT_QUEUE_SOURCE_MOCK,
  CURRENT_TOPIC_QUEUE,
  WEEKLY_TOPIC_QUEUES,
  EN_BOOST_MODULES,
  type QueueTopicRef,
} from './english-boost';
import { EN_BOOST_NEXT_MODULES } from './english-boost-next';
import { WEEKLY_MOCK_PAPERS, mockConfigForPaper, unlockBeijingDate } from './english-weekly-mocks';

export type PlanSubject = 'network' | 'ds' | 'db' | 'english';

export const PLAN_SUBJECT_NAMES: Record<PlanSubject, string> = {
  network: '计算机网络技术',
  ds: '数据结构',
  db: '数据库原理',
  english: '学位英语',
};

export type PlanNode = {
  /** `${subject}:${moduleId}`，与 checkins[].nodes 一致 */
  key: string;
  subject: PlanSubject;
  moduleId: number;
  no: string;
  title: string;
  /** 对应教材小节 */
  source: string;
  /** 前置解锁要求：full=三档全过，basic=基础关；只决定后续节点是否解锁，不代表本节点完成 */
  preview: 'full' | 'basic';
  /** 预计学习分钟数（按自学排期估算：8 或 12 分钟） */
  minutes: number;
};

/** 每日英语打卡任务：station 按站内对应模块指定档位过关判定；manual 按「我已完成」手动确认 + 验收标准 */
export type PlanEnglishTask = {
  /** 唯一 key：`english:${date}`，用于 englishDone 记录 */
  key: string;
  subject: 'english';
  /** 对应学位英语模块 id（1—7），便于跳转知识卡或三档练习 */
  moduleId: number;
  no: string;
  title: string;
  /** 教材/资料来源说明（课表 E1—E7 hw 或 policy.homework） */
  source: string;
  /** 预计分钟数：15—25 */
  minutes: number;
  mode: 'station' | 'manual';
  /** mode 为 station 时要求通过的档位；'all' 表示基础/提升/挑战三档全部过关 */
  tier?: 'basic' | 'improve' | 'all';
  /** 达标判定/纸面验收标准说明 */
  standard: string;
  /** 配套周作业建议（选做文字建议，不计入硬性打卡与缺卡判定，避免英语负担翻倍） */
  suggestion?: string;
  /** 任务类型：首轮/队列提分专题、周六周模拟、错题复盘回炉、队列全过关完成态 */
  kind?: 'boostTopic' | 'weeklyMock' | 'mockReview' | 'queueComplete';
  /** 周模拟任务对应的 paperId（如 'english-mock-3'） */
  paperId?: string;
  /** 过渡衔接或提前达标任务：不计入缺卡（勾选确认按钮仍可用） */
  nonBlocking?: boolean;
};

export type PlanItem = PlanNode | PlanEnglishTask;

export type PlanDay = {
  /** YYYY-MM-DD（本地日期） */
  date: string;
  /** 第几天：1—60 */
  index: number;
  /** 0 周日 … 6 周六 */
  weekday: number;
  isWeekend: boolean;
  /** study：每天固定 1 个专业节点（周日同样排课）；review 为保留兼容值，当前计划不再生成无节点复盘日 */
  kind: 'study' | 'review';
  nodes: PlanNode[];
  /** 当日英语任务（除春节豁免日外每天 1 项） */
  englishTasks: PlanEnglishTask[];
  /** 专业课节点预计学习分钟数 */
  minutes: number;
  /** 英语任务预计学习分钟数 */
  englishMinutes: number;
  /** 当日总预计分钟数（专业课 + 英语） */
  totalMinutes: number;
  note: string;
};

export const PLAN_START = '2026-12-27';
export const PLAN_END = '2027-02-24';
export const PLAN_TOTAL_DAYS = 60;
/** 考前冲刺与整卷模拟期（不排新节点） */
export const SPRINT_START = '2027-02-25';
export const SPRINT_END = '2027-03-01';

/** 60 个节点元数据（按教材/周次顺序：计网 1—18、数据结构 1—22、数据库 1—20） */
export const PLAN_NODES: PlanNode[] = [
  { key: 'network:1', subject: 'network', moduleId: 1, no: '01', title: '网络概念与协议', source: '教材第1章1.2、1.3节；第3章3.1.2节', preview: 'full', minutes: 12 },
  { key: 'network:2', subject: 'network', moduleId: 2, no: '02', title: '网络分类与拓扑', source: '教材第1章1.2.2、1.4节', preview: 'basic', minutes: 8 },
  { key: 'network:3', subject: 'network', moduleId: 3, no: '03', title: '性能指标与计算', source: '教材第1章1.5.1—1.5.3节', preview: 'basic', minutes: 8 },
  { key: 'network:4', subject: 'network', moduleId: 4, no: '04', title: 'OSI 七层与 TCP/IP 四层', source: '教材第3章3.1.1、3.1.3、3.2.3节', preview: 'full', minutes: 12 },
  { key: 'network:5', subject: 'network', moduleId: 5, no: '05', title: '封装与设备归层', source: '教材第3章3.3、3.4节', preview: 'basic', minutes: 8 },
  { key: 'network:6', subject: 'network', moduleId: 6, no: '06', title: '数据通信与性能指标', source: '教材第2章2.1节', preview: 'basic', minutes: 8 },
  { key: 'network:7', subject: 'network', moduleId: 7, no: '07', title: '传输介质与复用', source: '教材第2章2.2节、2.3.3节', preview: 'full', minutes: 12 },
  { key: 'network:8', subject: 'network', moduleId: 8, no: '08', title: '数据交换：电路、报文、分组', source: '教材第2章2.4节', preview: 'full', minutes: 12 },
  { key: 'network:9', subject: 'network', moduleId: 9, no: '09', title: '网络互联设备与层次', source: '教材第4章4.3—4.6节', preview: 'basic', minutes: 8 },
  { key: 'network:10', subject: 'network', moduleId: 10, no: '10', title: '以太网、CSMA/CD 与 VLAN', source: '教材第4章4.4.1节、第5章5.4节', preview: 'basic', minutes: 8 },
  { key: 'network:11', subject: 'network', moduleId: 11, no: '11', title: 'IPv4 地址与分类', source: '第4章 IPv4 地址、分类与私有地址', preview: 'full', minutes: 12 },
  { key: 'network:12', subject: 'network', moduleId: 12, no: '12', title: '子网掩码与子网划分', source: '第4章 子网掩码、CIDR、子网计算', preview: 'basic', minutes: 8 },
  { key: 'network:13', subject: 'network', moduleId: 13, no: '13', title: 'ARP 与 ICMP', source: '第4章 ARP 地址解析、ICMP 差错与询问', preview: 'basic', minutes: 8 },
  { key: 'network:14', subject: 'network', moduleId: 14, no: '14', title: '路由转发与静态路由', source: '第4章 路由表、最长前缀匹配、静态路由', preview: 'basic', minutes: 8 },
  { key: 'network:15', subject: 'network', moduleId: 15, no: '15', title: '传输层与 UDP', source: '第5章 传输层服务、端口、UDP', preview: 'full', minutes: 12 },
  { key: 'network:16', subject: 'network', moduleId: 16, no: '16', title: 'TCP 连接、可靠传输与拥塞控制', source: '第5章 TCP 握手挥手、可靠/流量/拥塞控制', preview: 'basic', minutes: 8 },
  { key: 'network:17', subject: 'network', moduleId: 17, no: '17', title: 'DNS、HTTP/HTTPS 与电子邮件', source: '第6章 DNS、HTTP/HTTPS、SMTP/POP3/IMAP', preview: 'basic', minutes: 8 },
  { key: 'network:18', subject: 'network', moduleId: 18, no: '18', title: '网络安全与无线局域网', source: '第7—8章 安全目标、加密、防火墙、802.11', preview: 'basic', minutes: 8 },
  { key: 'ds:1', subject: 'ds', moduleId: 1, no: '01', title: '数据结构与算法复杂度', source: '第1章1.1—1.4节', preview: 'basic', minutes: 8 },
  { key: 'ds:2', subject: 'ds', moduleId: 2, no: '02', title: '顺序表', source: '第2章2.2节', preview: 'basic', minutes: 8 },
  { key: 'ds:3', subject: 'ds', moduleId: 3, no: '03', title: '单链表', source: '第2章2.3节', preview: 'basic', minutes: 8 },
  { key: 'ds:4', subject: 'ds', moduleId: 4, no: '04', title: '循环链表与双向链表', source: '第2章2.3节', preview: 'basic', minutes: 8 },
  { key: 'ds:5', subject: 'ds', moduleId: 5, no: '05', title: '栈与递归', source: '第3章3.1—3.3节', preview: 'basic', minutes: 8 },
  { key: 'ds:6', subject: 'ds', moduleId: 6, no: '06', title: '队列', source: '第3章3.4—3.5节', preview: 'basic', minutes: 8 },
  { key: 'ds:7', subject: 'ds', moduleId: 7, no: '07', title: '串与模式匹配', source: '第4章4.1—4.3节', preview: 'basic', minutes: 8 },
  { key: 'ds:8', subject: 'ds', moduleId: 8, no: '08', title: '数组、矩阵压缩与广义表', source: '第5章5.1—5.4节', preview: 'basic', minutes: 8 },
  { key: 'ds:9', subject: 'ds', moduleId: 9, no: '09', title: '树与二叉树基础', source: '第6章6.1—6.2节', preview: 'basic', minutes: 8 },
  { key: 'ds:10', subject: 'ds', moduleId: 10, no: '10', title: '二叉树遍历与线索二叉树', source: '第6章6.3—6.5节', preview: 'basic', minutes: 8 },
  { key: 'ds:11', subject: 'ds', moduleId: 11, no: '11', title: '树、森林与哈夫曼树', source: '第6章6.4、6.6节', preview: 'basic', minutes: 8 },
  { key: 'ds:12', subject: 'ds', moduleId: 12, no: '12', title: '二叉排序树与平衡二叉树', source: '第9章9.2.1—9.2.2节', preview: 'basic', minutes: 8 },
  { key: 'ds:13', subject: 'ds', moduleId: 13, no: '13', title: 'B树与B+树', source: '第9章9.2.3节', preview: 'basic', minutes: 8 },
  { key: 'ds:14', subject: 'ds', moduleId: 14, no: '14', title: '图的基本概念与存储', source: '第7章7.1—7.2节', preview: 'basic', minutes: 8 },
  { key: 'ds:15', subject: 'ds', moduleId: 15, no: '15', title: '图的遍历与连通性', source: '第7章7.3—7.4节', preview: 'basic', minutes: 8 },
  { key: 'ds:16', subject: 'ds', moduleId: 16, no: '16', title: '最小生成树', source: '第7章7.4节', preview: 'basic', minutes: 8 },
  { key: 'ds:17', subject: 'ds', moduleId: 17, no: '17', title: '最短路径', source: '第7章7.6节', preview: 'basic', minutes: 8 },
  { key: 'ds:18', subject: 'ds', moduleId: 18, no: '18', title: '拓扑排序与关键路径', source: '第7章7.5节', preview: 'basic', minutes: 8 },
  { key: 'ds:19', subject: 'ds', moduleId: 19, no: '19', title: '顺序、折半与分块查找', source: '第9章9.1节', preview: 'basic', minutes: 8 },
  { key: 'ds:20', subject: 'ds', moduleId: 20, no: '20', title: '散列表', source: '第9章9.3节', preview: 'basic', minutes: 8 },
  { key: 'ds:21', subject: 'ds', moduleId: 21, no: '21', title: '插入、交换与选择排序', source: '第10章10.2—10.4节', preview: 'basic', minutes: 8 },
  { key: 'ds:22', subject: 'ds', moduleId: 22, no: '22', title: '归并、基数与外部排序', source: '第10章10.5—10.7节、第11章', preview: 'basic', minutes: 8 },
  { key: 'db:1', subject: 'db', moduleId: 1, no: '01', title: '数据库系统与数据管理', source: '第1章1.1—1.3节', preview: 'basic', minutes: 8 },
  { key: 'db:2', subject: 'db', moduleId: 2, no: '02', title: '数据模型与三级模式', source: '第1章1.4节、第2章2.5—2.8节', preview: 'basic', minutes: 8 },
  { key: 'db:3', subject: 'db', moduleId: 3, no: '03', title: '关系模型与完整性', source: '第2章2.5节、第6章6.1—6.2节', preview: 'basic', minutes: 8 },
  { key: 'db:4', subject: 'db', moduleId: 4, no: '04', title: '关系代数', source: '第6章6.3节', preview: 'basic', minutes: 8 },
  { key: 'db:5', subject: 'db', moduleId: 5, no: '05', title: 'SQL 数据定义与约束', source: '第3章3.2节、第4章4.1节', preview: 'basic', minutes: 8 },
  { key: 'db:6', subject: 'db', moduleId: 6, no: '06', title: 'SQL 单表查询与条件筛选', source: '第3章3.4.1—3.4.4节', preview: 'basic', minutes: 8 },
  { key: 'db:7', subject: 'db', moduleId: 7, no: '07', title: 'SQL 分组、连接与子查询', source: '第3章3.4.5—3.4.7、3.4.8节', preview: 'basic', minutes: 8 },
  { key: 'db:8', subject: 'db', moduleId: 8, no: '08', title: 'SQL 数据更新与视图', source: '第3章3.3、3.5、3.6节', preview: 'basic', minutes: 8 },
  { key: 'db:9', subject: 'db', moduleId: 9, no: '09', title: '完整性与触发器', source: '第4章4.1—4.2节', preview: 'basic', minutes: 8 },
  { key: 'db:10', subject: 'db', moduleId: 10, no: '10', title: '函数依赖与候选键', source: '第7章7.1—7.2节', preview: 'basic', minutes: 8 },
  { key: 'db:11', subject: 'db', moduleId: 11, no: '11', title: '范式与模式分解', source: '第7章7.3—7.6节', preview: 'basic', minutes: 8 },
  { key: 'db:12', subject: 'db', moduleId: 12, no: '12', title: 'E-R 模型', source: '第2章2.2—2.4节', preview: 'basic', minutes: 8 },
  { key: 'db:13', subject: 'db', moduleId: 13, no: '13', title: '数据库设计与关系模式转换', source: '第2章2.6节、第8章8.1—8.6节', preview: 'basic', minutes: 8 },
  { key: 'db:14', subject: 'db', moduleId: 14, no: '14', title: '索引与存储结构', source: '第3章3.2.4节、第8章8.5.3节', preview: 'basic', minutes: 8 },
  { key: 'db:15', subject: 'db', moduleId: 15, no: '15', title: '查询优化', source: '第6章6.7节', preview: 'basic', minutes: 8 },
  { key: 'db:16', subject: 'db', moduleId: 16, no: '16', title: '事务与 ACID', source: '第9章9.1节', preview: 'basic', minutes: 8 },
  { key: 'db:17', subject: 'db', moduleId: 17, no: '17', title: '并发控制与封锁', source: '第9章9.2.1—9.2.4节', preview: 'basic', minutes: 8 },
  { key: 'db:18', subject: 'db', moduleId: 18, no: '18', title: '死锁与可串行化调度', source: '第9章9.2.5—9.2.7节', preview: 'basic', minutes: 8 },
  { key: 'db:19', subject: 'db', moduleId: 19, no: '19', title: '隔离级别与多粒度封锁', source: '第9章9.2.3、9.2.8—9.2.9节', preview: 'basic', minutes: 8 },
  { key: 'db:20', subject: 'db', moduleId: 20, no: '20', title: '日志、备份与恢复', source: '第9章9.3节', preview: 'basic', minutes: 8 },
];

function pad2(n: number) {
  return String(n).padStart(2, '0');
}
export function dateKeyOf(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
export function parseDateKey(date: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function addDays(date: string, delta: number): string {
  const d = parseDateKey(date);
  d.setDate(d.getDate() + delta);
  return dateKeyOf(d);
}
/** b - a 的天数差（按本地日期计算） */
export function diffDays(a: string, b: string): number {
  const ms = parseDateKey(b).getTime() - parseDateKey(a).getTime();
  return Math.round(ms / 86400000);
}

function buildPlan(): PlanDay[] {
  const days: PlanDay[] = [];
  for (let i = 0; i < PLAN_TOTAL_DAYS; i += 1) {
    const date = addDays(PLAN_START, i);
    const weekday = parseDateKey(date).getDay();
    days.push({
      date,
      index: i + 1,
      weekday,
      isWeekend: weekday === 0 || weekday === 6,
      kind: 'study',
      nodes: [],
      englishTasks: [],
      minutes: 0,
      englishMinutes: 0,
      totalMinutes: 0,
      note: '',
    });
  }
  // 60 天对应 60 个节点：每天固定 1 个（周日不空档），不再把两天节点压到同一天或单留复盘日
  for (let i = 0; i < days.length && i < PLAN_NODES.length; i += 1) {
    const day = days[i];
    day.nodes = [PLAN_NODES[i]];
    day.minutes = day.nodes.reduce((sum, n) => sum + n.minutes, 0);
  }
  for (const day of days) {
    day.englishTasks = resolveEnglishTasksForDate(day.date, { today: day.date }).tasks;
    day.englishMinutes = day.englishTasks.reduce((sum, t) => sum + t.minutes, 0);
    day.totalMinutes = day.minutes + day.englishMinutes;
  }
  return days;
}

/** 春节豁免日期：2027-02-06 不排英语强制任务、不计英语缺卡 */
export const ENGLISH_EXEMPT_DATES: ReadonlySet<string> = new Set(['2027-02-06']);

export type EnglishTaskContext = {
  progress?: ProgressLookup;
  /** StudyState.dailyTaskSnapshot（YYYY-MM-DD → 任务编码） */
  snapshot?: Record<string, string>;
  /** 今天（YYYY-MM-DD），默认取本地今日；只有 date <= today 的日期才读写快照 */
  today?: string;
};

/** 把 task 编码解析成可读任务（纯函数，按 code 还原，保证快照固化后不随进度变化而改题） */
function buildTaskFromCode(date: string, code: string, queue: QueueTopicRef[], isPassed: (id: number) => boolean, sourceMockLabel: string): PlanEnglishTask {
  const key = `english:${date}`;
  if (code.startsWith('m:')) {
    const paperId = code.slice(2);
    const cfg = WEEKLY_MOCK_PAPERS.find((w) => w.paperId === paperId) ?? mockConfigForPaper(paperId);
    const title = cfg?.title ?? '仿真模拟周测';
    const win = cfg && 'windowLabel' in cfg ? (cfg as { windowLabel: string }).windowLabel : '';
    return {
      key,
      subject: 'english',
      kind: 'weeklyMock',
      paperId,
      moduleId: 0,
      no: '周测',
      title: `完成周六 14:00 仿真模拟：${title}`,
      source: `周模拟卷（${win || '周六 14:00 解锁'}）· 120 分钟一次完成`,
      minutes: 120,
      mode: 'station',
      tier: 'all',
      standard: '14:00 解锁 · 建议 14:00—16:00 一次完成；交卷后主观题由 AI 按给分点批改，交卷即判完成',
      suggestion: '本周仿真模拟按周六 14:00 定时开启；未在 14:00 前点击开始不会渲染题干。',
    };
  }
  if (code.startsWith('r:')) {
    const paperId = code.slice(2);
    const cfg = mockConfigForPaper(paperId);
    const ptitle = cfg?.title ?? '最近一次模拟卷';
    return {
      key,
      subject: 'english',
      kind: 'mockReview',
      paperId,
      moduleId: 0,
      no: '复盘',
      title: `最新模拟错题复盘回炉：${ptitle}（新提分队列按本次失分生成后自动替换）`,
      source: '周模拟错题回炉过渡任务（不预排剩余旧专题、不留空窗）',
      minutes: 20,
      mode: 'manual',
      nonBlocking: true,
      standard: '重练本次模拟卷错题并订正错因后勾选「我已完成」；此过渡任务不计缺卡',
      suggestion: `新提分专题将根据本次模考失分生成后自动更新后续任务；此阶段先完成本次试卷错题重练（不预排剩余旧专题）。入口：限时模考页 → 错题回顾 / 错题本。`,
    };
  }
  if (code === 'c:done') {
    return {
      key,
      subject: 'english',
      kind: 'queueComplete',
      moduleId: 0,
      no: '达标',
      title: '当前提分专题队列已全部过关 · 错题复习与 120 分钟时间自测',
      source: '提分队列全部过关 · 提前达标完成态',
      minutes: 20,
      mode: 'manual',
      nonBlocking: true,
      standard: '队列全部三档过关已自动达标，不卡人；可自愿复习错题或按时间表自测',
      suggestion: '提前达标！建议到「错题本」清理累计错题或按 120 分钟硬时间表做一次模拟自测。',
    };
  }
  const moduleId = Number(code.replace(/^b:/, ''));
  const mod = ALL_ENGLISH_TOPIC_MODULES.find((m) => m.id === moduleId);
  const item = queue.find((q) => q.moduleId === moduleId);
  const doneCount = queue.filter((q) => isPassed(q.moduleId)).length;
  const total = queue.length;
  const preFirstMock = date < '2027-01-03';
  const titlePrefix = preFirstMock ? '本轮提分专题' : item && item.origin !== 'initial' ? '模考后定制专题' : '本周提分专题';
  return {
    key,
    subject: 'english',
    kind: 'boostTopic',
    moduleId,
    no: String(Math.max(1, queue.findIndex((q) => q.moduleId === moduleId) + 1)).padStart(2, '0'),
    title: `${titlePrefix}：${mod?.title ?? `专题 ${moduleId}`}`,
    source: mod?.source ?? '失分提分技巧专题（非官方真题）',
    minutes: 25,
    mode: 'station',
    tier: 'all',
    standard: '完成基础/提升/挑战三档（每档 10 题，各答对 8/10）即达标（站内自动判定）',
    suggestion: preFirstMock
      ? `推进 ${total} 个提分专题，当前快照已完成 ${doneCount}/${total}，按优先级推进（当日任务已固定，练完不跳）`
      : `本周提分队列（合并去重后共 ${total} 个）已完成 ${doneCount}/${total} · ${sourceMockLabel}按模拟优先级排序`,
  };
}

const ALL_ENGLISH_TOPIC_MODULES = [...EN_BOOST_NEXT_MODULES, ...EN_BOOST_MODULES];

function isTopicPassedInProgress(id: number, progress?: ProgressLookup): boolean {
  const f = progress?.english?.[id];
  return Boolean(f?.basic && f?.improve && f?.challenge);
}

function queueForDate(date: string, weekday: number): QueueTopicRef[] {
  const weekStart = addDays(date, -weekday);
  const wq = WEEKLY_TOPIC_QUEUES[weekStart];
  return wq && wq.length > 0 ? wq : CURRENT_TOPIC_QUEUE;
}

/** 该日期之前最近一次已举行的周模拟（用于考后错题回炉与「按哪场模考排序」文案） */
function latestPriorWeeklyMock(date: string) {
  const prior = WEEKLY_MOCK_PAPERS.filter((w) => unlockBeijingDate(w.unlockAt) < date).sort((a, b) =>
    unlockBeijingDate(a.unlockAt) < unlockBeijingDate(b.unlockAt) ? -1 : 1,
  );
  return prior.length ? prior[prior.length - 1] : undefined;
}

function formatMockShortLabel(unlockAt: string): string {
  const [, m, d] = unlockBeijingDate(unlockAt).split('-').map(Number);
  return `${m}月${d}日`;
}

export type ResolvedEnglishTasks = {
  tasks: PlanEnglishTask[];
  /** 合并了本日新快照后的字典（仅 date <= today 时新增/固化；未来日期绝不写入快照） */
  snapshot: Record<string, string>;
  snapshotChanged: boolean;
  code?: string;
};

/**
 * 滚动专题队列驱动的每日英语任务（所有天统一模型，0 或 1 个任务）：
 * - 春节豁免日（2027-02-06）返回 0 个任务，不计英语缺卡；
 * - 有注册表的周六（1月2日卷三、1月9日卷四、1月16日卷五）排该周六 14:00 解锁的模拟卷；
 * - 普通日（含首考前 12-27—01-01 与考后普通日、以及未配置新卷的周六降级日）：
 *   有针对最近模拟更新的队列时 → 队列第一个未过关专题（当日 snapshot 固定）；
 *   考后新队列尚未生成部署的空档期 → 最近一场模拟错题复盘回炉（nonBlocking 不制造缺卡）。
 */
export function resolveEnglishTasksForDate(date: string, ctx: EnglishTaskContext = {}): ResolvedEnglishTasks {
  const today = ctx.today ?? dateKeyOf(new Date());
  const weekday = parseDateKey(date).getDay();
  const prevSnap = ctx.snapshot ?? {};
  const progress = ctx.progress;

  if (ENGLISH_EXEMPT_DATES.has(date)) {
    return { tasks: [], snapshot: prevSnap, snapshotChanged: false };
  }

  // 只有今天及过去日期使用已固化的快照；未来日期每次重算，保证更新队列部署后未来任务立刻切换
  if (date <= today && prevSnap[date]) {
    const tasks = [buildTaskFromCode(date, prevSnap[date], queueForDate(date, weekday), (id) => isTopicPassedInProgress(id, progress), '')];
    return { tasks, snapshot: prevSnap, snapshotChanged: false, code: prevSnap[date] };
  }

  const isPassed = (id: number) => isTopicPassedInProgress(id, progress);
  let code: string;

  // 周六模考日判定：注册表中 unlockAt 的北京日期恰为该日
  const mockOnThisSaturday =
    weekday === 6 ? WEEKLY_MOCK_PAPERS.find((w) => unlockBeijingDate(w.unlockAt) === date) : undefined;

  if (mockOnThisSaturday) {
    code = `m:${mockOnThisSaturday.paperId}`;
  } else {
    const queue = queueForDate(date, weekday);
    const priorMock = latestPriorWeeklyMock(date);
    const weekStart = addDays(date, -weekday);
    const weekQueueExplicit = Boolean(WEEKLY_TOPIC_QUEUES[weekStart]?.length);
    const queueChangedFromInitial = (() => {
      const sig = CURRENT_TOPIC_QUEUE.map((q) => `${q.moduleId}:${q.origin}`).join(',');
      const init = [61, 62, 64, 65, 68, 69, 67, 66, 63, 70].map((id) => `${id}:initial`).join(',');
      return sig !== init;
    })();
    // 「新队列已更新部署」识别三种任一信号：按周入表 WEEKLY_TOPIC_QUEUES、显式标记来源卷 CURRENT_QUEUE_SOURCE_MOCK、
    // 或直接替换重排后的 CURRENT_TOPIC_QUEUE（避免自动化只替换数组而漏改来源常量时卡在错题回炉）
    const queueReadyForLatest =
      date < '2027-01-03' ||
      (priorMock !== undefined &&
        (weekQueueExplicit || queueChangedFromInitial || CURRENT_QUEUE_SOURCE_MOCK === priorMock.paperId));

    if (!queueReadyForLatest && priorMock) {
      code = `r:${priorMock.paperId}`;
    } else {
      // 英语 1 天 1 个专题：更早日期已固化的专题不再重复排给今天（未过关也只能算该日欠账）
      const assignedBefore = new Set<number>();
      for (const [d, snapCode] of Object.entries(prevSnap)) {
        if (d < date && snapCode.startsWith('b:')) assignedBefore.add(Number(snapCode.slice(2)));
      }
      const nextUnpassed =
        queue.find((q) => !isPassed(q.moduleId) && !assignedBefore.has(q.moduleId)) ??
        queue.find((q) => !isPassed(q.moduleId));
      code = nextUnpassed ? `b:${nextUnpassed.moduleId}` : 'c:done';
    }
  }

  const sourceMockLabel = (() => {
    if (code.startsWith('b:')) {
      const prior = latestPriorWeeklyMock(date);
      return prior && date >= '2027-01-03' ? `${formatMockShortLabel(prior.unlockAt)} 模拟` : '当前诊断';
    }
    return '';
  })();
  const task = buildTaskFromCode(date, code, queueForDate(date, weekday), isPassed, sourceMockLabel);

  const nextSnapshot = { ...prevSnap };
  if (date <= today) nextSnapshot[date] = code;
  return {
    tasks: [task],
    snapshot: nextSnapshot,
    snapshotChanged: nextSnapshot[date] !== prevSnap[date],
    code,
  };
}

/** 动态应用某日的英语任务到 PlanDay（ctx 未传时保持静态 PLAN_DAYS 兼容旧测试） */
export function dayWithEnglishContext(day: PlanDay, ctx?: EnglishTaskContext): PlanDay {
  if (!ctx) return day;
  const { tasks } = resolveEnglishTasksForDate(day.date, ctx);
  const englishMinutes = tasks.reduce((s, t) => s + t.minutes, 0);
  return { ...day, englishTasks: tasks, englishMinutes, totalMinutes: day.minutes + englishMinutes };
}

/** 60 天计划（2026-12-27 — 2027-02-24） */
export const PLAN_DAYS: PlanDay[] = buildPlan();

export function getPlanDay(date: string): PlanDay | undefined {
  return PLAN_DAYS.find((d) => d.date === date);
}
/** 当前日期在计划中的位置（1—60；早于开始为 0，晚于结束为 61） */
export function planDayNumber(today: string): number {
  if (today < PLAN_START) return 0;
  if (today > PLAN_END) return PLAN_TOTAL_DAYS + 1;
  return diffDays(PLAN_START, today) + 1;
}

/** 各科模块达标情况：progress[subject][moduleId] = 三档是否已通过（含 english 1—7） */
export type TierPassFlags = { basic?: boolean; improve?: boolean; challenge?: boolean };
export type ProgressLookup = Partial<Record<PlanSubject, Record<number, TierPassFlags>>> & {
  /** 已交卷的英语试卷 paperId 集合（由本地 weeklyMockSubmittedAt 与 D1 mock 提交汇总） */
  submittedPaperIds?: string[];
};

/** 从四科 StudyState 构造统一 ProgressLookup（不按当前科目过滤） */
export function lookupFromStudyStates(states: Record<string, { progress?: Record<string, Record<string, { passed: boolean } | undefined>> } | undefined>): ProgressLookup {
  const out: ProgressLookup = { network: {}, ds: {}, db: {}, english: {} };
  for (const subject of ['network', 'ds', 'db', 'english'] as const) {
    const st = states[subject];
    const bucket = out[subject]!;
    for (const [id, mp] of Object.entries(st?.progress ?? {})) {
      if (!mp) continue;
      bucket[Number(id)] = {
        basic: Boolean(mp.basic?.passed),
        improve: Boolean(mp.improve?.passed),
        challenge: Boolean(mp.challenge?.passed),
      };
    }
  }
  return out;
}

/** 专业节点完成/打卡达标统一口径：基础、提升、挑战三档全部过关（与 preview 前置解锁要求无关） */
export function isNodeRequirementMet(node: PlanNode, progress: ProgressLookup): boolean {
  const flags = progress[node.subject]?.[node.moduleId];
  return Boolean(flags?.basic && flags?.improve && flags?.challenge);
}

/** 英语任务是否达标：站内任务看对应模块档位通过；纸面/口练任务看 englishDone 手动确认（或已随英语分组打卡确认） */
export function isEnglishTaskMet(task: PlanEnglishTask, progress: ProgressLookup, entry?: CheckinEntry): boolean {
  if (task.nonBlocking) {
    if (task.kind === 'queueComplete') return true;
    return Boolean(entry?.englishDone?.includes(task.key));
  }
  if (entry?.englishDone?.includes(task.key)) return true;
  if (task.kind === 'weeklyMock') {
    // 周模拟完成只认对应 paperId 的交卷记录，卷二提交绝不让卷三误判完成
    return Boolean(task.paperId && progress.submittedPaperIds?.includes(task.paperId));
  }
  if (task.mode === 'manual') return false;
  const flags = progress.english?.[task.moduleId];
  if (!flags) return false;
  if (task.tier === 'all') return Boolean(flags.basic && flags.improve && flags.challenge);
  return task.tier === 'improve' ? Boolean(flags.improve) : Boolean(flags.basic);
}

export type DayStatus = 'done' | 'makeup' | 'missed' | 'today' | 'upcoming' | 'rest';

export type DayState = {
  date: string;
  day: PlanDay;
  status: DayStatus;
  /** 已打卡时间（毫秒） */
  checkedAt?: number;
  /** 补卡时实际补卡日期 */
  makeupFrom?: string;
  /** 节点达标数 / 节点总数（专业课） */
  metCount: number;
  nodeCount: number;
  /** 是否所有专业课节点都已达标 */
  allMet: boolean;
  /** 英语任务达标数 / 英语任务总数 */
  englishMetCount: number;
  englishCount: number;
  englishAllMet: boolean;
  /** 专业课分组是否已打卡（无新专业课节点时视为不适用已满足） */
  csChecked: boolean;
  /** 英语分组是否已打卡（无英语任务的学习日为 true；周日复盘日需打卡后为 true） */
  englishChecked: boolean;
  /** 是否两组均已打卡（含补打卡）；旧版 {at,nodes} 记录视为已全日打卡 */
  checked: boolean;
};

/** 分组打卡标志：有显式 csChecked/englishChecked 时按显式值；旧版 {at,nodes,makeupFrom} 视为两组均已打卡 */
function groupFlagsFor(day: Pick<PlanDay, 'nodes' | 'englishTasks' | 'kind'>, rec?: CheckinEntry): { cs: boolean; english: boolean } {
  const nonBlockingOnly = day.englishTasks.length > 0 && day.englishTasks.every((t) => t.nonBlocking);
  if (!rec) return { cs: false, english: nonBlockingOnly };
  const explicit = rec.csChecked !== undefined || rec.englishChecked !== undefined;
  if (!explicit) return { cs: true, english: true };
  return {
    cs: day.nodes.length === 0 || Boolean(rec.csChecked),
    english: day.englishTasks.length === 0
      ? (day.kind === 'review' ? Boolean(rec.englishChecked) : true)
      : nonBlockingOnly
        ? true
        : Boolean(rec.englishChecked),
  };
}

/**
 * 单日状态：
 * - 两组均已打卡（当天或补打卡）→ done / makeup
 * - 今天 → today（进行中，不判缺卡）
 * - 未来 → upcoming
 * - 昨天及更早的学习日未按规则打卡完成（专业课或英语未完成/未打卡/未确认）→ missed（缺卡）
 * - 周日专业课复盘日若排了英语单点节点任务，未达标/未打卡英语同样判缺卡 missed（CS 复盘本身不作强制新节点）
 */
export function dayStateFor(date: string, today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): DayState | null {
  const baseDay = getPlanDay(date);
  if (!baseDay) return null;
  const day = dayWithEnglishContext(baseDay, ctx ? { ...ctx, today } : undefined);
  const rec = checkins[date];
  const metCount = day.nodes.filter((n) => isNodeRequirementMet(n, progress)).length;
  const nodeCount = day.nodes.length;
  const allMet = nodeCount === 0 ? true : metCount === nodeCount;
  const englishMetCount = day.englishTasks.filter((t) => isEnglishTaskMet(t, progress, rec)).length;
  const englishCount = day.englishTasks.length;
  const englishAllMet = englishCount === 0 || day.englishTasks.every((t) => t.nonBlocking || isEnglishTaskMet(t, progress, rec));
  const groups = groupFlagsFor(day, rec);
  const checked = groups.cs && groups.english;
  let status: DayStatus;
  if (checked) status = rec?.makeupFrom ? 'makeup' : 'done';
  else if (day.kind === 'review' && day.nodes.length === 0 && (day.englishTasks.length === 0 || day.englishTasks.every((t) => t.nonBlocking))) status = date > today ? 'upcoming' : date === today ? 'today' : 'rest';
  else if (date > today) status = 'upcoming';
  else if (date === today) status = 'today';
  else status = 'missed';
  return {
    date,
    day,
    status,
    checkedAt: rec?.at,
    makeupFrom: rec?.makeupFrom,
    metCount,
    nodeCount,
    allMet,
    englishMetCount,
    englishCount,
    englishAllMet,
    csChecked: groups.cs,
    englishChecked: groups.english,
    checked,
  };
}

export type DayStateList = DayState[];

export function allDayStates(today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): DayStateList {
  return PLAN_DAYS.map((d) => dayStateFor(d.date, today, checkins, progress, ctx)!).filter(Boolean);
}

/** 某天全日打卡是否允许：两组任务全部达标/确认且尚未完成全日打卡（周日复盘日可直接打卡） */
export function canCheckin(date: string, today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): boolean {
  if (date > today) return false;
  const st = dayStateFor(date, today, checkins, progress, ctx);
  if (!st || st.checked) return false;
  return (st.day.kind === 'review' && st.day.englishTasks.length === 0) || (st.allMet && st.englishAllMet);
}

export type CheckinGroup = 'cs' | 'english';

/** 分组打卡是否允许：日期不晚于今天、该组尚未打卡，且该组任务全部达标/确认 */
export function canGroupCheckin(group: CheckinGroup, date: string, today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): boolean {
  if (date > today) return false;
  const st = dayStateFor(date, today, checkins, progress, ctx);
  if (!st) return false;
  if (group === 'cs') return !st.csChecked && st.allMet && st.day.nodes.length > 0;
  return !st.englishChecked && st.englishAllMet;
}

function unionUnique(a: string[], b: string[]): string[] {
  return [...new Set([...a, ...b])];
}

/** 构造分组打卡记录：保留另一组已打卡状态与 englishDone；补卡时写 makeupFrom（已存在的 makeupFrom 优先保留） */
export function makeGroupCheckinEntry(
  group: CheckinGroup,
  date: string,
  today: string,
  checkins: CheckinMap,
  at: number = Date.now(),
  ctx?: EnglishTaskContext,
): CheckinEntry {
  const baseDay = getPlanDay(date);
  const day = baseDay ? dayWithEnglishContext(baseDay, ctx ? { ...ctx, today } : undefined) : undefined;
  const prev = checkins[date];
  const cur = groupFlagsFor(day ?? { nodes: [], englishTasks: [], kind: 'study' }, prev);
  const csChecked = group === 'cs' ? true : cur.cs;
  const englishChecked = group === 'english' ? true : cur.english;
  const makeupFrom = prev?.makeupFrom ?? (date < today ? today : undefined);
  const doneKeys = (day?.englishTasks ?? []).filter((t) => group === 'english' || prev?.englishDone?.includes(t.key)).map((t) => t.key);
  return {
    at,
    nodes: group === 'cs' ? unionUnique(prev?.nodes ?? [], (day?.nodes ?? []).map((n) => n.key)) : (prev?.nodes ?? []),
    englishDone: unionUnique(prev?.englishDone ?? [], doneKeys),
    csChecked,
    englishChecked,
    ...(makeupFrom ? { makeupFrom } : {}),
  };
}

/** 手动确认/取消纸面英语任务完成状态（不改变各组打卡标志，便于先确认再分组或全日打卡） */
export function withManualEnglishDone(checkins: CheckinMap, date: string, taskKey: string, done: boolean, at: number = Date.now(), today: string = date, ctx?: EnglishTaskContext): CheckinMap {
  const prev = checkins[date];
  const baseDay = getPlanDay(date);
  const day = baseDay ? dayWithEnglishContext(baseDay, ctx ? { ...ctx, today } : undefined) : undefined;
  const cur = groupFlagsFor(day ?? { nodes: [], englishTasks: [], kind: 'study' }, prev);
  const prevKeys = prev?.englishDone ?? [];
  const englishDone = done ? unionUnique(prevKeys, [taskKey]) : prevKeys.filter((k) => k !== taskKey);
  const entry: CheckinEntry = {
    at,
    nodes: prev?.nodes ?? [],
    englishDone,
    csChecked: cur.cs,
    englishChecked: cur.english,
    ...(prev?.makeupFrom ? { makeupFrom: prev.makeupFrom } : {}),
  };
  return { ...checkins, [date]: entry };
}

export type MissedItem = {
  /** 缺卡的目标日期 */
  date: string;
  day: PlanDay;
  /** 该日待补专业课节点（未达标，或已达标但专业课组未打卡确认） */
  unmetNodes: PlanNode[];
  /** 未达标专业课节点分钟数 */
  unmetNodeMinutes: number;
  /** 该日待补/待确认英语任务 */
  pendingEnglish: PlanEnglishTask[];
  /** 专业课任务是否已全部过关但未点打卡 */
  csUnconfirmedOnly: boolean;
  /** 英语任务是否已全部达标/确认但英语组未点打卡 */
  englishUnconfirmedOnly: boolean;
  /** 缺卡补卡预计总分钟数（未达标 + 待确认项） */
  minutes: number;
  /** 待补任务总项数（专业课 + 英语） */
  pendingCount: number;
  /** 缺卡日期本身是否落在周末 */
  onWeekend: boolean;
};

/** 昨天及更早未按规则完成打卡的计划日 → 缺卡清单（按日期升序；今天的进行中与未来日期都不算） */
export function missedItems(today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): MissedItem[] {
  const out: MissedItem[] = [];
  for (const baseDay of PLAN_DAYS) {
    const day = dayWithEnglishContext(baseDay, ctx ? { ...ctx, today } : undefined);
    if (day.date >= today) continue;
    if (day.kind !== 'study' && day.englishTasks.length === 0) continue;
    const st = dayStateFor(day.date, today, checkins, progress, ctx);
    if (!st || st.checked || st.status === 'rest') continue;
    const rec = checkins[day.date];
    const csGroupOk = st.csChecked || day.nodes.length === 0;
    const enGroupOk = st.englishChecked || day.englishTasks.length === 0;
    const csBad = day.nodes.filter((n) => !isNodeRequirementMet(n, progress));
    const unmetNodes = !csGroupOk ? unionNodes(day.nodes, csBad) : csBad;
    const csUnconfirmedOnly = csBad.length === 0 && !csGroupOk;
    const enBad = day.englishTasks.filter((t) => !t.nonBlocking && !isEnglishTaskMet(t, progress, rec));
    const pendingEnglish = (!enGroupOk ? unionEnglish(day.englishTasks, enBad) : enBad).filter((t) => !t.nonBlocking);
    const englishUnconfirmedOnly = enBad.length === 0 && !enGroupOk && day.englishTasks.length > 0;
    const nodeMinutes = unmetNodes.reduce((s, n) => s + n.minutes, 0);
    const enMinutes = pendingEnglish.reduce((s, t) => s + t.minutes, 0);
    out.push({
      date: day.date,
      day,
      unmetNodes,
      unmetNodeMinutes: csBad.reduce((s, n) => s + n.minutes, 0),
      pendingEnglish,
      csUnconfirmedOnly,
      englishUnconfirmedOnly,
      minutes: nodeMinutes + enMinutes,
      pendingCount: unmetNodes.length + pendingEnglish.length,
      onWeekend: day.isWeekend,
    });
  }
  return out;
}

function unionNodes(all: PlanNode[], preferred: PlanNode[]): PlanNode[] {
  const keys = new Set(preferred.map((n) => n.key));
  return [...all.filter((n) => keys.has(n.key)), ...all.filter((n) => !keys.has(n.key))];
}
function unionEnglish(all: PlanEnglishTask[], preferred: PlanEnglishTask[]): PlanEnglishTask[] {
  const keys = new Set(preferred.map((t) => t.key));
  return [...all.filter((t) => keys.has(t.key)), ...all.filter((t) => !keys.has(t.key))];
}

/** 缺卡知识点/英语任务汇总（按任务 key 去重计数，附名称预览，供首页与提醒条使用） */
export function missedKnowledgeSummary(today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): {
  totalItems: number;
  csCount: number;
  englishCount: number;
  csTitles: string[];
  englishTitles: string[];
  previewTitles: string[];
} {
  const missed = missedItems(today, checkins, progress, ctx);
  const csMap = new Map<string, string>();
  const enMap = new Map<string, string>();
  for (const m of missed) {
    for (const n of m.unmetNodes) csMap.set(n.key, `${PLAN_SUBJECT_NAMES[n.subject]}·${n.title}`);
    for (const t of m.pendingEnglish) enMap.set(t.key, `学位英语·${t.title}`);
  }
  const csTitles = [...csMap.values()];
  const englishTitles = [...enMap.values()];
  return {
    totalItems: csTitles.length + englishTitles.length,
    csCount: csTitles.length,
    englishCount: englishTitles.length,
    csTitles,
    englishTitles,
    previewTitles: [...csTitles, ...englishTitles].slice(0, 4),
  };
}

/** 最近一个周末（若今天就是周六/周日则返回今天所在周末） */
export function currentWeekend(today: string): { saturday: string; sunday: string } {
  const wd = parseDateKey(today).getDay();
  let sat: string;
  if (wd === 6) sat = today;
  else if (wd === 0) sat = addDays(today, -1);
  else sat = addDays(today, 6 - wd);
  return { saturday: sat, sunday: addDays(sat, 1) };
}

export type WeekendMakeup = {
  weekend: { saturday: string; sunday: string };
  /** 待补卡清单：周末发生的缺卡排前面（周末置顶催办），其余按日期升序 */
  items: MissedItem[];
  totalNodes: number;
  totalEnglish: number;
  totalItems: number;
  totalMinutes: number;
  /** 是否已到周末（周六/周日）→ 页面置顶催办 */
  isWeekendNow: boolean;
};

/** 周末补卡清单：所有缺卡日期的未完成/未打卡专业课节点与英语任务自动汇入最近一个周末的待补清单（平日也持续显示） */
export function weekendMakeupList(today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): WeekendMakeup {
  const items = missedItems(today, checkins, progress, ctx);
  const sorted = [...items].sort((a, b) => Number(b.onWeekend) - Number(a.onWeekend) || (a.date < b.date ? -1 : 1));
  const wd = parseDateKey(today).getDay();
  const totalNodes = sorted.reduce((s, it) => s + it.unmetNodes.length, 0);
  const totalEnglish = sorted.reduce((s, it) => s + it.pendingEnglish.length, 0);
  return {
    weekend: currentWeekend(today),
    items: sorted,
    totalNodes,
    totalEnglish,
    totalItems: totalNodes + totalEnglish,
    totalMinutes: sorted.reduce((s, it) => s + it.minutes, 0),
    isWeekendNow: wd === 0 || wd === 6,
  };
}

export type PlanProgress = {
  dayNumber: number;
  plannedNodes: number;
  /** 截至昨天（已结束日期）应完成的节点数；今天进行中，不计入落后 */
  overdueNodes: number;
  /**
   * 全计划范围三档全过节点数（含未来计划日期被提前完成的节点）。
   * 注意：该口径把未来提前完成也算进「已完成」，与 `overdueNodes` 相减会部分掩盖昨日欠账；
   * 精确昨日欠账请用 `completedOverdueNodes` / `overdueDelta`。
   */
  completedNodes: number;
  /** 实际完成（全计划范围）− 截至昨天应完成（正数超前、负数落后；保留兼容旧页面与旧测试的粗口径） */
  delta: number;
  /** 截至今天计划日（含今天）节点中三档全过的数量 */
  completedDueNodes: number;
  /** 截至昨天计划日节点中三档全过的数量（精确昨日欠账口径，不含未来计划日提前完成） */
  completedOverdueNodes: number;
  /** 昨日欠账差：completedOverdueNodes − overdueNodes（负数=仍欠账，0/正数=昨日计划已还完或超前） */
  overdueDelta: number;
  /** 英语必做任务计划数（截至今天）与完成数 */
  plannedEnglish: number;
  /** 截至昨天（已结束日期）应完成的英语必做任务数 */
  overdueEnglish: number;
  completedEnglish: number;
  /** 截至昨天计划日英语必做任务中已达标/确认的数量（不含 nonBlocking，不含未来计划日） */
  completedOverdueEnglish: number;
  /** 英语昨日欠账差：completedOverdueEnglish − overdueEnglish */
  overdueEnglishDelta: number;
  /** 全周期英语必做任务总数（不含 nonBlocking 过渡/已达标任务，保证与完成数同口径） */
  totalEnglishPlanned: number;
  englishDelta: number;
  missedDays: number;
  pendingMakeupNodes: number;
  pendingMakeupEnglish: number;
  pendingMakeupItems: number;
  pendingMakeupMinutes: number;
};

/** 英语必做任务是否达标：nonBlocking 一律不计入；其余按站内档位 / 手动确认 / 交卷记录判定（与 dayStateFor 同口径） */
function englishTaskMetInPlan(task: PlanEnglishTask, progress: ProgressLookup, checkins: CheckinMap): boolean {
  if (task.nonBlocking) return false;
  const rec = checkins[task.key.slice('english:'.length)];
  return isEnglishTaskMet(task, progress, rec);
}

/** 第 X/60 天：专业课节点与英语任务分别统计计划完成与实际完成 */
export function planProgress(today: string, checkins: CheckinMap, progress: ProgressLookup, ctx?: EnglishTaskContext): PlanProgress {
  const dayNumber = planDayNumber(today);
  const days = PLAN_DAYS.map((d) => dayWithEnglishContext(d, ctx ? { ...ctx, today } : undefined));
  const dueDays = days.filter((d) => d.date <= today);
  const overdueDays = days.filter((d) => d.date < today);
  const plannedNodes = dueDays.reduce((s, d) => s + d.nodes.length, 0);
  const overdueNodes = overdueDays.reduce((s, d) => s + d.nodes.length, 0);
  const completedNodes = PLAN_NODES.filter((n) => isNodeRequirementMet(n, progress)).length;
  const dueNodeList = dueDays.flatMap((d) => d.nodes);
  const overdueNodeList = overdueDays.flatMap((d) => d.nodes);
  const completedDueNodes = dueNodeList.filter((n) => isNodeRequirementMet(n, progress)).length;
  const completedOverdueNodes = overdueNodeList.filter((n) => isNodeRequirementMet(n, progress)).length;
  const allEnglish = days.flatMap((d) => d.englishTasks);
  const plannedEnglish = dueDays.reduce((s, d) => s + d.englishTasks.filter((t) => !t.nonBlocking).length, 0);
  const overdueEnglish = overdueDays.reduce((s, d) => s + d.englishTasks.filter((t) => !t.nonBlocking).length, 0);
  const completedEnglish = dueDays.flatMap((d) => d.englishTasks).filter((t) => englishTaskMetInPlan(t, progress, checkins)).length;
  const completedOverdueEnglish = overdueDays.flatMap((d) => d.englishTasks).filter((t) => englishTaskMetInPlan(t, progress, checkins)).length;
  const missed = missedItems(today, checkins, progress, ctx);
  const pendingMakeupNodes = missed.reduce((s, it) => s + it.unmetNodes.length, 0);
  const pendingMakeupEnglish = missed.reduce((s, it) => s + it.pendingEnglish.length, 0);
  return {
    dayNumber,
    plannedNodes,
    overdueNodes,
    completedNodes,
    delta: completedNodes - overdueNodes,
    completedDueNodes,
    completedOverdueNodes,
    overdueDelta: completedOverdueNodes - overdueNodes,
    plannedEnglish,
    overdueEnglish,
    completedEnglish,
    completedOverdueEnglish,
    overdueEnglishDelta: completedOverdueEnglish - overdueEnglish,
    totalEnglishPlanned: allEnglish.filter((t) => !t.nonBlocking).length,
    englishDelta: completedEnglish - overdueEnglish,
    missedDays: missed.length,
    pendingMakeupNodes,
    pendingMakeupEnglish,
    pendingMakeupItems: pendingMakeupNodes + pendingMakeupEnglish,
    pendingMakeupMinutes: missed.reduce((s, it) => s + it.minutes, 0),
  };
}

/** 书写旧版兼容打卡记录：date 为目标日期；补打卡时写入 makeupFrom（旧版记录视为两组均已打卡） */
export function makeCheckinEntry(date: string, today: string, nodes: PlanNode[], at: number = Date.now()) {
  return {
    at,
    nodes: nodes.map((n) => n.key),
    ...(date < today ? { makeupFrom: today } : {}),
  };
}

/** 全日打卡记录：显式写入两组已打卡，并记录所有专业课节点 key 与已达标英语任务 key */
export function makeFullCheckinEntry(date: string, today: string, checkins: CheckinMap, progress: ProgressLookup, at: number = Date.now(), ctx?: EnglishTaskContext): CheckinEntry {
  const baseDay = getPlanDay(date);
  const day = baseDay ? dayWithEnglishContext(baseDay, ctx ? { ...ctx, today } : undefined) : undefined;
  const prev = checkins[date];
  const recLike: CheckinEntry = prev ? { ...prev } : { at, nodes: [] };
  const englishDone = (day?.englishTasks ?? []).filter((t) => isEnglishTaskMet(t, progress, recLike)).map((t) => t.key);
  const makeupFrom = prev?.makeupFrom ?? (date < today ? today : undefined);
  return {
    at,
    nodes: unionUnique(prev?.nodes ?? [], (day?.nodes ?? []).map((n) => n.key)),
    englishDone: unionUnique(prev?.englishDone ?? [], englishDone),
    csChecked: true,
    englishChecked: true,
    ...(makeupFrom ? { makeupFrom } : {}),
  };
}
