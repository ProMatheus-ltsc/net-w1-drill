// 60 天每日计划（2026-12-27 周日 — 2027-02-24 周三，共 60 天）与打卡/缺卡/周末补卡纯函数
// 60 个知识点节点（计网 18、数据结构 22、数据库 20）按「计网 → 数据结构 → 数据库」教材顺序均衡排入 60 天：
// 每天 1—2 个节点（其中 8 天排 2 个，错开分布）；除开始当天（12-27）外的周日不排新节点，作为「周复盘 + 补卡缓冲日」。
// 学位英语每日任务：按课表 extraSessions（E1—E7 hw）与 policy.homework 拆到每周 Mon—Sat 各 1 项（15—25 分钟），周日为英语复盘/补卡缓冲日不排新任务。
import type { CheckinEntry, CheckinMap } from '../state/study';
import { EN_NODES } from './english-modules';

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
  preview: 'full' | 'basic';
  /** 预计学习分钟数（基础关节点 8 分钟、三档全过节点 12 分钟） */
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
  /** study：有节点目标；review：周日复盘/补卡缓冲日（无新节点） */
  kind: 'study' | 'review';
  nodes: PlanNode[];
  /** 当日英语任务（Mon—Sat 1 项，周日 0 项） */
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
      kind: weekday === 0 && date !== PLAN_START ? 'review' : 'study',
      nodes: [],
      englishTasks: [],
      minutes: 0,
      englishMinutes: 0,
      totalMinutes: 0,
      note: weekday === 0 && date !== PLAN_START ? '周复盘 + 补卡缓冲日：回看本周错题与知识卡，把缺卡节点补上并打卡' : '',
    });
  }
  const studyIdx = days.filter((d) => d.kind === 'study').map((d) => d.index - 1);
  const extra = new Set<number>();
  const extras = PLAN_NODES.length - studyIdx.length; // 60 - 52 = 8 天排 2 个节点
  for (let k = 0; k < extras; k += 1) {
    const pos = Math.min(studyIdx.length - 1, Math.round(((k + 0.5) * studyIdx.length) / extras));
    extra.add(studyIdx[pos]);
  }
  let cursor = 0;
  for (let i = 0; i < days.length && cursor < PLAN_NODES.length; i += 1) {
    const day = days[i];
    if (day.kind !== 'study') continue;
    const take = extra.has(i) ? 2 : 1;
    day.nodes = PLAN_NODES.slice(cursor, cursor + take);
    day.minutes = day.nodes.reduce((sum, n) => sum + n.minutes, 0);
    if (day.nodes.length > 1) day.note = '今日 2 个节点，可分上午/晚上两段完成';
    cursor += take;
  }
  for (const day of days) {
    day.englishTasks = buildEnglishTasksFor(day.date, day.weekday, day.index);
    day.englishMinutes = day.englishTasks.reduce((sum, t) => sum + t.minutes, 0);
    day.totalMinutes = day.minutes + day.englishMinutes;
  }
  return days;
}

type EnglishSeed = [moduleId: number, title: string, mode: 'station' | 'manual', tier: 'basic' | 'improve' | null, minutes: number, requirement: string];

