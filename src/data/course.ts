export type Question = {
  id: string;
  topic: string;
  q: string;
  options: string[];
  answer: number;
  source: string;
  explain: string;
};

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
};

export type TierId = 'basic' | 'improve' | 'challenge';

export const MODULES: Module[] = [
  {
    id: 1, no: '01', title: '网络是什么', sub: '定义、组成与协议三要素', minutes: '3 分钟', source: '教材第1章1.2节；第3章3.1.2.1节',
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
    mini: { id: 'm1', topic: '协议', q: 'TCP/IP 协议是 Internet 中计算机之间通信所必须共同遵循的一种（ ）。', options: ['信息资源', '通信规定', '软件', '硬件'], answer: 1, source: '牛客博客《计算机网络试题库》1.77', explain: 'TCP/IP 是通信双方共同遵守的协议集合，属于通信规定，不是软件或硬件。' },
  },
  {
    id: 2, no: '02', title: '网络分类与拓扑', sub: 'LAN / MAN / WAN，四种常见拓扑', minutes: '3 分钟', source: '教材第1章1.2.2.1节、1.4节',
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
    mini: { id: 'm2', topic: '网络分类', q: '一座大楼内的一个计算机网络系统，属于（ ）。', options: ['PAN', 'LAN', 'MAN', 'WAN'], answer: 1, source: '牛客博客《计算机网络试题库》1.39', explain: '一栋楼、校园等范围通常属于局域网（LAN）。' },
  },
  {
    id: 3, no: '03', title: '性能指标与计算', sub: '带宽、发送时延、传播时延', minutes: '4 分钟', source: '教材第1章1.5节（1.5.2 时延、1.5.3 传输率）',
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
    mini: { id: 'm3', topic: '时延计算', q: '传播时延的计算公式是（ ）。', options: ['数据量 ÷ 发送速率', '信道长度 ÷ 传播速度', '数据量 × 发送速率', '信道长度 × 传播速度'], answer: 1, source: '教材第1章1.5.2节', explain: '传播时延 = 信道长度 ÷ 传播速度；发送时延 = 数据量 ÷ 发送速率。' },
  },
  {
    id: 4, no: '04', title: 'OSI 七层与 TCP/IP 四层', sub: '层名、顺序、职责与对应关系', minutes: '4 分钟', source: '教材第3章3.1节、3.3节、3.4节',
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
    mini: { id: 'm4', topic: '设备归层', q: '中继器处于 OSI 的（ ）。', options: ['物理层', '数据链路层', '网络层', '高层'], answer: 0, source: '牛客博客《计算机网络试题库》1.41', explain: '中继器在物理层对信号进行再生和放大。' },
  },
  {
    id: 5, no: '05', title: '封装与设备归层', sub: '封装顺序、设备归层三步', minutes: '3 分钟', source: '教材第3章3.1节、3.3节、3.4节；牛客题库设备题',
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
    mini: { id: 'm5', topic: '封装', q: '数据链路层封装得到的数据单位是（ ）。', options: ['比特', '帧', '分组', '报文段'], answer: 1, source: '教材第3章3.3节', explain: '数据链路层把比特流组织成帧，在相邻节点间传输；网络层是分组，传输层是报文段。' },
  },
];

export const TIER_ORDER: TierId[] = ['basic', 'improve', 'challenge'];

