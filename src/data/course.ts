import { MODULE_QUESTIONS, MOCK_IDS } from './question-bank';
import { mergeSyllabusSupplements } from './syllabus-supplements';
import type { Question, TierId } from './types';

export type { Question, TierId } from './types';

export type PreviewMode = 'full' | 'basic';

export type Module = {
  id: number;
  no: string;
  title: string;
  sub: string;
  minutes: string;
  source: string;
  content: string;
  tip: string;
  mini: Question;
  levels: Record<TierId, Question[]>;
  preview: PreviewMode;
  /** 阶梯解锁（学位英语 60 个单点节点）：需前一节点三档全部过关，本节点的三档才解锁 */
  gatePrev?: boolean;
};

export const TIER_ORDER: TierId[] = ['basic', 'improve', 'challenge'];

export const LEVELS: Record<TierId, { id: TierId; name: string; subtitle: string; desc: string; pass: number }> = {
  basic: {
    id: 'basic',
    name: '基础关',
    subtitle: '概念与识记',
    desc: '先把本知识点的核心概念、分类和公式认准，答完立即看解析；按本档题量的 80% 过关。',
    pass: 8,
  },
  improve: {
    id: 'improve',
    name: '提升关',
    subtitle: '专项过渡',
    desc: '以牛客网专项练习为主（缺口处用本节点知识卡过渡题、考纲补齐题补齐并如实标注来源），以概念辨析、简单计算和单点应用为主，衔接基础关与真题挑战关；按本档题量的 80% 过关。',
    pass: 8,
  },
  challenge: {
    id: 'challenge',
    name: '挑战关',
    subtitle: '真题与综合应用',
    desc: '以 408、04735 历年考试选择题真题及牛客网真题·难题为主；新并入考纲点配本节点知识卡综合应用题并如实标注来源，按本档题量的 80% 过关。',
    pass: 8,
  },
};

/**
 * 每档过关线（向上取整）：
 * - 三科专业课（每档 10—11 题）沿用原 80%：10 题需答对 8 题、11 题需答对 9 题，与原行为完全一致；
 * - 学位英语 60 个单点节点每档 4 题小练：按约 3/4 取 3 题（4 × 0.8 = 3.2 会变 4 题全对，因此 4 题档单独用 75%）。
 */
export function passLine(total: number): number {
  if (total <= 4) return Math.max(1, Math.ceil(total * 0.75));
  return Math.max(1, Math.ceil(total * 0.8));
}

