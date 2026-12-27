const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function formulaCoach(title) {
  if (/性能指标与计算|数据通信与性能指标/.test(title)) return `
    <section class="math-coach" aria-label="数学分步讲解">
      <div class="coach-kicker">数学小台阶 · 先换单位，再做除法</div>
      <h4>把“20 MB 文件走 100 Mbps”画成 3 步</h4>
      <p class="coach-intro">把它想成搬家。文件是要搬的东西，速率是每秒能搬多少，时间就是“东西 ÷ 每秒能搬多少”。</p>
      <div class="coach-flow">
        <div class="coach-step"><b>第 1 步</b><strong>20 MB × 8</strong><span>1 字节 = 8 比特<br>20 MB = 160 Mbit</span></div>
        <div class="coach-arrow">→</div>
        <div class="coach-step"><b>第 2 步</b><strong>160 Mbit ÷ 100 Mbit/s</strong><span>单位相同，直接相除<br>160 ÷ 100 = 1.6</span></div>
        <div class="coach-arrow">→</div>
        <div class="coach-step coach-answer"><b>第 3 步</b><strong>答案 = 1.6 s</strong><span>约 1 秒半<br>先别急着背公式，先看单位</span></div>
      </div>
      <svg class="coach-svg" viewBox="0 0 760 128" role="img" aria-label="文件换算和时间计算图"><rect x="20" y="28" width="180" height="58" rx="12" fill="#e8f3f0"/><text x="110" y="53" text-anchor="middle">20 MB 文件</text><text x="110" y="74" text-anchor="middle">× 8 = 160 Mbit</text><path d="M210 57h90" stroke="#d4864e" stroke-width="3" marker-end="url(#arrow)"/><rect x="310" y="28" width="180" height="58" rx="12" fill="#fff1e6"/><text x="400" y="53" text-anchor="middle">每秒搬 100 Mbit</text><text x="400" y="74" text-anchor="middle">160 ÷ 100 = 1.6 秒</text><path d="M500 57h90" stroke="#d4864e" stroke-width="3" marker-end="url(#arrow)"/><rect x="610" y="28" width="130" height="58" rx="12" fill="#16324a"/><text x="675" y="53" fill="white" text-anchor="middle">需要时间</text><text x="675" y="74" fill="white" text-anchor="middle">1.6 s</text><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#d4864e"/></marker></defs></svg>
      <div class="coach-rule"><b>记忆句</b><span>发送时延 = 数据量 ÷ 发送速率。看到 MB 和 Mbps，先把 MB 乘 8 变成 Mbit。</span></div>
    </section>`;
  if (/子网掩码与子网划分/.test(title)) return `
    <section class="math-coach" aria-label="子网划分分步讲解">
      <div class="coach-kicker">数学小台阶 · 把地址切成一段一段</div>
      <h4>例子：192.168.1.70/26 到底属于哪一段？</h4>
      <p class="coach-intro">把最后一格想成一条 0 到 255 的尺子。/26 的块大小是 64，所以尺子按 64 格一段来切。</p>
      <div class="number-line"><span>0</span><i></i><span>63</span><i></i><span class="hit">70</span><i></i><span>127</span><i></i><span>191</span><i></i><span>255</span></div>
      <div class="coach-flow four"><div class="coach-step"><b>第 1 步</b><strong>/26</strong><span>主机位 = 32 − 26 = 6 位</span></div><div class="coach-step"><b>第 2 步</b><strong>256 − 192 = 64</strong><span>块大小是 64</span></div><div class="coach-step"><b>第 3 步</b><strong>70 在 64～127</strong><span>所以网络地址是 .64</span></div><div class="coach-step coach-answer"><b>第 4 步</b><strong>.64 / .127</strong><span>网络 / 广播<br>可用主机 .65～.126</span></div></div>
      <div class="coach-rule"><b>检查</b><span>网络地址是这一段的起点，广播地址是终点。中间的数字才可以分给主机。</span></div>
    </section>`;
  if (/数据结构与算法复杂度|顺序、折半与分块查找|插入、交换与选择排序/.test(title)) return `
    <section class="math-coach" aria-label="算法数量分步讲解">
      <div class="coach-kicker">数学小台阶 · 先数“要看几次”</div>
      <h4>复杂度就是“事情变大后，要多做几次”</h4>
      <p class="coach-intro">把 n 想成盒子数量。不要先背 O，先看盒子从 10 个变成 100 个时，动作增加了多少。</p>
      <div class="compare-bars"><div><b>顺序查找 O(n)</b><span class="bar bar-long"></span><small>100 个盒子，最坏看 100 次</small></div><div><b>折半查找 O(log₂n)</b><span class="bar bar-short"></span><small>100 个盒子，每次砍掉一半，约 7 次</small></div></div>
      <div class="coach-rule"><b>判断口诀</b><span>每个都看 → n；每次砍半 → log₂n；两层循环 → n²。先数动作，再写符号。</span></div>
    </section>`;
  if (/函数依赖与候选键|范式与模式分解/.test(title)) return `
    <section class="math-coach" aria-label="数据库关系分步讲解">
      <div class="coach-kicker">一步一格 · 用“身份证”理解候选键</div>
      <h4>候选键就是能唯一认出一行的最小信息</h4>
      <div class="key-demo"><span>学号</span><b>→</b><span>姓名、班级</span><em>一个学号只能对应一个同学</em></div>
      <p class="coach-intro">“最小”很重要。学号已经能认出同学，就不能再把姓名也塞进键里。做题时先问：左边能不能唯一决定右边？删掉一个字段后还行不行？</p>
    </section>`;
  if (/树与二叉树基础|二叉树遍历与线索二叉树/.test(title)) return `<section class="math-coach"><div class="coach-kicker">数学小台阶 · 先数层，再算结点</div><h4>完全二叉树的编号怎么来</h4><p class="coach-intro">从 1 开始编号。第 1 层 1 个，第 2 层 2 个，第 3 层 4 个，每层数量都乘 2。</p><div class="tree-levels"><b>第 1 层　1</b><b>第 2 层　2、3</b><b>第 3 层　4、5、6、7</b></div><div class="coach-rule"><b>记忆句</b><span>满二叉树到第 h 层共有 2<sup>h</sup>−1 个结点，左孩子是 2i，右孩子是 2i+1。</span></div></section>`;
  if (/树、森林与哈夫曼树/.test(title)) return `<section class="math-coach"><div class="coach-kicker">数学小台阶 · 每次合并最小的两个</div><h4>哈夫曼树先做“挑最小”</h4><div class="merge-steps"><span>2 + 3 = 5</span><span>5 + 6 = 11</span><span>11 + 8 = 19</span></div><p class="coach-intro">挑最小的两个权值合成一个新数，再把新数放回去。重复这个动作，最后再计算带权路径长度。</p><div class="coach-rule"><b>做题顺序</b><span>排序 → 合并最小两个 → 写回新数 → 继续合并。</span></div></section>`;
  if (/图的基本概念与存储|最小生成树|最短路径|拓扑排序与关键路径/.test(title)) return `<section class="math-coach"><div class="coach-kicker">数学小台阶 · 先画线，再加数字</div><h4>图题统一用“边、路、总和”三步</h4><div class="graph-steps"><div><b>1 看边</b><span>每条线旁边的数字是这条边的代价。</span></div><div><b>2 选路</b><span>从起点沿着边走，不能凭感觉跳过去。</span></div><div><b>3 算总和</b><span>把走过的边相加，比较哪条更小。</span></div></div><div class="coach-rule"><b>检查</b><span>最小生成树要连通全部顶点且有 n−1 条边，最短路径要比较整条路线的总和。</span></div></section>`;
  if (/顺序、折半与分块查找|散列表|插入、交换与选择排序|归并、基数与外部排序/.test(title)) return `<section class="math-coach"><div class="coach-kicker">数学小台阶 · 把一次动作数清楚</div><h4>查找和排序先看“每轮少了多少”</h4><div class="compare-bars"><div><b>顺序查找</b><span class="bar bar-long"></span><small>每次看一个，最多看 n 个</small></div><div><b>折半查找</b><span class="bar bar-short"></span><small>每次砍一半，约 log₂n 次</small></div></div><div class="coach-rule"><b>排序口诀</b><span>两层循环通常是 n²，每轮合并并把范围翻倍通常是 n log n。</span></div></section>`;
  return '';
}

