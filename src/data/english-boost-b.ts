// 学位英语提分专题 B（模块 id 66—70）：王依然 2026-12-26 学位英语模考失分点定制
// 题目均为自编模拟题（非官方真题），source 已如实标注；本文件只含 5 个 Module 与 13 题/模块。
import type { Module } from './course';
import type { Question } from './types';

const SOURCE_MODULE = '提分技巧自编（非官方真题，据王依然2026-12-26学位英语模考错题定制）';
const SOURCE_QUESTION = '提分技巧自编（非官方真题，据2026-12-26模考失分点设计）';

const q66 = (
  id: string,
  q: string,
  options: string[],
  answer: number,
  explain: string,
  passage: string,
  passageLabel: string,
): Question => ({
  id,
  topic: '阅读观点态度题：褒贬词定位与选项词库',
  q,
  options,
  answer,
  source: SOURCE_QUESTION,
  explain,
  passage,
  passageLabel,
});

const q67 = (
  id: string,
  q: string,
  options: string[],
  answer: number,
  explain: string,
): Question => ({
  id,
  topic: '英译汉：四层剥洋葱断句与短语意译',
  q,
  options,
  answer,
  source: SOURCE_QUESTION,
  explain,
});

const q68 = (
  id: string,
  q: string,
  options: string[],
  answer: number,
  explain: string,
): Question => ({
  id,
  topic: '写作 120 词扩容术：观点＋原因＋例子三步扩',
  q,
  options,
  answer,
  source: SOURCE_QUESTION,
  explain,
});

const q69 = (
  id: string,
  q: string,
  options: string[],
  answer: number,
  explain: string,
): Question => ({
  id,
  topic: '写作零失误检查清单与高频替换词块',
  q,
  options,
  answer,
  source: SOURCE_QUESTION,
  explain,
});

const q70 = (
  id: string,
  q: string,
  options: string[],
  answer: number,
  explain: string,
  passage?: string,
  passageLabel?: string,
): Question => ({
  id,
  topic: '完形三步定位法与 120 分钟考场时间表',
  q,
  options,
  answer,
  source: SOURCE_QUESTION,
  explain,
  ...(passage ? { passage, passageLabel } : {}),
});