/** 每周 Mon—Sat 6 项英语作业模板，取自课表 extraSessions 各周 slots.hw 与 policy.homework */
const ENGLISH_WEEKS: Array<{ label: string; monday: string; hwRef: string; slots: EnglishSeed[] }> = [
  {
    label: 'E1（12-27 模拟测讲评与汉译英四步法）',
    monday: '2026-12-28',
    hwRef: '课表 E1 hw：高频词或搭配25个15分钟×5天；两次各2句汉译英；阅读1篇计时15分钟；旧错题与旧词滚动',
    slots: [
      [1, '高频词与词组搭配 25 个', 'station', 'basic', 20, '词汇模块基础关达到 8/10 过关'],
      [6, '汉译英 2 句（第 1 次：定主干→时态语态→补搭配→查清单）', 'manual', null, 15, '2 句主干完整、时态语态与搭配拼写合格，已对照知识卡订正'],
      [5, '阅读 1 篇计时 15 分钟 + 标每题定位句', 'station', 'basic', 25, '阅读模块基础关达到 8/10 过关，并已在纸面标出定位句'],
      [1, '高频词滚动复习 + 词汇错题归因', 'station', 'improve', 20, '词汇模块提升关达到 8/10 过关'],
      [6, '汉译英 2 句（第 2 次换题）+ 旧词滚动 10 分钟', 'manual', null, 20, '换题 2 句四步法自查合格，旧词回忆已滚动'],
      [6, '旧错题回炉与旧词复盘（E1 错题表）', 'manual', null, 20, 'E1 错题逐题写出错因与正确依据，旧词已回顾'],
    ],
  },
  {
    label: 'E2（01-03 阅读理解）',
    monday: '2027-01-04',
    hwRef: '课表 E2 hw：阅读2篇约35分钟标定位句；高频词25个15分钟×5天；汉译英2句10分钟；policy.homework 每周至少1篇计时阅读',
    slots: [
      [1, '高频词与词组搭配 25 个（E2 周滚动）', 'station', 'basic', 20, '词汇模块基础关达到 8/10 过关'],
      [5, '阅读第 1 篇限时 15 分钟（细节定位）', 'station', 'basic', 20, '阅读模块基础关达到 8/10 过关'],
      [6, '汉译英 2 句 + 高频词 10 分钟', 'manual', null, 20, '2 句主干/时态/搭配合格并记录漏译或错译词'],
      [5, '阅读第 2 篇限时 15 分钟（推断与词义猜测）', 'station', 'improve', 20, '阅读模块提升关达到 8/10 过关'],
      [5, '阅读错题复盘：每题写出定位依据或推断链', 'manual', null, 20, '本周阅读错题已逐题写出原文依据，不凭感觉选'],
      [6, '本周旧词与旧错题回炉（E1—E2 滚动）', 'manual', null, 15, '旧词与错题完成一轮回忆自测，标出仍未掌握项'],
    ],
  },
  {
    label: 'E3（01-10 词汇与语法）',
    monday: '2027-01-11',
    hwRef: '课表 E3 hw：语法20题约20分钟写考点依据；高频词或搭配25个15分钟×5天；短写作60—80词15分钟；旧错题滚动；policy.homework 每周20题语法复测',
    slots: [
      [1, '高频搭配与近义词辨析', 'station', 'basic', 20, '词汇模块基础关达到 8/10 过关'],
      [2, '语法 20 题专项：时态、被动语态与非谓语', 'station', 'basic', 20, '语法基石模块基础关达到 8/10（10 题组两轮对应 20 题考点）过关'],
      [3, '宾语从句语序、虚拟语气与主谓一致专项', 'station', 'basic', 20, '从句与特殊句式模块基础关达到 8/10 过关'],
      [2, '语法错题复盘：逐题写考点与正确依据', 'manual', null, 15, '语法错题已写明考点、错因和正确规则，能口述 4 题以上'],
      [7, '短写作 60—80 词一次（词数、搭配、时态检查）', 'manual', null, 20, '达到 60—80 词，已逐项检查词数、固定搭配与时态'],
      [1, '高频词搭配滚动与本周旧错题复盘', 'manual', null, 15, '本周 25 个高频词/搭配回忆通过，旧错题已重看'],
    ],
  },
  {
    label: 'E4（01-17 完形填空）',
    monday: '2027-01-18',
    hwRef: '课表 E4 hw：完形1篇15分钟标每空依据；搭配复习15分钟；汉译英2句10分钟；滚动旧错题；policy.homework 每周至少1篇计时篇章练习',
    slots: [
      [1, '搭配复习：高频词组与固定搭配', 'station', 'basic', 20, '词汇模块基础关达到 8/10 过关'],
      [4, '完形填空第 1 篇限时 15 分钟（逻辑/复现/搭配）', 'station', 'basic', 20, '完形填空模块基础关达到 8/10 过关'],
      [6, '汉译英 2 句 + 词组搭配自查', 'manual', null, 15, '2 句主干、时态语态和搭配合格'],
      [4, '完形填空提升训练（换篇巩固原词复现线索）', 'station', 'improve', 20, '完形填空模块提升关达到 8/10 过关'],
      [4, '完形错题逐空标依据（逻辑/复现/搭配）', 'manual', null, 20, '每道完形错题能说出所依据的上下文线索或搭配'],
      [6, '旧错题与汉译英薄弱句重译', 'manual', null, 20, '本周错题已重做并订正，薄弱句换纸重译合格'],
    ],
  },
  {
    label: 'E5（01-24 英译汉）',
    monday: '2027-01-25',
    hwRef: '课表 E5 hw：英译汉2段约20分钟标漏译；60—80词英文短段15分钟；高频短语15分钟；滚动旧错题',
    slots: [
      [1, '高频短语与固定搭配专项', 'station', 'basic', 20, '词汇模块基础关达到 8/10 过关'],
      [6, '英译汉第 1 段：断句、找主干、定词义', 'manual', null, 20, '第 1 段主干完整、无明显漏译，已标出原漏译处'],
      [6, '英译汉第 2 段：while 对比结构与语序调整', 'manual', null, 20, '第 2 段对比结构译准、语序通顺，要点无遗漏'],
      [5, '60—80 词英文短段精读（长难句切分）', 'station', 'basic', 20, '阅读模块基础关达到 8/10 过关'],
      [6, '翻译专项四选一训练（英译汉与汉译英对照）', 'station', 'improve', 20, '翻译模块提升关达到 8/10 过关'],
      [6, '漏译清单复盘与同难度短段改译', 'manual', null, 15, '本周两段漏译点全部修正，完成一段换题复译'],
    ],
  },
  {
    label: 'E6（01-31 汉译英与写作提纲）',
    monday: '2027-02-01',
    hwRef: '课表 E6 hw：汉译英4句15分钟；写作提纲10分钟；高频词和错题滚动20分钟；policy.holidayEnglish 春节轻量维护',
    slots: [
      [1, '高频词与词汇错题滚动', 'station', 'basic', 20, '词汇模块基础关达到 8/10 过关'],
      [6, '汉译英第 1—2 句（基本句型与时态语态）', 'manual', null, 15, '前 2 句主干、时态语态合格，拼写无误'],
      [6, '汉译英第 3—4 句（主谓一致、连词、固定表达）', 'manual', null, 20, '4 句累计至少 3 句完全合格，不合格句已换纸重写'],
      [7, '写作提纲训练（三段结构、要点与连接词）', 'manual', null, 15, '写出完整三段提纲、每段主题句与至少 3 个连接词'],
      [1, '春节轻量维护：旧词回忆 + 1 句汉译英（顺延对齐）', 'manual', null, 15, '旧词回忆 10 分钟 + 1 句汉译英完成四步法自查（春节轻量维护）'],
      [6, 'E6 错题与高频词周复盘（春节轻量维护）', 'manual', null, 15, '本周汉译英错句与高频词错题已回炉（春节轻量维护）'],
    ],
  },
  {
    label: '春节顺延周（对齐 2/5—2/13 假期顺延与 E7 前维护）',
    monday: '2027-02-08',
    hwRef: '课表 policy.holidayEnglish（2/5—2/13 轻量维护、E7 开头回收）与 policy.homework 顺延对齐：旧词回忆、汉译英短句、旧错题滚动',
    slots: [
      [1, '春节顺延 1/6：旧词与高频搭配回忆', 'manual', null, 15, '旧词与搭配回忆 15 分钟，标出仍生疏的 10 个词'],
      [6, '春节顺延 2/6：汉译英短句 1—2 句', 'manual', null, 15, '完成 1—2 句汉译英并按四步法自查'],
      [2, '春节顺延 3/6：旧语法错题回炉', 'station', 'basic', 15, '语法基石模块基础关达到 8/10 过关（或重练旧错题达标）'],
      [6, '春节顺延 4/6：汉译英固定表达复盘', 'manual', null, 15, '整理并默写 10 个高频固定表达'],
      [7, '春节顺延 5/6：写作连接词与三段框架默想', 'manual', null, 15, '口述三段作文框架并写出 8 个常用连接词'],
      [5, '春节顺延 6/6：轻量阅读与 E6 旧词回收', 'manual', null, 15, '完成一段短阅读并回收本周旧词，衔接 2/21 E7 课堂'],
    ],
  },
  {
    label: 'E7 课前衔接周（2/15—2/20，policy.homework 每周最低任务）',
    monday: '2027-02-15',
    hwRef: '课表 policy.homework：每周词汇/搭配15分钟×5天、20题语法或错题复测、至少1篇计时阅读、两次汉译英与一次英译汉/短写作',
    slots: [
      [1, '高频词与搭配周启动复习', 'station', 'improve', 20, '词汇模块提升关达到 8/10 过关'],
      [2, '20 题语法与错题复测（时态语态/从句）', 'station', 'improve', 20, '语法基石模块提升关达到 8/10 过关'],
      [5, '每周至少 1 篇计时阅读（主旨与观点态度）', 'station', 'basic', 20, '阅读模块基础关达到 8/10 过关'],
      [6, '汉译英 2 句（第 1 次：衔接词与固定表达）', 'manual', null, 15, '2 句按四步法完成，逻辑连接词使用准确'],
      [6, '英译汉 1 段（要点、主干、通顺度自查）', 'manual', null, 20, '1 段英译汉主干完整、语序通顺，漏译已补'],
      [7, '本周错题汇总与 E7 写作素材准备', 'manual', null, 15, '整理本周高频错题与 5 个写作素材句，为 E7 课堂做准备'],
    ],
  },
  {
    label: 'E7（02-21 短文写作与高频词）',
    monday: '2027-02-22',
    hwRef: '课表 E7 hw：120词作文15分钟按要点/结构/语言三栏自查；高频词15分钟×5天；滚动E6错题（后段进入 02-25 冲刺期）',
    slots: [
      [7, 'E7 回收 E6：写作提纲与 120 词作文成文', 'manual', null, 20, '完成三段提纲与 120 词成文，要点齐全'],
      [1, '高频词与写作句型滚动', 'station', 'improve', 20, '词汇模块提升关达到 8/10 过关'],
      [7, '120 词限时作文与三栏自查（要点/结构/语言）', 'manual', null, 20, '120 词三要点齐、结构完整，至少找出并改正 4 处基础错误'],
      [6, '汉译英 2 句与 E6 错题复测（冲刺衔接）', 'manual', null, 20, '2 句汉译英合格，E6 错题无重复错因'],
      [5, '冲刺衔接：阅读错题回炉与定位复测', 'station', 'improve', 20, '阅读模块提升关达到 8/10 过关'],
      [1, '冲刺衔接：高频词与短语总复习', 'manual', null, 20, '高频词表完成一轮自测，薄弱词单独标记'],
    ],
  },
];