function foundationDrill(title) {
  if (/性能指标与计算|数据通信与性能指标/.test(title)) return `
    <section class="foundation-drill" aria-label="基础计算练习">
      <div class="coach-kicker">基础计算练习 · 先把单位和公式练熟</div>
      <h4>先做 4 道最基础的小题</h4>
      <div class="foundation-list">
        <div class="foundation-q"><b>1</b><span>1 B 等于多少 bit？</span><button data-foundation-answer="0" data-correct="1">8 bit</button><button data-foundation-answer="0">4 bit</button><em data-foundation-result="0"></em></div>
        <div class="foundation-q"><b>2</b><span>1 秒等于多少毫秒？</span><button data-foundation-answer="1" data-correct="1">1000 ms</button><button data-foundation-answer="1">100 ms</button><em data-foundation-result="1"></em></div>
        <div class="foundation-q"><b>3</b><span>20 MB 换成 Mbit，要做什么？</span><button data-foundation-answer="2" data-correct="1">乘 8</button><button data-foundation-answer="2">除 8</button><em data-foundation-result="2"></em></div>
        <div class="foundation-q"><b>4</b><span>发送时延的公式是？</span><button data-foundation-answer="3" data-correct="1">数据量 ÷ 发送速率</button><button data-foundation-answer="3">距离 ÷ 传播速度</button><em data-foundation-result="3"></em></div>
      </div>
      <p class="foundation-tip">这 4 题全部答对，再进入本节点的进阶题。错了就先看旁边的三步图，再重做。</p>
    </section>`;
  if (/子网掩码与子网划分/.test(title)) return `
    <section class="foundation-drill" aria-label="子网基础计算练习">
      <div class="coach-kicker">基础计算练习 · 先会数段，再做地址题</div>
      <h4>子网题先练这 3 个固定动作</h4>
      <div class="foundation-list">
        <div class="foundation-q"><b>1</b><span>/26 有多少个主机位？</span><button data-foundation-answer="s0" data-correct="1">6 位</button><button data-foundation-answer="s0">26 位</button><em data-foundation-result="s0"></em></div>
        <div class="foundation-q"><b>2</b><span>掩码最后一段是 192，块大小是多少？</span><button data-foundation-answer="s1" data-correct="1">64</button><button data-foundation-answer="s1">192</button><em data-foundation-result="s1"></em></div>
        <div class="foundation-q"><b>3</b><span>192.168.1.70/26 的网络地址最后一段是？</span><button data-foundation-answer="s2" data-correct="1">64</button><button data-foundation-answer="s2">70</button><em data-foundation-result="s2"></em></div>
      </div>
      <p class="foundation-tip">先练“主机位 → 块大小 → 这一段的起点”，熟悉后再做广播地址和可用范围。</p>
    </section>`;
  if (/数据结构与算法复杂度|顺序、折半与分块查找|插入、交换与选择排序/.test(title)) return `
    <section class="foundation-drill" aria-label="算法基础计算练习">
      <div class="coach-kicker">基础计算练习 · 先数动作，不急着背 O</div>
      <h4>先判断最简单的增长规律</h4>
      <div class="foundation-list">
        <div class="foundation-q"><b>1</b><span>每次只做固定几步，通常记作？</span><button data-foundation-answer="a0" data-correct="1">O(1)</button><button data-foundation-answer="a0">O(n)</button><em data-foundation-result="a0"></em></div>
        <div class="foundation-q"><b>2</b><span>把 n 个东西每个看一遍，通常记作？</span><button data-foundation-answer="a1" data-correct="1">O(n)</button><button data-foundation-answer="a1">O(log n)</button><em data-foundation-result="a1"></em></div>
        <div class="foundation-q"><b>3</b><span>每次把范围砍成一半，通常记作？</span><button data-foundation-answer="a2" data-correct="1">O(log n)</button><button data-foundation-answer="a2">O(n²)</button><em data-foundation-result="a2"></em></div>
      </div>
      <p class="foundation-tip">基础关先练“看动作 → 说规律”，再练完整计算题。</p>
    </section>`;
  if (/树与二叉树基础|二叉树遍历与线索二叉树/.test(title)) return `<section class="foundation-drill"><div class="coach-kicker">基础计算练习 · 数层和孩子编号</div><h4>先练 3 个固定结论</h4><div class="foundation-list"><div class="foundation-q"><b>1</b><span>第 3 层最多有几个结点？</span><button data-foundation-answer="t0" data-correct="1">4 个</button><button data-foundation-answer="t0">3 个</button><em data-foundation-result="t0"></em></div><div class="foundation-q"><b>2</b><span>结点 i 的左孩子编号是？</span><button data-foundation-answer="t1" data-correct="1">2i</button><button data-foundation-answer="t1">i+1</button><em data-foundation-result="t1"></em></div><div class="foundation-q"><b>3</b><span>满二叉树 h=3 共有几个结点？</span><button data-foundation-answer="t2" data-correct="1">7</button><button data-foundation-answer="t2">6</button><em data-foundation-result="t2"></em></div></div></section>`;
  if (/树、森林与哈夫曼树/.test(title)) return `<section class="foundation-drill"><div class="coach-kicker">基础计算练习 · 哈夫曼合并</div><h4>每次只合并最小的两个</h4><div class="foundation-list"><div class="foundation-q"><b>1</b><span>权值 2、3、6 中先合并谁？</span><button data-foundation-answer="h0" data-correct="1">2 和 3</button><button data-foundation-answer="h0">3 和 6</button><em data-foundation-result="h0"></em></div><div class="foundation-q"><b>2</b><span>2+3 合并后新权值是？</span><button data-foundation-answer="h1" data-correct="1">5</button><button data-foundation-answer="h1">6</button><em data-foundation-result="h1"></em></div></div></section>`;
  if (/图的基本概念与存储|最小生成树|最短路径|拓扑排序与关键路径/.test(title)) return `<section class="foundation-drill"><div class="coach-kicker">基础计算练习 · 先算一条边和一条路</div><h4>先把最简单的加法做对</h4><div class="foundation-list"><div class="foundation-q"><b>1</b><span>一条路经过边 3、5、2，总长度是？</span><button data-foundation-answer="g0" data-correct="1">10</button><button data-foundation-answer="g0">6</button><em data-foundation-result="g0"></em></div><div class="foundation-q"><b>2</b><span>含 5 个顶点的生成树有几条边？</span><button data-foundation-answer="g1" data-correct="1">4</button><button data-foundation-answer="g1">5</button><em data-foundation-result="g1"></em></div></div></section>`;
  if (/顺序、折半与分块查找|散列表|插入、交换与选择排序|归并、基数与外部排序/.test(title)) return `<section class="foundation-drill"><div class="coach-kicker">基础计算练习 · 先判断每轮做什么</div><h4>先练增长规律</h4><div class="foundation-list"><div class="foundation-q"><b>1</b><span>每次只排除一半，通常是？</span><button data-foundation-answer="s0" data-correct="1">log n</button><button data-foundation-answer="s0">n²</button><em data-foundation-result="s0"></em></div><div class="foundation-q"><b>2</b><span>两层各循环 n 次，通常是？</span><button data-foundation-answer="s1" data-correct="1">n²</button><button data-foundation-answer="s1">n</button><em data-foundation-result="s1"></em></div></div></section>`;
  return '';
}