export const BOOST_66_70: Module[] = [
  {
    id: 66,
    no: '66',
    title: '阅读观点态度题：褒贬词定位与选项词库',
    sub: '圈评价词、抓转折后立场、用末段呼吁句定褒贬，配合正负中词库排除干扰项',
    minutes: '35 分钟',
    source: SOURCE_MODULE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先圈作者直接评价的形容词副词，再看 but/however 之后的立场，末段呼吁句定正负，他人转述不计入作者态度。',
    content: `<p class="lead"><b>一句话口诀：态度看转折后，褒贬词定立场，别人说的话不算数。</b></p>
<table>
<thead><tr><th>动作</th><th>操作要点</th></tr></thead>
<tbody>
<tr><td>圈评价词</td><td>扫读全文，标出形容词、副词等评价词</td></tr>
<tr><td>抓转折信号</td><td>盯 but / however / yet / still 之后作者本人的立场句</td></tr>
<tr><td>读末段呼吁</td><td>看末段建议句，判断支持还是批评</td></tr>
<tr><td>配词库定项</td><td>按正、负、中三类词库逐项排除</td></tr>
</tbody>
</table>
<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;margin:6px 0">
<rect x="10" y="28" width="140" height="36" rx="6" fill="#e8f1ff" stroke="#4a76c9"/>
<text x="80" y="50" text-anchor="middle" font-size="13">定位评价词</text>
<line x1="150" y1="46" x2="186" y2="46" stroke="#4a76c9" stroke-width="2" marker-end="url(#a66)"/>
<rect x="190" y="28" width="140" height="36" rx="6" fill="#f3e8ff" stroke="#8a63c9"/>
<text x="260" y="50" text-anchor="middle" font-size="13">锁定转折立场</text>
<line x1="330" y1="46" x2="366" y2="46" stroke="#8a63c9" stroke-width="2" marker-end="url(#a66)"/>
<rect x="370" y="28" width="140" height="36" rx="6" fill="#eaf7ec" stroke="#4c9a5a"/>
<text x="440" y="50" text-anchor="middle" font-size="13">核对末段呼吁</text>
<line x1="510" y1="46" x2="546" y2="46" stroke="#4c9a5a" stroke-width="2" marker-end="url(#a66)"/>
<rect x="550" y="28" width="120" height="36" rx="6" fill="#fdeee8" stroke="#c97a4a"/>
<text x="610" y="50" text-anchor="middle" font-size="13">词库匹配选项</text>
<defs><marker id="a66" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#666"/></marker></defs>
</svg>
<h3>① 一句话口诀与适用题型</h3>
<p><b>口诀：</b>态度看转折后，褒贬词定立场，别人说的话不算数。<b>一眼认出信号：</b>题干出现 <code>attitude</code>、<code>tone</code>、<code>feel about</code>，选项是 Positive / Critical / Doubtful / Neutral 一类褒贬立场词，就是态度题。<b>术语大白话注解：</b>态度题问的是<b>作者本人</b>对话题的褒贬立场；<code>Neutral</code> 指作者两边陈述不偏不倚；<code>indifferent</code> 是漠不关心，作者肯花篇幅写议论文通常不是完全漠然；<code>ambiguous</code> 是模棱两可、立场不清，属于需要谨慎排除的项。</p>
<p><b>词对号入座：</b>看到作者肯定、鼓励、建议效仿的措辞，归正面；看到质疑、反对、批评的措辞，归负面；两边陈述分量相当、没有倾向词，才归中立。做题时先在题干圈出被评价的对象，避免把修饰别的事物的褒贬词错配到本题上；引用人物说的话要先剥离，不计入作者本人立场。</p>
<h3>② 3—4 步考场操作流程</h3>
<table>
<thead><tr><th>步骤</th><th>动作</th><th>判据</th></tr></thead>
<tbody>
<tr><td>第一步</td><td>圈作者评价词，区分他人话语与作者立场</td><td>引号内、第三人称转述的观点不算作者本人态度</td></tr>
<tr><td>第二步</td><td>抓住 but / however / yet / still 等转折词，读转折之后的立场句</td><td>转折后常是真实态度，前文或是铺垫</td></tr>
<tr><td>第三步</td><td>看末段建议句、呼吁句：give it a chance / should encourage / worth trying 属正面；cautious / doubtful / critical / opposed / skeptical 成对匹配负面</td><td>肯定鼓励归正面，质疑批评归负面</td></tr>
<tr><td>第四步</td><td>词库逐项排除，核对题干对象与立场</td><td>褒贬方向与选项一致，不选需假设项</td></tr>
</tbody>
</table>
<p><b>词库速记：</b>正面 Positive / Supportive / Sympathetic / Favorable；负面 Critical / Opposed / Doubtful / Skeptical / Cautious；中立 Objective / Neutral。<code>indifferent</code>、<code>ambiguous</code> 慎选：议论文作者有明确立场时，漠然与含糊一般不是答案。</p>
<p><b>排除顺序：</b>先按基调方向剔除相反项，再核对转折后立场；剩下两项接近时，回到末段呼吁句找最直接的依据，不选需要自己补充背景知识才能成立的一项。态度题的答案一定能在评价句、转折句或呼吁句里找到对应词，不靠通读印象定案。</p>
<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>
<p><b>原题 en2-35：</b>文章讲 repair cafés（维修咖啡馆），题干问作者对维修咖啡馆的态度，末句为 <code>before you throw it away, give it one more chance.</code> → <b>改对后：</b>选 <code>Positive.</code> → <b>一句话为什么：</b>末句呼吁"再给它一次机会"，加上 Still 之后"运动仍在继续壮大"，是明确的正面支持信号；不把文中志愿者 Maria 的转述当成作者本人评价。</p>
<p><b>全新示范：</b>一篇介绍城市骑行道的短文，前文承认骑行道在维护上还有小问题，<b>but</b> 之后作者写道 cities should encourage more people to ride, and these lanes are a worthwhile investment；末段建议把骑行道网络继续延伸。→ <b>判断：</b>转折后肯定其价值、末段呼吁继续投入，作者立场为正面支持（Supportive / Positive）。</p>
<p><b>再看一类易混项：</b>短文只客观介绍某措施的成本与收益，通篇未出现作者评价词和呼吁句，选项里的 Objective 指客观陈述；若通篇有明确鼓励或批评，就不能再选 Neutral 或 Indifferent。判断时把选项立场词与原文倾向词逐个配对，配不上的项先排除。</p>
<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>
<ul>
<li><b>避坑一：</b>把文中引用别人说的好话或坏话当成作者态度，引号与第三人称转述要先剥离。</li>
<li><b>避坑二：</b>看到议论文就随手选 indifferent（漠不关心）或 ambiguous（模棱两可），作者有明确褒贬词时这两项通常排除。</li>
<li><b>避坑三：</b>只凭某一段的个别褒贬词定立场，忽略 but / however 之后的反转；一定要读到末段呼吁句再落笔。</li>
</ul>
<p><b>建议用时：</b>态度题单题 3—4 分钟：半分钟读题干圈主题词，两分钟回原文定位评价句与转折句，半分钟比对选项。<b>提分逻辑：</b>本次模考态度题 0/1，本专题目标是把这 1 分稳拿住；定位评价词时同时区分句子主语是作者还是被引述的人，转折词后的立场句优先于开头背景句。配合阅读细节、主旨方法，把阅读部分从 12 分推向 14—17 分区间，属于方法到位即可避免的失分，不承诺必涨分。</p>
<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：<code>https://manage.eblcu.cn/specls/cls/999301/4/59.pdf</code>；<code>https://manage.eblcu.cn/specls/cls/999301/3/2/37.pdf</code>；<code>https://xwyylm.webtrn.cn/cms/zytz/3866.htm</code></div>`,
    mini: q66(
      'eb66m',
      'What is the author\'s attitude toward the extended opening hours of the community library?',
      ['Positive.', 'Doubtful.', 'Critical.', 'Neutral.'],
      0,
      '按第一步圈出作者直接评价的形容词：短文末段作者称延长开放时间是 a worthwhile service，并建议其他社区效仿，属正面肯定；Doubtful 是怀疑、Critical 是批评，文中没有质疑或指责依据；Neutral 要求两边陈述不偏不倚，与作者明确建议扩大推广的立场不符。',
      'The community library has kept its doors open until nine o\'clock in the evening for the past three months. More students and retired residents have come to read, borrow books, and use the quiet study tables. Staff say the evening crowd has been polite and orderly, and no extra trouble has been reported. Some nearby libraries have shortened their hours to save money, but this library\'s board chose to keep the lights on. The librarian says the extended service is a worthwhile investment in neighborhood life, and she hopes other communities will follow the same pattern. She also notes that a small reading corner for children has become the most popular spot after dinner.',
      'Passage 1',
    ),
    levels: {
      basic: [
        q66(
          'eb66b01',
          'How does the author feel about working from home for new employees?',
          ['Supportive.', 'Cautious.', 'Enthusiastic.', 'Neutral.'],
          1,
          '按第二步抓转折信号：短文先说远程办公省时间，但 However 之后指出新人缺少面对面指导、项目推进变慢，作者建议新人仍定期到岗，立场是保留与谨慎；Supportive 与 Enthusiastic 都是正面热衷，与转折后保留态度相反；Neutral 要求不偏不倚，而作者给出了明确的倾向性建议。',
          'Working from home saves the daily commute and gives people a quiet room of their own. Many experienced employees finish their tasks without stepping into the office all week. However, new hires often find that training, feedback, and quick questions are harder to handle through messages alone. A junior designer in one study said she waited two days for an answer to a simple question, while in the office she could have turned around and asked at once. The author suggests that fresh graduates should spend part of each week in the workplace before relying on remote work. He also warns that isolation may slow the very first projects that shape a young career.',
          'Passage 2',
        ),
        q66(
          'eb66b02',
          'The author\'s attitude towards shared bicycles in the city can be described as ______.',
          ['Positive.', 'Objective.', 'Skeptical.', 'Opposed.'],
          2,
          '按第三步读末段呼吁：短文承认共享单车方便短途出行，但作者连续追问车辆维修、押金与长期运营能否持续，措辞是 doubts whether it can last，属怀疑保留；Positive 与 Opposed 分别是全面肯定和彻底反对，作者并未全盘否定或支持；Objective 要求中立陈述，而作者表达了明确的疑虑倾向。',
          'Shared bicycles have appeared on almost every street corner in the past two years. Riders can pick up a bike near a subway station and leave it near the next bus stop, which saves a short walk in bad weather. The companies promised green transport and cheap rides. Yet piles of broken bikes line some sidewalks, and users wonder where the repair team is. The author doubts whether the operators can keep the service running without steady income, and she questions whether the deposit system protects the riders\' money. She does not say the bicycles should disappear, but she does not see clear evidence that the model is stable yet.',
          'Passage 3',
        ),
        q66(
          'eb66b03',
          'What is the author\'s attitude toward using mobile phones in class?',
          ['Sympathetic.', 'Doubtful.', 'Neutral.', 'Opposed.'],
          3,
          '按第一步圈评价词：题干问的是作者对“课堂上使用手机”的态度（选 D，Opposed）。短文作者认为手机分散注意、打乱课堂节奏，主张把手机留在教室外，立场明确反对课堂上使用手机；Sympathetic（A）是同情理解，若问对“禁止手机的规定”的态度才可考虑，放在本题属对象错位；Doubtful（B）是心存疑虑、Neutral（C）是不偏不倚，均与作者明确主张手机移出教室的立场不符。',
          'A growing number of schools now collect mobile phones before class and return them after the last bell. Teachers argue that a buzzing screen pulls a student\'s eyes away from the blackboard and breaks the flow of a whole lesson. The author agrees and writes that a phone on the desk is harmful to concentration, especially for those who are already weak in self-control. She adds that games and messages wait quietly in the pocket and demand attention the moment the teacher turns to write. She believes such devices should be kept outside the classroom during study hours, and that family contact can go through the school office if anything urgent happens.',
          'Passage 4',
        ),
        q66(
          'eb66b04',
          'How does the author feel about the new street lighting in the old neighborhood?',
          ['Positive.', 'Critical.', 'Neutral.', 'Opposed.'],
          0,
          '按第三步核对末段呼吁：短文写老街区新装路灯后夜路更安全、老人散步更安心，作者称改变是 clearly improved and welcome，属正面肯定；Critical 是批评、Opposed 是反对，文中没有负面评价；Neutral 要求两边陈述，与作者明确欢迎这一改造的立场不符。',
          'The old neighborhood had narrow lanes that turned dark as soon as the sun went down. Elderly residents stopped going out after dinner for fear of stepping into a hole or a loose stone. Last spring, the city installed new street lamps along the main lanes. The lights are soft but bright enough to read a street sign. Residents now chat at the gate after supper, and children ride their bikes around the square. The author reports that the change is clearly improved and welcome, with fewer complaints about unsafe corners. She suggests the same lighting plan should reach the remaining side lanes next year, and praises the workers who finished the job without blocking the road.',
          'Passage 5',
        ),
      ],
      improve: [
        q66(
          'eb66i01',
          'What is the author\'s attitude toward smartphone training courses for the elderly?',
          ['Critical.', 'Supportive.', 'Doubtful.', 'Indifferent.'],
          1,
          '按第二步抓转折后立场：短文先讲老人学手机的困难，但 However 之后作者写课程让老人能视频联系家人、属于 genuine benefit，建议继续开办，属正面支持；Critical 是批评、Doubtful 是怀疑，与作者肯定语气相反；Indifferent 是漠不关心，作者花篇幅介绍成效并建议推广，不可能是漠然。',
          'Many elderly people watch their children and grandchildren chat through video calls while they stay at home alone. A community center now runs free short courses that teach seniors to make video calls, read news, and pay bills by phone. The first class moved slowly, and some students forgot a step as soon as they left the room. However, after several sessions, most learners could message their family without help. The author calls these courses a genuine benefit to lonely seniors, and she hopes volunteers will keep offering them at weekends. She also notes that a small printed card with basic steps is the most useful gift for learners after class.',
          'Passage 6',
        ),
        q66(
          'eb66i02',
          'The author\'s attitude toward pre-made meals served in school canteens can be described as ______.',
          ['Sympathetic.', 'Positive.', 'Doubtful.', 'Objective.'],
          2,
          '按第一步圈评价词：短文作者反复追问预制菜的营养搭配、食材来源与加热后口感，措辞是 wonders whether 与 questions about，属心存疑虑；Sympathetic 是同情、Positive 是正面肯定，文中没有肯定或同情的依据；Objective 要求纯中立陈述，作者已表达出明确的担忧倾向。',
          'Pre-made meals are now heated in more school canteens instead of cooked on site. Suppliers say the dishes are packed cleanly and served within minutes, which cuts waiting time and lowers food waste. The author looks at the same trays and asks several questions: how long the vegetables have been stored, what the oil is like after repeated heating, and whether children still receive enough fresh fruit. She wonders whether the cost saving reaches the students\' plates in real nutrition. She does not call the practice illegal, but she questions the canteen\'s choice without a printed ingredient list on each tray. She urges parents to ask what happens behind the kitchen door.',
          'Passage 7',
        ),
        q66(
          'eb66i03',
          'How does the author feel about the night running group in the residential area?',
          ['Neutral.', 'Critical.', 'Skeptical.', 'Sympathetic.'],
          3,
          '按第三步读末段：短文描写夜跑团互相等候、新手也被鼓励，作者称氛围 cheerful and encouraging，态度是理解与认同；Neutral 是中立、Critical 是批评、Skeptical 是怀疑，均与作者正面描述和肯定语气不符。',
          'After sunset, a group of neighbors put on trainers and run along the riverside path three times a week. The group was started by a young woman who used to run alone and often gave up after two blocks. Now faster members slow down beside newcomers, and no one leaves the back of the line behind. They share water, simple breathing tips, and short stories about work during the warm-up. The author describes the mood as cheerful and encouraging, and says the group has turned exercise into a social habit rather than a lonely chore. She notes that even the quietest runner in the line smiles when the group stops at the bench for a rest.',
          'Passage 8',
        ),
        q66(
          'eb66i04',
          'What is the author\'s attitude toward rooftop gardens on office buildings?',
          ['Positive.', 'Critical.', 'Neutral.', 'Opposed.'],
          0,
          '按第二步抓转折后立场：短文承认屋顶花园需要维护成本，但 Yet 之后作者写它降温、养眼、缓解压力，建议扩大试点，属正面肯定；Critical 是批评、Opposed 是反对，与建议扩大的立场相反；Neutral 要求中立，作者明确认可其价值。',
          'Roof gardens were once found only on a few tall buildings, where soil and weight make the project costly. Workers must water the plants and check the drainage before rain comes. Yet a garden on a roof brings real benefits in summer: the plants cool the rooms below, and staff can eat lunch among green leaves instead of staring at a screen. The author calls the practice worth expanding to more office blocks, and suggests companies share tools and a part-time gardener. He adds that a few flowers and herbs already improve the mood of anyone who steps upstairs at noon.',
          'Passage 9',
        ),
      ],
      challenge: [
        q66(
          'eb66c01',
          'The author\'s attitude toward online translation tools as an aid to English study can be described as ______.',
          ['Supportive.', 'Objective.', 'Opposed.', 'Enthusiastic.'],
          1,
          '按第四步用词库匹配：短文既写翻译工具能快速查词义、对照句法，又写它不能替代自己的背诵与写作练习，两边平衡陈述、未偏向热衷或否定，属客观中立；Supportive 与 Enthusiastic 都是正面热衷，Opposed 是彻底反对，均与两边平衡的措辞不符。',
          'Online translation tools now turn a paragraph into another language within a second, and learners can check a tricky word or sentence in a few taps. They help readers follow a passage they could not manage alone, and they show how a Chinese idea can be rebuilt in English. The author also points out that a translated line hides the vocabulary and grammar a learner would otherwise have to remember. He notes that students who paste every sentence into the tool rarely write a paragraph on their own. The piece weighs the convenience against the practice it replaces, and concludes that the tool is a helper, not a substitute for regular study. No strong praise or blame runs through the discussion.',
          'Passage 10',
        ),
        q66(
          'eb66c02',
          'How does the author feel about after-school care programs for primary school children?',
          ['Positive.', 'Opposed.', 'Doubtful.', 'Sympathetic.'],
          2,
          '按第一步圈评价词：短文作者肯定托管解决家长接送难题，但连续追问辅导质量、作业完成度与活动安排，措辞是 unclear whether quality holds 与 worries about，属保留疑虑；Positive 是全面肯定、Opposed 是反对，与作者追问保留的立场相反；Sympathetic 是同情，文中没有同情式表达。',
          'After-school care keeps primary children in the classroom until their parents finish work, so no child waits alone at the school gate. Staff supervise homework, games, and a short rest between lessons. The author agrees that the service fills a real gap for working families. Still, she worries about what happens inside the room: whether homework is checked carefully, whether children sit quietly for too long, and whether the games are more than empty waiting time. She says the value of the program is unclear without a clear timetable and trained staff. She hopes the next term brings written records, but for now she holds back from praising the arrangement as fully successful.',
          'Passage 11',
        ),
        q66(
          'eb66c03',
          'What is the author\'s attitude toward the strict fixed-point garbage sorting rule in the neighborhood?',
          ['Supportive.', 'Neutral.', 'Doubtful.', 'Critical.'],
          3,
          '按第二步抓转折后立场：短文先承认垃圾分类的环保意义，But 之后作者写定点投放对夜班居民不公平、时间安排不合理，属明确批评；Supportive 是支持、Neutral 是中立、Doubtful 只是心存疑虑，均与作者明确指出不合理之处并要求调整的立场不符。',
          'Sorting garbage protects the environment, and every household is asked to sort paper, plastic, and food waste before it leaves the home. The neighborhood set two fixed sorting stations with staff checking each bag during the evening rush. But the author finds the rule unfair to residents who work night shifts and return after the stations close. They must carry bags home or wait until the next day, which beats the purpose of sorting. She also writes that the check point opens only twice a day, while families with small children produce waste through the evening. She calls the schedule unreasonable and asks the community to add a late slot instead of blaming residents one by one.',
          'Passage 12',
        ),
        q66(
          'eb66c04',
          'What is the author\'s attitude toward the museum family day at weekends?',
          ['Positive.', 'Skeptical.', 'Neutral.', 'Opposed.'],
          0,
          '按第三步读末段呼吁：短文写博物馆亲子日让孩子动手参与、家长也能重新了解展品，作者称活动 should be praised and valuable，属正面肯定；Skeptical 是怀疑、Opposed 是反对，与肯定语气相反；Neutral 要求不偏不倚，作者明确建议其他场馆效仿。',
          'Museums used to be quiet rooms where visitors walked past glass cases in silence. On weekend family days, a local museum now sets up simple hands-on tables: children match old coins with their history, draw a traditional vase, and ask guides why an object was made. Parents sit beside them and read the short exhibits together. The author says the day should be praised, because it turns a passive visit into something children remember. He notes that even shy children raise a hand when the guide asks a simple question. He hopes other museums keep the same pattern and print a small card with activities for younger visitors.',
          'Passage 13',
        ),
      ],
    },
  },
  {
    id: 67,
    no: '67',
    title: '英译汉：四层剥洋葱断句与短语意译',
    sub: '先定主干主谓宾，再剥介词与从句修饰包，定语前置、短语按语境通顺意译',
    minutes: '35 分钟',
    source: SOURCE_MODULE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先找谓语动词定主干，再剥修饰包，定语后置译成“……的”，短语和生词按上下文译成通顺中文，不逐字硬拼。',
    content: `<p class="lead"><b>一句话口诀：先找主谓宾，再剥修饰包，定语往前放，短语按语境译。</b></p>
<table>
<thead><tr><th>动作</th><th>操作要点</th></tr></thead>
<tbody>
<tr><td>找谓语定主干</td><td>圈出谓语动词，先确定主干主语、谓语、宾语</td></tr>
<tr><td>剥掉修饰包</td><td>剥掉介词短语、插入语，露出句子骨架</td></tr>
<tr><td>拆从句非谓语</td><td>拆从句修饰，后置定语译成前置</td></tr>
<tr><td>意译与回指</td><td>短语意译、代词回指，被动转主动</td></tr>
</tbody>
</table>
<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;margin:6px 0">
<rect x="10" y="28" width="140" height="36" rx="6" fill="#e8f1ff" stroke="#4a76c9"/>
<text x="80" y="50" text-anchor="middle" font-size="13">确定主干主谓宾</text>
<line x1="150" y1="46" x2="186" y2="46" stroke="#4a76c9" stroke-width="2" marker-end="url(#a67)"/>
<rect x="190" y="28" width="140" height="36" rx="6" fill="#f3e8ff" stroke="#8a63c9"/>
<text x="260" y="50" text-anchor="middle" font-size="13">剥掉介词插入语</text>
<line x1="330" y1="46" x2="366" y2="46" stroke="#8a63c9" stroke-width="2" marker-end="url(#a67)"/>
<rect x="370" y="28" width="140" height="36" rx="6" fill="#eaf7ec" stroke="#4c9a5a"/>
<text x="440" y="50" text-anchor="middle" font-size="13">定语从句前置</text>
<line x1="510" y1="46" x2="546" y2="46" stroke="#4c9a5a" stroke-width="2" marker-end="url(#a67)"/>
<rect x="550" y="28" width="120" height="36" rx="6" fill="#fdeee8" stroke="#c97a4a"/>
<text x="610" y="50" text-anchor="middle" font-size="13">通顺意译</text>
<defs><marker id="a67" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#666"/></marker></defs>
</svg>
<h3>① 一句话口诀与适用题型</h3>
<p><b>口诀：</b>先找主谓宾，再剥修饰包，定语往前放，短语按语境译。<b>一眼认出题型：</b>英译汉段落或长句，题干给出英文原句，要求选出最通顺、最贴合原意的中文译文。<b>术语大白话：</b>"剥洋葱"就是从外往里一层层拆：先留骨架，再补修饰；"定语前置"指英文放在名词后面的修饰成分，译成中文要放到名词前面说"……的"；"意译"不是改变原意，而是按中文习惯把短语和生词译通顺。断句时先读全句再动笔，遇到长句先在草稿上分主干和修饰两行，译文每句对应一个完整意思，不把一个意思拆散成生硬的短句。</p>
<h3>② 3—4 步考场操作流程</h3>
<table>
<thead><tr><th>步骤</th><th>动作</th><th>判据</th></tr></thead>
<tbody>
<tr><td>第一步</td><td>找谓语定主干，先译谁做了什么</td><td>主干清楚后再补修饰，不在生词上卡住</td></tr>
<tr><td>第二步</td><td>剥掉介词短语、插入语，把长句切成可读的短句</td><td>介词短语多表时间、地点、方式，剥出后骨架更清楚</td></tr>
<tr><td>第三步</td><td>从句后置定语译成中文“……的”</td><td>对准修饰对象，不拆成独立句</td></tr>
<tr><td>第四步</td><td>短语意译、代词回指，被动灵活译</td><td>译文通顺、原意不变，代词能在中文里找到所指</td></tr>
</tbody>
</table>
<p><b>两个高频专项：</b><code>while</code> 连接两个平行对照分句时，常译"而 / 然而"，前后语义对比要译出来；生词不认识时，根据上下文和搭配推大意，译成通顺中文，不按字面硬拼。本次模考你已译对 <code>fair to everyone</code>（对人人公平）、<code>whether…or…</code>（无论……还是……）、<code>not…but…</code>（不是……而是……）、<code>make better use of</code>（更好利用），这些搭配不再重讲。</p>
<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>
<p><b>原题 55 题短语一：</b><code>give back to society</code> → <b>改对后：</b>译"回馈社会" → <b>一句话为什么：</b><code>give back</code> 在此语境指把所得回报给社会，不是"返回"，按短语整体意译，不能逐字拆成"社会关系返回"。练习时每句先口头说出一遍中文主干再落笔写修饰，能明显减少漏译后置定语和被动结构的情况，平时训练按每段八分钟限时完成。</p>
<p><b>原题 55 题短语二：</b><code>make a difference</code> → <b>改对后：</b>译"带来改变 / 产生影响" → <b>一句话为什么：</b><code>difference</code> 在此是"影响、不同之处"，不是"差异"，短语整体意为带来改变；"消除差异"是把 difference 按字面误译。</p>
<p><b>原题 56 题：</b><code>while</code> 对比句（前句讲一部分人，后句讲另一部分人）→ <b>改对后：</b><code>while</code> 译"而 / 然而"，前后对照关系译出来 → <b>一句话为什么：</b>对照分句之间是平行比较，不能把 while 译成时间连词"当……时"而丢掉对比。</p>
<p><b>全新示范：</b><code>The books borrowed from the community library are kept on the shelf near the door.</code> → 先定主干 The books are kept on the shelf；剥出过去分词 borrowed from… 作后置定语，前置成"从社区图书馆借来的书"；被动 are kept 译"放在"。全句：从社区图书馆借来的书放在门口附近的架子上。</p>
<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>
<ul>
<li><b>避坑一：</b>逐字硬拼，把熟词僻义按最常用义译，遇到短语不看整体语境。</li>
<li><b>避坑二：</b>后置定语不前置、从句不拆分，译文出现翻译腔长句，读不通。</li>
<li><b>避坑三：</b>代词不回指，it / they / its 直译出来却看不出指谁；被动句一律硬译"被"，句子生硬。</li>
</ul>
<p><b>建议用时：</b>英译汉两段共约 20 分钟：每段先 2 分钟通读断句，8 分钟逐句译，2 分钟回读通顺、补回指代。被动句先找施受关系，再决定译受到、得以还是被；代词回指先在本句找所指，找不到再向上一句追溯。<b>提分逻辑：</b>本次模考英译汉 13/20（55 题 6/10、56 题 7/10），共失 7 分，失分集中在短语误译与对比句漏译；本专题针对这几处把断句和意译步骤练熟，目标是减少短语与长句上的冤枉分，不承诺必涨分。</p>
<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：<code>https://xuewei.zikaosw.cn/news/13005.html</code>；<code>https://cdn.yun.sooce.cn/6/21979/pdf/1698052581262e8853968c26514a80e8baa35c5fbec83.pdf</code>；<code>https://manage.eblcu.cn/specls/cls/999301/3/2/37.pdf</code></div>`,
    mini: q67(
      'eb67m',
      '句中 <code>give back to society</code> 最恰当的中文译文是哪一项？原句：People who have received help should give back to society when they can.',
      ['回馈社会', '社会关系返回', '把社会还给他人', '回到社会当中去'],
      0,
      '按第四步短语整体意译：give back 在此指把所得回报给社会，"回馈社会"贴合语境；"社会关系返回"是把 give back 拆成字面硬拼；"把社会还给他人"改变了短语原意，把 society 当成可归还的对象；"回到社会当中去"误把 give back 理解成返回某地，丢了回报之意。',
    ),
    levels: {
      basic: [
        q67(
          'eb67b01',
          '句中 <code>make a difference</code> 最恰当的中文译文是哪一项？原句：One warm letter from a reader can make a difference to a new writer.',
          ['消除彼此差异', '带来改变、产生影响', '制造出不同意见', '找出其中差别'],
          1,
          '按第四步短语整体意译：make a difference 意为带来改变、产生影响；"消除彼此差异"把 difference 误译成"差异"并加了消除动作；"制造出不同意见"把 difference 误读成意见分歧；"找出其中差别"把短语误译成辨析差别，均与原意不符。',
        ),
        q67(
          'eb67b02',
          '句中 <code>while</code> 连接两个对照分句，最恰当的译法是哪一项？原句：Some residents welcome the new park, while others worry about the cost.',
          ['当……的时候，表时间', '因为，引出原因', '而 / 然而，前后对照译出', '除非，引出条件'],
          2,
          '按第二步对比句专项：while 连接平行对照分句时译"而 / 然而"，前后两种态度对比要译出来；"当……的时候"误把对照连词当成时间连词；"因为"误判为因果；"除非"误判为条件，均丢了对照关系。',
        ),
        q67(
          'eb67b03',
          '被动句 <code>are respected</code> 在本句中最恰当的译法是哪一项？原句：Volunteers who help the elderly are respected in this community.',
          ['被尊重着持续', '尊重他们自己', '正在尊重他人', '受到尊重'],
          3,
          '按第四步被动转主动：are respected 表被动，语境译"受到尊重"最自然；"被尊重着持续"硬留"被"且多出持续义；"尊重他们自己"把被动误成反身主动；"正在尊重他人"把被动误成主动进行，主语与施受关系颠倒。',
        ),
        q67(
          'eb67b04',
          '后置定语 <code>borrowed from the library</code> 最恰当的中文处理是哪一项？原句：The books borrowed from the library are due on Friday.',
          ['从图书馆借来的书（定语前置）', '书被图书馆借走了，周五到期', '图书馆借书的那些人，周五来', '借书来自图书馆，周五归还'],
          0,
          '按第三步定语前置：过去分词短语 borrowed from the library 后置修饰 books，译成中文前置"从图书馆借来的书"；"书被图书馆借走了"把施受关系译反；"图书馆借书的那些人"把修饰对象换成了人；"借书来自图书馆"未前置，翻译腔且修饰关系不清。',
        ),
      ],
      improve: [
        q67(
          'eb67i01',
          '长句先剥出主干，下列译文骨架正确的是哪一项？原句：The young teacher with a smile on her face helped the students through the difficult exercise.',
          ['微笑的脸帮助学生做完了练习', '年轻老师帮助学生完成难题（剥掉 with 短语）', '学生带着笑容帮助老师讲题', '难题被老师和笑容一起解决'],
          1,
          '按第一、二步找谓语定主干、剥介词短语：主干 The young teacher helped the students，with a smile… 是修饰老师的介词短语；"微笑的脸帮助学生"把介词短语里的名词误当主语；"学生帮助老师"施受颠倒；"难题被老师和笑容一起解决"把修饰成分混入主干，骨架错误。',
        ),
        q67(
          'eb67i02',
          '非谓语修饰包 <code>standing by the window</code> 最恰当的处理是哪一项？原句：The old man standing by the window reads the newspaper every morning.',
          ['老人站在窗边，报纸每天早上读', '窗边站着老人，每天早上读报的人', '站在窗边的老人（修饰前置）', '老人站在窗边和报纸一起读'],
          2,
          '按第三步处理非谓语修饰包：standing by the window 后置修饰 old man，前置成"站在窗边的老人"；"老人站在窗边，报纸每天早上读"把修饰包拆成独立谓语，主干散架；"每天早上读报的人"把修饰关系换成身份；"和报纸一起读"把 newspaper 误当并列参与者。',
        ),
        q67(
          'eb67i03',
          '代词 <code>its</code> 最恰当的回指译法是哪一项？原句：The library updated its opening hours to suit the evening readers.',
          ['它的，保留不译指代', '读者的，指 evening readers', '时间的，指 opening hours', '图书馆的（回指 the library）'],
          3,
          '按第四步代词回指：its 主语所属对应 the library，译"图书馆的"；"保留不译指代"在中文里找不到所指；"读者的"把所有格错挂到 readers；"时间的"错挂到 hours，所属关系判断错误。',
        ),
        q67(
          'eb67i04',
          '短语 <code>look after</code> 在本句中最恰当的意译是哪一项？原句：Neighbors look after the children when parents work late.',
          ['照看、照料', '向后看', '寻找后面的东西', '照顾自己身后'],
          0,
          '按第四步文脉意译：look after 在此语境指照看、照料孩子；"向后看"按字面拆解 look 与 after；"寻找后面的东西"把 after 误读成方位；"照顾自己身后"错挂反身对象，均与句意不符。',
        ),
      ],
      challenge: [
        q67(
          'eb67c01',
          '长句综合断句，最通顺的译文是哪一项？原句：The report written by the research team shows that the new policy benefits most families in the city.',
          ['报告被研究团队写出，政策显示城市家庭受益很多', '研究团队撰写的报告显示，新政策惠及城里大多数家庭', '研究团队写报告，政策被家庭看到后受益', '新政策由研究团队写报告，惠及城市家庭'],
          1,
          '按第一至三步定主干、剥修饰、定语前置：主干 The report shows that…，written by… 作后置定语前置成"研究团队撰写的报告"；"报告被研究团队写出"把定语硬译被动句；"政策被家庭看到后受益"把宾语从句施受关系译乱；"新政策由研究团队写报告"主干错位，把 report 与 policy 混为一谈。',
        ),
        q67(
          'eb67c02',
          '从句 <code>who volunteer at the center</code> 最恰当的处理是哪一项？原句：People who volunteer at the center come from all walks of life.',
          ['人们在中心做志愿者，走各行各业', '志愿者来自中心，生活方式不同', '在中心做志愿者的人，来自各行各业', '中心的人们自愿来过，生活各有不同'],
          2,
          '按第三步定语从句前置：who volunteer at the center 后置修饰 People，前置成"在中心做志愿者的人"；"人们在中心做志愿者，走各行各业"把从句拆成独立句；"志愿者来自中心"把地点与身份译反；"自愿来过，生活各有不同"歪曲 volunteer 与 walks of life 的含义。',
        ),
        q67(
          'eb67c03',
          '生词 <code>tricky</code> 根据上下文最恰当的意译是哪一项？原句：The last question was tricky, and even the careful students hesitated before answering.',
          ['狡猾的人', '泥泞湿滑的路面', '多技巧的表演', '棘手的、容易答错的'],
          3,
          '按第四步生词据上下文意译：tricky 修饰问题，后文"细心的学生也犹豫"说明题目棘手、容易答错；"狡猾的人"把 tricky 误指人；"泥泞湿滑的路面"是另一义项，与题目语境无关；"多技巧的表演"把 trick 误读成表演技巧，均不贴合上下文。',
        ),
        q67(
          'eb67c04',
          '综合复合句最通顺、原意最完整的译文是哪一项？原句：Although the course was short, the skills learned in it have been useful for her daily work.',
          ['虽然课程很短，但学到的技能对她日常工作一直有用', '课程很短，技能被学习后日常工作有用', '尽管课程短，她学习的工作一直有用', '课程虽短，但她为了工作学习技能很有用'],
          0,
          '按全流程拆让步从句、主干与后置修饰：Although 让步保留，the skills learned in it 前置成"学到的技能"，have been useful 译"一直有用"；"技能被学习后"硬译被动；"她学习的工作一直有用"把修饰对象换成工作；"为了工作学习技能"改变了原意因果，主干与修饰均错位。',
        ),
      ],
    },
  },
  {
    id: 68,
    no: '68',
    title: '写作 120 词扩容术：观点＋原因＋例子三步扩',
    sub: '不重讲三段式，只把抽象句按观点＋原因＋具体细节自然扩到 120 词左右',
    minutes: '35 分钟',
    source: SOURCE_MODULE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；每句先给观点，再加原因（Why）和具体例子或细节（时间、数字、地点），句型保持简单正确，不堆生僻高级词。',
    content: `<p class="lead"><b>一句话口诀：观点说完加原因，再补例子和细节，一句自然扩成两三句。</b></p>
<table>
<thead><tr><th>动作</th><th>操作要点</th></tr></thead>
<tbody>
<tr><td>亮观点</td><td>先写出本句要表达的主张，保持句型完整正确</td></tr>
<tr><td>补原因</td><td>用 because / for 等接上为什么，说清理由</td></tr>
<tr><td>加例子</td><td>补具体时间、数字、地点或动作细节，把句子撑起来</td></tr>
<tr><td>顺句意</td><td>回读扩写段落，确认时态、搭配、大小写一致</td></tr>
</tbody>
</table>
<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;margin:6px 0">
<rect x="10" y="28" width="140" height="36" rx="6" fill="#e8f1ff" stroke="#4a76c9"/>
<text x="80" y="50" text-anchor="middle" font-size="13">写出观点句</text>
<line x1="150" y1="46" x2="186" y2="46" stroke="#4a76c9" stroke-width="2" marker-end="url(#a68)"/>
<rect x="190" y="28" width="140" height="36" rx="6" fill="#f3e8ff" stroke="#8a63c9"/>
<text x="260" y="50" text-anchor="middle" font-size="13">接上原因 Why</text>
<line x1="330" y1="46" x2="366" y2="46" stroke="#8a63c9" stroke-width="2" marker-end="url(#a68)"/>
<rect x="370" y="28" width="140" height="36" rx="6" fill="#eaf7ec" stroke="#4c9a5a"/>
<text x="440" y="50" text-anchor="middle" font-size="13">补例子细节</text>
<line x1="510" y1="46" x2="546" y2="46" stroke="#4c9a5a" stroke-width="2" marker-end="url(#a68)"/>
<rect x="550" y="28" width="120" height="36" rx="6" fill="#fdeee8" stroke="#c97a4a"/>
<text x="610" y="50" text-anchor="middle" font-size="13">回读顺句</text>
<defs><marker id="a68" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#666"/></marker></defs>
</svg>
<h3>① 一句话口诀与适用题型</h3>
<p><b>口诀：</b>观点说完加原因，再补例子和细节，一句自然扩成两三句。<b>一眼认出题型：</b>写作时字数不够、句子偏短，需要在不改变要点的前提下把内容补充充实。<b>先说清边界：</b>本次模考你三要点齐全、<code>First / Second / Third</code> 三段结构已经掌握，<b>本专题绝不重讲三段式</b>，只解决约 80 词扩到 120 词左右的自然扩容与句型纠错。<b>术语大白话：</b>"扩容"是把抽象短句补上理由和具体细节，不是堆词；"自然"指加上的内容和原句意思一致，不另起新观点。三步扩句时只围绕题目已给的三个要点展开，原因要和观点直接相关，例子要能支撑这个观点，细节尽量具体到时间、次数、地点或动作。</p>
<h3>② 3—4 步考场操作流程</h3>
<table>
<thead><tr><th>步骤</th><th>动作</th><th>判据</th></tr></thead>
<tbody>
<tr><td>第一步</td><td>保留原观点句，先确认主谓、搭配、拼写正确</td><td>观点句本身无错，再往下扩</td></tr>
<tr><td>第二步</td><td>补原因：用 because / for 接上为什么，说明这样做的理由</td><td>原因与观点一致，不引入新要点</td></tr>
<tr><td>第三步</td><td>补具体例子或细节：时间、次数、数字、地点、具体动作</td><td>细节可感知，不空喊口号</td></tr>
<tr><td>第四步</td><td>回读段落查时态、单复数与搭配</td><td>句型简单正确，不为凑词用没把握的高级句</td></tr>
</tbody>
</table>
<p><b>三步扩句法模板：</b>观点（We should do sports.）＋ 原因（because exercise keeps us strong.）＋ 例子细节（For example, we can take a walk after lunch every day or play ball games twice a week.）。一句短句即可自然扩成两到三句。扩写时先写观点句，确认它本身主谓完整、搭配正确；再补一句原因，最后补一个例子或细节；如果一句扩完词数仍不够，就换下一个要点重复同样三步，而不是在同一句上反复堆形容词。</p>
<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>
<p><b>原稿病句一：</b><code>We should sport</code> → <b>改对后：</b><code>We should do sports</code>（或 take exercise）→ <b>一句话为什么：</b>sport 作名词，"做运动"要说 do sports / take exercise，不能直接把 sport 当动词。</p>
<p><b>原稿病句二：</b><code>keep enough sleep</code> → <b>改对后：</b><code>get enough sleep</code> → <b>一句话为什么：</b>sleep 是不可数名词，搭配用 get enough sleep，不用 keep。</p>
<p><b>原稿病句三：</b><code>drink too soda</code> → <b>改对后：</b><code>drink too much soda</code> → <b>一句话为什么：</b>much 修饰不可数名词 soda，不能省略。</p>
<p><b>原稿病句四：</b><code>Only we keep healthy, We can…</code> → <b>改对后：</b>稳妥句 <code>If we keep healthy, we can live better.</code>；倒装没把握就不写 <code>Only in this way can we…</b> → <b>一句话为什么：</b>普通 If 从句更稳，倒装写错反而失分。</p>
<p><b>原稿病句五：</b><code>Our body is only one</code> → <b>改对后：</b><code>We only have one body</code> → <b>一句话为什么：</b>按中文直译的语序和搭配都不成立，换成主谓宾完整的简单句。</p>
<p><b>其他细节：</b>句中无故大写的 <code>We</code> 改小写 <code>we</code>；<code>walk after lunch</code> 与 <code>every morning</code> 时间矛盾，统一成 <code>take a walk after lunch every day</code>。</p>
<p><b>全新示范短文（约 126 词，已按三步扩句写成，句型保持简单正确）：</b></p>
<p>Health is the most valuable thing for every student. To stay healthy, we should form good habits in daily life. First, we should do sports regularly. For example, we can take a walk after lunch every day or play ball games with friends twice a week. Exercise makes our body strong and our mind clear. Second, we should get enough sleep. Staying up late makes us tired in class the next day, so we should go to bed before eleven at night. We should also drink enough water and not drink too much soda. Third, we only have one body, so we must protect it. If we keep healthy habits, we can study better and enjoy our life. Small steps every day make a real difference.</p>
<p>范文保持简单正确的句型：动名词、情态动词、If 从句都是已掌握的结构，不使用没把握的倒装和生僻词；每句扩写都能在原稿要点上找到对应，不另起话题。扩写完成后，再按专题 69 的清单逐项核对搭配、单复数和大小写。</p>
<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>
<ul>
<li><b>避坑一：</b>为凑字数堆生僻高级词或没把握的长难句，一用就错。</li>
<li><b>避坑二：</b>扩写时另起新要点，偏离题目三要点，前后重复又跑题。</li>
<li><b>避坑三：</b>只加形容词修饰，不补原因和细节，词数上去了内容仍空。</li>
</ul>
<p><b>建议用时：</b>写作预留 20 分钟：5 分钟列要点与短句，10 分钟按三步扩成段落，5 分钟留作零失误检查（与专题 69 衔接）。<b>提分逻辑：</b>本次模考写作 13/20，只写约 80 词，失分主要在字数不足与少量搭配错误；本专题先把词数自然补到 120 词左右，扩写时优先补原因和具体细节，不空堆形容词，再配合检查清单消灭低级错，目标是把写作推向 15—18 分区间，不承诺必涨分。</p>
<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：<code>https://xwyylm.webtrn.cn/cms/zytz/3866.htm</code>；<code>https://www.eol.cn/chengkao/ck-wyw/2025070616041.html</code></div>`,
    mini: q68(
      'eb68m',
      '把短句 "We should do sports." 按观点＋原因＋例子扩写，最自然且语法正确的一项是哪一个？',
      ['We should do sports, because exercise keeps us strong; for example, we can take a walk after lunch every day.', 'We should sport, and sports are very important for our healthy.', 'Doing sport is must, we play games every morning and evening.', 'Sports make people strong, so no one can live without sports at all.'],
      0,
      '按三步扩句法：观点 We should do sports 保留，原因 because exercise keeps us strong，例子 for example 接上每天饭后散步，语法搭配正确；"We should sport" 把 sport 误当动词；"is must" 缺冠词且句子粘连；"no one can live without sports" 夸大其词、超出原意，属另起极端说法。',
    ),
    levels: {
      basic: [
        q68(
          'eb68b01',
          '把 "We should get enough sleep." 扩写成带原因和细节的句子，最恰当的一项是？',
          ['We should keep enough sleep, so we sleep early every morning.', 'We should get enough sleep, because staying up late makes us tired in class the next day; we can go to bed before eleven.', 'Enough sleep is keeped, and we sleep late at night.', 'Sleep enough is must, we sleep eight hours every day.'],
          1,
          '按第二步补原因、第三步补细节：get enough sleep 搭配正确，原因是熬夜导致次日课堂疲倦，细节是十一点前睡；"keep enough sleep" 搭配错误；"is keeped" 被动形式错误；"Sleep enough is must" 语序错误且缺冠词，均属病句扩写。',
        ),
        q68(
          'eb68b02',
          '原稿 "drink too soda" 改对后，再自然扩成一句，正确的一项是？',
          ['We should drink too soda, it tastes sweet and cold.', 'Too soda is sweet, we drink it after sports every day.', 'We should not drink too much soda, because too much sugar is bad for our teeth.', 'Soda should be drank too much after exercise.'],
          2,
          '按纠错后再扩：too much 修饰不可数名词 soda，原因是糖分对牙齿不好，搭配与句法正确；"drink too soda" 漏 much；"Too soda is sweet" 修饰错误且两句粘连；"should be drank" 被动分词错误，均为病句。',
        ),
        q68(
          'eb68b03',
          '原稿 "Only we keep healthy, We can…" 换成稳妥写法并扩写，最恰当的一项是？',
          ['Only we keep healthy, We can study good.', 'If we healthy, we can live happy and long.', 'Only in this way we keep healthy, we can strong.', 'If we keep healthy, we can live better and study more efficiently.'],
          3,
          '按纠错原则：用普通 If 从句 If we keep healthy 最稳，主句情态动词后接动词原形；"Only we keep healthy" 结构错误且句中 We 无故大写；"If we healthy" 缺动词；"we can strong" 缺 be 动词，倒装与句法均错。',
        ),
        q68(
          'eb68b04',
          '原稿 "Our body is only one" 改对后再扩写，正确的一项是？',
          ['We only have one body, so we must protect it and form good habits.', 'Our body is only one, we should love it every day.', 'Body only one, so people protect our health.', 'We have a body only, and it need our protect.'],
          0,
          '按第四步回读核对：正确句 We only have one body 主谓宾完整，原因接 must protect it，搭配与时态均成立；"Our body is only one" 是按中文直译的语序，body 与 one 的搭配也不成立；"Body only one" 缺谓语动词，句子不完整；"it need our protect" 主谓一致与 protect 词性都错，属病句扩写。',
        ),
      ],
      improve: [
        q68(
          'eb68i01',
          '下列扩写中，哪一句补上了原因（Why），而不是只加形容词？',
          ['The morning is very good, very fresh and very nice.', 'We should get up early, because the morning air is fresh and we can plan the day calmly.', 'We like the morning, it is beautiful and comfortable.', 'Getting up early is a good habit, a great and useful habit.'],
          1,
          '按第二步补原因：because 引出空气清新、能从容安排一天，是理由；其余三项只堆 good / fresh / nice 等形容词，或把两句粘连，没有回答为什么要早起。',
        ),
        q68(
          'eb68i02',
          '下列扩写中，哪一句补上了具体细节（时间、次数或地点）？',
          ['Walking is good for our body and our health.', 'Exercise is important and helpful to everyone.', 'We take a walk after lunch every day, and we play ball games twice a week.', 'We enjoy sports and we like doing them.'],
          2,
          '按第三步补细节：after lunch every day 与 twice a week 是具体时间和次数；其余三项只泛泛说运动重要、令人喜欢，没有可感知的细节，词数上去内容仍空。',
        ),
        q68(
          'eb68i03',
          '扩写后句子语法搭配全部正确的一项是？',
          ['We should drinks enough water, and eat sweet too much.', 'Drinking enough water are good, sweet food is bad.', 'We should water enough, and not eat sweet too many.', 'We should drink enough water, and we should not eat too much sweet food.'],
          3,
          '按第四步回读核对：情态动词后动词原形 drink enough water，too much 修饰不可数 sweet food；"should drinks" 主谓形式错；"Drinking…are" 主谓一致错；"water enough" 语序错且 sweet 用 too many 修饰，均不成立。',
        ),
        q68(
          'eb68i04',
          '原稿 "walk after lunch" 与 "every morning" 时间矛盾，统一后扩写正确的一项是？',
          ['We take a walk after lunch every day, which helps us relax between classes.', 'We walk after lunch and every morning, so we walk twice.', 'Walking after lunch in the morning is a good habit.', 'We walk every morning after lunch, quickly and happy.'],
          0,
          '按第六查时间逻辑一致：正确句统一为 after lunch every day，饭后散步与每日频率两个时间不再冲突；"after lunch and every morning" 保留两个互相冲突的时间；"after lunch in the morning" 把午饭与早上混在一句，时间自相矛盾；"quickly and happy" 中 happy 是形容词，不能并列修饰动词，词性不一致。',
        ),
      ],
      challenge: [
        q68(
          'eb68c01',
          '把约 80 词的健康主题草稿自然扩到 120 词左右，最合理的扩写方案是？',
          ['在每个句子后加一串形容词和高级修饰词，凑够词数即可。', '保留三要点，每个要点各补一句原因和一个具体例子或细节，不另起新观点。', '把题目没要求的第四个要点也写进去，内容越多越好。', '重复第一段的句子，用不同的形容词再说一遍。'],
          1,
          '按三步扩句法：保留原要点，逐句补原因与细节，扩容自然；堆形容词不解决内容空洞；另起第四要点跑题；重复原句只是凑词，三项均不符合"自然扩容"要求。',
        ),
        q68(
          'eb68c02',
          '扩写段落中，下列哪一句没有语法或搭配错误？',
          ['If we keep healthy habit, we can study good and enjoy life happy.', 'Keeping healthy habits make us study better and happy.', 'If we keep healthy habits, we can study better and enjoy our life.', 'We keep healthy habits, so we can studies better and enjoys life.'],
          2,
          '按第四步回读：If 从句时态正确，情态动词后接原形，study better 与 enjoy our life 搭配成立；"healthy habit" 单复数与 study good / happy 词性错；"Keeping…make" 主谓一致错；"can studies" 情态后形式错。',
        ),
        q68(
          'eb68c03',
          '为 "Second, we should get enough sleep." 选一个最贴切的具体例子，最恰当的一项是？',
          ['For example, sleep is very important to every student.', 'Sleeping late is a bad habit, a really bad habit.', 'We should sleep enough, enough and enough.', 'For example, we can go to bed before eleven and get up at seven the next morning.'],
          3,
          '按第三步补具体细节：十一点前睡、早上七点起是可感知的作息细节；第二项只重复观点；第三项只贴标签；第四项重复 enough，均不算具体例子。',
        ),
        q68(
          'eb68c04',
          '综合判断：下列扩写段落要点完整、语法正确、细节自然的一项是？',
          ['First, we should do sports. We can take a walk after lunch every day, because exercise keeps us strong. Second, we should get enough sleep. Staying up late makes us tired in class, so we go to bed before eleven.', 'First, sport is important, we do sport every day. Second, sleep keep enough, we sleep early. Third, body one, we protect it.', 'We should do sports, sleep enough, drink water. Sports and sleep are good, good and good. Healthy life is very important. Good habits make good life.', 'Doing sport must, sleep enough must, water enough must. We can healthy and strong if we try.'],
          0,
          '按全流程核对：要点齐全，原因与例子细节自然，情态搭配、单复数、时态一致；第二项把原稿病句原样扩写；第三项只堆形容词、内容空泛；第四项缺动词、句法不通，三项均不达标。',
        ),
      ],
    },
  },
  {
    id: 69,
    no: '69',
    title: '写作零失误检查清单与高频替换词块',
    sub: '交卷前六查逐项过，病句按高频词块替换，宁用正确简单句不用错误高级句',
    minutes: '35 分钟',
    source: SOURCE_MODULE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；完卷后留 2—3 分钟按词数、主谓一致、搭配、单复数冠词、拼写标点、大小写时间逐项勾清单，病句先换成有把握的简单词块。',
    content: `<p class="lead"><b>一句话口诀：写完先别交，六项逐项勾，错句换简单，低级错不丢。</b></p>
<table>
<thead><tr><th>动作</th><th>操作要点</th></tr></thead>
<tbody>
<tr><td>查词数</td><td>先数总词数，确认达到题目要求的篇幅</td></tr>
<tr><td>查主谓一致</td><td>核对三单 -s、主语单复数与谓语形式</td></tr>
<tr><td>查搭配</td><td>核对动词短语、名词搭配与介词伙伴词</td></tr>
<tr><td>查词句细节</td><td>单复数、冠词、拼写、标点、大小写与时间逻辑</td></tr>
</tbody>
</table>
<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;margin:6px 0">
<rect x="10" y="28" width="140" height="36" rx="6" fill="#e8f1ff" stroke="#4a76c9"/>
<text x="80" y="50" text-anchor="middle" font-size="13">逐项勾清单</text>
<line x1="150" y1="46" x2="186" y2="46" stroke="#4a76c9" stroke-width="2" marker-end="url(#a69)"/>
<rect x="190" y="28" width="140" height="36" rx="6" fill="#f3e8ff" stroke="#8a63c9"/>
<text x="260" y="50" text-anchor="middle" font-size="13">定位错词句</text>
<line x1="330" y1="46" x2="366" y2="46" stroke="#8a63c9" stroke-width="2" marker-end="url(#a69)"/>
<rect x="370" y="28" width="140" height="36" rx="6" fill="#eaf7ec" stroke="#4c9a5a"/>
<text x="440" y="50" text-anchor="middle" font-size="13">词块替换</text>
<line x1="510" y1="46" x2="546" y2="46" stroke="#4c9a5a" stroke-width="2" marker-end="url(#a69)"/>
<rect x="550" y="28" width="120" height="36" rx="6" fill="#fdeee8" stroke="#c97a4a"/>
<text x="610" y="50" text-anchor="middle" font-size="13">回读定稿</text>
<defs><marker id="a69" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#666"/></marker></defs>
</svg>
<h3>① 一句话口诀与适用题型</h3>
<p><b>口诀：</b>写完先别交，六项逐项勾，错句换简单，低级错不丢。<b>一眼认出题型：</b>写作成稿后的自查、挑错改错、病句替换，以及选项里判断哪句零错误。<b>术语大白话：</b>"零失误"不是写出高级长句，而是把有把握的简单句写对；"词块替换"是把用错的搭配换成登记过的稳妥说法，而不是临时拼一个没把握的高级句。</p>
<h3>② 3—4 步考场操作流程：交卷前六查清单</h3>
<table>
<thead><tr><th>次序</th><th>检查项</th><th>判据</th></tr></thead>
<tbody>
<tr><td>一查</td><td>词数是否够 120 词左右</td><td>篇幅不足先按专题 68 的三步法补细节</td></tr>
<tr><td>二查</td><td>主谓一致：单三加 -s、复数不加</td><td>划出真主语，排除插入短语干扰</td></tr>
<tr><td>三查</td><td>动词搭配：短语、介词、后接 to do / -ing 是否正确</td><td>伙伴词与登记词块一致，不凭语感拼</td></tr>
<tr><td>四查</td><td>单复数与冠词：可数名词单复数、a / an / the 是否妥当</td><td>不可数名词不加不定冠词，复数不丢 -s</td></tr>
<tr><td>五查</td><td>拼写与标点：常见词拼写、逗号句号、句首大写</td><td>长句不断成两句，也不粘连无连词</td></tr>
<tr><td>六查</td><td>查大小写与时间逻辑前后一致</td><td>同一动作不出现两个冲突时间</td></tr>
</tbody>
</table>
<p><b>高频替换词块表（本次模考真实错处）：</b></p>
<table>
<thead><tr><th>原稿病句</th><th>改对后</th><th>说明</th></tr></thead>
<tbody>
<tr><td>We should sport</td><td>We should do sports（或 take exercise）</td><td>sport 作名词，"做运动"用 do sports</td></tr>
<tr><td>keep enough sleep</td><td>get enough sleep</td><td>sleep 不可数，搭配 get / enough</td></tr>
<tr><td>drink too soda</td><td>drink too much soda</td><td>much 修饰不可数名词 soda</td></tr>
<tr><td>Our body is only one</td><td>We only have one body</td><td>换成主谓宾完整的简单句</td></tr>
<tr><td>Only we keep healthy, We can…</td><td>If we keep healthy, we can live better.</td><td>倒装没把握就写普通 If 从句；慎用 Only in this way can we…</td></tr>
<tr><td>句中无故大写 We</td><td>句中用小写 we</td><td>只有句首才大写</td></tr>
<tr><td>walk after lunch ... every morning</td><td>take a walk after lunch every day</td><td>时间矛盾统一，不保留两个冲突时间</td></tr>
</tbody>
</table>
<p><b>检查顺序原则：</b>清单逐项勾时，先抓主干再看修饰：每句先圈真主语和谓语，确认主谓一致后再核对搭配、单复数和冠词；最后统一过拼写、标点和大小写，避免来回翻找遗漏。拿不准的句子先标记，统一回看时再决定替换成哪一个稳妥词块。</p>
<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>
<p><b>错例一：</b><code>We should sport</code> → <b>改对后：</b><code>We should do sports</code> → <b>一句话为什么：</b>动词搭配错误，换成 do sports 这个稳妥词块。建议把每次自查发现的错误按六查类别记成小清单，下一篇动笔前先扫一眼清单，同类低级错误重复出现的次数会明显下降。</p>
<p><b>错例二：</b><code>drink too soda</code> → <b>改对后：</b><code>drink too much soda</code> → <b>一句话为什么：</b>不可数名词前用 too much，不能漏修饰词。</p>
<p><b>错例三：</b><code>Only we keep healthy, We can…</code> → <b>改对后：</b><code>If we keep healthy, we can live better.</code> → <b>一句话为什么：</b>普通 If 从句句法最稳，倒装结构没把握就不写；句中 We 改小写。</p>
<p><b>全新示范：</b>成稿里出现 <code>Our body is only one, so We should love it.</code> → 六查时定位：语序与搭配错、句中 We 大写 → 替换为 <code>We only have one body, so we should love it.</code> 回读一遍，主谓宾、大小写、时间逻辑全部成立。六查中最容易漏的是搭配和时间逻辑：动词短语的介词伙伴词、不可数名词的修饰词，以及同一句里两个时间状语是否冲突，要单独回看一遍。</p>
<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>
<ul>
<li><b>避坑一：</b>写完直接交，不留 2—3 分钟勾清单，低级搭配和拼写错白白丢掉。</li>
<li><b>避坑二：</b>错句硬撑高级长难句，越改越错；应先换成有把握的简单词块。</li>
<li><b>避坑三：</b>只查拼写，不查主谓一致、单复数、搭配和时间逻辑，漏查主力失分点。</li>
</ul>
<p><b>原则：</b>宁用正确的简单句，不用错误的高级句。替换词块优先选自己已经写对过的说法，不临时拼没把握的搭配。<b>建议用时：</b>完卷后留 2—3 分钟逐项勾清单，错句当场替换。<b>提分逻辑：</b>本次模考写作 13/20，除字数不足外还有少量搭配与大小写错误；本专题与专题 68 配合，先凑足词数再零低级错，目标把写作推向 15—18 分区间，不承诺必涨分。</p>
<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：<code>https://xwyylm.webtrn.cn/cms/zytz/3866.htm</code>；<code>https://www.eol.cn/chengkao/ck-wyw/2025070616041.html</code></div>`,
    mini: q69(
      'eb69m',
      '六查清单第一查先核对的是哪一项？',
      ['总词数是否达到题目要求的篇幅', '每个单词的拼写是否使用最复杂的形式', '是否使用了尽量多的倒装长句', '范文原句是否被逐句背诵下来'],
      0,
      '按六查顺序：一查词数，篇幅不足先回补细节；检查清单不追求复杂拼写或倒装长句；背诵范文与成稿自查无关，后三项都不是第一查的内容。',
    ),
    levels: {
      basic: [
        q69(
          'eb69b01',
          '下列句子主谓一致正确的一项是？',
          ['Exercise make us strong and active.', 'Exercise makes us strong and active.', 'Exercises making us strong actively.', 'Exercise to make us strong active.'],
          1,
          '按二查主谓一致：主语 Exercise 表锻炼，为第三人称单数，谓语动词要加 -s，用 makes；"make" 未加第三人称单数 -s，主谓不一致；"Exercises making" 只有分词没有谓语；"Exercise to make" 句子结构残缺，三个干扰项语法均不成立。',
        ),
        q69(
          'eb69b02',
          '下列动词搭配正确的一项是？',
          ['We should keep enough sleep every night.', 'We should sleep enoughly every night.', 'We should get enough sleep every night.', 'Enough sleep should get by us.'],
          2,
          '按三查动词搭配：get enough sleep 是登记过的稳妥词块；"keep enough sleep" 中 keep 与 sleep 不搭配，sleep 是不可数名词；"enoughly" 是生造副词，英语没有这个词；"should get by us" 被动语态与介词都用错，三项都属搭配病句。',
        ),
        q69(
          'eb69b03',
          '下列单复数与冠词使用正确的一项是？',
          ['We should not drink too many soda.', 'We should not drink a soda too much.', 'Sodas should not drinks too much.', 'We should not drink too much soda.'],
          3,
          '按四查单复数与冠词：soda 是不可数名词，用 too much 修饰，不加 a / an；"too many" 只能修饰可数名词复数；"a soda" 冠词误用，不可数名词前不能用不定冠词；"drinks" 在情态动词后仍加了 -s，形式错误，三项均不成立。',
        ),
        q69(
          'eb69b04',
          '下列拼写与标点处理正确的一项是？',
          ['We go to bed early, and we get up at seven.', 'We go to bed early and we get up at seven,', 'We go to bed early. and we get up seven.', 'Early to bed, we go, and get up seven early.'],
          0,
          '按五查拼写与标点：正确句用 and 连接两个分句，逗号放在 and 前，句末句号位置正确；句尾多逗号属于标点错误；句号后接 and 把一句截成两句；"get up seven" 缺介词 at，时间状语不完整，语序也不通顺。',
        ),
      ],
      improve: [
        q69(
          'eb69i01',
          '下列句子大小写与时间逻辑一致的一项是？',
          ['We take a walk after lunch and every morning.', 'We take a walk after lunch every day.', 'After Lunch, we take a walk every Morning.', 'We take a Walk after lunch every Day.'],
          1,
          '按第六查大小写与时间逻辑：正确句句中不大写，after lunch every day 时间状语前后一致；"after lunch and every morning" 保留午饭与早上两个冲突时间；Lunch、Morning、Walk、Day 在句中无故大写，只有句首才大写；三项干扰项均违反大小写或时间一致要求。',
        ),
        q69(
          'eb69i02',
          '下列句子中唯一必须改的错误是哪一句？',
          ['We only have one body, so we must protect it.', 'Healthy habits keep us active in class.', 'Our body is only one, so We must protect it.', 'A good habit helps us study better.'],
          2,
          '按六查定位错句："Our body is only one" 语序和搭配都不成立，句中 We 又无故大写，必须替换成 We only have one body；其余三句主谓宾完整、大小写规范、动词搭配正确，没有必须修改的错误之处。',
        ),
        q69(
          'eb69i03',
          '把 "We should sport" 换成稳妥词块，正确的一项是？',
          ['We should sport ourselves.', 'We should sports.', 'Sport we should do some.', 'We should do sports.'],
          3,
          '按高频词块替换：do sports 是固定搭配，"做运动"不能直接把 sport 当动词；"sport ourselves" 把 sport 误作动词；"should sports" 缺实义动词；"Sport we should do some" 是没掌握倒装的词序颠倒，三项均为病句。',
        ),
        q69(
          'eb69i04',
          '下列句子零语法、搭配错误的一项是？',
          ['If we keep healthy, we can live better.', 'If we keep healthy, we can live good.', 'If we healthy, we can live happily.', 'If we keep health, we can live better.'],
          0,
          '按六查全清单复核：If 从句时态正确，情态动词 can 后接动词原形 live，live better 中 better 为副词比较级修饰 live，搭配正确；"live good" 中 good 是形容词，不能修饰动词；"If we healthy" 缺系动词；"keep health" 搭配应为 keep healthy，三项均不成立。',
        ),
      ],
      challenge: [
        q69(
          'eb69c01',
          '通读段落找错：下列段落中必须修改的句子是哪一句？',
          ['We should get up early. Fresh air makes us clear.', 'Staying up late make us tired the next day.', 'We should drink enough water, not too much soda.', 'If we rest well, we study better.'],
          1,
          '按二查主谓一致："Staying up late" 动名词作主语视为单数，谓语应为 makes，make 漏 -s；其余三句主谓一致、搭配与单复数均成立，无必须改之处。',
        ),
        q69(
          'eb69c02',
          '把 "keep enough sleep" 替换为正确词块，正确的一项是？',
          ['keep enough sleep', 'sleep enoughly', 'get enough sleep', 'enough sleep get'],
          2,
          '按三查动词搭配：get enough sleep 是稳妥词块，get 与 enough 搭配不可数名词 sleep；"keep" 与 sleep 不搭配；"enoughly" 是生造副词；词块内部词序颠倒成 enough sleep get，也不能用，三项干扰项都不能选。',
        ),
        q69(
          'eb69c03',
          '面对没把握的高级长句，自查时最稳妥的做法是？',
          ['保留原句，赌阅卷老师看不出来', '把所有形容词换成更高级的同义词', '在句尾再加一个没把握的从句凑词', '换成有把握的简单句或登记词块'],
          3,
          '按原则"宁用正确的简单句，不用错误的高级句"：先换成有把握的简单词块；硬撑高级句、换生僻同义词、叠没把握的从句，都会增加出错面，三项均不推荐。',
        ),
        q69(
          'eb69c04',
          '综合排序：交卷前六查的正确顺序是哪一项？',
          ['词数 → 主谓一致 → 搭配 → 单复数冠词 → 拼写标点 → 大小写时间', '拼写 → 词数 → 搭配 → 大小写 → 主谓一致 → 单复数', '搭配 → 词数 → 主谓一致 → 标点 → 冠词 → 拼写', '大小写 → 词数 → 单复数 → 搭配 → 拼写 → 主谓一致'],
          0,
          '按六查固定顺序：先词数，再主谓一致、动词搭配、单复数冠词、拼写标点，最后大小写与时间逻辑；其余三项把检查项顺序打乱，容易漏掉主力失分点。',
        ),
      ],
    },
  },
  {
    id: 70,
    no: '70',
    title: '完形三步定位法与 120 分钟考场时间表',
    sub: '首句定基调、圈逻辑连词、前后三行找复现；按硬预算分段收尾，到点先涂卡',
    minutes: '35 分钟',
    source: SOURCE_MODULE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；完形先读首句定基调，再圈逻辑连接词，前后三行找原词或同义复现；每部分按时间表硬预算到点收尾，不把检查时间耗在单题上。',
    content: `<p class="lead"><b>一句话口诀：首句定基调，连词判方向，三行找复现，搭配先成立。</b></p>
<table>
<thead><tr><th>动作</th><th>操作要点</th></tr></thead>
<tbody>
<tr><td>读首句定基调</td><td>首句不填空，先抓主角、场景与情感方向</td></tr>
<tr><td>圈连词判方向</td><td>圈转折、因果、递进词，判前后同向还是反向</td></tr>
<tr><td>三行找复现</td><td>前后三行检索原词、同根、近义与情感复现</td></tr>
<tr><td>套搭配定项</td><td>固定搭配先成立，再代回语境复读通顺</td></tr>
</tbody>
</table>
<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;margin:6px 0">
<rect x="10" y="28" width="140" height="36" rx="6" fill="#e8f1ff" stroke="#4a76c9"/>
<text x="80" y="50" text-anchor="middle" font-size="13">首句定基调</text>
<line x1="150" y1="46" x2="186" y2="46" stroke="#4a76c9" stroke-width="2" marker-end="url(#a70)"/>
<rect x="190" y="28" width="140" height="36" rx="6" fill="#f3e8ff" stroke="#8a63c9"/>
<text x="260" y="50" text-anchor="middle" font-size="13">圈连词判方向</text>
<line x1="330" y1="46" x2="366" y2="46" stroke="#8a63c9" stroke-width="2" marker-end="url(#a70)"/>
<rect x="370" y="28" width="140" height="36" rx="6" fill="#eaf7ec" stroke="#4c9a5a"/>
<text x="440" y="50" text-anchor="middle" font-size="13">三行找复现</text>
<line x1="510" y1="46" x2="546" y2="46" stroke="#4c9a5a" stroke-width="2" marker-end="url(#a70)"/>
<rect x="550" y="28" width="120" height="36" rx="6" fill="#fdeee8" stroke="#c97a4a"/>
<text x="610" y="50" text-anchor="middle" font-size="13">搭配定项</text>
<defs><marker id="a70" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#666"/></marker></defs>
</svg>
<h3>① 一句话口诀与适用题型</h3>
<p><b>口诀：</b>首句定基调，连词判方向，三行找复现，搭配先成立。<b>一眼认出题型：</b>完形填空给一篇带空短文，四选一填副词、连词、动词、情感名词、短语。<b>术语大白话：</b>"复现"指答案词在前后文以原词、同根词或同义词再次出现；"搭配先成立"指动词短语、介词伙伴词先对上，再看意思。</p>
<h3>② 3—4 步考场操作流程</h3>
<table>
<thead><tr><th>步骤</th><th>动作</th><th>判据</th></tr></thead>
<tbody>
<tr><td>第一步</td><td>首句定主角、场景与情感基调</td><td>基调相反的选项先排除</td></tr>
<tr><td>第二步</td><td>圈逻辑连接词，判前后同向反向</td><td>转折后方向与前文相反，因果承接结果</td></tr>
<tr><td>第三步</td><td>前后三行找词复现，锁定候选词</td><td>复现概念与空格指同一对象</td></tr>
<tr><td>第四步</td><td>套固定搭配（如 With the help of sb.），代回整段复读通顺</td><td>搭配成立、指代明确、基调一致再落笔</td></tr>
</tbody>
</table>
<p><b>做题纪律：</b>第一感觉有上下文依据时不轻易改；一题 1 分钟仍无头绪，先凭第一感觉选并做标记，跳过到最后回看；不空着，也不在单题上拖垮整卷节奏。通读时首句和段尾句先读，中间空格先跳过；每空先预测词性和大意，再对照选项，不看选项先猜一遍可以减少被干扰项带偏。</p>
<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>
<p><b>错题 en2-43：</b>害羞、初次发言的场景，副词应填 <code>quietly</code>（小声地）→ <b>一句话为什么：</b>前后文"初次上台、说错几个词"的基调需要副词 quietly 修饰 speak，不是 loudly / proudly / quickly。</p>
<p><b>错题 en2-46：</b>固定短语 <code>With the help of</code>（在……的帮助下）→ <b>一句话为什么：</b>后接 my new friends，介词伙伴词是 of，不能换成 Except for / In front of / Because of。</p>
<p><b>错题 en2-47：</b>情感名词与隐喻 <code>enemy</code>（最大的敌人）→ <b>一句话为什么：</b>前文"恐惧"把障碍拟人化，gift / excuse / duty 与情感基调不符。</p>
<p><b>错题 en2-48：</b>分词 / 动词短语 <code>sitting alone</code>（独自坐着）→ <b>一句话为什么：</b>条件句说不迈出第一步，现在仍独自坐着，work / study / travel 与 alone 语境不搭。</p>
<p><b>全新示范：</b>短文讲新同学第一周独自吃午饭，后来同学邀他打球。空在"ate lunch ______"，前后复现 lonely / outsider，选 <code>alone</code>；若选项出现 together、noisily、happily，均与孤独基调相反。</p>
<h3>④ 考场避坑 3 条、120 分钟硬时间表与提分逻辑</h3>
<ul>
<li><b>避坑一：</b>拿题就逐空看选项，不读首句和整段基调，被生词带跑。</li>
<li><b>避坑二：</b>只盯空格所在句，不向前向后找复现线索，凭语感勾选。</li>
<li><b>避坑三：</b>在一道难题上纠缠，挤占阅读、翻译和写作的收尾检查时间。</li>
</ul>
<p><b>120 分钟硬时间表（合计恰好 120 分钟）：</b></p>
<table>
<thead><tr><th>板块</th><th>预算用时</th><th>到点纪律</th></tr></thead>
<tbody>
<tr><td>词汇语法</td><td>18 分钟</td><td>到点没做完也先涂卡，收尾进入下一项</td></tr>
<tr><td>阅读理解</td><td>33 分钟（每篇约 8 分钟）</td><td>单篇超时即标记跳过，先保定位明确的题</td></tr>
<tr><td>完形填空</td><td>13 分钟</td><td>难题 1 分钟无头绪先选标记，最后回看</td></tr>
<tr><td>汉译英</td><td>14 分钟</td><td>到点收尾，不反复打磨一句</td></tr>
<tr><td>英译汉</td><td>20 分钟</td><td>断句先行，译文通顺即落</td></tr>
<tr><td>写作</td><td>20 分钟</td><td>留 2—3 分钟走六查清单</td></tr>
<tr><td>检查</td><td>2 分钟</td><td>只回填标记题与核对涂卡，不新增大改动</td></tr>
</tbody>
</table>
<p>本次模考整卷用时 119 分 32 秒，几乎没有检查余量；现有记录没有分板块用时，<b>不推断哪一部分超时</b>，只按上面的硬预算分段收尾。每个板块到点先把已选答案涂卡或收尾，再进入下一项，不把检查时间押在最后一道难题上。<b>提分逻辑：</b>本次完形 6/10，失分集中在副词语境、固定短语、情感词和短语搭配；本专题把三步定位与做题纪律练熟，配合阅读、翻译方法，目标是减少完形与时间分配上的冤枉分，不承诺必涨分。</p>
<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：<code>https://manage.eblcu.cn/specls/cls/999301/4/59.pdf</code>；<code>https://xwyylm.webtrn.cn/cms/zytz/3866.htm</code>；<code>https://m.renrendoc.com/paper/497402516.html</code></div>`,
    mini: q70(
      'eb70m',
      '按 120 分钟硬时间表，词汇语法板块的预算用时是多少？',
      ['18 分钟', '33 分钟', '13 分钟', '20 分钟'],
      0,
      '按时间表：词汇语法 18 分钟；33 分钟对应阅读、13 分钟对应完形、20 分钟对应写作，后三项都不是词汇语法的预算，到点没做完也先涂卡进入下一项。',
    ),
    levels: {
      basic: [
        q70(
          'eb70b01',
          '按时间表，阅读理解板块的预算用时是多少？',
          ['13 分钟', '33 分钟（每篇约 8 分钟）', '14 分钟', '2 分钟'],
          1,
          '按时间表：阅读 33 分钟、每篇约 8 分钟；13 分钟对应完形、14 分钟对应汉译英、2 分钟对应检查，均不属于阅读预算。',
        ),
        q70(
          'eb70b02',
          '按时间表，完形填空板块的预算用时是多少？',
          ['18 分钟', '20 分钟', '13 分钟', '14 分钟'],
          2,
          '按 120 分钟硬时间表：完形填空预算 13 分钟，到点没做完先涂卡收尾；18 分钟对应词汇语法、20 分钟对应写作、14 分钟对应汉译英，这三个数字都不是完形板块的预算用时，混淆板块会打乱分段节奏。',
        ),
        q70(
          'eb70b03',
          '按时间表，汉译英板块的预算用时是多少？',
          ['20 分钟', '33 分钟', '2 分钟', '14 分钟'],
          3,
          '按 120 分钟硬时间表：汉译英预算 14 分钟；20 分钟对应写作、33 分钟对应阅读、2 分钟对应检查环节，这三个数字都不是汉译英的预算用时；到点收尾，不反复打磨同一句，避免挤占后续板块时间。',
        ),
        q70(
          'eb70b04',
          '按时间表，英译汉板块的预算用时是多少？',
          ['20 分钟', '13 分钟', '18 分钟', '2 分钟'],
          0,
          '按时间表：英译汉 20 分钟；13 分钟对应完形、18 分钟对应词汇语法、2 分钟对应检查，后三项都不是英译汉预算。',
        ),
      ],
      improve: [
        q70(
          'eb70i01',
          '按时间表，写作板块的预算用时是多少？',
          ['2 分钟', '20 分钟', '14 分钟', '33 分钟'],
          1,
          '按时间表：写作 20 分钟，并留 2—3 分钟走六查清单；2 分钟是检查、14 分钟是汉译英、33 分钟是阅读，均不属于写作预算。',
        ),
        q70(
          'eb70i02',
          '按时间表，最后检查环节的预算用时是多少？',
          ['13 分钟', '18 分钟', '2 分钟', '20 分钟'],
          2,
          '按时间表：检查 2 分钟，只回填标记题与核对涂卡；13 分钟对应完形、18 分钟对应词汇语法、20 分钟对应写作，后三项都不是检查预算。',
        ),
        q70(
          'eb70i03',
          '微完形段落中，空格 (2) 最贴近害羞、初次参与的基调的词是哪一项？',
          ['angry', 'proud', 'busy', 'shy'],
          3,
          '按第一步首句定基调：志愿者初访老人院，老人起初拘谨、后来说话，情感基调用 shy（害羞、拘谨）；angry 愤怒、proud 自豪、busy 忙碌均与起初拘谨的语境不符。',
          'Last month, our community started a volunteer group for elderly residents. On Saturday morning, six students went to the old people\'s home. ____1____, they cleaned the rooms and read newspapers to the residents. The old man sitting by the window was ____2____ at first, but after an hour he laughed and talked about his youth.',
          'Cloze · 微完形 A',
        ),
        q70(
          'eb70i04',
          '微完形段落中，空格 (1) 表动作先后顺序，最恰当的连词/副词是哪一项？',
          ['First', 'However', 'Because', 'Unless'],
          0,
          '按第二步圈连词判方向：空格后是先打扫房间、再读报的动作顺序，First 表先后承接；However 表转折、Because 表原因、Unless 表条件，均不表示动作先后，方向与逻辑都不符。',
          'Last month, our community started a volunteer group for elderly residents. On Saturday morning, six students went to the old people\'s home. ____1____, they cleaned the rooms and read newspapers to the residents. The old man sitting by the window was ____2____ at first, but after an hour he laughed and talked about his youth.',
          'Cloze · 微完形 A',
        ),
      ],
      challenge: [
        q70(
          'eb70c01',
          '微完形段落中，空格 (1) 与后文 weak subject、kept taking notes 复现的情感词是哪一项？',
          ['excited', 'worried', 'calm', 'proud'],
          1,
          '按第三步前后三行找复现：weak subject 与坚持记笔记透出对弱项的担心，worried（担心的）与情感基调一致；excited 兴奋、calm 平静、proud 自豪均与弱项压力语境相反。',
          'During the exam week, the library on the third floor stayed crowded. Students sat at long tables, reading notes and working on practice papers. The girl next to me was ____1____ about her weak subject, but she kept taking notes. ____2____ the teacher\'s advice, she asked two classmates to explain the hard problems after lunch.',
          'Cloze · 微完形 B',
        ),
        q70(
          'eb70c02',
          '微完形段落中，空格 (2) 后接 the teacher\'s advice，固定搭配最恰当的是哪一项？',
          ['Except for', 'In front of', 'With the help of', 'Because of'],
          2,
          '按第四步套固定搭配：With the help of sb.（在……的帮助下）后接帮助者，介词伙伴词 of 成立；Except for 除……之外、In front of 在……前面、Because of 因为，语义与搭配均不合语境。',
          'During the exam week, the library on the third floor stayed crowded. Students sat at long tables, reading notes and working on practice papers. The girl next to me was ____1____ about her weak subject, but she kept taking notes. ____2____ the teacher\'s advice, she asked two classmates to explain the hard problems after lunch.',
          'Cloze · 微完形 B',
        ),
        q70(
          'eb70c03',
          '完形做题纪律：一题 1 分钟仍无头绪时，最稳妥的处理是哪一项？',
          ['一直纠结到想出答案再做下一题', '空着不填，直接等交卷', '把四个选项挨个代入多读几遍', '先凭第一感觉选并标记跳过，最后回看'],
          3,
          '按做题纪律：1 分钟无头绪先凭第一感觉选并标记、跳过，最后回看；纠缠单题会拖垮整卷节奏；空着等于放弃；挨个代入多读只是拖延，三项均不符合分段收尾要求。',
        ),
        q70(
          'eb70c04',
          '微完形段落中，空格 (1) 与 lonely、outsider 复现，最恰当的词是哪一项？',
          ['alone', 'together', 'noisily', 'happily'],
          0,
          '按第一步定基调、第三步找复现：新同学第一周独自吃饭，alone 与 lonely / outsider 基调一致；together 一起、noisily 吵闹地、happily 开心地都与孤独语境相反。',
          'Tom was the newest student in class and felt lonely. He ate lunch ____1____ for the first week. Then, a classmate invited him to join the ball game. With the help of the whole class, he soon stopped feeling like an outsider.',
          'Cloze · 微完形 C',
        ),
      ],
    },
  },
];
