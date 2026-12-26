import { MODULE_QUESTIONS } from './question-bank';
import { buildMockQuestions } from './mock-build';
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
  /** 英语 60 单点源数据标记，前置关系以 prereq 为准 */
  gatePrev?: boolean;
  /** 本科目内前置知识点 moduleId 列表；undefined 或空数组表示无前置依赖 */
  prereq?: number[];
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

/** 每档过关线：4 题小练答对 3 题过关（75%），10 题及以上按 80% 向上取整（10 题答对 8 题）。 */
export function passLine(total: number): number {
  if (total <= 4) return Math.max(1, Math.ceil(total * 0.75));
  return Math.max(1, Math.ceil(total * 0.8));
}

export const MODULES: Module[] = [
  {
    id: 1, no: '01', title: '网络概念与协议', preview: 'full', sub: '定义、组成、功能与协议三要素', minutes: '3 分钟', source: '教材第1章1.2节（1.2.1 定义、1.2.4 组成）、1.3.1节（功能）；第3章3.1.2.1节（协议）',
    content: `
      <h3>先打个比方</h3>
      <p>把计算机网络想成“几个人用对讲机聊天”：每个人都能自己说话（<b>独立的计算机</b>），中间要有对讲机和信号（<b>通信设备和线路</b>），还要约好“谁先说、说什么、怎么回”（<b>协议</b>）。三样缺一不可，所以“能上网、能打开网页”不等于网络的定义。</p>
      <h3>网络由什么组成</h3>
      <p>从逻辑上看，网络 = <b>通信子网</b> + <b>资源子网</b> + <b>通信协议</b>：</p>
      <ul>
        <li><b>通信子网</b>：负责“把数据送到地方”，由网络节点（交换机、路由器等）和通信链路组成。</li>
        <li><b>资源子网</b>：负责“处理和共享”，包括主机、终端、共享外设（如打印机）以及软件和数据。</li>
      </ul>
      <p>网络能做的事就两类：<b>数据通信</b> + <b>资源共享</b>（共享硬件、软件、数据）。</p>
      <h3>协议三要素：语义、语法、时序</h3>
      <table><thead><tr><th>要素</th><th>大白话</th><th>例子</th></tr></thead><tbody>
        <tr><td><b>语义</b></td><td>“说的事是什么”</td><td>这条消息是请求还是响应</td></tr>
        <tr><td><b>语法</b></td><td>“话怎么排格式”</td><td>数据怎么编码、字段怎么排</td></tr>
        <tr><td><b>时序</b></td><td>“先后顺序和快慢”</td><td>先发哪句、后发哪句，双方速度怎么配</td></tr>
      </tbody></table>
      <div class="note-box">协议既不是软件也不是硬件，而是双方共同遵守的<b>规则</b>；联网也不要求所有电脑装同一个操作系统。</div>
      `,
    tip: '判断网络定义先找三样：独立电脑、连线和设备、协议；记住协议三问：说什么（语义）、怎么说（语法）、什么时候说（时序）。',
    mini: { id: 'm1', topic: '网络概念与协议', q: 'TCP/IP 协议是 Internet 中计算机之间通信所必须共同遵循的一种（ ）。', options: ['信息资源', '通信规定', '软件', '硬件'], answer: 1, source: '牛客博客《计算机网络试题库》1.77', explain: 'TCP/IP 是通信双方共同遵守的协议集合，属于通信规定，不是软件或硬件。' },
    levels: MODULE_QUESTIONS[1],
  },
  {
    id: 2, no: '02', title: '网络分类与拓扑', preview: 'basic', sub: 'LAN / MAN / WAN、其他分类与四种常见拓扑', minutes: '3 分钟', source: '教材第1章1.2.2节（按覆盖范围、传输介质、传输技术、使用对象分类）、1.4节',
    content: `
      <h3>按覆盖范围分：从小到大</h3>
      <p>按“能覆盖多大地方”从小到大排：<b>局域网 LAN &lt; 城域网 MAN &lt; 广域网 WAN</b>（反过来就是从大到小）。</p>
      <table><thead><tr><th>类型</th><th>大概范围</th><th>生活里像什么</th></tr></thead><tbody>
        <tr><td><b>LAN 局域网</b></td><td>10—1000 m</td><td>一间教室、一栋楼、一个校园</td></tr>
        <tr><td><b>MAN 城域网</b></td><td>5—10 km</td><td>一座城市（城市政务网、城市宽带）</td></tr>
        <tr><td><b>WAN 广域网</b></td><td>100 km 以上</td><td>跨省、跨国家的骨干网</td></tr>
      </tbody></table>
      <h3>其他分类：按介质、技术、使用对象</h3>
      <ul>
        <li><b>按传输介质</b>：<b>有线网</b>（网线、光纤）、<b>无线网</b>（无线电波）。</li>
        <li><b>按传输技术</b>：<b>广播式网络</b>（大家共用一条“大喇叭”信道）、<b>点到点式网络</b>（每条线路只连一对机器）。</li>
        <li><b>按使用对象</b>：<b>公用网</b>（面向全社会提供服务）、<b>专用网</b>（只给单位自己用）。</li>
      </ul>
      <h3>四种常见拓扑：看线怎么连</h3>
      <div class="topo-grid">
        <div class="topo">
          <svg viewBox="0 0 64 40" aria-hidden="true"><line x1="5" y1="22" x2="59" y2="22" stroke="#2c6e7a" stroke-width="2.4"/><line x1="5" y1="17" x2="5" y2="27" stroke="#2c6e7a" stroke-width="2.4"/><line x1="59" y1="17" x2="59" y2="27" stroke="#2c6e7a" stroke-width="2.4"/><line x1="16" y1="22" x2="16" y2="12" stroke="#2c6e7a" stroke-width="1.8"/><circle cx="16" cy="9" r="3.5" fill="#e58a4a"/><line x1="32" y1="22" x2="32" y2="31" stroke="#2c6e7a" stroke-width="1.8"/><circle cx="32" cy="34" r="3.5" fill="#e58a4a"/><line x1="48" y1="22" x2="48" y2="12" stroke="#2c6e7a" stroke-width="1.8"/><circle cx="48" cy="9" r="3.5" fill="#e58a4a"/></svg>
          <div><b>总线型</b><span>所有站点共用一根总线（早期以太网用 CSMA/CD）；总线故障影响大。</span></div>
        </div>
        <div class="topo">
          <svg viewBox="0 0 64 40" aria-hidden="true"><line x1="32" y1="20" x2="10" y2="8" stroke="#2c6e7a" stroke-width="1.8"/><line x1="32" y1="20" x2="54" y2="8" stroke="#2c6e7a" stroke-width="1.8"/><line x1="32" y1="20" x2="8" y2="32" stroke="#2c6e7a" stroke-width="1.8"/><line x1="32" y1="20" x2="56" y2="32" stroke="#2c6e7a" stroke-width="1.8"/><line x1="32" y1="20" x2="32" y2="35" stroke="#2c6e7a" stroke-width="1.8"/><rect x="25" y="14" width="14" height="12" rx="3" fill="#2c6e7a"/><circle cx="10" cy="8" r="3.5" fill="#e58a4a"/><circle cx="54" cy="8" r="3.5" fill="#e58a4a"/><circle cx="8" cy="32" r="3.5" fill="#e58a4a"/><circle cx="56" cy="32" r="3.5" fill="#e58a4a"/><circle cx="32" cy="35" r="3.5" fill="#e58a4a"/></svg>
          <div><b>星型</b><span>所有站点连到中心节点；坏支路只影响一台，坏中心全网断。</span></div>
        </div>
        <div class="topo">
          <svg viewBox="0 0 64 40" aria-hidden="true"><circle cx="32" cy="20" r="12" fill="none" stroke="#2c6e7a" stroke-width="2.2"/><circle cx="32" cy="8" r="3.3" fill="#e58a4a"/><circle cx="42.4" cy="14" r="3.3" fill="#e58a4a"/><circle cx="42.4" cy="26" r="3.3" fill="#e58a4a"/><circle cx="32" cy="32" r="3.3" fill="#e58a4a"/><circle cx="21.6" cy="26" r="3.3" fill="#e58a4a"/><circle cx="21.6" cy="14" r="3.3" fill="#e58a4a"/></svg>
          <div><b>环型</b><span>站点首尾连成一个环；单节点故障可能断环。</span></div>
        </div>
        <div class="topo">
          <svg viewBox="0 0 64 40" aria-hidden="true"><line x1="32" y1="10" x2="18" y2="20" stroke="#2c6e7a" stroke-width="1.8"/><line x1="32" y1="10" x2="46" y2="20" stroke="#2c6e7a" stroke-width="1.8"/><line x1="18" y1="23" x2="10" y2="33" stroke="#2c6e7a" stroke-width="1.8"/><line x1="18" y1="23" x2="26" y2="33" stroke="#2c6e7a" stroke-width="1.8"/><line x1="46" y1="23" x2="38" y2="33" stroke="#2c6e7a" stroke-width="1.8"/><line x1="46" y1="23" x2="54" y2="33" stroke="#2c6e7a" stroke-width="1.8"/><circle cx="32" cy="7" r="4" fill="#2c6e7a"/><circle cx="18" cy="20" r="3.5" fill="#e58a4a"/><circle cx="46" cy="20" r="3.5" fill="#e58a4a"/><circle cx="10" cy="34" r="3.2" fill="#e58a4a"/><circle cx="26" cy="34" r="3.2" fill="#e58a4a"/><circle cx="38" cy="34" r="3.2" fill="#e58a4a"/><circle cx="54" cy="34" r="3.2" fill="#e58a4a"/></svg>
          <div><b>树型</b><span>星型的扩展，分层管理、便于扩展。</span></div>
        </div>
      </div>
      <div class="note-box">星型“中心节点故障”影响全网，“单条支路故障”只影响该支路；教材也不按“接入计算机多少”分类。</div>
      `,
    tip: '先记 LAN < MAN < WAN；再看拓扑像什么：星型像插线板，坏中心全网瘫，坏一条支路只伤一台。',
    mini: { id: 'm2', topic: '网络分类与拓扑', q: '一座大楼内的一个计算机网络系统，属于（ ）。', options: ['PAN', 'LAN', 'MAN', 'WAN'], answer: 1, source: '牛客博客《计算机网络试题库》1.39', explain: '一栋楼、校园等范围通常属于局域网（LAN）。' },
    levels: MODULE_QUESTIONS[2],
  },
  {
    id: 3, no: '03', title: '性能指标与计算', preview: 'basic', sub: '带宽、发送时延、传播时延', minutes: '4 分钟', source: '教材第1章1.5.1—1.5.3节',
    content: `
      <h3>先分清“带宽”和“文件大小”</h3>
      <p><b>带宽（发送速率）</b>是每秒能发多少个二进制位，单位 bit/s（也叫 bps）。<b>100 Mbps</b> = 每秒发 100×10⁶ bit，不是每秒 100 MB。</p>
      <div class="formula">1 B（字节）= 8 bit（比特）　｜　1 Mbps = 10⁶ bit/s　｜　1 s = 1000 ms</div>
      <h3>两个时延：一个像“装车”，一个像“路上跑”</h3>
      <p><b>发送时延</b>：把数据“推上线”要多久，像把货物装上车。<br>公式：发送时延 = 数据量 ÷ 发送速率（文件越大、网速越慢，越久）。</p>
      <div class="formula">发送时延 = 数据量 ÷ 发送速率</div>
      <p><b>传播时延</b>：信号在线上“跑过去”要多久，像货车在路上开。<br>公式：传播时延 = 信道长度 ÷ 传播速度（只看距离和信号速度，和带宽无关）。</p>
      <div class="formula">传播时延 = 信道长度 ÷ 传播速度</div>
      <p>总时延 ≈ 发送时延 + 传播时延 + 处理时延。题目问“总时延”就相加；只问某一种时，别把别的也加进去。</p>
      <h3>例题：100 Mbps 发 20 MB 要多久？</h3>
      <ol><li>先统一单位：20 MB = 20 × 8 Mbit = 160 Mbit；</li><li>再算发送时延：160 Mbit ÷ 100 Mbps = 1.6 s。</li></ol>
      <div class="note-box">高频错法：直接列 20 ÷ 100 = 0.2 s（把 MB 当成了 Mbit，漏乘 8）。固定三步：<b>先换单位 → 再代公式 → 写清单位</b>。</div>
      `,
    tip: '做题两步走：MB 先乘 8 变 Mbit，再除以 Mbps；发送时延看“文件和网速”，传播时延只看“距离”。',
    mini: { id: 'm3', topic: '性能指标与计算', q: '传播时延的计算公式是（ ）。', options: ['数据量 ÷ 发送速率', '信道长度 ÷ 传播速度', '数据量 × 发送速率', '信道长度 × 传播速度'], answer: 1, source: '教材第1章1.5.2节', explain: '传播时延 = 信道长度 ÷ 传播速度；发送时延 = 数据量 ÷ 发送速率。' },
    levels: MODULE_QUESTIONS[3],
  },
  {
    id: 4, no: '04', title: 'OSI 七层与 TCP/IP 四层', preview: 'full', sub: '层名、顺序、职责与对应关系', minutes: '4 分钟', source: '教材第3章3.1.1、3.1.3节（体系结构）、3.2.3节、3.3节、3.4节',
    content: `
      <h3>OSI 七层（从下到上）</h3>
      <div class="osi">
        <div class="osi-row app"><span class="lvl">7</span><span class="name">应用层</span><span class="fn">直接给软件用（HTTP、DNS 等）</span></div>
        <div class="osi-row app"><span class="lvl">6</span><span class="name">表示层</span><span class="fn">像翻译官：转格式、加解密、压缩</span></div>
        <div class="osi-row app"><span class="lvl">5</span><span class="name">会话层</span><span class="fn">开会、管会、散会：建立/管理/结束会话</span></div>
        <div class="osi-row"><span class="lvl">4</span><span class="name">传输层</span><span class="fn">把数据端到端交给应用进程（TCP/UDP）</span></div>
        <div class="osi-row net"><span class="lvl">3</span><span class="name">网络层</span><span class="fn">看 IP 找路、转发分组（IP、ICMP）</span></div>
        <div class="osi-row"><span class="lvl">2</span><span class="name">数据链路层</span><span class="fn">相邻节点间传帧、认 MAC（交换机）</span></div>
        <div class="osi-row"><span class="lvl">1</span><span class="name">物理层</span><span class="fn">只传比特流（集线器、中继器）</span></div>
      </div>
      <p><b>口诀：物数网传会表应</b>；物理层四特性：<b>机械</b>（接口）、<b>电气</b>（电平）、<b>功能</b>（引脚）、<b>规程</b>（顺序）。</p>
      <h3>TCP/IP 四层与 OSI 对应</h3>
      <div class="fig stack-map" role="img" aria-label="OSI 七层与 TCP/IP 四层对应图">
        <svg viewBox="0 0 520 110">
          <title>OSI 七层与 TCP/IP 四层对应图</title>
          <g font-family="sans-serif" font-size="10.2" fill="#17324d">
            <rect x="4" y="1" width="206" height="13" rx="3" fill="#f7f5fb" stroke="#d6cfe4"/><text x="12" y="10.7">7  应用层</text>
            <rect x="4" y="16.5" width="206" height="13" rx="3" fill="#f7f5fb" stroke="#d6cfe4"/><text x="12" y="26.2">6  表示层</text>
            <rect x="4" y="32" width="206" height="13" rx="3" fill="#f7f5fb" stroke="#d6cfe4"/><text x="12" y="41.7">5  会话层</text>
            <rect x="4" y="47.5" width="206" height="13" rx="3" fill="#fbfdfc" stroke="#d9e5e2"/><text x="12" y="57.2">4  传输层</text>
            <rect x="4" y="63" width="206" height="13" rx="3" fill="#f2f8f7" stroke="#cfe0dc"/><text x="12" y="72.7">3  网络层</text>
            <rect x="4" y="78.5" width="206" height="13" rx="3" fill="#fbfdfc" stroke="#d9e5e2"/><text x="12" y="88.2">2  数据链路层</text>
            <rect x="4" y="94" width="206" height="13" rx="3" fill="#fbfdfc" stroke="#d9e5e2"/><text x="12" y="103.7">1  物理层</text>

            <path d="M214 7.5 L270 7.5 L270 38.5 L214 38.5" fill="none" stroke="#c47a47" stroke-width="1.5"/>
            <path d="M270 23 L310 23" fill="none" stroke="#c47a47" stroke-width="1.5"/>
            <path d="M214 54 L310 54" fill="none" stroke="#2c6e7a" stroke-width="1.5"/>
            <path d="M214 69.5 L310 69.5" fill="none" stroke="#2c6e7a" stroke-width="1.5"/>
            <path d="M214 85 L270 85 L270 100.5 L214 100.5" fill="none" stroke="#c47a47" stroke-width="1.5"/>
            <path d="M270 92.75 L310 92.75" fill="none" stroke="#c47a47" stroke-width="1.5"/>

            <rect x="310" y="1" width="204" height="44" rx="4" fill="#f7f5fb" stroke="#b9a8d6"/>
            <text x="320" y="19">应用层</text><text x="320" y="34" font-size="9">会话层 + 表示层 + 应用层</text>
            <rect x="310" y="47.5" width="204" height="13" rx="4" fill="#fbfdfc" stroke="#cfe0dc"/>
            <text x="320" y="57.2">传输层</text>
            <rect x="310" y="63" width="204" height="13" rx="4" fill="#f2f8f7" stroke="#b8d6ce"/>
            <text x="320" y="72.7">网际层</text>
            <rect x="310" y="78.5" width="204" height="28.5" rx="4" fill="#fbfdfc" stroke="#cfe0dc"/>
            <text x="320" y="90">网络接口层</text><text x="320" y="102" font-size="9">物理层 + 数据链路层</text>
          </g>
        </svg>
      </div>
      <p><b>网络体系结构</b>=层次+各层协议+层间接口/服务，只管做什么、不管内部实现；分层为拆小复杂问题，<b>层次不是越多越好</b>。</p>
      `,
    tip: '先背物数网传会表应；上三层并应用、下两层并接口；体系结构=层次+协议+层间接口。',
    mini: { id: 'm4', topic: 'OSI 七层与 TCP/IP 四层', q: '中继器处于 OSI 的（ ）。', options: ['物理层', '数据链路层', '网络层', '高层'], answer: 0, source: '牛客博客《计算机网络试题库》1.41', explain: '中继器在物理层对信号进行再生和放大。' },
    levels: MODULE_QUESTIONS[4],
  },
  {
    id: 5, no: '05', title: '封装与设备归层', preview: 'basic', sub: '封装顺序、设备归层三步', minutes: '3 分钟', source: '教材第3章3.3节、3.4节；牛客题库设备题',
    content: `
      <h3>封装：发快递前一层层套袋子</h3>
      <div class="fig encap-fig" role="img" aria-label="封装示意：报文、报文段、分组、帧逐层增加首部">
        <svg viewBox="0 0 520 42">
          <title>封装示意：报文、报文段、分组、帧逐层增加首部</title>
          <g font-family="sans-serif">
            <text x="6" y="9" font-size="9.2" font-weight="700" fill="#17324d">报文</text>
            <text x="140" y="9" font-size="9.2" font-weight="700" fill="#17324d">报文段（+TCP首部）</text>
            <text x="274" y="9" font-size="9.2" font-weight="700" fill="#17324d">分组（+IP首部）</text>
            <text x="408" y="9" font-size="9.2" font-weight="700" fill="#17324d">帧（+帧首、帧尾）</text>
            <g stroke="#2c6e7a" stroke-width="1">
              <rect x="6" y="14" width="104" height="18" rx="2" fill="#dff1ec"/><text x="48" y="26.5" font-size="9" fill="#17324d">数据</text>
              <rect x="140" y="14" width="28" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/><rect x="168" y="14" width="76" height="18" rx="2" fill="#dff1ec"/><text x="196" y="26.5" font-size="9" fill="#17324d">数据</text>
              <rect x="274" y="14" width="24" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/><rect x="298" y="14" width="24" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/><rect x="322" y="14" width="56" height="18" rx="2" fill="#dff1ec"/><text x="343" y="26.5" font-size="9" fill="#17324d">数据</text>
              <rect x="408" y="14" width="16" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/><rect x="424" y="14" width="18" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/><rect x="442" y="14" width="18" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/><rect x="460" y="14" width="36" height="18" rx="2" fill="#dff1ec"/><rect x="496" y="14" width="14" height="18" rx="2" fill="#f6d7c2" stroke="#c47a47"/>
            </g>
            <g font-size="10" fill="#c47a47" font-weight="700"><text x="128" y="27">›</text><text x="262" y="27">›</text><text x="396" y="27">›</text></g>
            <g font-size="7.2" fill="#7a4a2a"><text x="143" y="26.5">TCP</text><text x="276" y="26.5">IP</text><text x="297" y="26.5">TCP</text></g>
          </g>
        </svg>
      </div>
      <p>发送时从高层往下逐层加“说明”（<b>首部</b>；数据链路层还加<b>帧尾</b>），像装进信封再套快递袋；接收时反过来一层层拆掉，叫<b>解封装</b>。物理层只送比特，<b>不加首部</b>。</p>
      <p><b>传输效率</b> = 应用层真正有用的数据 ÷ 封装后的总长度；首部、帧尾都算额外开销。</p>
      <h3>给设备/协议找“所属层”：三步</h3>
      <ul>
        <li><b>看它处理什么</b>：只碰比特→物理层；认 MAC→数据链路层；认 IP→网络层；端到端→传输层；直接服务应用→应用层。</li>
        <li><b>找职责、对号入座</b>：看下表，先定 OSI 层，再映射到 TCP/IP 四层（如网络层→网际层）。</li>
      </ul>
      <table><thead><tr><th>对象</th><th>所在层</th><th>一句话理由</th></tr></thead><tbody>
        <tr><td>集线器、中继器</td><td>物理层</td><td>只对信号做再生、放大</td></tr>
        <tr><td>交换机、网桥</td><td>数据链路层</td><td>按 MAC 地址转发帧</td></tr>
        <tr><td>路由器</td><td>网络层</td><td>按 IP 地址选路、转发分组</td></tr>
        <tr><td>TCP / UDP</td><td>传输层</td><td>端到端传输</td></tr>
        <tr><td>DNS、HTTP</td><td>应用层</td><td>直接为应用服务</td></tr>
      </tbody></table>
      <div class="note-box">交换机认 MAC 地址，属<b>数据链路层</b>；按 IP 选路的是路由器。记住：<b>看比特→物理层，看 MAC→数据链路层，看 IP→网络层</b>。</div>
      `,
    tip: '看比特是物理层，看 MAC 是数据链路层，看 IP 是网络层；物理层只送比特不加首部，传输效率=有效数据÷封装后总长度。',
    mini: { id: 'm5', topic: '封装与设备归层', q: '数据链路层封装得到的数据单位是（ ）。', options: ['比特', '帧', '分组', '报文段'], answer: 1, source: '教材第3章3.3节', explain: '数据链路层把比特流组织成帧，在相邻节点间传输；网络层是分组，传输层是报文段。' },
    levels: MODULE_QUESTIONS[5],
  },
];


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
  pass: 48,
  minutes: 60,
  questions: buildMockQuestions(MODULES, 60),
};

export type ModuleId = number;
export type QuestionRef = Question;
