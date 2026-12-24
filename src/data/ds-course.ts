import { makeModule } from './question-bank';
import { DS_BANK_1 } from './ds-bank-1';
import { DS_BANK_2 } from './ds-bank-2';
import type { Module } from './course';
import { mergeSyllabusSupplements } from './syllabus-supplements';
import type { Question } from './types';

const DS_BANK = { ...DS_BANK_1, ...DS_BANK_2 };

export const DS_MODULES: Module[] = [
  {
    id: 1,
    no: '01',
    title: '复杂度与线性表', preview: 'full',
    sub: '时间复杂度、空间复杂度、顺序表与单链表',
    minutes: '5 分钟',
    source: '教材第1章1.2、1.4节；第2章2.2、2.3节',
    content: `
      <h3>数据结构三要素</h3>
      <ul>
        <li><b>逻辑结构</b>：集合、线性结构（一对一）、树形结构（一对多）、图形结构（多对多）。</li>
        <li><b>存储结构</b>：顺序存储（数组）、链式存储（指针）、索引存储、散列存储。</li>
        <li><b>操作（算法）</b>：在某种存储结构上定义的基本运算，如插入、删除、查找。</li>
      </ul>
      <h3>时间与空间复杂度</h3>
      <p>时间复杂度看基本语句执行次数随规模 n 的增长趋势，只保留最高阶项、忽略常数：顺序语句取最大，嵌套循环相乘，循环变量每次翻倍或减半通常是 <b>O(log n)</b>。</p>
      <table><thead><tr><th>程序结构</th><th>复杂度</th><th>例子</th></tr></thead><tbody>
        <tr><td>无循环</td><td>O(1)</td><td>交换两个变量</td></tr>
        <tr><td>单层循环</td><td>O(n)</td><td>for (i=0;i&lt;n;i++)</td></tr>
        <tr><td>双层循环</td><td>O(n²)</td><td>冒泡、简单选择</td></tr>
        <tr><td>折半缩减</td><td>O(log n)</td><td>i = i * 2</td></tr>
      </tbody></table>
      <h3>顺序表 vs 单链表</h3>
      <table><thead><tr><th>操作</th><th>顺序表</th><th>单链表</th></tr></thead><tbody>
        <tr><td>按位置访问</td><td>O(1) 随机存取</td><td>O(n) 从头遍历</td></tr>
        <tr><td>插入 / 删除</td><td>平均移动约 n/2 个元素，O(n)</td><td>已知前驱时改指针 O(1)，查找仍 O(n)</td></tr>
        <tr><td>存储密度</td><td>高（只存数据）</td><td>较低（每个结点还要存指针）</td></tr>
      </tbody></table>
      <div class="note-box">单链表插入口诀：先连后断。在 p 后插入 s：<b>s-&gt;next = p-&gt;next; p-&gt;next = s;</b>。删除 p 的后继 q：<b>p-&gt;next = q-&gt;next; free(q);</b></div>
      <details class="think"><summary>想一想：为什么带头结点的单链表操作更统一？</summary><p>头结点不存有效数据，始终存在。这样在第一个位置插入或删除时，操作和中间结点完全一样，不用单独修改头指针。</p></details>`,
    tip: '复杂度留最高阶、去常数；顺序表查得快、链表改链快；插入口诀“先连后断”。',
    mini: { id: 'dsm1', topic: '复杂度与线性表', q: '在长度为 n 的顺序表中插入一个元素，平均移动元素个数约为（ ）。', options: ['n/2', 'n', 'log₂n', '1'], answer: 0, source: '教材第2章2.2节', explain: '共有 n+1 个插入位置，平均移动次数约为 n/2。' },
    levels: makeModule('复杂度与线性表', DS_BANK[1]),
  },
  {
    id: 2,
    no: '02',
    title: '栈、队列与串', preview: 'basic',
    sub: '后进先出、先进先出、循环队列与模式匹配',
    minutes: '5 分钟',
    source: '教材第3章3.1、3.2、3.4节；第4章4.1、4.3节',
    content: `
      <h3>栈（LIFO）</h3>
      <p>栈是只允许在<b>栈顶</b>插入和删除的线性表，后进先出。顺序栈 top 初值为 -1：入栈 <b>top++ 后放元素</b>，出栈<b>先取元素再 top--</b>。递归调用、括号匹配、表达式求值都用栈。</p>
      <h3>队列（FIFO）</h3>
      <p>队列在<b>队尾入队、队头出队</b>，先进先出。循环队列少用一个单元区分空和满：</p>
      <table><thead><tr><th>状态</th><th>条件 / 公式</th></tr></thead><tbody>
        <tr><td>队空</td><td>front == rear</td></tr>
        <tr><td>队满</td><td>(rear + 1) % M == front</td></tr>
        <tr><td>元素个数</td><td>(rear - front + M) % M</td></tr>
        <tr><td>入队</td><td>rear = (rear + 1) % M 后放元素</td></tr>
      </tbody></table>
      <div class="note-box">循环队列长度一定要加 M 再取模：rear 在 front 前面时，(rear - front) 是负数。</div>
      <h3>串与模式匹配</h3>
      <ul>
        <li><b>空串</b>长度为 0；<b>空格串</b>由空格组成，长度大于 0。</li>
        <li><b>子串</b>是串中任意个<b>连续</b>字符组成的子序列。</li>
        <li>朴素匹配 BF 最坏 <b>O(n×m)</b>；KMP 利用 next 数组让主串指针不回溯，时间 <b>O(n+m)</b>。</li>
      </ul>
      <details class="think"><summary>想一想：出栈序列什么时候不可能？</summary><p>若先出栈了较大的元素，比它小的元素仍保持原来的相对顺序；例如 4、3 出栈后栈顶是 2，不可能越过 2 先出 1。</p></details>`,
    tip: '栈后进先出、队列先进先出；循环队列长度 (rear-front+M)%M；KMP 主串指针不回溯。',
    mini: { id: 'dsm2', topic: '栈、队列与串', q: '容量为 M 的循环队列（少用一个单元），队满条件是（ ）。', options: ['front == rear', '(rear + 1) % M == front', 'rear == M - 1', 'front + 1 == M'], answer: 1, source: '教材第3章3.4.3节', explain: '少用一个存储单元时，队尾再前进一步追上队头即为队满。' },
    levels: makeModule('栈、队列与串', DS_BANK[2]),
  },
  {
    id: 3,
    no: '03',
    title: '树与二叉树', preview: 'basic',
    sub: '二叉树性质、四种遍历、哈夫曼树与二叉排序树',
    minutes: '6 分钟',
    source: '教材第6章6.1、6.2、6.3、6.6节；第9章9.2节',
    content: `
      <h3>二叉树核心性质</h3>
      <ul>
        <li>第 i 层最多 <b>2<sup>i-1</sup></b> 个结点；深度为 k 最多 <b>2<sup>k</sup>-1</b> 个结点。</li>
        <li>叶子数 n0 与度为 2 的结点数 n2 满足：<b>n0 = n2 + 1</b>。</li>
        <li>完全二叉树按层编号：结点 i 的左孩子 <b>2i</b>，右孩子 <b>2i+1</b>，双亲 <b>⌊i/2⌋</b>。</li>
      </ul>
      <h3>四种遍历</h3>
      <table><thead><tr><th>遍历</th><th>顺序</th><th>要点</th></tr></thead><tbody>
        <tr><td>前序</td><td>根 → 左 → 右</td><td>首元素是根</td></tr>
        <tr><td>中序</td><td>左 → 根 → 右</td><td>二叉排序树中序递增</td></tr>
        <tr><td>后序</td><td>左 → 右 → 根</td><td>末元素是根</td></tr>
        <tr><td>层序</td><td>按层从左到右</td><td>借助队列</td></tr>
      </tbody></table>
      <p>由<b>前序 + 中序</b>或<b>中序 + 后序</b>可以唯一还原二叉树；仅有前序 + 后序一般不能唯一确定。</p>
      <h3>哈夫曼树</h3>
      <p>每次从森林中选出权值最小的两棵树合并，新根权值为两者之和。含 n 个叶子的哈夫曼树共 <b>2n-1</b> 个结点，没有度为 1 的结点；<b>WPL = 所有合并产生的新权值之和</b>。哈夫曼编码是前缀编码，任一编码都不是另一编码的前缀。</p>
      <h3>二叉排序树（BST）</h3>
      <p>左子树所有结点 &lt; 根 &lt; 右子树所有结点，中序遍历得到递增序列；平均查找 O(log n)，退化成单支树时最坏 O(n)。</p>
      <details class="think"><summary>想一想：n0 = n2 + 1 怎么来的？</summary><p>设边数为 e，结点总数 n=n0+n1+n2，除根外每个结点对应一条边，故 e=n-1；另一方面每个度为 1 的结点发出 1 条边、度为 2 的发出 2 条边，e=n1+2n2。联立得 n0=n2+1。</p></details>`,
    tip: '二叉树三性质、四遍历；前+中或中+后能还原；哈夫曼 WPL 就是合并权值之和。',
    mini: { id: 'dsm3', topic: '树与二叉树', q: '一棵二叉树中叶子结点数 n0 与度为 2 的结点数 n2 的关系是（ ）。', options: ['n0 = n2', 'n0 = n2 + 1', 'n0 = n2 - 1', 'n0 = 2n2'], answer: 1, source: '教材第6章6.2节', explain: '由结点数与分支数关系可推出 n0 = n2 + 1。' },
    levels: makeModule('树与二叉树', DS_BANK[3]),
  },
  {
    id: 4,
    no: '04',
    title: '图', preview: 'basic',
    sub: '存储结构、DFS/BFS、最小生成树与最短路径',
    minutes: '6 分钟',
    source: '教材第7章7.1—7.6节',
    content: `
      <h3>图的基本关系</h3>
      <ul>
        <li>无向图 n 个顶点最多 <b>n(n-1)/2</b> 条边；所有顶点度数之和 = <b>2e</b>。</li>
        <li>有向图 n 个顶点最多 <b>n(n-1)</b> 条弧；所有顶点入度之和 = 出度之和 = <b>e</b>。</li>
        <li>无向图邻接矩阵<b>对称</b>，空间 O(n²)，适合稠密图；邻接表空间 O(n+e)，适合稀疏图。</li>
      </ul>
      <h3>遍历与生成树</h3>
      <p><b>DFS</b> 一条路走到底再回溯，用栈或递归；<b>BFS</b> 按层访问，用队列。两者邻接表下时间均为 O(n+e)。含 n 个顶点的连通图，生成树有 <b>n-1</b> 条边。</p>
      <h3>最小生成树</h3>
      <table><thead><tr><th>算法</th><th>思路</th><th>复杂度</th><th>适用</th></tr></thead><tbody>
        <tr><td>Prim</td><td>从顶点集合向外扩，每次加最小边</td><td>O(n²)</td><td>稠密图</td></tr>
        <tr><td>Kruskal</td><td>边按权值排序，并用查并集防环</td><td>O(e log e)</td><td>稀疏图</td></tr>
      </tbody></table>
      <p>最小生成树可能不唯一，但最小权值和唯一。</p>
      <h3>最短路径与拓扑排序</h3>
      <ul>
        <li><b>Dijkstra</b>：单源最短路，按当前距离最小顶点逐步确定，<b>不能处理负权边</b>。</li>
        <li><b>Floyd</b>：求每对顶点最短路，三重循环 O(n³)。</li>
        <li><b>拓扑排序</b>：AOV 网中每次输出一个<b>入度为 0</b> 的顶点并删去其出边；有向图能拓扑排序当且仅当它是<b>有向无环图</b>。</li>
      </ul>
      <details class="think"><summary>想一想：为什么 Dijkstra 不能有负权边？</summary><p>Dijkstra 每轮把当前距离最小的顶点标记为已确定；若之后存在负权边，可能使已确定顶点的距离更短，破坏贪心正确性。</p></details>`,
    tip: '无向度数和 2e、有向各 e；Prim 稠密 O(n²)、Kruskal 稀疏 O(e log e)；拓扑每次找入度 0。',
    mini: { id: 'dsm4', topic: '图', q: '含 n 个顶点的无向图，所有顶点的度数之和等于（ ）。', options: ['e', '2e', 'n+e', 'e/2'], answer: 1, source: '教材第7章7.1节', explain: '每条无向边为两个端点各贡献 1 度，因此度数之和为 2e。' },
    levels: makeModule('图', DS_BANK[4]),
  },
  {
    id: 5,
    no: '05',
    title: '查找与排序', preview: 'basic',
    sub: '折半查找、散列表、快排/堆排/归并排序与稳定性',
    minutes: '6 分钟',
    source: '教材第9章9.1、9.3节；第10章10.1—10.7节',
    content: `
      <h3>查找</h3>
      <ul>
        <li><b>顺序查找</b>：ASL = (n+1)/2，适用于无序表。</li>
        <li><b>折半查找</b>：要求<b>有序 + 顺序存储</b>；最多比较 ⌊log₂n⌋+1 次。</li>
        <li><b>散列表</b>：除留余数法 H(key)=key mod p；装填因子 α = 记录数 / 表长，α 越大越易冲突。线性探测冲突后依次试 d+1、d+2…；链地址法把同义词挂到同一链表。</li>
      </ul>
      <h3>常见排序对比</h3>
      <table><thead><tr><th>算法</th><th>平均时间</th><th>最坏时间</th><th>空间</th><th>稳定</th></tr></thead><tbody>
        <tr><td>直接插入</td><td>O(n²)</td><td>O(n²)（已有序 O(n)）</td><td>O(1)</td><td>是</td></tr>
        <tr><td>冒泡</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td></tr>
        <tr><td>快速</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>否</td></tr>
        <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>否</td></tr>
        <tr><td>堆排序</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>否</td></tr>
        <tr><td>归并</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>是</td></tr>
      </tbody></table>
      <div class="note-box">快排最坏 O(n²)：序列已有序且取首元素为基准时，每次划分极不均衡；插入排序在基本有序时反而接近 O(n)。</div>
      <details class="think"><summary>想一想：为什么堆排序是 O(n log n) 却不稳定？</summary><p>堆顶与末尾元素交换时可能把相同关键字跨越式调换，相对次序无法保证；但每次调整堆只 O(log n)，总时间稳定在 O(n log n)。</p></details>`,
    tip: '折半查找要“有序+顺序”；快排最坏 n²、堆排和归并最坏 nlogn；稳定排序记“插冒归基”。',
    mini: { id: 'dsm5', topic: '查找与排序', q: '下列排序算法中，最坏时间复杂度仍为 O(n log n) 的是（ ）。', options: ['快速排序', '堆排序', '直接插入排序', '冒泡排序'], answer: 1, source: '教材第10章10.7节', explain: '堆排序和归并排序的最坏时间复杂度为 O(n log n)；快速排序最坏会退化为 O(n²)。' },
    levels: makeModule('查找与排序', DS_BANK[5]),
  },
];

mergeSyllabusSupplements('ds', DS_MODULES);

export const DS_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of DS_MODULES) {
  for (const q of [...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) DS_ALL_QUESTIONS[q.id] = q;
  DS_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

export const DS_MOCK = {
  id: 'ds-mock',
  name: '数据结构限时模考',
  pass: 16,
  minutes: 20,
  questions: DS_MODULES.flatMap((mod) => [
    mod.levels.basic[0],
    mod.levels.improve[2],
    mod.levels.challenge[5],
    mod.levels.challenge[9],
  ]),
};