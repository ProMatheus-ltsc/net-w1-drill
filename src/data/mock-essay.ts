/** 三科专业课综合应用题基础题库（每科原有 3 题）。
 * 新限时模考由 mock-engine 将其与各池 *_EXTRA_MOCK_ESSAYS 合并为每科 6 题综合题池，每次随机抽 2 题（每题 20 分），
 * 与自动判分 50 分 + 概念默写 10 分合成满分 100 分整卷，限时 60 分钟，目标 80 分。
 * 题目严格限参考教材范围，均为原创自编，非官方真题。
 */

export type MockEssaySubject = 'network' | 'ds' | 'db';

export type MockEssayQuestion = {
  id: string;
  paperId: 'network-mock' | 'ds-mock' | 'db-mock';
  subject: MockEssaySubject;
  no: number;
  title: string;
  points: number;
  stem: string;
  subQuestions: string[];
  referenceAnswer: string;
  scoringPoints: { point: string; score: number }[];
  syllabusIds: string[];
  note: string;
};

export type MockPaperSpec = {
  paperId: 'network-mock' | 'ds-mock' | 'db-mock';
  subject: MockEssaySubject;
  name: string;
  minutes: number;
  fullScore: number;
  objectiveCount: number;
  objectiveScore: number;
  essayScore: number;
  pass: number;
  essays: MockEssayQuestion[];
};

export const ESSAY_TOTAL_SCORE = 60;
export const ESSAY_QUESTION_SCORE = 20;