export const MODULES: Module[] = [
  {
    id: 1, no: '01', title: 'W1 · 网络基础与物理层', preview: 'basic', sub: '定义、组成、协议与物理层传输介质', minutes: '5 分钟', source: '教材第1章1.2、1.3节；第2章2.1、2.2节',
    content: `
      <h3>先抓住三个关键词</h3>
      <p>计算机网络：多台具有独立功能的计算机，通过通信设备和线路连接，在协议控制下实现资源共享和信息传递。</p>
      <ul>
        <li><b>独立计算机</b>：每台计算机都有自己的处理能力，不是一台主机的多个终端。</li>
        <li><b>通信设备和线路</b>：网卡、交换机、路由器、光纤或双绞线等，负责把数据送过去。</li>
        <li><b>协议</b>：通信双方共同遵守的规则，没有协议就无法交换信息。</li>
      </ul>
      <h3>逻辑组成</h3>
      <p><b>通信子网</b>负责数据传输与交换；<b>资源子网</b>负责数据处理、资源共享。</p>
      <h3>协议三要素</h3>
      <table><thead><tr><th>要素</th><th>回答的问题</th><th>例子</th></tr></thead><tbody>
        <tr><td><b>语义</b></td><td>交流什么</td><td>报文里的字段表示请求还是响应</td></tr>
        <tr><td><b>语法</b></td><td>如何交流</td><td>数据的格式、编码和排列方式</td></tr>
        <tr><td><b>时序</b></td><td>何时交流</td><td>先发什么、后发什么，速度如何匹配</td></tr>
      </tbody></table>
      <details class="think"><summary>想一想：为什么“能上网”不等于“网络”的定义？</summary><p>“能上网”只是现象。定义强调多台独立计算机、通信设备和线路、协议三个要素；网页和浏览器只是网络之上的应用，不是网络的完整定义。</p></details>`,
    tip: '看到“协议”先想三问：交流什么（语义）？怎么交流（语法）？什么时候交流（时序）？',
    mini: { id: 'm1', topic: 'W1 · 网络基础与物理层', q: 'TCP/IP 协议是 Internet 中计算机之间通信所必须共同遵循的一种（ ）。', options: ['信息资源', '通信规定', '软件', '硬件'], answer: 1, source: '牛客博客《计算机网络试题库》1.77', explain: 'TCP/IP 是通信双方共同遵守的协议集合，属于通信规定，不是软件或硬件。' },
    levels: MODULE_QUESTIONS[1],
  },
  {
    id: 2, no: '02', title: 'W1 · 网络分类、拓扑与数据链路层', preview: 'basic', sub: 'LAN/MAN/WAN、拓扑、成帧、以太网、VLAN 与无线局域网', minutes: '8 分钟', source: '教材第1章1.2.2.1节、1.4节；第3章；第8章',
    content: `
      <h3>按覆盖范围分类</h3>
      <table><thead><tr><th>类型</th><th>覆盖范围</th><th>典型场景</th></tr></thead><tbody>
        <tr><td><b>LAN 局域网</b></td><td>10—1000 m</td><td>教室、校园、家庭</td></tr>
        <tr><td><b>MAN 城域网</b></td><td>5—10 km</td><td>城市政务网、城市宽带</td></tr>
        <tr><td><b>WAN 广域网</b></td><td>100 km 以上</td><td>跨省或国家骨干网</td></tr>
      </tbody></table>
      <p>按覆盖范围从小到大：<b>LAN &lt; MAN &lt; WAN</b>；从大到小反之。</p>
      <h3>常见拓扑结构</h3>
      <div class="topo-grid">
        <div class="topo"><b>总线型</b><span>一根总线共享，常用 CSMA/CD；总线故障影响范围大。</span></div>
        <div class="topo"><b>星型</b><span>中心节点连接各站；单条支路故障影响小，中心节点故障影响全网。</span></div>
        <div class="topo"><b>环型</b><span>闭合环路；单节点故障可能中断环路。</span></div>
        <div class="topo"><b>树型</b><span>星型的扩展，分层管理、便于扩展。</span></div>
      </div>
      <div class="note-box">易错：星型拓扑中“支路故障”和“中心节点故障”不是一回事。题目问中心节点，就要选“影响全网”。</div>
      <details class="think"><summary>想一想：为什么网络不能按“接入计算机多少”分类？</summary><p>网络的分类标准可以按覆盖范围、拓扑、传输介质等；“接入计算机多少”不是教材的划分依据。按覆盖范围分为 LAN、MAN、WAN 是本章重点。</p></details>`,
    tip: '先记覆盖范围排序，再用“中心节点/单条支路”区分星型故障；看到闭合环路就想到环型。',
    mini: { id: 'm2', topic: 'W1 · 网络分类、拓扑与数据链路层', q: '一座大楼内的一个计算机网络系统，属于（ ）。', options: ['PAN', 'LAN', 'MAN', 'WAN'], answer: 1, source: '牛客博客《计算机网络试题库》1.39', explain: '一栋楼、校园等范围通常属于局域网（LAN）。' },
    levels: MODULE_QUESTIONS[2],
  },
  {
    id: 3, no: '03', title: 'W1 · 性能计算与网络层路由', preview: 'basic', sub: '带宽时延、IPv4、子网、ARP/ICMP 与路由协议', minutes: '12 分钟', source: '教材第1章1.5节；第4章',
    content: `
      <h3>带宽与传输速率</h3>
      <p><b>带宽</b>（数字信道）表示每秒能传输的二进制位数，单位 bit/s 或 bps。<b>100 Mbps</b> 表示每秒传输 100×10⁶ bit，不是 100 MB。</p>
      <div class="formula">1 B = 8 bit（1 字节 = 8 比特）</div>
      <h3>两个时延公式</h3>
      <div class="formula">发送时延 = 数据量 ÷ 发送速率</div>
      <div class="formula">传播时延 = 信道长度 ÷ 传播速度</div>
      <p>总时延约为发送时延、传播时延和处理时延之和；做题时要看清题目给的是“发送时延”还是“总时延”。</p>
      <h3>例题：100 Mbps 发送 20 MB</h3>
      <ol><li>先把字节换成比特：20 MB = 20 × 8 Mbit = 160 Mbit；</li><li>再除以发送速率：160 ÷ 100 = 1.6 s。</li></ol>
      <div class="note-box">高频错法：直接用 20 ÷ 100 = 0.2 s，忘记 MB 与 Mbit 的 8 倍换算。先换单位，再代公式。</div>
      <details class="think"><summary>想一想：发送时延和传播时延，哪个和“距离”直接相关？</summary><p>传播时延 = 信道长度 ÷ 传播速度，和距离直接相关；发送时延 = 数据量 ÷ 发送速率，和文件大小、带宽有关。</p></details>`,
    tip: '计算题固定两步：MB → Mbit（乘 8），再用“数据量 ÷ 速率”。单位写全，别把 MB 当 Mbit。',
    mini: { id: 'm3', topic: 'W1 · 性能计算与网络层路由', q: '传播时延的计算公式是（ ）。', options: ['数据量 ÷ 发送速率', '信道长度 ÷ 传播速度', '数据量 × 发送速率', '信道长度 × 传播速度'], answer: 1, source: '教材第1章1.5.2节', explain: '传播时延 = 信道长度 ÷ 传播速度；发送时延 = 数据量 ÷ 发送速率。' },
    levels: MODULE_QUESTIONS[3],
  },
  {
    id: 4, no: '04', title: 'W1 · OSI/TCP-IP 与传输层', preview: 'basic', sub: 'OSI/TCP-IP、端口复用、TCP 三次握手/四次挥手/拥塞控制与 UDP', minutes: '10 分钟', source: '教材第3章3.1、3.3、3.4节；第5章',
    content: `
      <h3>OSI 七层（从下到上）</h3>
      <div class="osi">
        <div class="osi-row app"><span class="lvl">7</span><span class="name">应用层</span><span class="fn">面向应用，提供网络服务（HTTP、DNS 等）</span></div>
        <div class="osi-row app"><span class="lvl">6</span><span class="name">表示层</span><span class="fn">数据格式转换、加密解密、压缩</span></div>
        <div class="osi-row app"><span class="lvl">5</span><span class="name">会话层</span><span class="fn">建立、管理和终止会话</span></div>
        <div class="osi-row"><span class="lvl">4</span><span class="name">传输层</span><span class="fn">端到端传输；TCP/UDP 在这一层</span></div>
        <div class="osi-row net"><span class="lvl">3</span><span class="name">网络层</span><span class="fn">寻址与路由选择；IP、ICMP 在这一层</span></div>
        <div class="osi-row"><span class="lvl">2</span><span class="name">数据链路层</span><span class="fn">成帧、相邻节点传输；交换机、MAC 在这一层</span></div>
        <div class="osi-row"><span class="lvl">1</span><span class="name">物理层</span><span class="fn">比特流传输；集线器、中继器在这一层</span></div>
      </div>
      <p><b>口诀：物数网传会表应</b>（从下到上：物理、数据链路、网络、传输、会话、表示、应用）。</p>
      <h3>TCP/IP 四层与 OSI 对应</h3>
      <table><thead><tr><th>TCP/IP 四层</th><th>对应 OSI</th></tr></thead><tbody>
        <tr><td><b>应用层</b></td><td>会话层 + 表示层 + 应用层</td></tr>
        <tr><td><b>传输层</b></td><td>传输层</td></tr>
        <tr><td><b>网际层</b></td><td>网络层</td></tr>
        <tr><td><b>网络接口层</b></td><td>物理层 + 数据链路层</td></tr>
      </tbody></table>
      <details class="think"><summary>想一想：TCP/IP 的网络接口层为什么对应 OSI 的两层？</summary><p>TCP/IP 把 OSI 的物理层和数据链路层合并为网络接口层，所以它对应的是“物理层 + 数据链路层”，不是只对应物理层。</p></details>`,
    tip: '先背“物数网传会表应”，再记 TCP/IP 的合并关系：上面三层并应用，下面两层并接口。',
    mini: { id: 'm4', topic: 'W1 · OSI/TCP-IP 与传输层', q: '中继器处于 OSI 的（ ）。', options: ['物理层', '数据链路层', '网络层', '高层'], answer: 0, source: '牛客博客《计算机网络试题库》1.41', explain: '中继器在物理层对信号进行再生和放大。' },
    levels: MODULE_QUESTIONS[4],
  },
  {
    id: 5, no: '05', title: 'W1 · 封装、应用层、安全与排障', preview: 'basic', sub: '封装归层、DNS/HTTP/邮件、网络安全与故障排查', minutes: '10 分钟', source: '教材第3章3.1、3.3、3.4节；第6章；第7章；第9章',
    content: `
      <h3>封装顺序</h3>
      <div class="flow"><span>报文</span><i>→</i><span>报文段</span><i>→</i><span>分组</span><i>→</i><span>帧</span><i>→</i><span>比特</span></div>
      <p>发送时逐层加首部（数据链路层还加帧尾）；接收时逐层去掉首部，交给上层。</p>
      <h3>归层三步</h3>
      <ul>
        <li><b>看对象</b>：是协议、设备、地址，还是数据单位？</li>
        <li><b>找职责</b>：传比特、成帧、寻址选路、端到端，还是面向应用？</li>
        <li><b>落到层</b>：先落 OSI，再映射到 TCP/IP 四层。</li>
      </ul>
      <h3>常见对象归层</h3>
      <table><thead><tr><th>对象</th><th>所在层</th><th>一句话理由</th></tr></thead><tbody>
        <tr><td>集线器、中继器</td><td>物理层</td><td>只对比特信号做再生、放大</td></tr>
        <tr><td>交换机、网桥</td><td>数据链路层</td><td>按 MAC 地址转发帧</td></tr>
        <tr><td>路由器</td><td>网络层</td><td>按 IP 地址选路、转发分组</td></tr>
        <tr><td>TCP / UDP</td><td>传输层</td><td>端到端传输</td></tr>
        <tr><td>DNS、HTTP</td><td>应用层</td><td>直接为应用服务</td></tr>
      </tbody></table>
      <div class="note-box">常见错法：把交换机说成网络层设备。交换机主要看 MAC 地址（数据链路层）；按 IP 地址选路的是路由器。</div>
      <details class="think"><summary>想一想：为什么“物理层不参与数据封装”？</summary><p>物理层只把比特流送到传输介质上，不添加协议首部；封装首部发生在数据链路层、网络层、传输层等上层。</p></details>`,
    tip: '做题先问“它看什么地址/负责什么”：看比特是物理层，看 MAC 是数据链路层，看 IP 是网络层。',
    mini: { id: 'm5', topic: 'W1 · 封装、应用层、安全与排障', q: '数据链路层封装得到的数据单位是（ ）。', options: ['比特', '帧', '分组', '报文段'], answer: 1, source: '教材第3章3.3节', explain: '数据链路层把比特流组织成帧，在相邻节点间传输；网络层是分组，传输层是报文段。' },
    levels: MODULE_QUESTIONS[5],
  },
];

mergeSyllabusSupplements('network', MODULES);

export const ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of MODULES) {
  for (const tier of TIER_ORDER) {
    for (const q of mod.levels[tier]) ALL_QUESTIONS[q.id] = q;
  }
  ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

export const MOCK = {
  id: 'mock',
  name: '限时模考',
  pass: 16,
  minutes: 20,
  questions: MOCK_IDS.map((id) => ALL_QUESTIONS[id]),
};

export type ModuleId = number;
export type QuestionRef = Question;