export const LEVELS: Record<TierId, { id: TierId; name: string; subtitle: string; desc: string; pass: number; questions: Question[] }> = {
  basic: {
    id: 'basic', name: '基础关', subtitle: '10 题 · 教材基础概念', desc: '覆盖 OSI/TCP-IP、拓扑、设备归层和传输层基础；答完立即看解析。', pass: 8,
    questions: [
      { id: 'b1', topic: '设备归层', q: '以下属于物理层的设备是（ ）。', options: ['中继器', '以太网交换机', '网桥', '网关'], answer: 0, source: '牛客博客《计算机网络试题库》1.1', explain: '中继器工作在物理层，负责信号再生和放大；交换机、网桥在数据链路层，网关在高层。' },
      { id: 'b2', topic: 'TCP/IP 四层', q: 'TCP/IP 协议规定为（ ）。', options: ['4 层', '5 层', '6 层', '7 层'], answer: 0, source: '牛客博客《计算机网络试题库》1.45', explain: 'TCP/IP 体系结构通常划分为四层：网络接口层、网际层、传输层、应用层。' },
      { id: 'b3', topic: 'TCP/IP 与 OSI', q: 'TCP/IP 的网络接口层对应 OSI 的（ ）。', options: ['物理层', '链路层', '网络层', '物理层和链路层'], answer: 3, source: '牛客博客《计算机网络试题库》1.60', explain: 'TCP/IP 的网络接口层相当于 OSI 的物理层 + 数据链路层。' },
      { id: 'b4', topic: '拓扑结构', q: '若网络形状是由站点和连接站点的链路组成的一个闭合环，则称这种拓扑结构为（ ）。', options: ['星形拓扑', '总线拓扑', '环形拓扑', '树形拓扑'], answer: 2, source: '牛客博客《计算机网络试题库》1.61', explain: '闭合环路是环形拓扑的典型特征；单节点故障可能使环路中断。' },
      { id: 'b5', topic: '拓扑结构', q: '所有计算机均连接到一条通信传输线路上，在线路两端连有防止信号反射的装置，这种连接结构被称为（ ）。', options: ['总线结构', '环型结构', '星型结构', '网状结构'], answer: 0, source: '牛客博客《计算机网络试题库》1.24', explain: '所有站点共享一条传输线路，两端加匹配电阻防止反射，是总线型拓扑。' },
      { id: 'b6', topic: 'OSI 七层', q: '将传输比特流划分为帧，应属于 OSI 的哪一层处理？（ ）', options: ['物理层', '数据链路层', '传输层', '网络层'], answer: 1, source: '牛客博客《计算机网络试题库》1.71', explain: '数据链路层的典型职责是成帧，把比特流组织成帧，并在相邻节点间传输。' },
      { id: 'b7', topic: 'OSI 七层', q: '在 OSI 参考模型中，能实现路由选择、拥塞控制与互联功能的层是（ ）。', options: ['传输层', '应用层', '网络层', '物理层'], answer: 2, source: '牛客博客《计算机网络试题库》1.92', explain: '网络层负责寻址、路由选择和拥塞控制，把分组从源网络送到目的网络。' },
      { id: 'b8', topic: 'OSI 七层', q: 'OSI/RM 模型中，哪个层次用来在设备的进程间传递报文？（ ）', options: ['网络层', '传输层', '会话层', '表示层'], answer: 1, source: '牛客博客《计算机网络试题库》1.74', explain: '传输层提供端到端（进程到进程）的数据传输服务。' },
      { id: 'b9', topic: '传输层', q: 'TCP 和 UDP 协议的相似之处是（ ）。', options: ['面向连接的协议', '面向非连接的协议', '传输层协议', '以上均不对'], answer: 2, source: '牛客博客《计算机网络试题库》1.4', explain: 'TCP 面向连接、UDP 无连接，但二者都工作在传输层。' },
      { id: 'b10', topic: '设备归层', q: '在以太网中，是根据（ ）地址来区分不同的设备的。', options: ['LLC 地址', 'MAC 地址', 'IP 地址', 'IPX 地址'], answer: 1, source: '牛客博客《计算机网络试题库》1.2', explain: '以太网使用 MAC 地址标识网卡，交换机根据 MAC 地址转发帧。' },
    ],
  },
  improve: {
    id: 'improve', name: '提升关', subtitle: '10 题 · 概念辨析与时延计算', desc: '在基础关之上增加协议三要素、分类辨析、封装和发送时延计算。', pass: 8,
    questions: [
      { id: 's1', topic: '网络分类', q: '下列有关计算机网络的叙述错误的是（ ）。', options: ['利用 Internet 可以使用远程超级计算中心的计算机资源', '计算机网络是在通信协议控制下实现的计算机互联', '建立计算机网络的最主要目的是实现资源共享', '以接入的计算机多少可以将网络划分为广域网、城域网和局域网'], answer: 3, source: '牛客博客《计算机网络试题库》1.76', explain: '网络按覆盖范围划分为广域网、城域网、局域网，不是按接入计算机数量划分。' },
      { id: 's2', topic: '协议三要素', q: '协议三要素不包括下列哪一项？（ ）', options: ['语义', '语法', '时序', '拓扑'], answer: 3, source: '教材第3章3.1.2.1节', explain: '协议三要素是语义（交流什么）、语法（如何交流）、时序（何时交流）；拓扑是网络连接结构，不是协议要素。' },
      { id: 's3', topic: '网络分类', q: '按覆盖范围从大到小排列，正确的是（ ）。', options: ['LAN ＞ MAN ＞ WAN', 'WAN ＞ MAN ＞ LAN', 'MAN ＞ LAN ＞ WAN', 'WAN ＞ LAN ＞ MAN'], answer: 1, source: '教材第1章1.2.2.1节', explain: '广域网 WAN 覆盖范围最大，其次是城域网 MAN，最小的是局域网 LAN。' },
      { id: 's4', topic: '拓扑结构', q: '星型拓扑的中心节点发生故障，通常会（ ）。', options: ['只影响一条支路', '不影响任何站点', '导致全网通信受影响', '自动变成总线型'], answer: 2, source: '教材第1章1.4.2节', explain: '星型所有站点通过点对点链路连接到中心节点；中心节点故障会影响全网，单条支路故障才只影响该站。' },
      { id: 's5', topic: '拓扑结构', q: '总线型拓扑结构中，各站点共享传输介质，常用的介质访问控制方式是（ ）。', options: ['CSMA/CD', '令牌环', 'TCP/IP', 'HTTP'], answer: 0, source: '教材第1章1.4.1节', explain: '总线型拓扑共享一根传输线，采用载波监听多路访问/冲突检测（CSMA/CD）协调各站发送。' },
      { id: 's6', topic: '封装', q: '当数据由计算机 A 传送至计算机 B 时，不参与数据封装工作的是（ ）。', options: ['物理层', '数据链路层', '应用层', '网络层'], answer: 0, source: '牛客博客《计算机网络试题库》1.55', explain: '物理层负责比特流传输，不添加封装首部；数据链路层加帧头帧尾，网络层、传输层等负责各自的封装。' },
      { id: 's7', topic: '性能指标', q: '100 Mbps 表示每秒钟传输（ ）。', options: ['100 MB', '100×10⁶ bit', '100 bit', '100×10⁶ B'], answer: 1, source: '教材第1章1.5.3节', explain: 'bps 是比特每秒；100 Mbps = 100×10⁶ bit/s，不是 100 MB/s。' },
      { id: 's8', topic: '时延计算', q: '发送时延的计算公式是（ ）。', options: ['数据量 ÷ 发送速率', '信道长度 ÷ 传播速度', '数据量 × 发送速率', '信道长度 × 传播速度'], answer: 0, source: '教材第1章1.5.2节', explain: '发送时延 = 数据块长度 ÷ 发送速率；传播时延 = 信道长度 ÷ 传播速度，两者不要混。' },
      { id: 's9', topic: '时延计算', q: '一条链路带宽为 100 Mbps，发送 20 MB 的文件，只考虑发送时延，至少需要（ ）。', options: ['0.2 s', '1.6 s', '16 s', '160 s'], answer: 1, source: '教材第1章1.5.2节、1.5.3节', explain: '20 MB = 20×8 Mbit = 160 Mbit；160 ÷ 100 = 1.6 s。直接把 20÷100=0.2 s 是忘记 MB 与 Mbit 的 8 倍换算。' },
      { id: 's10', topic: 'TCP/IP 四层', q: 'TCP/IP 四层从下到上依次是（ ）。', options: ['网络接口层、网际层、传输层、应用层', '物理层、网际层、传输层、应用层', '网络接口层、传输层、网际层、应用层', '应用层、传输层、网际层、网络接口层'], answer: 0, source: '教材第3章3.4节', explain: 'TCP/IP 四层从下到上：网络接口层 → 网际层 → 传输层 → 应用层。' },
    ],
  },
  challenge: {
    id: 'challenge', name: '挑战关', subtitle: '10 题 · 交叉辨析与协议细节', desc: '把服务与协议、PDU、设备功能和网络层协议放在一起辨析，检验是否真正理解。', pass: 8,
    questions: [
      { id: 'c1', topic: '服务与协议', q: '在 OSI 环境中，不同开放系统对等实体之间的通信，需要（N）实体向相邻的上一层（N+1）实体提供一种能力，这种能力称为（ ）。', options: ['协议', '服务', '用户', '功能'], answer: 1, source: '牛客博客《计算机网络试题库》1.51', explain: '下层向上层提供的是“服务”；对等实体之间通信所遵循的规则才是“协议”。' },
      { id: 'c2', topic: '协议', q: '两个不同类型的计算机能通信，如果（ ）。', options: ['它们符合 OSI 模型', '它们都使用 TCP/IP', '它们都是兼容的协议组', '它们一个是 Macintosh，一个是 Unix 工作站'], answer: 2, source: '牛客博客《计算机网络试题库》1.73', explain: '不同计算机能通信的关键是双方使用兼容的协议组，而不要求硬件或操作系统相同。' },
      { id: 'c3', topic: 'TCP/IP 四层', q: '以下关于 TCP/IP 协议的描述中，错误的是（ ）。', options: ['TCP/IP 协议属于应用层', 'TCP、UDP 协议都要通过 IP 协议来发送、接收数据', 'TCP 协议提供可靠的面向连接服务', 'UDP 协议提供简单的无连接服务'], answer: 0, source: '牛客博客《计算机网络试题库》1.84', explain: 'TCP/IP 是一个协议族，不是单独的应用层协议；TCP、UDP 在传输层，IP 在网络层。' },
      { id: 'c4', topic: '设备归层', q: '网卡是完成（ ）功能的。', options: ['物理层', '数据链路层', '物理和数据链路层', '数据链路层和网络层'], answer: 2, source: '牛客博客《计算机网络试题库》1.54', explain: '网卡既负责物理层的比特发送与接收，也负责数据链路层的帧封装、MAC 地址识别等功能。' },
      { id: 'c5', topic: '拓扑结构', q: 'Internet 网络是一种（ ）结构的网络。', options: ['星型', '环型', '树型', '网型'], answer: 3, source: '牛客博客《计算机网络试题库》1.46', explain: 'Internet 由大量路由器和链路互联，整体呈网状（网型）结构，可靠性高。' },
      { id: 'c6', topic: '拓扑结构', q: '系统可靠性最高的网络拓扑结构是（ ）。', options: ['总线型', '网状型', '星型', '树型'], answer: 1, source: '牛客博客《计算机网络试题库》1.79', explain: '网状型拓扑中节点之间存在多条路径，单条链路或节点故障时可绕行，可靠性最高。' },
      { id: 'c7', topic: '封装', q: 'TCP 的协议数据单元被称为（ ）。', options: ['比特', '帧', '分段', '字符'], answer: 2, source: '牛客博客《计算机网络试题库》1.26', explain: 'TCP 的协议数据单元称为报文段（分段）；数据链路层是帧，物理层是比特。' },
      { id: 'c8', topic: 'TCP/IP 四层', q: '在 TCP/IP 协议簇中，（ ）协议属于网络层的无连接协议。', options: ['IP', 'SMTP', 'UDP', 'TCP'], answer: 0, source: '牛客博客《计算机网络试题库》1.95', explain: 'IP 是网络层的无连接协议；UDP、TCP 在传输层，SMTP 在应用层。' },
      { id: 'c9', topic: 'TCP/IP 四层', q: '在 TCP/IP 协议簇中，（ ）属于自上而下的第二层。', options: ['ICMP', 'SNMP', 'UDP', 'IP'], answer: 2, source: '牛客博客《计算机网络试题库》1.96', explain: 'TCP/IP 自上而下是应用层、传输层、网际层、网络接口层；第二层是传输层，UDP 属于传输层。' },
      { id: 'c10', topic: '网络分类', q: '下列关于广域网的叙述，错误的是（ ）。', options: ['广域网能连接多个城市或国家并能提供远距离通信', '广域网一般可以包含 OSI 参考模型的 7 个层次', '目前大部分广域网都采用存储转发方式进行数据交换', '广域网可以提供面向连接和无连接两种服务模式'], answer: 1, source: '牛客博客《计算机网络试题库》1.80', explain: '广域网一般涉及 OSI 的低三层（物理层、数据链路层、网络层），不是完整包含 7 层。' },
    ],
  },
};

export const ALL_QUESTIONS: Record<string, Question> = {};
for (const level of Object.values(LEVELS)) for (const q of level.questions) ALL_QUESTIONS[q.id] = q;
for (const mod of MODULES) ALL_QUESTIONS[mod.mini.id] = mod.mini;

export const MOCK_IDS = ['b1', 'b2', 'b3', 'b4', 'b6', 'b9', 's1', 's2', 's4', 's8', 's9', 's10', 'c1', 'c4', 'c9'];
export const MOCK = {
  id: 'mock',
  name: '限时模考',
  pass: 13,
  minutes: 15,
  questions: MOCK_IDS.map((id) => ALL_QUESTIONS[id]),
};

export type ModuleId = number;
export type QuestionRef = Question;