function buildEnglishTasksFor(date: string, weekday: number, dayIndex: number): PlanEnglishTask[] {
  // 每天（含周日）1 个英语单点节点：moduleId 1→60 与 60 天一一对应；周日同时保留专业课复盘/补卡缓冲属性
  const node = EN_NODES[dayIndex - 1];
  if (!node) return [];
  // 从课表 E1—E7 hw 与 policy.homework 模板中取当日配套文字建议（选做，不参与硬判缺卡）
  let suggestion = '周日配套建议（选做、不计入缺卡）：复盘本周英语节点错题与未掌握搭配，或补做本周纸面翻译/写作任务。';
  for (const week of ENGLISH_WEEKS) {
    const offset = diffDays(week.monday, date);
    if (offset >= 0 && offset <= 5 && weekday !== 0) {
      const s = week.slots[offset];
      suggestion = `配套周作业建议（选做、不计入硬性缺卡）：${s[1]}（约 ${s[4]} 分钟）— 要求：${s[5]}。来源：${week.hwRef}`;
    }
  }
  return [{
    key: `english:${date}`,
    subject: 'english',
    moduleId: node.id,
    no: `英${String(node.id).padStart(2, '0')}`,
    title: `${String(node.id).padStart(2, '0')} · ${node.title}`,
    source: `学位英语单点节点（所属方法模块 ${node.moduleNo}「${node.moduleTitle}」· 考纲点 ${node.syllabusId} ${node.syllabusName}）· 每日 1 个新节点 1→60`,
    minutes: 18,
    mode: 'station',
    tier: 'all',
    standard: '完成基础/提升/挑战三档（每档 4 题，各答对 3/4）即达标（站内自动判定；每日学习含 1 张单点卡 + 1 道读后小练）',
    suggestion,
  }];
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
export type ProgressLookup = Partial<Record<PlanSubject, Record<number, TierPassFlags>>>;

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

/** 节点是否达到预习要求：preview==='full' 需三档全过；preview==='basic' 只需基础关通过 */
export function isNodeRequirementMet(node: PlanNode, progress: ProgressLookup): boolean {
  const flags = progress[node.subject]?.[node.moduleId];
  if (!flags) return false;
  return node.preview === 'full'
    ? Boolean(flags.basic && flags.improve && flags.challenge)
    : Boolean(flags.basic);
}

/** 英语任务是否达标：站内任务看对应模块档位通过；纸面/口练任务看 englishDone 手动确认（或已随英语分组打卡确认） */
export function isEnglishTaskMet(task: PlanEnglishTask, progress: ProgressLookup, entry?: CheckinEntry): boolean {
  if (entry?.englishDone?.includes(task.key)) return true;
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
  if (!rec) return { cs: false, english: false };
  const explicit = rec.csChecked !== undefined || rec.englishChecked !== undefined;
  if (!explicit) return { cs: true, english: true };
  return {
    cs: day.nodes.length === 0 || Boolean(rec.csChecked),
    english: day.englishTasks.length === 0
      ? (day.kind === 'review' ? Boolean(rec.englishChecked) : true)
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
export function dayStateFor(date: string, today: string, checkins: CheckinMap, progress: ProgressLookup): DayState | null {
  const day = getPlanDay(date);
  if (!day) return null;
  const rec = checkins[date];
  const metCount = day.nodes.filter((n) => isNodeRequirementMet(n, progress)).length;
  const nodeCount = day.nodes.length;
  const allMet = nodeCount === 0 ? true : metCount === nodeCount;
  const englishMetCount = day.englishTasks.filter((t) => isEnglishTaskMet(t, progress, rec)).length;
  const englishCount = day.englishTasks.length;
  const englishAllMet = englishMetCount === englishCount;
  const groups = groupFlagsFor(day, rec);
  const checked = groups.cs && groups.english;
  let status: DayStatus;
  if (checked) status = rec?.makeupFrom ? 'makeup' : 'done';
  else if (day.kind === 'review' && day.englishTasks.length === 0) status = date > today ? 'upcoming' : date === today ? 'today' : 'rest';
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

export function allDayStates(today: string, checkins: CheckinMap, progress: ProgressLookup): DayStateList {
  return PLAN_DAYS.map((d) => dayStateFor(d.date, today, checkins, progress)!).filter(Boolean);
}

/** 某天全日打卡是否允许：两组任务全部达标/确认且尚未完成全日打卡（周日复盘日可直接打卡） */
export function canCheckin(date: string, today: string, checkins: CheckinMap, progress: ProgressLookup): boolean {
  if (date > today) return false;
  const st = dayStateFor(date, today, checkins, progress);
  if (!st || st.checked) return false;
  return (st.day.kind === 'review' && st.day.englishTasks.length === 0) || (st.allMet && st.englishAllMet);
}

export type CheckinGroup = 'cs' | 'english';

/** 分组打卡是否允许：日期不晚于今天、该组尚未打卡，且该组任务全部达标/确认 */
export function canGroupCheckin(group: CheckinGroup, date: string, today: string, checkins: CheckinMap, progress: ProgressLookup): boolean {
  if (date > today) return false;
  const st = dayStateFor(date, today, checkins, progress);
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
): CheckinEntry {
  const day = getPlanDay(date);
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
export function withManualEnglishDone(checkins: CheckinMap, date: string, taskKey: string, done: boolean, at: number = Date.now()): CheckinMap {
  const prev = checkins[date];
  const day = getPlanDay(date);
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
export function missedItems(today: string, checkins: CheckinMap, progress: ProgressLookup): MissedItem[] {
  const out: MissedItem[] = [];
  for (const day of PLAN_DAYS) {
    if (day.date >= today) continue;
    if (day.kind !== 'study' && day.englishTasks.length === 0) continue;
    const st = dayStateFor(day.date, today, checkins, progress);
    if (!st || st.checked) continue;
    const rec = checkins[day.date];
    const csGroupOk = st.csChecked || day.nodes.length === 0;
    const enGroupOk = st.englishChecked || day.englishTasks.length === 0;
    const csBad = day.nodes.filter((n) => !isNodeRequirementMet(n, progress));
    const unmetNodes = !csGroupOk ? unionNodes(day.nodes, csBad) : csBad;
    const csUnconfirmedOnly = csBad.length === 0 && !csGroupOk;
    const enBad = day.englishTasks.filter((t) => !isEnglishTaskMet(t, progress, rec));
    const pendingEnglish = !enGroupOk ? unionEnglish(day.englishTasks, enBad) : enBad;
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
export function missedKnowledgeSummary(today: string, checkins: CheckinMap, progress: ProgressLookup): {
  totalItems: number;
  csCount: number;
  englishCount: number;
  csTitles: string[];
  englishTitles: string[];
  previewTitles: string[];
} {
  const missed = missedItems(today, checkins, progress);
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
export function weekendMakeupList(today: string, checkins: CheckinMap, progress: ProgressLookup): WeekendMakeup {
  const items = missedItems(today, checkins, progress);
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
  completedNodes: number;
  /** 实际完成 − 计划应完成（正数超前、负数落后） */
  delta: number;
  /** 英语任务计划数（截至今天）与完成数 */
  plannedEnglish: number;
  completedEnglish: number;
  totalEnglishPlanned: number;
  englishDelta: number;
  missedDays: number;
  pendingMakeupNodes: number;
  pendingMakeupEnglish: number;
  pendingMakeupItems: number;
  pendingMakeupMinutes: number;
};

/** 第 X/60 天：专业课节点与英语任务分别统计计划完成与实际完成 */
export function planProgress(today: string, checkins: CheckinMap, progress: ProgressLookup): PlanProgress {
  const dayNumber = planDayNumber(today);
  const plannedNodes = PLAN_DAYS.filter((d) => d.date <= today).reduce((s, d) => s + d.nodes.length, 0);
  const completedNodes = PLAN_NODES.filter((n) => isNodeRequirementMet(n, progress)).length;
  const allEnglish = PLAN_DAYS.flatMap((d) => d.englishTasks);
  const plannedEnglish = PLAN_DAYS.filter((d) => d.date <= today).reduce((s, d) => s + d.englishTasks.length, 0);
  const completedEnglish = allEnglish.filter((t) => {
    const rec = checkins[t.key.slice('english:'.length)];
    return isEnglishTaskMet(t, progress, rec);
  }).length;
  const missed = missedItems(today, checkins, progress);
  const pendingMakeupNodes = missed.reduce((s, it) => s + it.unmetNodes.length, 0);
  const pendingMakeupEnglish = missed.reduce((s, it) => s + it.pendingEnglish.length, 0);
  return {
    dayNumber,
    plannedNodes,
    completedNodes,
    delta: completedNodes - plannedNodes,
    plannedEnglish,
    completedEnglish,
    totalEnglishPlanned: allEnglish.length,
    englishDelta: completedEnglish - plannedEnglish,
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
export function makeFullCheckinEntry(date: string, today: string, checkins: CheckinMap, progress: ProgressLookup, at: number = Date.now()): CheckinEntry {
  const day = getPlanDay(date);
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