export const MOCK_ESSAY_QUESTIONS: MockEssayQuestion[] = [
  // ===================== 计算机网络技术 =====================
  {
    id: 'net-essay-1',
    paperId: 'network-mock',
    subject: 'network',
    no: 1,
    title: '体系结构归属与数据通信时延计算',
    points: 20,
    stem: '<p>某单位局域网通过路由器接入互联网，链路上同时使用了集线器（中继器）、交换机、路由器等设备，应用层使用 HTTP 与 DNS。已知信道带宽为 10 Mb/s，信号在信道中的传播速率为 2×10^8 m/s，两地距离为 1000 km，一个数据帧共 1250 字节，其中有效数据 1200 字节，首部与尾部开销共 50 字节。</p>',
    subQuestions: [
      '（1）按 OSI 七层与 TCP/IP 四层体系结构，分别说明集线器（中继器）、交换机（网桥）、路由器各工作在哪一层；HTTP、DNS 属于哪一层协议。',
      '（2）分别计算发送一个该数据帧所需的发送时延，以及信号从一端传播到另一端的传播时延。',
      '（3）计算该信道的时延带宽积（分别以比特和字节表示），以及往返时延 RTT。',
      '（4）计算该帧的传输效率（有效数据占整帧的比例），并说明封装成帧的基本含义。',
    ],
    referenceAnswer: [
      '<p><b>（1）层次与设备归属：</b></p>',
      '<ul><li>集线器（中继器）：工作在<b>物理层</b>，对信号进行再生放大，不识别 MAC 地址与 IP 地址。</li><li>交换机（网桥）：工作在<b>数据链路层</b>，依据 MAC 地址转发帧。</li><li>路由器：工作在<b>网络层</b>，依据 IP 地址转发分组。</li><li>HTTP、DNS：均工作在<b>应用层</b>。</li></ul>',
      '<p><b>（2）发送时延与传播时延：</b></p>',
      '<p>帧长 = 1250 × 8 = 10000 bit。发送时延 = 帧长 / 带宽 = 10000 / (10×10^6) = 1×10^-3 s = 1 ms。</p>',
      '<p>传播时延 = 距离 / 传播速率 = 1000×10^3 / (2×10^8) = 5×10^-3 s = 5 ms。</p>',
      '<p><b>（3）时延带宽积与 RTT：</b></p>',
      '<p>时延带宽积 = 带宽 × 传播时延 = 10×10^6 × 5×10^-3 = 5×10^4 bit = 50000 bit，折合 50000 / 8 = 6250 字节。</p>',
      '<p>往返时延 RTT = 2 × 传播时延 = 2 × 5 ms = 10 ms。</p>',
      '<p><b>（4）传输效率与封装：</b></p>',
      '<p>传输效率 = 有效数据 / 整帧长度 = 1200 / 1250 = 0.96 = 96%。</p>',
      '<p>封装成帧是指在网络层分组前后加上首部（和尾部 FCS），形成数据链路层帧，使接收方能够从比特流中界定出帧的边界；开销部分不承载有效数据。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '集线器（中继器）属物理层；交换机（网桥）属数据链路层；路由器属网络层；HTTP、DNS 属应用层', score: 6 },
      { point: '发送时延计算：帧长 10000 bit，发送时延 = 1 ms', score: 3 },
      { point: '传播时延计算：距离 1000 km，传播时延 = 5 ms', score: 3 },
      { point: '时延带宽积 = 50000 bit = 6250 B；RTT = 10 ms', score: 4 },
      { point: '传输效率 = 1200/1250 = 96%；正确说明封装成帧含义', score: 4 },
    ],
    syllabusIds: ['net-01', 'net-02', 'net-03', 'net-04'],
    note: '原创综合题·严格限刘五苟《计算机网络技术》第 1—3 章体系结构与数据通信范围，非官方真题。',
  },
  {
    id: 'net-essay-2',
    paperId: 'network-mock',
    subject: 'network',
    no: 2,
    title: '子网划分、ARP 解析与路由转发',
    points: 20,
    stem: '<p>某单位拥有 C 类网络 192.168.10.0/24，需要按部门划分为 4 个子网。主机 A 的地址为 192.168.10.10，默认网关为 192.168.10.1；主机 B 的地址为 192.168.10.200，与 A 不在同一子网。某路由器 R 的路由表如下表所示（列依次为序号、目的网络（含掩码前缀长度）与下一跳/接口）。</p><table><thead><tr><th>序号</th><th>目的网络</th><th>下一跳</th></tr></thead><tbody><tr><td>1</td><td>192.168.10.0/26</td><td>R1（192.168.10.1）</td></tr><tr><td>2</td><td>192.168.10.64/26</td><td>直连接口 eth0</td></tr><tr><td>3</td><td>192.168.10.128/25</td><td>R2</td></tr><tr><td>4</td><td>0.0.0.0/0（默认路由）</td><td>R3</td></tr></tbody></table>',
    subQuestions: [
      '（1）划分为 4 个子网需要从主机号借几位？写出子网掩码与每个子网的块大小。',
      '（2）列出 4 个子网各自的网络地址、广播地址与可用主机地址范围，并写出每个子网可分配的主机数。',
      '（3）主机 A 要把 IP 分组发送给跨网段的主机 B，A 的 ARP 请求解析的是谁的 MAC 地址？为什么不是主机 B 的 MAC 地址？',
      '（4）路由器 R 收到目的 IP 分别为 192.168.10.100 和 192.168.10.200 的分组时，按最长前缀匹配分别应从哪条路由转发？',
    ],
    referenceAnswer: [
      '<p><b>（1）借位与掩码：</b></p>',
      '<p>4 = 2^2，需要从主机号借 2 位，子网前缀长度为 /26。子网掩码为 255.255.255.192，块大小 = 256 − 192 = 64。</p>',
      '<p><b>（2）四个子网（每个子网主机位 6 位，可用主机数 = 2^6 − 2 = 62）：</b></p>',
      '<ul><li>子网 1：网络地址 192.168.10.0/26，广播地址 192.168.10.63，可用范围 192.168.10.1 ～ 192.168.10.62。</li><li>子网 2：网络地址 192.168.10.64/26，广播地址 192.168.10.127，可用范围 192.168.10.65 ～ 192.168.10.126。</li><li>子网 3：网络地址 192.168.10.128/26，广播地址 192.168.10.191，可用范围 192.168.10.129 ～ 192.168.10.190。</li><li>子网 4：网络地址 192.168.10.192/26，广播地址 192.168.10.255，可用范围 192.168.10.193 ～ 192.168.10.254。</li></ul>',
      '<p><b>（3）ARP 解析对象：</b></p>',
      '<p>主机 A 与 B 跨网段，A 判断出 B 不在本子网后，把分组交给默认网关，因此 A 的 ARP 请求解析的是<b>默认网关 192.168.10.1 的 MAC 地址</b>，而不是主机 B 的 MAC 地址。原因是 MAC 地址只在同一局域网内交付，跨网段时帧在每一跳都要重新封装，下一跳由网络层根据路由决定。</p>',
      '<p><b>（4）最长前缀匹配：</b></p>',
      '<ul><li>目的 192.168.10.100：落在 192.168.10.64/26（64～127），匹配表项 2；表项 1（0～63）、表项 3（128～255）均不匹配，故从直连接口 eth0 转发。</li><li>目的 192.168.10.200：同时匹配表项 3（192.168.10.128/25，128～255）与表项 4（默认路由）；按最长前缀匹配选 /25 的表项 3，下一跳为 R2。</li></ul>',
    ].join('\n'),
    scoringPoints: [
      { point: '借 2 位，前缀 /26，掩码 255.255.255.192，块大小 64', score: 5 },
      { point: '四个子网网络地址、广播地址、可用范围全部正确，每子网 1.5 分；每子网可用主机数 62', score: 6 },
      { point: 'ARP 解析默认网关 MAC；说明跨网段帧逐跳重新封装、MAC 不跨网段交付', score: 4 },
      { point: '192.168.10.100 走表项 2 直连 eth0；192.168.10.200 按最长前缀走表项 3（R2）', score: 5 },
    ],
    syllabusIds: ['net-08', 'net-09', 'net-10', 'net-11'],
    note: '原创综合题·严格限刘五苟《计算机网络技术》第 4 章 IP 编址、ARP 与路由范围，非官方真题。',
  },
  {
    id: 'net-essay-3',
    paperId: 'network-mock',
    subject: 'network',
    no: 3,
    title: 'TCP 连接管理、DNS/HTTP 与 CSMA/CD',
    points: 20,
    stem: '<p>主机浏览器访问网站 www.example.com 并下载网页，过程涉及域名解析、TCP 连接建立与释放，以及以太网共享信道访问。已知客户端初始序号为 x，服务器初始序号为 y；某 10 Mb/s 以太网单程传播时延为 25.6 μs。</p>',
    subQuestions: [
      '（1）写出 TCP 三次握手三个报文的标志位、序号与确认号，说明第二次握手中确认号的取值。',
      '（2）写出 TCP 四次挥手四个报文的标志位、序号与确认号；主动关闭方发出最后一个 ACK 后进入什么状态？为什么要等待 2MSL？',
      '（3）说明主机进行域名解析时，主机到本地域名服务器、本地域名服务器到根/顶级/权限域名服务器分别采用什么查询方式；DNS、HTTP、HTTPS 默认使用什么传输层协议和端口。',
      '（4）根据 CSMA/CD 争用期与最小帧长的关系，推导该 10 Mb/s 以太网的最小帧长（比特与字节），并说明争用期的含义。',
    ],
    referenceAnswer: [
      '<p><b>（1）三次握手：</b></p>',
      '<ul><li>第一次：客户端 → 服务器，SYN=1，seq=x，客户端进入 SYN-SENT。</li><li>第二次：服务器 → 客户端，SYN=1、ACK=1，seq=y，ack=x+1，服务器进入 SYN-RCVD。确认号为 x+1，表示已收到序号 x 的 SYN，下一个期望序号为 x+1。</li><li>第三次：客户端 → 服务器，ACK=1，seq=x+1，ack=y+1，双方进入 ESTABLISHED。</li></ul>',
      '<p><b>（2）四次挥手：</b></p>',
      '<ul><li>第一次：主动关闭方 → 被动方，FIN=1，seq=u，进入 FIN-WAIT-1。</li><li>第二次：被动方 → 主动方，ACK=1，ack=u+1，被动方进入 CLOSE-WAIT，主动方进入 FIN-WAIT-2。</li><li>第三次：被动方 → 主动方，FIN=1，seq=w，进入 LAST-ACK。</li><li>第四次：主动方 → 被动方，ACK=1，ack=w+1，主动方进入 TIME-WAIT，等待 2MSL 后关闭。</li></ul>',
      '<p>等待 2MSL 的原因：保证最后一个 ACK 能够到达对方（若丢失，对方会重传 FIN）；同时让本次连接的旧报文在网络中彻底消失，避免影响新连接。</p>',
      '<p><b>（3）域名解析与应用层端口：</b></p>',
      '<p>主机 → 本地域名服务器采用<b>递归查询</b>（本地服务器替主机查到结果再返回）；本地域名服务器 → 根、顶级、权限域名服务器采用<b>迭代查询</b>（逐级询问并返回下一步地址）。</p>',
      '<ul><li>DNS：通常使用 UDP 53 端口（报文过大或区域传送时使用 TCP 53）。</li><li>HTTP：基于 TCP，默认端口 80。</li><li>HTTPS：HTTP over TLS，基于 TCP，默认端口 443。</li></ul>',
      '<p><b>（4）CSMA/CD 最小帧长：</b></p>',
      '<p>争用期（冲突窗口）= 2 × 单程传播时延 = 2 × 25.6 μs = 51.2 μs。为保证边发边听能检测到最远冲突，发送时延必须不小于争用期，最小帧长 = 带宽 × 争用期 = 10×10^6 × 51.2×10^-6 = 512 bit = 64 字节。争用期是以太网中信号往返一次所需的时间，也是冲突退避时槽的基准。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '三次握手三报文标志位、seq/ack 正确；第二次 ack=x+1', score: 5 },
      { point: '四次挥手四报文标志位、序号确认号正确；最后 ACK 后进入 TIME-WAIT，等待 2MSL 的两条原因正确', score: 5 },
      { point: '主机到本地为递归、本地到根/顶级/权限为迭代；DNS UDP 53、HTTP TCP 80、HTTPS TCP 443', score: 5 },
      { point: '争用期 51.2 μs；最小帧长 512 bit = 64 B；说明争用期含义', score: 5 },
    ],
    syllabusIds: ['net-15', 'net-16', 'net-19', 'net-20', 'net-05'],
    note: '原创综合题·严格限刘五苟《计算机网络技术》第 3、5、6 章范围，非官方真题。',
  },

  // ===================== 数据结构 =====================
  {
    id: 'ds-essay-1',
    paperId: 'ds-mock',
    subject: 'ds',
    no: 1,
    title: '单链表删除重复元素算法设计',
    points: 20,
    stem: '<p>已知一个带头结点的单链表，结点结构为 data（整型数据域）与 next（指针域），链表中数据元素可能重复出现。要求在不引入额外数组的前提下，删除链表中值重复的结点，使每个值只保留第一次出现的结点。</p>',
    subQuestions: [
      '（1）写出算法设计思路（指针如何滑动、如何判断并删除重复结点）。',
      '（2）写出类 C 语言风格的算法伪代码（含外层遍历指针、内层检测指针与删结点操作）。',
      '（3）分析该算法的时间复杂度。',
      '（4）分析该算法的空间复杂度；若允许使用辅助散列表，时间与空间复杂度分别是多少。',
    ],
    referenceAnswer: [
      '<p><b>（1）算法思路：</b></p>',
      '<ul><li>用外层指针 p 从首元结点开始遍历，p 指向当前保留的结点。</li><li>用内层指针 q 从 p 出发，沿 q.next 向后检测：若 q.next.data 等于 p.data，则删除 q.next（用临时指针暂存被删结点，再令 q.next = q.next.next）；否则 q 后移一位。</li><li>内层检测完后 p 后移到 p.next，重复直到 p 为空。该方法不保留重复值，每个值只留第一次出现的结点。</li></ul>',
      '<p><b>（2）伪代码：</b></p>',
      '<pre>void removeDup(LinkList L) {\n    LNode *p = L->next;          /* 外层：当前保留结点 */\n    while (p != NULL) {\n        LNode *q = p;\n        while (q->next != NULL) {\n            if (q->next->data == p->data) {\n                LNode *t = q->next;\n                q->next = t->next;   /* 删除重复结点 */\n                free(t);\n            } else {\n                q = q->next;\n            }\n        }\n        p = p->next;\n    }\n}</pre>',
      '<p><b>（3）时间复杂度：</b>双重循环，对长度为 n 的链表，外层走 n 次、内层平均扫描 O(n)，最坏时间复杂度为 O(n²)。</p>',
      '<p><b>（4）空间复杂度：</b>原地修改，仅使用常数个指针变量，空间复杂度 O(1)。若允许使用辅助散列表记录已出现的值：外层只遍历一次，时间复杂度降为 O(n)，散列表占用空间 O(n)。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '外层指针遍历当前保留结点、内层指针从 p 起检测重复并删除，思路正确', score: 6 },
      { point: '伪代码结构完整：外层循环、内层循环、相等时暂存并删结点、不等时 q 后移', score: 8 },
      { point: '时间复杂度 O(n²)，双重循环分析正确', score: 3 },
      { point: '原地空间 O(1)；散列表方案时间 O(n)、空间 O(n)', score: 3 },
    ],
    syllabusIds: ['ds-03', 'ds-25'],
    note: '原创综合题·严格限严蔚敏《数据结构（C语言版）》第 2 章线性表（单链表）范围，非官方真题。',
  },
  {
    id: 'ds-essay-2',
    paperId: 'ds-mock',
    subject: 'ds',
    no: 2,
    title: '哈夫曼树构造与二叉树遍历还原',
    points: 20,
    stem: '<p>设有 6 个叶子结点，权值分别为 5、2、8、11、3、10。另有一棵二叉树，已知其前序遍历序列为 A B D E C F，中序遍历序列为 D B E A F C。</p>',
    subQuestions: [
      '（1）按哈夫曼算法逐步说明合并过程，画出（或描述）哈夫曼树的结构。',
      '（2）计算该哈夫曼树的带权路径长度 WPL。',
      '（3）若左分支记 0、右分支记 1，写出各叶子的哈夫曼编码，并说明它为什么是前缀编码。',
      '（4）根据给定的前序与中序序列还原二叉树，写出其后序遍历序列与层序遍历序列。',
    ],
    referenceAnswer: [
      '<p><b>（1）哈夫曼合并过程：</b></p>',
      '<ul><li>初始排序：2、3、5、8、10、11。</li><li>合并 2 与 3，新结点权值 5；集合变为 5、5、8、10、11。</li><li>合并 5（原叶子）与 5（新结点），新结点权值 10；集合变为 8、10、10、11。</li><li>合并 8 与 10，新结点权值 18；集合变为 10、11、18。</li><li>合并 10 与 11，新结点权值 21；集合变为 18、21。</li><li>合并 18 与 21，根权值 39。</li></ul>',
      '<p>结构：根 39 的左孩子 18、右孩子 21；18 的左孩子 8、右孩子 10；该 10 的左孩子 5、右孩子 5；下层 5 的左孩子 2、右孩子 3；21 的左孩子 10、右孩子 11。</p>',
      '<p><b>（2）WPL：</b>内部新结点权值为 5、10、18、21、39，WPL = 5+10+18+21+39 = 93。</p>',
      '<p>按叶子深度核验：2、3 深度 4，原叶子 5 深度 3，8、10、11 深度 2，WPL = 2×4+3×4+5×3+8×2+10×2+11×2 = 8+12+15+16+20+22 = 93。</p>',
      '<p><b>（3）前缀编码（左 0 右 1）：</b>2 为 0000，3 为 0001，5 为 001，8 为 01，10 为 10，11 为 11。任一编码都不是另一编码的前缀，因为叶子之间互不为祖先，故为前缀编码。</p>',
      '<p><b>（4）还原、后序与层序：</b>前序首元素 A 为根；中序中 A 左侧 D B E 为左子树、右侧 F C 为右子树。递归可得：A 左孩子 B、右孩子 C；B 左 D、右 E；C 左 F。后序遍历（左右根）为 D E B F C A；层序遍历按层从上到下、同层从左到右，序列为 A B C D E F。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '五次合并顺序与新权值正确，树结构描述正确', score: 5 },
      { point: 'WPL = 93，内部结点求和或叶子深度加权两种推导一致', score: 5 },
      { point: '六个叶子编码正确；说明前缀编码原因（叶子互不为祖先）', score: 4 },
      { point: '由前序+中序还原，后序序列 D E B F C A 与层序序列 A B C D E F 均正确', score: 6 },
    ],
    syllabusIds: ['ds-11', 'ds-09', 'ds-08'],
    note: '原创综合题·严格限严蔚敏《数据结构（C语言版）》第 5 章二叉树遍历与哈夫曼树范围，非官方真题。',
  },
  {
    id: 'ds-essay-3',
    paperId: 'ds-mock',
    subject: 'ds',
    no: 3,
    title: '最小生成树与单源最短路径',
    points: 20,
    stem: '<p>给定无向带权图 G，顶点为 1、2、3、4、5，边及其权值如下：(1,2)=3，(1,3)=1，(2,3)=2，(2,4)=4，(3,4)=5，(3,5)=6，(4,5)=2。</p>',
    subQuestions: [
      '（1）从顶点 1 出发，用 Prim 算法逐次列出所选顶点集与加入的边，说明每一步依据。',
      '（2）用 Kruskal 算法按边权从小到大选择边，写出入选的边与最小生成树的权值和。',
      '（3）用 Dijkstra 算法求从顶点 1 到其余各顶点的最短距离，列出距离表。',
      '（4）写出顶点 1 到顶点 4、顶点 5 的最短路径序列。',
    ],
    referenceAnswer: [
      '<p><b>（1）Prim 过程（从 1 出发）：</b></p>',
      '<ul><li>初始 U = {1}，跨集合边：1-2=3、1-3=1，选最小边 1-3（权 1），U = {1,3}。</li><li>跨集合边：1-2=3、3-2=2、3-4=5、3-5=6，选最小边 3-2（权 2），U = {1,3,2}。</li><li>跨集合边：2-4=4、3-4=5、3-5=6，选最小边 2-4（权 4），U = {1,3,2,4}。</li><li>跨集合边：3-5=6、4-5=2，选最小边 4-5（权 2），U = {1,3,2,4,5}，结束。</li></ul>',
      '<p>入选边：1-3(1)、3-2(2)、2-4(4)、4-5(2)。</p>',
      '<p><b>（2）Kruskal 与权值和：</b>边按权排序：1-3=1、2-3=2、4-5=2、1-2=3、2-4=4、3-4=5、3-5=6。依次选 1-3、2-3、4-5；1-2 会成环（1、2 已连通）跳过；2-4 连通 {1,2,3} 与 {4,5}，入选；3-4、3-5 均成环跳过。MST 边为 1-3(1)、2-3(2)、4-5(2)、2-4(4)，权值和 = 1+2+2+4 = 9。</p>',
      '<p><b>（3）Dijkstra 距离表（源点 1）：</b></p>',
      '<table><thead><tr><th>顶点</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><td>最短距离</td><td>0</td><td>3</td><td>1</td><td>6</td><td>7</td></tr></tbody></table>',
      '<p>过程：取 1 后松弛得 d2=3、d3=1；取 3（d=1）松弛得 d2=min(3,1+2)=3、d4=6、d5=7；取 2（d=3）松弛 d4=min(6,3+4)=6；取 4（d=6）松弛 d5=min(7,6+2)=7；最后取 5（d=7）。</p>',
      '<p><b>（4）最短路径：</b>1→4：1-3-4，距离 6；1→5：1-3-5，距离 7（经 4 的路径 1-3-4-5 为 8，不是最短）。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: 'Prim 四步顶点集与入选边正确，每步选最小跨集边', score: 5 },
      { point: 'Kruskal 选边正确、跳过成环边，MST 权值和 = 9', score: 5 },
      { point: 'Dijkstra 距离表：d2=3、d3=1、d4=6、d5=7，松弛过程正确', score: 6 },
      { point: '1→4 路径 1-3-4（6）；1→5 路径 1-3-5（7）', score: 4 },
    ],
    syllabusIds: ['ds-17', 'ds-18'],
    note: '原创综合题·严格限严蔚敏《数据结构（C语言版）》第 7 章图的最小生成树与最短路径范围，非官方真题。',
  },

  // ===================== 数据库原理 =====================
  {
    id: 'db-essay-1',
    paperId: 'db-mock',
    subject: 'db',
    no: 1,
    title: 'E-R 模型、关系模式转换与 3NF 分解',
    points: 20,
    stem: '<p>某教学数据库涉及实体：学生（学号 Sno、姓名 Sname、年龄 Sage）、课程（课程号 Cno、课程名 Cname、学分 Credit）；一名学生可选多门课程，一门课程可被多名学生选修，联系“选课”带有属性成绩 Grade。另有关系模式 R(Sno, Sname, Dept, DeptMgr)，函数依赖集 F = {Sno→Sname, Sno→Dept, Dept→DeptMgr}。</p>',
    subQuestions: [
      '（1）描述该 E-R 设计：实体、属性以及学生与课程之间联系的类型（1:1 / 1:n / m:n）。',
      '（2）把 E-R 模型转换为关系模式，标出各关系的主键与外键。',
      '（3）判断 R 的候选键，指出其中存在的部分依赖或传递依赖，并说明 R 最高满足第几范式。',
      '（4）把 R 分解为满足 3NF 的关系模式，并判定该分解是否具有无损连接性。',
    ],
    referenceAnswer: [
      '<p><b>（1）E-R 设计：</b>实体为学生与课程；学生属性为 Sno、Sname、Sage，课程属性为 Cno、Cname、Credit；学生与课程通过“选课”联系相连，一名学生选多门课、一门课被多名学生选，联系类型为 <b>m:n</b>，联系自带属性 Grade。</p>',
      '<p><b>（2）转换后的关系模式：</b></p>',
      '<ul><li>学生（Sno, Sname, Sage），主键 Sno。</li><li>课程（Cno, Cname, Credit），主键 Cno。</li><li>选课（Sno, Cno, Grade），主键 (Sno, Cno)；外键 Sno 参照学生.Sno，外键 Cno 参照课程.Cno。m:n 联系单独转换为一个关系模式。</li></ul>',
      '<p><b>（3）范式判断：</b>由 F 可知 Sno→Dept、Dept→DeptMgr，且 Dept 不能决定 Sno，因此 DeptMgr 对 Sno 是<b>传递函数依赖</b>。R 的候选键为 Sno；非主属性 Sname、Dept、DeptMgr 均完全依赖于 Sno（无部分依赖），但存在传递依赖，故 R 最高满足 <b>2NF</b>，未达到 3NF。</p>',
      '<p><b>（4）3NF 分解与无损连接：</b></p>',
      '<ul><li>R1（Sno, Sname, Dept），主键 Sno。</li><li>R2（Dept, DeptMgr），主键 Dept。</li></ul>',
      '<p>分解后 R1 中非主属性完全依赖 Sno，R2 中 DeptMgr 依赖主键 Dept，均满足 3NF。无损连接判定：R1 ∩ R2 = Dept，而 Dept→DeptMgr（即公共属性决定 R2），满足两模式分解无损连接的条件 R1∩R2→R2，因此该分解<b>具有无损连接性</b>，同时保持了原函数依赖。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '实体与属性描述正确；学生—课程为 m:n 联系', score: 5 },
      { point: '三个关系模式及主键、外键标注正确；m:n 联系单独建表', score: 5 },
      { point: '候选键 Sno；指出 DeptMgr 经 Dept 传递依赖 Sno；判定最高 2NF', score: 4 },
      { point: '分解为 R1(Sno,Sname,Dept) 与 R2(Dept,DeptMgr)；用公共属性 Dept→R2 判定无损连接', score: 6 },
    ],
    syllabusIds: ['db-25', 'db-12', 'db-14', 'db-15', 'db-17'],
    note: '原创综合题·严格限张红娟《数据库原理（第四版）》E-R 模型、函数依赖与模式分解范围，非官方真题。',
  },
  {
    id: 'db-essay-2',
    paperId: 'db-mock',
    subject: 'db',
    no: 2,
    title: 'SQL 查询、关系代数与视图',
    points: 20,
    stem: '<p>设有三个基本表：Student(Sno, Sname, Sage, Dept)，Course(Cno, Cname, Credit)，SC(Sno, Cno, Grade)。其中 Sno 学号、Sname 姓名、Sage 年龄、Dept 所在系；Cno 课程号、Cname 课程名、Credit 学分；Grade 成绩。</p>',
    subQuestions: [
      '（1）用 SQL 查询选修了课程号 C01 且成绩不低于 80 分的学生姓名与成绩。',
      '（2）用 SQL（嵌套 NOT EXISTS 或集合除法思路）查询选修了全部课程的学生学号。',
      '（3）写出查询“计算机系全体学生姓名”的关系代数表达式。',
      '（4）说明视图的主要作用；并讨论含聚合函数或 GROUP BY 的视图为什么通常不能直接更新。',
    ],
    referenceAnswer: [
      '<p><b>（1）SQL 查询：</b></p>',
      '<pre>SELECT Student.Sname, SC.Grade\nFROM Student JOIN SC ON Student.Sno = SC.Sno\nWHERE SC.Cno = \'C01\' AND SC.Grade >= 80;</pre>',
      '<p><b>（2）查询选修全部课程的学生学号（双重否定）：</b></p>',
      '<pre>SELECT DISTINCT Sno\nFROM SC SC1\nWHERE NOT EXISTS (\n    SELECT Cno FROM Course\n    WHERE NOT EXISTS (\n        SELECT * FROM SC SC2\n        WHERE SC2.Sno = SC1.Sno AND SC2.Cno = Course.Cno\n    )\n);</pre>',
      '<p>含义：不存在一门课程，是该学生没有选修的；等价于关系代数中 SC 按 Cno 对 Course 做除法。</p>',
      '<p><b>（3）关系代数：</b>π_Sname(σ_Dept = \'计算机\'(Student))。先按条件选择（σ）计算机系的行，再投影（π）出姓名列并去重。</p>',
      '<p><b>（4）视图作用与可更新性：</b>视图是由基本表导出的虚表，只存定义不存数据。作用：简化复杂查询、提供一定的逻辑数据独立性、屏蔽敏感数据以保护安全性。含聚合函数（SUM、COUNT 等）、GROUP BY、DISTINCT 或多表连接的视图，其一行不对应基本表中唯一一行，无法把更新明确映射回基本表，因此通常不能直接更新；只有单表、保留了主键等可唯一标识行的视图才可更新。带 WITH CHECK OPTION 时，通过视图插入或修改的行必须仍满足视图定义条件。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '连接 Student 与 SC，WHERE 中 Cno=‘C01’且 Grade>=80，查询 Sname 与 Grade', score: 6 },
      { point: '双重 NOT EXISTS（或除法思路）逻辑正确，返回选修全部课程的 Sno', score: 6 },
      { point: '关系代数 π_Sname(σ_Dept=‘计算机’(Student))，选择与投影顺序正确', score: 4 },
      { point: '视图作用（简化查询、逻辑独立性、安全保护）；说明聚合/GROUP BY 视图行不能唯一映射回基本表故不可直接更新', score: 4 },
    ],
    syllabusIds: ['db-06', 'db-04', 'db-08'],
    note: '原创综合题·严格限张红娟《数据库原理（第四版）》第 2、3 章关系代数、SQL 与视图范围，非官方真题。',
  },
  {
    id: 'db-essay-3',
    paperId: 'db-mock',
    subject: 'db',
    no: 3,
    title: '事务 ACID、并发丢失修改、封锁与日志恢复',
    points: 20,
    stem: '<p>设有事务 T1、T2 并发修改同一数据 A：T1 先读 A、修改并写回；T2 随后读 A、修改并写回。数据库采用封锁机制（共享锁 S、排他锁 X），并使用日志进行故障恢复。</p>',
    subQuestions: [
      '（1）写出事务 ACID 四个特性的名称与含义，并各举一句对应说明。',
      '（2）说明上述调度中若不加锁会发生什么并发问题；写出为避免该问题应如何对数据 A 加锁。',
      '（3）判断两段锁协议（2PL）的扩展阶段与收缩阶段，说明 2PL 能保证什么、仍可能发生什么。',
      '（4）故障恢复时，日志中已提交事务与未提交事务分别应执行 REDO 还是 UNDO；并说明“先写日志后写数据”的规则。',
    ],
    referenceAnswer: [
      '<p><b>（1）ACID：</b></p>',
      '<ul><li>原子性 A（Atomicity）：事务中的操作要么全做、要么全不做，失败时全部回滚。</li><li>一致性 C（Consistency）：事务执行前后数据库从一个一致状态转到另一个一致状态，约束不被破坏。</li><li>隔离性 I（Isolation）：并发执行的事务之间互不干扰，中间结果不被其他事务读到。</li><li>持久性 D（Durability）：事务一旦提交，其修改永久保存，后续故障不丢失。</li></ul>',
      '<p><b>（2）丢失修改与封锁：</b>若不加锁，T1、T2 读到同一初值，各自修改后先后写回，后写覆盖前写，T1 的修改被 T2 覆盖丢失，称为<b>丢失修改</b>。为避免该问题：写操作应对数据 A 加<b>排他锁 X 锁</b>，T1 申请并持有 X(A) 后读、写，提交或回滚后释放；T2 必须等待 T1 释放 X(A) 后才能申请锁再读写。S 锁用于读，X 锁与任何锁都不相容。</p>',
      '<p><b>（3）两段锁协议：</b>每个事务分为扩展阶段（只申请加锁、不释放锁）和收缩阶段（只释放锁、不再申请锁）。遵守 2PL 可保证并发调度<b>冲突可串行化</b>；但 2PL 不能避免死锁，两个事务仍可能交叉持锁互相等待。</p>',
      '<p><b>（4）日志恢复：</b>对日志中<b>已提交</b>的事务执行 <b>REDO</b>（重做），把修改重新写入数据库；对<b>未提交</b>的事务执行 <b>UNDO</b>（撤销），回滚其修改。规则是“先写日志、后写数据”：在把修改写入数据库之前，先把日志记录写到稳定存储，保证故障后可依据日志重做或撤销；若先写数据而日志未写，故障后将无法恢复。</p>',
    ].join('\n'),
    scoringPoints: [
      { point: '原子性、一致性、隔离性、持久性名称与含义正确，各 1 分', score: 4 },
      { point: '指出丢失修改（后写覆盖前写）；写操作加 X 锁、持锁至提交后释放，T2 等待', score: 6 },
      { point: '扩展阶段只加锁、收缩阶段只放锁；2PL 保证冲突可串行化，但仍可能死锁', score: 5 },
      { point: '已提交事务 REDO、未提交事务 UNDO；说明先写日志后写数据的原因', score: 5 },
    ],
    syllabusIds: ['db-18', 'db-19', 'db-20', 'db-22'],
    note: '原创综合题·严格限张红娟《数据库原理（第四版）》第 6、7 章事务、并发控制与恢复范围，非官方真题。',
  },
];

export const MOCK_PAPER_SPECS: Record<MockEssaySubject, MockPaperSpec> = {
  network: {
    paperId: 'network-mock',
    subject: 'network',
    name: '计算机网络技术限时模考',
    minutes: 60,
    fullScore: 100,
    objectiveCount: 40,
    objectiveScore: 40,
    essayScore: 60,
    pass: 80,
    essays: MOCK_ESSAY_QUESTIONS.filter((q) => q.subject === 'network'),
  },
  ds: {
    paperId: 'ds-mock',
    subject: 'ds',
    name: '数据结构限时模考',
    minutes: 60,
    fullScore: 100,
    objectiveCount: 40,
    objectiveScore: 40,
    essayScore: 60,
    pass: 80,
    essays: MOCK_ESSAY_QUESTIONS.filter((q) => q.subject === 'ds'),
  },
  db: {
    paperId: 'db-mock',
    subject: 'db',
    name: '数据库原理限时模考',
    minutes: 60,
    fullScore: 100,
    objectiveCount: 40,
    objectiveScore: 40,
    essayScore: 60,
    pass: 80,
    essays: MOCK_ESSAY_QUESTIONS.filter((q) => q.subject === 'db'),
  },
};