function genericCoach(title) { return `
  <section class="understand-coach" aria-label="读图和讲解提示">
    <div class="coach-kicker">看懂这一张卡的顺序</div>
    <div class="understand-grid"><div><b>① 先看图</b><span>找出谁和谁相连，箭头从哪里走到哪里。</span></div><div><b>② 再说人话</b><span>把术语换成“谁在做什么”，再回到教材名词。</span></div><div><b>③ 最后做题</b><span>先圈题目里的数字或关键词，再按卡片步骤走。</span></div></div>
  </section>`; }


function firstSentence(value) {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  if (!text) return '先看这一节的重点，再按例题一步一步练习。';
  const match = text.match(/^(.{28,150}?[。！？!?])/);
  return (match ? match[1] : `${text.slice(0, 108)}${text.length > 108 ? '…' : ''}`);
}

function simplifyStudyPath(panel) {
  const card = panel.querySelector('.ss-steps');
  if (!card || card.dataset.sitePath === '1') return;
  const heading = card.querySelector('h4');
  const list = card.querySelector('ol');
  if (!heading || !list) return;
  heading.textContent = '🧭 网站学习路径（照顺序走）';
  panel.querySelectorAll('.ss-textbook').forEach((node) => {
    node.textContent = '网站学习内容 · 直接按卡片步骤学习';
  });
  const lessonTop = document.querySelector('.lesson-top');
  if (lessonTop) {
    const walker = document.createTreeWalker(lessonTop, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (node.nodeValue.includes('来源：')) node.nodeValue = node.nodeValue.replace(/来源：[^\n]*/, '学习方式：直接在本站完成');
    });
  }
  list.innerHTML = [
    '先看上方“一图看懂”，说出图里谁和谁相连、数据往哪里走。',
    '从第 1 小节开始，先读“一句话重点”，再看配图和例题。',
    '遇到不懂的地方，点“展开完整解释”，跟着步骤边看边算。',
    '做完本卡自测，再完成下方“学完就练”；错题回到对应小节重看。',
  ].map((text, index) => `<li><b>${index + 1}</b><span>${esc(text)}</span></li>`).join('');
  card.insertAdjacentHTML('afterbegin', '<p class="site-only-note">本页已经把需要的知识整理好了，可以直接在网站学习，不需要另外翻教材。</p>');
  card.dataset.sitePath = '1';
}

function simplifyTextBlocks(panel) {
  const blocks = panel.querySelectorAll('.ss-overview .ss-rich, .ss-section .ss-rich');
  blocks.forEach((block) => {
    if (block.dataset.compact === '1') return;
    const original = block.innerHTML;
    const summary = firstSentence(block.textContent);
    block.innerHTML = `<p class="compact-summary">${esc(summary)}</p><details class="compact-details"><summary>展开完整解释</summary><div class="compact-full">${original}</div></details>`;
    block.dataset.compact = '1';
  });
}

function enhance() {
  const panel = document.querySelector('.ss-panel');
  if (!panel) return;
  const title = panel.querySelector('.ss-head h3')?.textContent?.trim() || '';
  if (!title || panel.dataset.coachTitle === title) return;
  panel.querySelectorAll('.math-coach,.understand-coach').forEach((node) => node.remove());
  const overview = panel.querySelector('.ss-overview');
  if (!overview) return;
  const coach = formulaCoach(title) || genericCoach(title);
  overview.insertAdjacentHTML('afterend', coach);
  const drill = foundationDrill(title);
  if (drill) panel.querySelector('.math-coach')?.insertAdjacentHTML('afterend', drill);
  simplifyStudyPath(panel);
  simplifyTextBlocks(panel);
  panel.dataset.coachTitle = title;
}


document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-foundation-answer]');
  if (!button) return;
  const key = button.dataset.foundationAnswer;
  const result = button.parentElement?.querySelector(`[data-foundation-result="${key}"]`);
  if (!result) return;
  const correct = button.dataset.correct === '1';
  result.textContent = correct ? '✓ 对了，继续下一题' : '再想一步，先看单位或公式';
  result.className = correct ? 'is-correct' : 'is-retry';
  button.parentElement.querySelectorAll('button').forEach((item) => item.classList.remove('chosen'));
  button.classList.add('chosen');
});

const observer = new MutationObserver(enhance);
observer.observe(document.body, { childList: true, subtree: true });
enhance();
