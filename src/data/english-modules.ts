// 本文件由 scripts/build-english-modules.mjs 根据 src/data/english-bank/nodes/*.json 与 m1..m7.json 生成（只读生成物，勿手改；改源稿后重跑脚本）。
// 学位英语：7 大方法模块（EN_METHOD_CARDS，方法总览）→ 拆成 60 个单点知识点节点（EN_NODES，按最近发展区 1→60 阶梯，逐节点解锁）。
// 每个节点：1 张精炼单点知识卡 + 1 道读后小练 + 基础/提升/挑战三档固定小练（每档 4 题，答对 3 题过关，逐档解锁）= 780 题。
// 28 个考纲考点（en-02…en-29）全部唯一归属到节点；题目均为自编模拟题（非官方真题），每题以 syllabusId 标注考点、以 source 如实标注来源。
import type { Module } from './course';
import type { Question, TierId } from './types';

export type EnglishNode = Module & {
  /** 所属大模块（1—7，对应 EN_METHOD_CARDS） */
  moduleId: number;
  moduleNo: string;
  moduleTitle: string;
  /** 本节点唯一归属的考纲点（en-02…en-29 之一） */
  syllabusId: string;
  syllabusName: string;
  /** 阶梯解锁：需前一节点三档全部过关 */
  gatePrev: true;
};

export type EnglishMethodCard = {
  id: number;
  no: string;
  title: string;
  sub: string;
  minutes: string;
  source: string;
  content: string;
  tip: string;
  kps: string[];
};

export const EN_QUESTIONS_PER_TIER = 4;
export const EN_TIER_PASS = 3;

export const EN_METHOD_CARDS: EnglishMethodCard[] = [
  {
    "id": 1,
    "no": "01",
    "title": "词汇辨析与词组搭配",
    "sub": "近义辨析、固定搭配与高频词的语境应用",
    "minutes": "6 分钟",
    "source": "学位英语考纲 第一部分·选择题（词汇）与词汇表；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>本模块是选择题词汇部分的起点，只假设你认识最基础的高频词，不预设完整语法体系。你在模考中已经碰到过一批四个选项都“像对的”词汇题；本模块把这类题拆成三条可执行的线：<b>先判词性、再辨近义、最后套搭配</b>。词选准之后，再进入模块 02《语法基石：时态、语态与非谓语》处理词形变化。</p><h3>方法总览：看到什么题，用什么招</h3><table><thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead><tbody><tr><td>近义词辨析</td><td>四选项中文释义接近</td><td>按义项、搭配对象、色彩、程度、语域五维对比</td><td>搭配对象与程度均吻合，代入复读通顺</td></tr><tr><td>形近词辨析</td><td>选项拼写或读音相近</td><td>先辨拼写差异，再按词性与句意区分</td><td>所选义项放入句中结构完整</td></tr><tr><td>短语动词</td><td>同动词加不同小品词，或同小品词加不同动词</td><td>拆动词本义与小品词方向，验证后接成分</td><td>短语义贴合动作方向，to do / doing 正确</td></tr><tr><td>固定搭配</td><td>空格后是介词或宾语，选项考伙伴词</td><td>调取搭配卡片，核对介词与宾语</td><td>介词、宾语与登记词块一致</td></tr><tr><td>语境词义推断</td><td>句中含 but / so / while / 冒号等线索</td><td>划逻辑词 → 定方向 → 推义项 → 匹配选项</td><td>推断方向与逻辑线索一致，前后不矛盾</td></tr><tr><td>派生词预判</td><td>长词、派生词，后缀可判词性</td><td>拆前缀 + 词根 + 后缀，回句中确认</td><td>词性相符、大意通顺，且非常见反例词</td></tr></tbody></table><h3>方法 1｜词性先行排除法</h3><p><b>什么时候用：</b>空格前后出现冠词 a/an/the、介词、系动词 be、副词 very/too，或四个选项可按词性分组。</p><ol><li>读全句，标出空格前后的结构标志词。</li><li>判定空格需要的词性与形式：名词可数/单复数、动词时态/语态、形容词或副词位置。</li><li>先剔除词性或形式不符的选项。</li><li>剩余选项再比较词义与搭配。</li></ol><p><b>判据：</b>代入后结构完整——a/an 后接可数名词单数，介词后接名词或动名词，be 后接过去分词表被动，副词修饰形容词或动词。</p><p><b>模板：</b>空格前是 ___（冠词/介词/系动词/副词），需要一个 ___（名词/动词/形容词/副词），先排除词性不符的 ___。</p><table><thead><tr><th>正例</th><th>反例与错因</th></tr></thead><tbody><tr><td>The audience applauded warmly.（applauded 动词过去式作谓语）</td><td>误选 applause（名词）：只看中文“鼓掌”，忽略句子缺谓语。</td></tr></tbody></table><h3>方法 2｜近义词五维对比法</h3><p><b>什么时候用：</b>四个选项中文释义接近，单靠释义分不出高下。</p><ol><li>定本句所需义项：动作还是结果，对象是人还是物。</li><li>看搭配对象：主语/宾语抽象还是具体、是人还是物。</li><li>看情感色彩：褒义、贬义还是中性。</li><li>看程度轻重：是否与句中 slightly / very / completely 一类状语匹配。</li><li>候选词代入整句复读一遍；任一维度冲突即排除。</li></ol><p><b>判据：</b>搭配对象与程度两项必须同时吻合，不保留“勉强可以”的项。</p><table><thead><tr><th>对比维度</th><th>本句线索</th><th>示例区别</th></tr></thead><tbody><tr><td>搭配对象</td><td>宾语是 risk / plan / person 哪一类</td><td>effective 看结果，efficient 看效率</td></tr><tr><td>程度轻重</td><td>句中有无 very / slightly 等程度词</td><td>distinct 截然不同，similar 只是相近</td></tr><tr><td>情感色彩</td><td>评价是褒是贬还是中立</td><td>neutral 中立，critical 批评，favorable 赞许</td></tr></tbody></table><p><b>正例：</b>The two methods differ in approach, yet both lead to the same conclusion.（differ in 表“在……方面不同”，后接方式。）<b>反例：</b>见词典都译“不同/分开”就互换，不看宾语与转折方向。</p><h3>方法 3｜短语动词拆分推导法</h3><p><b>什么时候用：</b>选项是同一动词加不同介词/副词，或同一小品词加不同动词。</p><ol><li>判断题型：同动词异小品词，还是同小品词异动词。</li><li>回忆小品词方向：about 着手、off 脱离、up 完成、apart 拆开、out 出来。</li><li>用动词本义加小品词义组合出短语大意。</li><li>代入句中因果或顺承关系验证。</li><li>核对小品词后接成分：to do 还是 doing，接名词还是动名词。</li></ol><p><b>判据：</b>短语整体义贴合句中动作方向，且后续语法成分成立。</p><p><b>模板：</b>动词是 ___，小品词 ___ 表 ___，合起来是 ___；句中需要“___”义。</p><p><b>正例：</b>They set about looking for cheap furniture.（set about doing = 着手做，about 后接 -ing。）<b>反例：</b>只背动词原形中文，把 set out（to do）与 set about（doing）的后接形式混用。</p><h3>方法 4｜固定搭配登记法（词块卡片）</h3><p><b>什么时候用：</b>考名词+介词、动词+介词、形容词+介词或动宾短语，如 keen on、entitled to、take notes。</p><ol><li>遇到搭配即按“节点词 + 伙伴词”登记一张卡，不记孤立单词。</li><li>卡片分三栏：节点词、伙伴词（介词/宾语）、自己造的句子。</li><li>标注强弱搭配与例外，错一个介词即重做。</li><li>考前遮中栏回忆：能脱口说出完整短语才算过关。</li></ol><p><b>判据：</b>看着节点词能说出完整短语及后接成分，介词与宾语和卡片一致。</p><p><b>模板：</b>___（v./n./adj.）+ ___（prep./obj.）= ___；例句：___。</p><p><b>正例：</b>rely on、keen on、consult the tutor、take notes。<b>反例：</b>单词本只写单词加中文，不记介词与宾语，考试拼出 rely in、interested of 一类错配。</p><h3>方法 5｜上下文线索与构词预判法</h3><p><b>什么时候用：</b>句子为并列或复合句，含转折、因果、对比线索；或选项出现长词、派生词。</p><ol><li>先读全句不看选项，划出逻辑连接词。</li><li>判断空格方向：正向承接、反向转折还是因果结果。</li><li>从前后释义推出空格应含的义项，再到选项匹配。</li><li>长词先拆前缀、词根、后缀：前缀定向、后缀定词性。</li><li>回句中确认义项；警惕 inflammable、invaluable 一类前缀并非简单否定的反例词。</li></ol><p><b>判据：</b>推断义项与逻辑方向一致；拆解所得词性与句子结构需要相符。</p><h3>模板与自查清单（交卷前照着做）</h3><ul><li>读全句再看选项，先划冠词、介词、系动词、副词等结构标志。</li><li>先判空格词性与时态形式，剔除词性不符项。</li><li>近义词按搭配对象、色彩、程度逐项比较，不凭中文释义勾选。</li><li>短语动词先拆小品词方向，再核对后接 to do / doing。</li><li>固定搭配核对介词与宾语，不凭语感拼伙伴词。</li><li>有 but / so / while / 冒号时，先确认空格方向同向还是反向。</li><li>选中后把整句复读一遍，确认结构、方向、搭配都成立。</li></ul><h3>考场动作（时间与顺序）</h3><p>词汇选择题单题目标 30—45 秒，整组不在单题上长停。动作顺序：约 10 秒读全句、划结构标志与逻辑词；约 10 秒判定所需词性与形式，先剔不符项；约 10—15 秒按五维对比、短语拆分或搭配卡片逐项比较；约 5 秒代入复读。超过 45 秒仍纠结，先标记最可能项，做完其他题再回看。改答案必须有新的结构或搭配证据，不凭第一印象反复改；空着等于放弃，纠结时选搭配证据最充分的一项。</p><div class=\"note-box\">常见错因：① 只记中文释义，不看词性与可数性，选入语法不符的词；② 近义词只认共同释义，不比搭配对象、色彩与程度，被近义干扰项带偏；③ 固定搭配记不全伙伴词，介词或宾语凭语感拼出错配。纠正动作：每选一个词前，先说出它的词性和伙伴词。</div><details class=\"think\"><summary>想一想：The new policy proved ______ in reducing classroom noise, but the room stayed a little slow to quiet down. 这里选 effective 还是 efficient？</summary><p>前半句讲政策本身有效果，用 effective（看结果）；若讲流程省时、执行效率高，才用 efficient。两者比较对象不同，不能互换。</p></details><h3>下一步</h3><p>本模块解决“选哪个词”；进入模块 02《语法基石：时态、语态与非谓语》后，再看这些词在句子里以什么形式出现——谓语时态、被动还是非谓语。</p>",
    "tip": "先看句子线索再比对选项；短语整体记、不逐字猜；选空前先判断空格所需词性；近义比较搭配对象与程度，固定搭配记全介词和宾语。",
    "kps": [
      "en-06",
      "en-07",
      "en-23",
      "en-24"
    ]
  },
  {
    "id": 2,
    "no": "02",
    "title": "语法基石：时态、语态与非谓语",
    "sub": "时态判定、被动语态、非谓语动词与常见语法错误",
    "minutes": "8 分钟",
    "source": "学位英语考纲 第一部分·选择题（语法）；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>模块 01 你已经能辨认词义、词性和固定搭配；本模块往前一步，解决「句子里的动词形态对不对」：现在还是过去、主动还是被动、该用谓语还是非谓语。选择题语法部分的时态、语态、非谓语高频考点，加上挑错改错，都在这一模块打通。</p><h3>方法总览：看到什么题，用什么招</h3><table><thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead><tbody><tr><td>时态选择</td><td>every day/yesterday/ago/now/since/for/tomorrow</td><td>圈标志词→定基准时间→判动作状态→匹配结构</td><td>明确过去点用一般过去；延续到现在用现在完成；参照在过去用过去完成</td></tr><tr><td>主将从现</td><td>when/if/as soon as/until 引导从句</td><td>分主从句→主句谈将来→从句用一般现在时→核一致</td><td>从句指将来也不加 will，will 只在主句</td></tr><tr><td>完成时判断</td><td>already/yet/ever/since/for/by the time</td><td>找参照时间→排动作先后→受事主语改被动完成式</td><td>参照在现在 have/has(been)done；参照在过去 had(been)done</td></tr><tr><td>被动语态</td><td>主语像承受者；主动被动混合选项</td><td>判施受→查 be/get+过去分词→由 be 定时态→确认及物</td><td>两成分同时出现才是被动；时态由 be 承载；不及物无被动</td></tr><tr><td>非谓语选择</td><td>已有谓语且无并列连词</td><td>判是否非谓语→找逻辑主语→判施受→判同时/完成/将来</td><td>主动 doing/to do；被动 done/being done/to be done</td></tr><tr><td>悬垂检查</td><td>句首分词/不定式短语</td><td>找短语发出者→对照主句主语→不一致则换主语或改从句</td><td>非谓语逻辑主语必须等于主句主语</td></tr><tr><td>改错校对</td><td>挑错题、成稿自检</td><td>主谓一致→时态一致→被动完整→情态原形→搭配→非谓语一致</td><td>任一不成立即定位错处，改后还原整句通读</td></tr></tbody></table><h3>方法 1｜标志词定时轴（时态）</h3><p><b>什么时候用：</b>空格处填谓语动词，句中能读出时间状语或动作先后。</p><ol><li>圈出时间标志词：习惯类、过去点类、此刻类、将来类。</li><li>以标志词定基准时间：现在、过去、将来，或以过去某点为参照。</li><li>看动作状态：习惯事实、正在进行、已完成、将完成。</li><li>用「基准时间+状态」匹配结构，先排除时间轴不符的选项。</li></ol><p><b>判据：</b>有 yesterday、last week、ago 等明确过去时间点，必须用一般过去时；动作结果延续到现在用现在完成时；时刻表等既定安排用一般现在时表将来。</p><table><thead><tr><th>时间标志</th><th>选用时态</th><th>例句（自编）</th></tr></thead><tbody><tr><td>every morning, usually, often</td><td>一般现在时</td><td>He walks to the office every morning.</td></tr><tr><td>now, right now, at the moment</td><td>现在进行时</td><td>She is giving a lecture right now.</td></tr><tr><td>yesterday, last month, … ago</td><td>一般过去时</td><td>The old press was donated last month.</td></tr><tr><td>for / since，结果延续到现在</td><td>现在完成时</td><td>He has served here for five years.</td></tr></tbody></table><p><b>正反例：</b>正例 The train leaves at 8:20 tomorrow morning. 反例 She has left yesterday（yesterday 是明确过去时间，应改为 She left yesterday）。</p><h3>方法 2｜完成时定位与先后排序（时态）</h3><p><b>什么时候用：</b>出现 already/yet/ever/since/for/by the time/before，要在现在完成、过去完成间选择。</p><ol><li>找参照时间：现在为参照用 have/has+done；过去某点为参照用 had+done。</li><li>排先后：先发生的用完成式，后发生的用相应一般时态。</li><li>主语是承受者时，完成式改被动：have/has/had+been+done。</li></ol><p><b>判据：</b>by the end of last year、by the time he arrived 等过去参照 → 过去完成时；since 过去起点、for 时长且结果延续到现在 → 现在完成时。</p><p><b>模板：</b>参照在现在 → <code>have/has (been) + done</code>；参照在过去 → <code>had (been) + done</code>。</p><p><b>正反例：</b>正例 By the time we arrived, the train had left. 反例 When I got to the station, the train has left（应用 had left）。</p><h3>方法 3｜被动语态识别与变形（语态）</h3><p><b>什么时候用：</b>主语发出还是承受动作不明确，选项主动被动混合。</p><ol><li>问一句：主语是发出者还是承受者？承受者用被动。</li><li>查两个必备成分：be（或 get）某形式 + 过去分词，缺其一即不是被动。</li><li>由 be 定时态：is/are 一般现在，was/were 一般过去，will be 一般将来，has been 现在完成。</li><li>确认及物：happen/arrive/die/disappear/occur/exist 等不及物动词无被动式。</li></ol><p><b>判据：</b><code>be/get+过去分词</code> 同时出现才算被动；时态由 be 承载；by 短语可省略；不及物动词不能变被动。</p><p><b>模板：</b>承受者 + be（按时态变形）+ 过去分词（+ by 施事者）。</p><p><b>正反例：</b>正例 The problem will be solved before the deadline. 反例 The accident was happened yesterday（happen 不及物，改为 happened）；The letter was writing（被动须用过去分词 written）。</p><h3>方法 4｜非谓语三步判形式（非谓语）</h3><p><b>什么时候用：</b>句中已有谓语，空格填 to do/doing/done/being done/to be done。</p><ol><li>判是否非谓语：已有谓语且无并列连词连接第二个谓语 → 转非谓语。</li><li>找逻辑主语判施受：定语看被修饰名词，状语看句子主语，补语看句子宾语；发出动作主动式，承受动作被动式。</li><li>判时间：同时进行 → doing/being done；完成被动 → done；目的/将来 → to do/to be done。</li></ol><p><b>判据：</b>先施受、后时间；主动 doing/to do，被动 done/being done/to be done；定语中被修饰名词是动作对象时用被动式。</p><table><thead><tr><th>形式</th><th>施受与时间</th><th>例句（自编）</th></tr></thead><tbody><tr><td>doing</td><td>主动、同时进行</td><td>Hearing the news, she jumped with joy.</td></tr><tr><td>done</td><td>被动、已完成</td><td>The book borrowed from the library is due today.</td></tr><tr><td>to do</td><td>目的、将来</td><td>She came here to study Chinese culture.</td></tr><tr><td>to be done</td><td>被动、将来</td><td>The topic to be discussed tomorrow is posted online.</td></tr></tbody></table><p><b>正反例：</b>正例 The proposal rejected by the committee will be revised. 反例 The road widening now is closed（road 是承受者且正在进行，应为 being widened）。</p><h3>方法 5｜悬垂结构与逻辑主语核对（非谓语）</h3><p><b>什么时候用：</b>非谓语短语放句首作状语，或写作、汉译英成句后自检。</p><ol><li>找句首非谓语短语的动作发出者。</li><li>与主句主语对照：主句主语是否就是该动作的发出者或承受者。</li><li>不一致即为悬垂：换主句主语使一致，或把短语改写成从句。</li></ol><p><b>判据：</b>句首状语分词的逻辑主语必须等于主句主语。</p><p><b>正反例：</b>正例 Walking down the street, I noticed the leaves turning yellow. 反例 Walking down the street, the trees turned yellow（trees 不能 walk，悬垂）。</p><h3>方法 6｜改错清单逐条复读（常见语法错误）</h3><p><b>什么时候用：</b>挑错题，以及作文、汉译英成稿后的最后检查。</p><ol><li>主谓一致：圈真主语，排除插入短语干扰，核对单复数。</li><li>时态一致：对照标志词与同序列动词，无无理由时态切换。</li><li>被动完整：be + 过去分词齐全，be 的时态正确。</li><li>情态动词后接原形：can/could/must/should/will/would 后直接接原形，不加 to。</li><li>动词搭配：enjoy/finish/avoid/mind/practice/suggest 后接 -ing；want/decide/hope/refuse/plan 后接 to do。</li><li>非谓语施受与一致性：逻辑主语匹配，无悬垂。</li></ol><p><b>判据：</b>六项任一不成立即定位错处，改完还原整句再读一遍。另注意 because/so、although/but 不同句连用，简单句只留一个谓语。</p><h3>模板与自查清单（交卷前照着做）</h3><ul><li>每个谓语先问：时间标志是什么？基准时间在现在还是过去？</li><li>被动句核对 be 形式 + 过去分词是否都在，动词是否及物。</li><li>非谓语先确认已有谓语，再按「逻辑主语→施受→时间」选形式。</li><li>句首分词短语回头检查：主句主语能否执行或承受该动作。</li><li>情态动词后是否误加 to；高频搭配 -ing/to do 是否记反。</li><li>because/so、although/but 不连用；简单句不得有两个无连词谓语。</li><li>答案代回整句通读，时态、语态、主谓一致都成立再勾选。</li></ul><h3>考场动作（时间与顺序）</h3><p>语法选择题建议每题 30—40 秒。先读完整句，找空格前后的标志词和连词，判断考时态、语态还是非谓语；再按对应方法走：时态走标志词定时轴，被动走「be+过去分词」两步核验，非谓语走「是否已有谓语→施受→时间」三步。先排除时间轴不符、施受相反的选项，再在剩余两项核对搭配与主谓一致。挑错题按「一致→时态→被动→情态原形→搭配→非谓语」逐条扫。犹豫超 1 分钟先标记跳过，先拿标志词明确的题；交卷前把改过的句子还原整句再读一遍。</p><div class='note-box'>常见错因：① 一般过去时与现在完成时混用：看到 already/recently 就用完成时，忽略已有 yesterday/last week/ago 等明确过去时间，此时必须用一般过去时。② 被动形式不完整：漏写 be 动词，或把过去分词写成现在分词；分词本身不载时态，be 的形式才定时态。③ 非谓语逻辑主语错位：作状语时发出者与主句主语不一致形成悬垂；作定语时施受关系搞反。纠正动作：选错后回到对应步骤重圈标志词、重判施受，不靠语感改选项。</div><details class='think'><summary>想一想：下面这句话错在哪里？Giving more time, we can finish the report before the deadline.</summary><p>提示：句首 Giving 的逻辑主语应是句子主语 we。按句意我们是「被给予」更多时间，应用过去分词 Given more time；用 Giving 会变成「我们主动给出时间」，施受颠倒。若保留 Giving，可把主句主语改为时间的发出者，如 Giving the team more time, the manager agreed to extend the deadline.</p></details><h3>下一步</h3><p>学完本模块，你已经能判断句子里的动词形态。模块 03《从句与特殊句式》将在此基础上处理定语从句、宾语从句、倒装和强调等更长结构；本模块的时态一致、非谓语逻辑主语检查，到从句题和写作自检里仍会反复用到。</p>",
    "tip": "做题先定语态（主语发出还是承受动作），再定时态（时间标志与动作先后），最后看已有谓语、用非谓语补位；because/so、although/but 不连用，一句只留一个谓语。",
    "kps": [
      "en-08",
      "en-09",
      "en-10",
      "en-22"
    ]
  },
  {
    "id": 3,
    "no": "03",
    "title": "从句与特殊句式",
    "sub": "从句定位、虚拟语气、倒装强调与主谓一致的分步判据",
    "minutes": "8 分钟",
    "source": "学位英语考纲 第一部分·选择题（语法）；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n      <p>模块 02 你已能先认出时态、被动语态和非谓语动词的句子主干。本模块再进一步：处理各类从句，以及倒装、强调、主谓一致这些特殊句式。做题先划主干，判断从句在主干里的角色，再按规则选形式。</p>\n      <h3>方法总览：看到什么题，用什么招</h3>\n      <table>\n        <thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n        <tbody>\n          <tr><td>定语从句</td><td>先行词（人/物/时间/地点名词）后接从句，选项为关系词</td><td>找先行词 → 放回从句还原 → 补缺并看成分</td><td>缺主/宾用代词，缺所属用 whose，缺状语用副词；及物动词后缺宾语不能用 where/when</td></tr>\n          <tr><td>名词性从句</td><td>空格在主/宾/表/同位语位置，选项 that/what/whether/连接词</td><td>看位置定性 → 看从句成分 → 看词义 → 看语序时态</td><td>成分齐全用 that；缺主/宾/表用 what/who；“是否”用 whether；从句用陈述语序</td></tr>\n          <tr><td>状语从句</td><td>两个分句间挖空，选项为从属连词</td><td>拆主从 → 译主从句判逻辑 → 选连词 → 查时态</td><td>先定逻辑再选词；时间/条件主将从现；although 不搭 but，because 不搭 so</td></tr>\n          <tr><td>虚拟语气</td><td>含 would/should/could/might；if 条件句；wish/suggest/order 等</td><td>定相反时间 → 套三时公式 → 查含蓄条件与建议命令类</td><td>现在 did/were→would do；过去 had done→would have done；建议命令类用 (should) do</td></tr>\n          <tr><td>倒装与强调</td><td>句首否定词/only+状语；It is/was…that/who…</td><td>标触发词 → 助动词/be 提前；强调句去框架还原</td><td>去框架后句子完整才是强调句；指人可用 who，其余用 that；only 修饰主语不倒装</td></tr>\n          <tr><td>主谓一致</td><td>谓语单复数挖空；主语后带插入短语；并列连词；there be</td><td>划掉插入短语找真主语 → 定语法/意义/就近原则 → 看齐对应主语</td><td>就远随前面主语，就近随紧邻主语；动名词/不定式/从句作主语用单数</td></tr>\n        </tbody>\n      </table>\n      <h3>方法 1｜定语从句：还原—补缺—看成分</h3>\n      <p><b>什么时候用：</b>空格前有指人、指物、时间或地点的名词，选项为关系代词、whose 或关系副词。</p>\n      <ol>\n        <li>找先行词：关系词前面最近的那个名词；指代整个主句时，先行词就是整句话。</li>\n        <li>还原：把先行词放回从句内部，看看从句缺什么成分。</li>\n        <li>补缺：缺主语或宾语填关系代词；缺“谁的”填 whose；主谓宾已经完整、只缺状语填关系副词。</li>\n        <li>分流：指人用 who/whom，指物用 which/that；介词后面只能用 which（物）或 whom（人），非限制性从句（逗号后）不用 that。</li>\n      </ol>\n      <p><b>判据：</b>先行词放回从句后，及物动词后仍无宾语就必须用代词，不能用 where/when；从句主谓宾完整、先行词只作状语才用 where/when。</p>\n      <table>\n        <thead><tr><th>先行词</th><th>作主/宾语</th><th>作所属定语</th><th>作状语</th></tr></thead>\n        <tbody>\n          <tr><td>人</td><td>who / whom / that</td><td>whose</td><td>—</td></tr>\n          <tr><td>物</td><td>which / that</td><td>whose</td><td>—</td></tr>\n          <tr><td>时间/地点</td><td>—</td><td>—</td><td>when / where（= 介词 + which）</td></tr>\n        </tbody>\n      </table>\n      <p><b>正例：</b>The engineer <b>who</b> designed the system once taught at our college.（先行词作从句主语）；The town <b>where</b> I grew up has changed a lot.（where 作地点状语）。</p>\n      <p><b>反例：</b>The factory <b>where</b> we visited yesterday is large. 错在 visited 缺宾语，应改 that/which；见地点名词就填 where 是常见误判。</p>\n      <h3>方法 2｜名词性从句：四看定位</h3>\n      <p><b>什么时候用：</b>空格在主/宾/表/同位语位置，选项为 that/what/whether/who/when 等引导词。</p>\n      <ol>\n        <li>看位置：先判定是主语从句、宾语从句、表语从句还是同位语从句。</li>\n        <li>看成分：从句缺主语、宾语或表语，用连接代词；缺状语用连接副词；成分齐全才可能填 that。</li>\n        <li>看词义：陈述事实用 that；“……的东西/事情”用 what；“是否”用 whether/if。</li>\n        <li>看语序时态：从句一律陈述语序；主句过去时，从句用相应过去时态。</li>\n      </ol>\n      <p><b>判据：</b>从句单独抄出，主谓宾齐全才可能填 that；缺主/宾/表用 what/who 等；介词后、句首、与 or not 连用、后接 to do 只用 whether。</p>\n      <p><b>正例：</b><b>What</b> he said at the meeting surprised everyone.（what 作 said 的宾语）；<b>Whether</b> we go depends on the weather.（句首用 whether）。</p>\n      <p><b>反例：</b><b>That</b> he needs is a new laptop. 错在 needs 缺宾语，应改为 what；I don't know where <b>is he</b>. 错在疑问语序，应为 where he is。</p>\n      <h3>方法 3｜状语从句：拆主从—判逻辑—选连词—查时态</h3>\n      <p><b>什么时候用：</b>两分句间挖空，选项为时间、条件、原因、让步、目的等从属连词。</p>\n      <ol>\n        <li>拆主从：找出两个谓语，确定从句从哪里到哪里。</li>\n        <li>判逻辑：主从句分别译成中文，归入时间、条件、原因、让步、目的、结果、地点等关系。</li>\n        <li>选连词：按逻辑关系匹配从属连词，不看空前后一词就填。</li>\n        <li>查时态：时间、条件从句主将从现；since 搭配完成时；主从句主语一致含 be 时可省略。</li>\n      </ol>\n      <p><b>判据：</b>先定逻辑再选词；although 不搭 but，because 不搭 so；unless = if not；句中已有否定不再叠用 unless。</p>\n      <p><b>正例：</b>You will miss the train <b>unless</b> you hurry up.；<b>Although</b> he was tired, he kept working.</p>\n      <p><b>反例：</b><b>Although</b> it was raining, <b>but</b> we went out. 错在二者同现；<b>If</b> it will rain tomorrow, we stay home. 错在条件从句误用将来时。</p>\n      <h3>方法 4｜虚拟语气：定时—套式—查含蓄</h3>\n      <p><b>什么时候用：</b>含 would/should/could/might；出现 if 条件句、wish，或 suggest/order/demand/insist 等建议命令要求动词。</p>\n      <ol>\n        <li>定时：判断与现在、过去还是将来事实相反。</li>\n        <li>套公式：按下表选主从句形式；主从句时间不一致（错综虚拟）时，各自按所指时间选形式。</li>\n        <li>查含蓄：without/but for/otherwise 暗示虚拟；省略 if 时把 were/had/should 提到主语前。</li>\n        <li>建议命令类：从句用 (should) + 动词原形，should 可省略。</li>\n      </ol>\n      <table>\n        <thead><tr><th>相反时间</th><th>if 从句形式</th><th>主句形式</th></tr></thead>\n        <tbody>\n          <tr><td>现在</td><td>did（be 用 were）</td><td>would/could/might do</td></tr>\n          <tr><td>过去</td><td>had done</td><td>would/could/might have done</td></tr>\n          <tr><td>将来</td><td>did / were to do / should do</td><td>would/could/might do</td></tr>\n        </tbody>\n      </table>\n      <p><b>正例：</b>If I <b>had studied</b> harder, I <b>would have passed</b> the test.；The teacher suggested that the meeting <b>(should) be put</b> off.</p>\n      <p><b>反例：</b>If I <b>were</b> you, I <b>will</b> accept the offer. 错在现在虚拟主句应为 would do；He suggested that we <b>went</b> early. 错在应用 (should) go。</p>\n      <h3>方法 5｜倒装与强调：触发词排查＋去框架还原</h3>\n      <p><b>什么时候用：</b>句首有否定词、only+状语、so/such…that、so/neither/nor；或句子以 It is/was…that/who… 开头。</p>\n      <ol>\n        <li>标触发词：句首是否有否定词、only+状语等倒装触发信号。</li>\n        <li>部分倒装：把助动词、情态动词或 be 提至主语前，实义动词留在主语后面；再核对主谓一致与时态。</li>\n        <li>记边界：not only…but also 只倒前半句；only 修饰主语时不倒装；方位短语句首、谓语为 be/lie/stand/sit 时用完全倒装。</li>\n        <li>强调句判别：标出 It is/was 与 that/who 框架，去掉框架把剩余部分按原序排列。</li>\n      </ol>\n      <p><b>判据：</b>去框架后能组成完整句子才是强调句；被强调部分指人可用 who，其余一律 that；强调时间、地点状语后仍用 that，不用 when/where。</p>\n      <p><b>正例：</b><b>Never have I</b> read such an interesting book.；<b>It was</b> in 2019 <b>that</b> he graduated.（还原 He graduated in 2019.）</p>\n      <p><b>反例：</b><b>Never I have</b> seen such a film. 错在未倒装；It was yesterday <b>where</b> I met her. 错在强调时间状语后应用 that。</p>\n      <h3>方法 6｜主谓一致：划插入—定原则—看齐</h3>\n      <p><b>什么时候用：</b>谓语单复数挖空；主语后带 with/as well as/together with 等插入短语；出现并列连词、there be 或分数百分数加 of。</p>\n      <ol>\n        <li>划掉 with/together with/as well as/but/except 等插入短语（不参与定数），找出真正主语。</li>\n        <li>定原则：语法一致（单数、不可数、动名词、不定式、从句作主语用单数）；意义一致（集体名词、the+adj、people/police/cattle）；就近一致（or/either…or/neither…nor/not only…but also/there be）。</li>\n        <li>看齐对应主语后定时态，写出谓语形式。</li>\n      </ol>\n      <p><b>判据：</b>就远随前面主语，就近随紧邻主语；a number of 接复数谓语，the number of 接单数谓语；分数百分数按 of 后名词定单复。</p>\n      <p><b>正例：</b>The teacher, together with her students, <b>is</b> visiting the museum.；Neither the students nor the teacher <b>knows</b> the answer.</p>\n      <p><b>反例：</b>The teacher with his students <b>are</b> coming. 错在就远应用 is；Neither he nor his friends <b>is</b> invited. 错在就近应用 are。</p>\n      <h3>模板与自查清单（交卷前照着做）</h3>\n      <ul>\n        <li>定从先把先行词放回从句，缺主/宾才用代词，别见时间地点就填 when/where。</li>\n        <li>名从从句单独抄出查成分，缺主/宾/表才用 what/who，从句用陈述语序。</li>\n        <li>状从先译主从句定逻辑再选词；although 不搭 but，because 不搭 so。</li>\n        <li>虚拟先标相反时间，过去虚拟主句别漏 have done；建议命令类用 (should) 原形。</li>\n        <li>强调句先去框架还原，句子完整才选 that/who；only+状语句首才部分倒装。</li>\n        <li>主谓一致先划掉插入短语，再分就远就近；回代通读单复数与时态。</li>\n      </ul>\n      <h3>考场动作（时间与顺序）</h3>\n      <p>本板块建议用时 5—7 分钟，单题 30—45 秒：定从、名从各约 40 秒，状从约 30 秒，虚拟约 45 秒，强调、倒装、一致各约 30 秒。动作顺序：先读全句判定考点归属 → 按对应方法分步操作 → 选项回代通读 → 拿不准的题做标记，做完集中复查，单题不纠缠。交卷前重点回看：关系词成分是否判反、名从语序是否写成疑问式、虚拟时间是否倒退正确、倒装助动词是否提前、谓语单复数是否被插入短语带偏。</p>\n      <div class=\"note-box\">常见错因：① 见地点/时间名词就填 where/when，没先查从句是否缺宾语；先还原从句再补缺。② that 与 what 混淆：that 只连接不作成分，what 必须作主/宾/表。③ 虚拟时态倒退记混：过去虚拟主句漏 have done，现在虚拟误用 will do；建议命令类漏用 (should) 原形。④ 主谓一致被插入短语带偏，分不清就近还是就远。</div>\n      <details class=\"think\"><summary>想一想：“This is the courtyard where I grew up.” 里 where 能换成 which 吗？</summary><p>不能直接换。where 在从句中作地点状语（= in which）；若改用 which，需要补上介词，写成 the courtyard in which I grew up。判断关键仍是从句成分：I grew up 主谓完整，不缺宾语，所以用副词 where。</p></details>\n      <h3>下一步</h3>\n      <p>掌握从句与特殊句式后，进入模块 04《完形填空：语境与搭配》——在完整语篇里同时看上下文逻辑、搭配与句式结构；本模块的成分分析与连词判断，是完形选连接词和句子结构的基础。</p>",
    "tip": "先找主干再定从句角色：定从还原—补缺—看成分；名从四看定位、陈述语序；状从先判逻辑再选词；虚拟先标相反时间套公式；强调句去框架还原、only+状语句首部分倒装；主谓一致先划插入短语再分就远就近。",
    "kps": [
      "en-11",
      "en-12",
      "en-13",
      "en-14",
      "en-15",
      "en-16"
    ]
  },
  {
    "id": 4,
    "no": "04",
    "title": "完形填空：语境与搭配",
    "sub": "通读抓基调，按逻辑、复现、搭配三类线索锁定每空",
    "minutes": "6 分钟",
    "source": "学位英语考纲 第三部分·完形填空；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 01 你积累了高频词与词组搭配，模块 02、03 你能在单句里判断时态、语态、非谓语和从句。本模块把单句判断放进<b>完整短文</b>：完形答案常藏在前一句、后一句或段尾结论里。你要练的是先读懂整篇走向，再按线索和搭配锁定每个空。</p>\n<h3>方法总览：看到什么题，用什么招</h3>\n<table>\n<thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n<tbody>\n<tr><td>主旨基调题</td><td>首句完整无空；选项褒贬不一</td><td>读首句与段首句，圈主题词和情感词，记下方向</td><td>选项与话题、褒贬方向一致；方向相反优先排除</td></tr>\n<tr><td>逻辑关系题</td><td>句间有 but / however / because / so / then 等连接词</td><td>圈连接词，判转折/因果/时序/并列，再读前后语义方向</td><td>前后方向与连接词标示的关系匹配，冲突即排除</td></tr>\n<tr><td>复现线索题</td><td>前后出现同词、同根、近义、反义或上下义词</td><td>由近及远检索句内→句间→段落，圈出复现概念</td><td>选项与线索指同一概念场；形似同根但概念不符不算线索</td></tr>\n<tr><td>搭配短语题</td><td>动词+介词/副词，或名词、形容词+介词框架</td><td>先判词性与成分，再核搭配对象、介词副词与句型</td><td>搭配是硬约束须先成立；语义不矛盾，冲突时搭配优先</td></tr>\n<tr><td>词义辨析题</td><td>四选项词性相同、词义相近，单句都通顺</td><td>先预测词性与语义，再按词性、搭配、语境三关逐项排除</td><td>保留同时通过三关的一项，任一关不满足即排除</td></tr>\n<tr><td>复核回填题</td><td>第一遍跳过的难题、段尾结论空、含代词的句子</td><td>带答案通读，查通顺、连贯、搭配、指代，借后文反推</td><td>代入后通顺连贯、指代明确、搭配正确、首尾照应</td></tr>\n</tbody>\n</table>\n<h3>方法 1｜首句定主题，通读抓基调</h3>\n<p><b>什么时候用：</b>刚拿到题、还没看选项；首句完整不设空。</p>\n<ol>\n<li>只读文章不读选项：精读首句，划出主角、场景、核心事件。</li>\n<li>扫读段首句与段尾句，跳过空格，判断话题、情感正负和段落间关系。</li>\n<li>记下主题词与情感方向，作为后续选向的终裁基准。</li>\n</ol>\n<p><b>判据：</b>答案与记下的话题、褒贬方向一致；方向相反的选项先排除。<b>模板：</b>首句讲 ______，主角是 ______，情感偏 ______。<b>正例：</b>冷风中坚持刷墙的志愿者，基调正面，选 cheerful；<b>反例：</b>不读首句被生词带偏，选出与基调相反的 nervous。</p>\n<h3>方法 2｜逻辑关系词判定</h3>\n<p><b>什么时候用：</b>句中或相邻句出现 and / but / however / because / so / although / then / instead / therefore 等连接词。</p>\n<ol>\n<li>圈出连接词，判定并列、转折、因果、时序、对比或解释。</li>\n<li>读前后语义方向：转折对比要求相反，因果要求前因后果，并列顺承要求同向。</li>\n<li>按关系方向选词：转折句答案常与前文情感相反，因果句承接结果或原因。</li>\n</ol>\n<p><b>判据：</b>代入后前后方向与连接词标示的关系一致；冲突即排除。<b>模板：</b>连接词是 ______，表 ______ 关系，前句说 ______，后句应同向或反向。<b>正例：</b>起初害怕、练后放松，由 but 转折；<b>反例：</b>忽略 but 要求相反，选成同向的因果词。</p>\n<h3>方法 3｜复现与同义反义线索检索</h3>\n<p><b>什么时候用：</b>前后出现与选项同形、同根、近义、反义或上下义的概念词，主题词反复出现。</p>\n<ol>\n<li>由近及远检索：先句内，再前后一两句，仍不行再看段落主题与首尾照应。</li>\n<li>圈出线索概念：原词、同根词、同义词、近义词、反义词、上下义词。</li>\n<li>确认选项与线索指同一概念（或对立概念）再落笔；线索冲突时以主旨为准。</li>\n</ol>\n<p><b>判据：</b>选项与复现线索属同一概念场；形似同根但概念不符不算线索。<b>模板：</b>第 ____ 句出现 ____（线索词），构成复现/同义/反义/上下义，故选 ____。<b>正例：</b>花园果树复现，选 fruits；<b>反例：</b>抓到同根词就选，没核对概念是否一致。</p>\n<h3>方法 4｜固定搭配与短语动词锁定</h3>\n<p><b>什么时候用：</b>空格是“动词+介词/副词”的短语动词，或处于“名词/形容词+介词”框架中；四选项近义但搭配对象不同。</p>\n<ol>\n<li>先拆结构：判断所需词性、及物与否、后接成分。</li>\n<li>核对搭配对象：动词后接哪个介词/副词，名词、形容词习惯接什么介词，句型是否成立。</li>\n<li>搭配成立后再代入语义；语义矛盾时，短语再常见也不选。</li>\n</ol>\n<p><b>判据：</b>搭配为硬约束，必须先成立；三层冲突时以语法搭配优先。</p>\n<table>\n<thead><tr><th>框架</th><th>不可替换部分</th><th>例句</th></tr></thead>\n<tbody>\n<tr><td>pay attention to</td><td>介词 to、名词 attention</td><td>Pay attention to the notes at the bottom.</td></tr>\n<tr><td>depend on</td><td>介词 on</td><td>Success depends on careful preparation.</td></tr>\n<tr><td>stop sb. from doing</td><td>介词 from</td><td>Worry should not stop you from trying.</td></tr>\n<tr><td>bring sth. back to life</td><td>动词 bring、副词 back</td><td>Care can bring a dead space back to life.</td></tr>\n</tbody>\n</table>\n<h3>方法 5｜先预测再对选项，逐项排除</h3>\n<p><b>什么时候用：</b>四选项词性相同、词义相近，单句内都可能通顺。</p>\n<ol>\n<li>不看选项，先读空的前后成分，预测所需词性与大致语义。</li>\n<li>形成自己的候选词或方向后，再对照四个选项。</li>\n<li>逐项排除：词性不符先剔，搭配不成立再剔，方向矛盾最后剔，保留三关都过的一项。</li>\n</ol>\n<p><b>判据：</b>保留项同时通过词性、搭配、语境三关；任一关不满足即排除，不靠“读着顺”定案。</p>\n<h3>方法 6｜代入通读复核，查连贯与指代</h3>\n<p><b>什么时候用：</b>所有空初步填完；跳过的难题待回填；段尾结论句、含代词的句子需核对。</p>\n<ol>\n<li>带已选答案通读，不再改看选项：查通顺、衔接连贯、逻辑转承是否符合。</li>\n<li>核对语法搭配：时态、单复数、介词、句型是否正确。</li>\n<li>核对指代：it / they / this / these 的先行词是否明确，单复数、有生命性是否一致。</li>\n<li>回头解标记难题：借后文或段际结论反推，检查首尾照应。</li>\n</ol>\n<p><b>判据：</b>代入后通顺、连贯、指代无歧义、搭配正确、与首尾照应；发现矛盾立即回改。</p>\n<h3>模板与自查清单（交卷前照着做）</h3>\n<ul>\n<li>首句圈出主题词与情感方向，写下一句话基调。</li>\n<li>每个空先预测词性和语义，再对照选项。</li>\n<li>逻辑连接词先圈出，判断转折/因果/时序/并列方向。</li>\n<li>复现线索由近及远划线，确认概念一致再落笔。</li>\n<li>搭配题先核介词、副词与句型框架，再看词义。</li>\n<li>难题做标记跳过，不卡在一个空上纠结。</li>\n<li>填完带答案通读，核对指代单复数与时态。</li>\n<li>首尾照应检查一遍，与基调相反的选项回改。</li>\n</ul>\n<h3>考场动作（时间与顺序）</h3>\n<p>本板块建议约 8 分钟，按三遍分配：第一遍约 2 分钟通读，不看选项，抓主题与基调；第二遍约 5 分钟先易后难逐空作答，单空犹豫超过 1 分钟先跳过；第三遍约 1 分钟带答案复核、回填标记空。拿不准的空先往下读，借后文复现词和结论句回头解；到时间上限即停手，把时间留给后续大题。</p>\n<div class=\"note-box\">常见错因：① 拿题就逐空看选项，未读语篇先被选项带节奏；纠正：先花 2 分钟通读首句和段首句再动笔。② 只盯空格所在句，不向前向后找线索；纠正：每空至少回读前后各一句。③ 凭语感勾选、说不出证据，忽略介词、副词、时态与搭配；纠正：说出排除另外三项的搭配或线索理由。</div>\n<details class=\"think\"><summary>想一想：四个实词放进单句都通顺，这一空先走哪一步？</summary><p>先走方法 5：不看选项预测词性与语义，再按词性、搭配、语境三关逐项排除；仍有两项接近时，回到方法 3 检索复现线索，最后用方法 6 代入通读核对，而不是凭第一感觉勾选。</p></details>\n<h3>下一步</h3>\n<p>模块 05《阅读理解：定位、主旨、推断与词义》会把阅读从“填一个词”扩展到“读懂整段并答题”，本模块练的通读抓基调、复现检索和句间逻辑判断，正是阅读定位与推断的基础。</p>",
    "tip": "先通读首句定主题与基调，再按“逻辑 → 复现 → 搭配 → 通读”四步填空；拿不准先跳过，借后文线索回填，交卷前带答案复核指代与连贯。",
    "kps": [
      "en-26",
      "en-27"
    ]
  },
  {
    "id": 5,
    "no": "05",
    "title": "阅读理解：定位、主旨、推断与词义",
    "sub": "先题后文圈定位，三行窗口比对；主旨抓首尾与高频词，推断只推一步",
    "minutes": "7 分钟",
    "source": "学位英语考纲 第二部分·阅读理解；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 01 练过词汇辨析，模块 04 在完形语境体会过搭配。本模块从“看懂单词”推进一步：<b>检索信息、概括主旨、合理推断、猜出生词</b>，看清题目要什么，回原文找句，选出有支撑的一项。</p>\n<h3>方法总览：看到什么题，用什么招</h3>\n<table>\n<thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n<tbody>\n<tr><td>细节题 en-03</td><td>who/what/why/how many；人名、数字、专名</td><td>圈定位词 → 题文同序扫读 → 停在三行窗口 → 概括定位句 → 比对同义替换与限定词</td><td>意思一致、对象范围一致；无窗口外新增信息</td></tr>\n<tr><td>主旨题 en-02</td><td>main idea / mainly about / best title / purpose</td><td>略读首尾段与段首句 → 逐段一句话笔记 → 圈高频词 → 代入排除片面细节与过宽表述</td><td>覆盖全篇主干，不以偏概全、不过宽</td></tr>\n<tr><td>推断题 en-04</td><td>imply / suggest / infer / can be concluded</td><td>找证据句圈事实与倾向 → 只推一步 → 排除跨多步、需额外假设的选项 → 回填验证</td><td>有线索支撑，是证据最可能走向</td></tr>\n<tr><td>态度题 en-04 变体</td><td>author's attitude / tone；选项为褒贬立场词</td><td>定位评价段，看 but/however 后立场 → 圈褒贬词 → 区分作者与他人观点</td><td>由褒贬词与立场推出；有褒贬不选中立冷漠</td></tr>\n<tr><td>词义猜测 en-05</td><td>word/phrase “X” probably means；生僻词或熟词僻义</td><td>看词性 → 看前后搭配 → 看解释/对比/因果线索 → 同义词代回验证</td><td>语境自洽、褒贬一致；不靠词根硬猜</td></tr>\n<tr><td>长难句 en-05</td><td>定位句多从句、插入语、并列结构；做题偏慢</td><td>找谓语与主谓宾主干 → 剥离修饰成分 → 略读抓主旨、扫读找定位</td><td>说清谁做了什么；只在定位句附近减速</td></tr>\n</tbody>\n</table>\n<h3>方法 1｜先题后文，圈定位词（细节题）</h3>\n<p><b>什么时候用：</b>题干是细节题，含人名、地名、机构名、数字、年份、大写词或长复合词。</p>\n<ol>\n<li>先扫题干不读选项，圈出 1—2 个最稳定的定位词。</li>\n<li>优先选专名、数字、年份、大写词、长复合词；高频主题词不作锚点。</li>\n<li>按题文同序扫读，第一题在前两段附近，其后题目依次向后，不每题从头找。</li>\n<li>找到定位词或其同根词、同义词所在句即停下，进入窗口精读。</li>\n</ol>\n<p><b>判据：</b>定位词在原文有明确对应，前后一两句覆盖题干；找不到就按题目顺序在相邻段落找。</p>\n<p><b>模板：</b>定位词 ______ 出现在第 ____ 段；下一题答案在该位置之后，不用从头扫。</p>\n<p><b>正反例：</b>正例：问 2024 年志愿者活动，圈 2024 与 volunteers 锁定该句。反例：先通读全文再做题，或拿高频主题词当定位词，导致每段都像答案。</p>\n<h3>方法 2｜三行窗口比对，同义替换确认（细节题）</h3>\n<p><b>什么时候用：</b>已找到定位句，选项措辞与原文不完全相同。</p>\n<ol>\n<li>精读范围限定在定位句、前一句、后一句，窗口外先不管。</li>\n<li>用自己的话概括定位句核心（主角+动作+条件），再逐项对照。</li>\n<li>识别同义替换：近义词汇、词性转换、主被动互换、上下义概括、正话反说。</li>\n<li>核对程度与范围词：some/most/all、often/always/never 逐一比对，发出者与承受者一致。</li>\n</ol>\n<p><b>判据：</b>意思一致、说法不同即成立；有偏差或含新信息即排除；原词堆砌、语义偏转不算正确项。</p>\n<table>\n<thead><tr><th>替换类型</th><th>原文</th><th>选项</th></tr></thead>\n<tbody>\n<tr><td>近义词汇</td><td>important</td><td>significant</td></tr>\n<tr><td>主被动互换</td><td>the team designed the app</td><td>the app was designed by the team</td></tr>\n<tr><td>正话反说</td><td>few visitors came</td><td>not many visitors came</td></tr>\n</tbody>\n</table>\n<p><b>正反例：</b>正例：原文 important，选项 significant，语义一致即选。反例：只挑原词最多的选项，忽略限定条件被删、因果被颠倒。</p>\n<h3>方法 3｜主旨题：首尾段、段首句与高频词</h3>\n<p><b>什么时候用：</b>题干出现 main idea、mainly about、best title、purpose，问整篇或某段中心。</p>\n<ol>\n<li>略读首段（首句与末句）、末段（末句）和各段第一句，跳过细节与生词。</li>\n<li>给每段一句话笔记（问题、方法、批评、结论），串起主线。</li>\n<li>圈反复出现的核心概念与高频词。</li>\n<li>选项代入：覆盖全篇主干的保留，只讲一段细节或宽泛过头的排除。</li>\n</ol>\n<p><b>判据：</b>既不以偏概全，也不过宽；与首尾段、高频词指向一致。</p>\n<p><b>模板：</b>首段讲 ______，末段收束 ______，段首句围绕 ______；主旨应为 ______；某项只是局部细节，某项范围过大。</p>\n<p><b>正反例：</b>正例：文章讲远程办公的效率、沟通、成本与反馈，主旨概括为“远程办公的多方面影响”。反例：被某段例子带走，或选大而空、文章只谈一个侧面的主题。</p>\n<h3>方法 4｜推断题：立足原文，只推一步（含态度题）</h3>\n<p><b>什么时候用：</b>题干出现 imply、suggest、infer、can be concluded，答案无法直接抄到；或问作者态度、语气。</p>\n<ol>\n<li>找到证据句，圈出明写的事实、观点与倾向。</li>\n<li>线索结合常识只跨一步，推出最直接、最可能的一项。</li>\n<li>排除跨多步、需额外假设、与原文倾向相反的选项。</li>\n<li>态度题看 but/however 后的褒贬词，区分作者态度与文中他人观点。</li>\n</ol>\n<p><b>判据：</b>推断有线索作底，是证据最可能的走向；可能成立但无证据不选；明写的细节不算推断。</p>\n<p><b>模板：</b>原文线索是 ______，由此直接推出 ______；某项需要额外假设 ______，推得太远，排除。</p>\n<p><b>正反例：</b>正例：扩车道三年、事故率未升反降，可推出“扩道未带来更多事故”，不是“唯一原因”。反例：把关联当因果、把可能当必然，用自己经历补原文没说的环节。</p>\n<h3>方法 5｜词义猜测四步与长难句拆主干</h3>\n<p><b>什么时候用：</b>问某词/短语在语境中的含义，画线词为生僻词或熟词僻义；或定位句含多个从句、插入语、并列结构。</p>\n<ol>\n<li>猜词：看形态词性，再看前后搭配（动宾、形名修饰）。</li>\n<li>看前后句是解释、举例、对比、因果还是转折；并列对比常给同义反义提示。</li>\n<li>候选词义代回原句，通顺、逻辑一致、褒贬相同才成立。</li>\n<li>长难句：先圈谓语动词找主谓宾，划出插入语、定语从句、状语从句、分词短语，主干读完再回看修饰。</li>\n</ol>\n<p><b>判据：</b>词义在语境自洽，不靠词根硬猜，熟词按上下文取僻义；说清长句谁做了什么。</p>\n<p><b>模板：</b>X 是 ______（词性），与 ______ 搭配，前后句是 ______ 关系，意为 ______；长句主干：主语 ______ + 谓语 ______ + 宾语 ______。</p>\n<p><b>正反例：</b>正例：reluctant 与 finally agreed 对照，推出“不情愿的”，unwilling 替换成立。反例：只按词根和熟义项选；逐词翻译遇生词就停。</p>\n<h3>模板与自查清单（交卷前照着做）</h3>\n<ul>\n<li>细节题先写定位词再回原文找句，不凭印象选。</li>\n<li>圈出 some/most/all、often/always 等范围程度词，逐一核对。</li>\n<li>主旨题代入首尾段与高频词，排除局部细节和大而空的项。</li>\n<li>推断题自问：是否证据直接推出？需要额外假设就排除。</li>\n<li>词义题把候选词代回原句读一遍，通顺、褒贬一致才选。</li>\n<li>长难句先说出主谓宾，再核对选项没偷换修饰。</li>\n<li>交卷前查漏选、答其所问、不拿窗口外信息当依据。</li>\n</ul>\n<h3>考场动作（时间与顺序）</h3>\n<p>整卷 120 分钟，阅读四篇建议约 33 分钟，单篇 9—10 分钟：略读建地图 1 分钟，读题圈词半分钟，作答比对 6—7 分钟，复核回填 1 分钟。单题 1.5—2 分钟，超时就标记跳过、最后回填，不留空。顺序：略读首尾段与段首句 → 圈定位词 → 题文同序定位 → 三行窗口比对 → 按套路排除；时间紧张先做定位明确的细节题。</p>\n<div class=\"note-box\">常见错因：① 先通读全文再做题，时间耗尽还漏了定位区间，应先题后文、按题检索。② 只认原词复现，把原词堆砌当正确信号，正确项多为同义改写，须核对限定条件。③ 拿常识当原文依据，选窗口内无支撑的内容。④ 过度推断，把关联说成因果、把可能说成必然，应只推一步。⑤ 被例子带偏选成主旨，或以偏概全、选得过大。</div>\n<details class=\"think\"><summary>想一想：一篇短文里出现三句例子，主旨题能不能选其中一句的内容？</summary><p>不能。例子是支撑主旨的局部材料，主旨题要选覆盖全篇的概括；只描述某一句、某一段的选项是以偏概全。反过来，选项大到超出文章实际讨论范围，也不能选。</p></details>\n<h3>下一步</h3>\n<p>模块 06 翻译会把本模块练出的“读懂长难句、抓住句意、按上下文猜词义”直接用到英译汉与汉译英；定位与比对方法也会在整卷模考的阅读篇目中继续使用。</p>",
    "tip": "先题干后定位：圈定位词→回原文划句→三行窗口比对同义替换与限定词；主旨看首尾段、段首句与高频词，不选局部细节；推断立足证据只推一步，态度题抓转折后褒贬词；词义按词性、搭配与对比线索猜，长难句先拆主谓宾主干。",
    "kps": [
      "en-02",
      "en-03",
      "en-04",
      "en-05"
    ]
  },
  {
    "id": 6,
    "no": "06",
    "title": "翻译：英译汉与汉译英",
    "sub": "英译汉拆句定词义、转句法；汉译英定主干、定时态语态、补搭配并排查中式英语",
    "minutes": "8 分钟",
    "source": "学位英语考纲 第四部分·汉译英、第五部分·英译汉；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 02 已掌握时态、语态与非谓语，模块 03 学过从句和特殊句式，模块 05 练过长句找主干。本模块把“读懂”推进到“译对”：英译汉先选词义、再按汉语习惯转句法；汉译英先搭主干、再定时态语态、补修饰。句子看得懂不等于译文通顺，逐词对译是失分主要来源。</p>\n<h3>方法总览：看到什么题，用什么招</h3>\n<table>\n<thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n<tbody>\n<tr><td>英译汉·长句找主干（en-18）</td><td>句子长、从句短语多，找不到主干</td><td>通读→按信号词切分→标主谓宾→判从句功能与修饰对象→按汉语重组</td><td>主干清晰、归属明确、信息无遗漏</td></tr>\n<tr><td>英译汉·词义选择（en-17）</td><td>关键词多义、搭配特殊，常用义套不通</td><td>定词性→看搭配→结合话题与色彩选词→必要时引申→回读验证</td><td>搭配成立、逻辑一致、原意不变</td></tr>\n<tr><td>英译汉·被动与物称</td><td>be 加过去分词、by 施动者；事物或抽象名词作主语</td><td>找施动者→转汉语主语或无主句→被动译主动→物称转习惯说法</td><td>不堆“被”字，汉语自然通顺</td></tr>\n<tr><td>英译汉·定语从句拆分</td><td>which/that/who 从句长，前置为“……的”过长</td><td>定先行词→短则前置→长则后置拆分并重复或指代→必要时转状语</td><td>定语可读、指代明确、逻辑正确</td></tr>\n<tr><td>汉译英·句子搭建（en-28）</td><td>拿到中文句要写完整英文句</td><td>定主干→定时态语态→补修饰搭配、主语冠词介词→查清单</td><td>一句一谓语、主干齐全、清单无遗漏</td></tr>\n<tr><td>汉译英·表达准确（en-29）</td><td>中文短句并列、动词连用；译文有逐词对应痕迹</td><td>分主干与次要信息→次要信息转从句/分词/短语→补连接词→排查中式英语→不稳就拆句</td><td>逻辑显化、搭配地道、无粘连缺成分</td></tr>\n</tbody>\n</table>\n<h3>方法 1｜英译汉：先拆句找主干（en-18）</h3>\n<p><b>什么时候用：</b>句子较长、从句短语多，通读后找不到“谁做了什么”。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>通读全句先抓话题，不急着逐词译。</li>\n<li>按连词、关系词、介词、不定式、分词和标点在连接处切分。</li>\n<li>标出主句主谓宾，其余成分归入修饰。</li>\n<li>判断从句功能（定语、状语、名词性从句）及其修饰对象。</li>\n<li>按汉语顺序重组译文。</li>\n</ol>\n<p><b>判据：</b>主干能说清；每个从句知道修饰谁；连接词不悬空；信息无遗漏。</p>\n<p><b>模板：</b>主句〔主＋谓＋宾〕＋从句/短语〔功能〕。</p>\n<p><b>正例：</b>The old bridge built last month crosses the river near our college. → 上月建成的老桥横跨学院附近的河。<b>反例：</b>按词序硬排“那座老桥被建造在上个月，跨过学院附近的河”，被动腔重、语序别扭。</p>\n<h3>方法 2｜英译汉：词义随搭配与上下文选定（en-17）</h3>\n<p><b>什么时候用：</b>关键词多义或构成固定搭配，词典最常用义套进去不通。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>先确定该词在句中的词性。</li>\n<li>看前后搭配（动宾、介词短语、复合名词）。</li>\n<li>结合话题与感情色彩缩小词义范围。</li>\n<li>选贴合搭配的汉语词，必要时引申。</li>\n<li>回读检查搭配与逻辑是否成立。</li>\n</ol>\n<p><b>判据：</b>译出的词与汉语前后词搭配成立；不违背上下文逻辑；不因引申改变原意。</p>\n<table>\n<thead><tr><th>英文搭配</th><th>常见误译</th><th>正确译法</th></tr></thead>\n<tbody>\n<tr><td>make a good impression</td><td>制造好印象</td><td>留下好印象</td></tr>\n<tr><td>set aside money</td><td>把钱放到一边</td><td>留出一笔资金</td></tr>\n<tr><td>take ... by surprise</td><td>把……拿走</td><td>使……大吃一惊</td></tr>\n<tr><td>work out the meaning</td><td>工作出意思</td><td>弄清含义</td></tr>\n</tbody>\n</table>\n<p><b>正例：</b>She made a good impression on the interviewer. → 她给面试官留下了好印象。<b>反例：</b>译成“她制造了一个好印象”，搭配不当。</p>\n<h3>方法 3｜英译汉：被动转主动、长定语拆分与词性转换（en-18）</h3>\n<p><b>什么时候用：</b>看到 be 加过去分词或 by 施动者；定语从句较长；名词、介词直译别扭。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>被动句：找出施动者（by 后名词或泛指的人们），有施动者转汉语主语，无施动者用无主句或“据说”。</li>\n<li>定语从句：短从句前置译“……的”；长从句拆成独立句，重复先行词或用“其/这”指代。</li>\n<li>词性转换：名词化结构、介词可转汉语动词；必要时补动词、量词或范畴词，删去冗余代词连词。</li>\n</ol>\n<p><b>判据：</b>汉语是主动句或通顺无主句，不堆“被”字；前置定语可读；指代明确；增词不新增信息。</p>\n<p><b>模板：</b>It is said that… → 据说……；先行词＋从句 → 先行词，＋代词/重复先行词＋从句内容。</p>\n<p><b>正例：</b>The problem has been discussed by the team. → 团队已经讨论过这个问题。<b>反例：</b>译成“这个问题已经被团队讨论了”，被动腔过重。</p>\n<h3>方法 4｜汉译英：四步成句（en-28）</h3>\n<p><b>什么时候用：</b>拿到中文句子，要写成结构完整的英文句子。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>定主干：剥掉时间地点方式程度修饰，找“谁做了什么”，定主谓宾，判句型。</li>\n<li>定时态语态：按时间线定时态；看到“被/受/由/遭到”判被动。</li>\n<li>补修饰与搭配：定语状语归位，选定搭配与介词；补齐省略的主语、冠词、介词。</li>\n<li>查清单：时态呼应、主谓一致、单复数、冠词、介词、拼写、标点、完整性。</li>\n</ol>\n<p><b>判据：</b>一句只有一个主句谓语，其余转非谓语、从句或名词；主干齐全；清单无遗漏。</p>\n<p><b>模板：</b>〔主语〕＋〔谓语（时态/语态）〕＋〔宾语〕＋〔定语/状语〕；框架 It is…that… / There be…。</p>\n<p><b>正例：</b>“新政策将于明年一月起在所有部门实施。” → The new policy will be carried out in all departments from next January.<b>反例：</b>The new policy will carry out in all departments，漏了被动，主语不能自己执行 carry out。</p>\n<h3>方法 5｜汉译英：流水句合并与排中式英语（en-29）</h3>\n<p><b>什么时候用：</b>中文一串短句并列、多个动词连用；译文有逐词堆出来的痕迹。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>区分主干句与次要信息句。</li>\n<li>次要信息转定语从句、分词短语、介词短语或伴随/结果状语。</li>\n<li>句间补连接词（and/which/while/thus）显化逻辑。</li>\n<li>排查多谓语、缺主语、长定语前置、冠词介词缺失、搭配直译。</li>\n<li>没把握就拆成两句保底，宁可简单正确。</li>\n</ol>\n<p><b>判据：</b>一句一谓语；逻辑有连接词；搭配地道；无逐词对应痕迹、无逗号粘连。</p>\n<p><b>模板：</b>主句 ＋, doing sth / which… / with…；多个短句 → 一个主句 ＋ 修饰成分。</p>\n<p><b>正例：</b>“社区旁新开了一家便利店，方便居民就近购物。” → A new convenience store has been opened near the community, making it easy for residents to shop nearby.<b>反例：</b>The community built a store, it helps people buy things nearby，双谓语加逗号粘连，搭配也是直译。</p>\n<h3>模板与自查清单（交卷前照着做）</h3>\n<ul>\n<li>英译汉：先写主干再挂修饰；回读查漏译，动宾、定中搭配是否成立。</li>\n<li>汉译英：先写最简主谓宾，再补时态、冠词和介词，不从第一个汉字逐词对译。</li>\n<li>每句检查一句一谓语、主谓一致、单复数、冠词与介词。</li>\n<li>连接词不叠用：because 与 so、though 与 but 不同时出现在一句。</li>\n<li>拿不准的词用上位概念绕过去，不在一个词上卡住。</li>\n<li>复杂句没把握就拆成两句，意思完整通顺优先于硬凑复杂句型。</li>\n</ul>\n<h3>考场动作（时间与顺序）</h3>\n<p>以 10 句翻译（5 英译汉加 5 汉译英）、约 20—25 分钟为参考：动笔前 1—2 分钟通读各句，标记话题、时间线索和难词，先做有把握的题。英译汉每句 1.5—2 分钟：拆主干→定词义→调语序→写初稿；汉译英每句 1.5—2 分钟：定主干→定时态语态→补搭配→写初稿。最后 3—4 分钟按清单自查：英译汉看漏译与通顺度，汉译英看时态、主谓一致、单复数、冠词、介词、拼写和标点，确认后再誊写。单句卡住超过 2 分钟先跳过，任何一题不留空白。</p>\n<div class=\"note-box\">常见错因：① 逐词硬译——按词序一对一搬词，不顾句型搭配；纠正：先拆主干、选定搭配，再按目标语习惯重组。② 多谓语连句——一句两个以上限定谓语用逗号相连；纠正：只留一个主句谓语，其余转非谓语、从句或名词。③ 主语、冠词、介词缺失——沿用中文省略；纠正：写完按清单补齐成分。④ 词义取最常用义——脱离搭配硬套；纠正：看词性、搭配、话题再选词。</div>\n<details class=\"think\"><summary>想一想：汉译英遇到一串中文短句，第一步先做什么？</summary><p>先区分主干句与次要信息句，不从第一个字逐词对译。主干写成最简主谓宾后，再把次要信息转从句、分词或短语，补上连接词，最后按清单检查时态、单复数和搭配。</p></details>\n<h3>下一步</h3>\n<p>模块 07「短文写作与考场策略」会把句子翻译能力扩展成整篇短文的结构、句式与时间安排；本模块练的四步成句与排中式英语，正是写作主体段搭句的基础。</p>",
    "tip": "英译汉先拆主干、随搭配选词义；汉译英先定主干、定时态语态、补搭配再查清单；一句一谓语，拿不准就写简单正确句。",
    "kps": [
      "en-17",
      "en-18",
      "en-28",
      "en-29"
    ]
  },
  {
    "id": 7,
    "no": "07",
    "title": "短文写作与考场策略",
    "sub": "审题列提纲、三段式成篇、议论与应用文格式、写作时间账",
    "minutes": "6 分钟",
    "source": "学位英语考纲 第六部分·短文写作与考试说明；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>模块 06 我们已能把单个句子写正确：主谓一致、时态、冠词与名词单复数逐项核对。本模块推进到“成篇达标”：先审题列提纲，用三段式说清观点，按段落五步法展开主体段，再按书信或通知格式处理应用文，并在 120 分钟整卷里管好写作时间与自查余量。</p><h3>方法总览：看到什么题，用什么招</h3><table><thead><tr><th>题型信号</th><th>识别要点</th><th>执行步骤</th><th>判据</th></tr></thead><tbody><tr><td>提纲式观点短文（en-19）</td><td>给中文提纲或段首句，要求展开成篇</td><td>审题三圈 → 三段式提纲 → 段落五步法 → 自查清单</td><td>立场是完整陈述句，每段一个中心，要点无遗漏</td></tr><tr><td>观点/利弊议论（en-20）</td><td>“谈谈看法”“是否同意”“利与弊”</td><td>亮观点 → 给理由 → 举例并解释 → 小结或让步</td><td>理由与例证扣题，衔接词与句间逻辑一致</td></tr><tr><td>建议信/询问信（en-21）</td><td>write a letter to…、suggest、inquire</td><td>称呼 → 目的句 → 背景与建议 → 礼貌收尾 → 匹配落款</td><td>目的在前两句出现，语气正式，落款与称呼一致</td></tr><tr><td>通知/启事（en-21）</td><td>notice、announcement、招募公告</td><td>发文单位 → NOTICE → 日期 → 事由 → 5W 正文 → 署名</td><td>时间、地点、对象、方式齐全，语体简短正式</td></tr><tr><td>整卷答题顺序（en-25）</td><td>120 分钟整卷，写作预留整块时间</td><td>先易后难 → 卡住标记跳过 → 写作内部 3+3+17+4 分钟 → 复查</td><td>各板块不超上限，写作三段完整，最后核对涂卡</td></tr></tbody></table><h3>方法 1｜审题三圈法：圈话题、圈任务、圈要点</h3><p><b>什么时候用：</b>拿到任何写作题的第一步，动笔前 3 分钟内完成。</p><ol><li>圈话题关键词：明确整篇讨论的对象；</li><li>圈任务指令：判断是表态、析利弊、提建议还是写信或通知，定文体；</li><li>圈必须覆盖的要点：提纲条数、收信对象、场合、必须交代的信息；</li><li>在草稿边写一句“立场 + 两到三个支撑点”。</li></ol><p><b>判据：</b>能一句话复述“写什么、给谁看、答哪几点”；提纲要点不漏、文体判断正确。</p><p><b>模板：</b>From the prompt, I must write about ____, and my position is ____.</p><p><b>正例：</b>题目“大学生是否应做兼职”，圈出 part-time job、whether、my opinion；立场定为“有益，理由是积累经验与减轻经济压力”。<b>反例：</b>只圈出话题“兼职”，漏掉“谈谈看法并给原因”，通篇罗列现象却不给立场，属于跑题。</p><h3>方法 2｜三段式提纲与中心论点</h3><p><b>什么时候用：</b>提纲作文、议论文；时间再紧也在草稿边列 3—5 行提纲。</p><ol><li>开头段：引出现象 + 一句中心论点（可表态的陈述句）；</li><li>主体段：1—2 段，每段对应一个支撑点；</li><li>结尾段：重申立场，补一句总结或建议。</li></ol><p><b>判据：</b>提纲每段对应题目一条要点；中心论点是陈述句而不是话题短语。</p><table><thead><tr><th>段落</th><th>任务</th><th>常用篇幅</th></tr></thead><tbody><tr><td>引言段</td><td>点题 + 亮出论点</td><td>2—3 句</td></tr><tr><td>主体段 1—2 段</td><td>理由 + 例证展开</td><td>4—5 句</td></tr><tr><td>结尾段</td><td>重申立场或建议</td><td>1—2 句</td></tr></tbody></table><p><b>正例：</b>论点写成 “University students benefit from part-time work”，主体两段分别讲实践技能与经济独立。<b>反例：</b>论点只写短语 “Part-time jobs”（无立场）；两条理由挤在同一段，层次不清。</p><h3>方法 3｜段落五步法：主题句加展开句</h3><p><b>什么时候用：</b>主体段每段动笔前，把一个理由讲透时。</p><ol><li>主题句：本段唯一中心，放段首；</li><li>阐释句：说明理由为什么成立；</li><li>例子或细节：给一个具体场景；</li><li>解释例证：说明这个例子如何支持主题句；</li><li>收束句（可选）：回扣中心论点。</li></ol><p><b>判据：</b>段内每句都与主题句相关；删掉后不影响论证的句子就删；一段只讲一个 idea。</p><p><b>模板：</b>On the one hand, ____. This means that ____. For example, ____. This shows that ____.</p><p><b>正例：</b>主题句 “Part-time work builds communication skills.” → 阐释 “It forces students to deal with different people.” → 例 “A student working in a café meets customers every day.” → 解释 “Such practice improves listening and speaking.”<b>反例：</b>主题句后堆三个不相关例子、不加阐释；一段内同时讲收入、学习和健康三个话题。</p><h3>方法 4｜议论文论证链与衔接词归类</h3><p><b>什么时候用：</b>主体段需要支撑观点；通读时发现两句之间跳跃、缺过渡。</p><ol><li>先想因果：理由会导致什么结果；</li><li>再想对比：好处与潜在风险分别是什么；</li><li>选一个具体、可感知的例子，后补一句解释；</li><li>按逻辑选衔接词，一处领起只用一个连接词。</li></ol><p><b>判据：</b>例子与论点直接相关；不编造精确统计或人名；衔接词与句间逻辑一致，不机械堆砌。</p><ul><li>并列递进：first, furthermore, besides, finally；</li><li>转折对比：however, on the other hand；</li><li>原因结果：because, since, therefore, as a result；</li><li>举例总结：for example, for instance, in short, to sum up。</li></ul><p><b>正例：</b>讲完优点转风险时用 However 引出转折。<b>反例：</b>转折处误用 Besides；句句 Firstly/Secondly 机械罗列；一句里 however 出现两次。</p><h3>方法 5｜书信格式与语气</h3><p><b>什么时候用：</b>题目要求 write a letter to…、suggest、inquire、complain。</p><ol><li>称呼：知道姓名用 Dear Ms/Mr + 姓；不知姓名用 Dear Sir or Madam；</li><li>开头一句说明写信目的；</li><li>主体 1—2 段：背景细节 + 具体建议或请求；</li><li>结尾：期待回复或致谢；</li><li>落款：姓名称呼配 Yours sincerely；Dear Sir or Madam 配 Yours faithfully。</li></ol><p><b>判据：</b>目的在前两句出现；语气礼貌正式，不用 I'm、don't 这类缩写与俚语；要点全覆盖；落款与称呼匹配。</p><p><b>模板：</b>I am writing to ask whether ____. / I would like to suggest that ____. / I would be grateful if you could ____.</p><p><b>正例：</b>给社团负责人写建议信：Dear Mr. Li, 说明建议活动安排，结尾 Yours sincerely, Wang Ran。<b>反例：</b>开头寒暄三句才说目的；Dear Sir or Madam 配 Yours sincerely；正文用 “I wanna” 等口语表达。</p><h3>方法 6｜通知骨架与 5W 要素</h3><p><b>什么时候用：</b>题目要求 notice、announcement、通知或招募公告。</p><ol><li>顶部写发文单位；</li><li>居中写 NOTICE；</li><li>写发布日期；</li><li>写事由标题（活动/招募名称）；</li><li>正文交代 what / when / where / who / how，多用一般将来时、第三人称；</li><li>末尾署名并注明职务。</li></ol><p><b>判据：</b>5W 齐全；语言正式简短；日期、地点、参与方式不漏项。</p><p><b>模板：</b>A ____ will be held in ____ at ____ on ____. Those who wish to participate should ____.</p><p><b>正例：</b>英语角通知：发文单位 Student Union → NOTICE → 日期 → 标题 English Corner → 正文时间地点内容 → 署名 Secretary。<b>反例：</b>漏写地点或报名截止日期；用第一人称叙事；通知里加入个人感想。</p><h3>模板与自查清单（交卷前照着做）</h3><ul><li>提纲里每条题目要点都在正文中出现；</li><li>每段段首有主题句，段内只讲一个中心；</li><li>每个理由后至少有一句解释或一个例子；</li><li>衔接词与句间逻辑一致，同一连接词不重复堆砌；</li><li>逐项核对：时态一致、主谓一致、可数名词单复数与冠词、句子完整无碎片、拼写标点；</li><li>拿不准的复杂句换回有把握的简单句，不硬塞高级结构；</li><li>书信称呼与落款匹配；通知日期、地点、对象、方式齐全。</li></ul><h3>考场动作（时间与顺序）</h3><p>整卷 120 分钟，客观题约 90 分钟，短文写作预留 25—30 分钟整块时间，不挤到最后。写作内部：审题 3′ → 提纲 3′ → 成文 15—18′ → 自查 3—4′。先做有把握的板块，难题标记跳过；每完成一板块即涂卡，最后 5 分钟核对题号与答案。想不出高级表达先用简单句写完，不在一处反复涂改；时间再紧也要三段齐全、格式完整、不留白。</p><div class=\"note-box\">常见错因：① 跑题或立场缺失——题目要求表态却只罗列现象，纠正动作：动笔前先写一句可表态的中心论点；② 无提纲边写边想——段落重复、要点挤一段，纠正动作：先列三段提纲再成文；③ 议论空泛无例证——通篇口号没有具体解释，纠正动作：每个理由后补一句例子和一句解释；④ 格式失分——称呼与落款不匹配、通知缺日期地点，纠正动作：交卷前按方法 5、6 的清单逐项核对。</div><details class=\"think\"><summary>想一想：如果写作只剩 15 分钟，先保什么？</summary><p>先保三段结构完整、主题句和题目要点齐全、词数达到 120 词左右，再回头打磨个别句子；不要在一个词的拼写上卡住整段。</p></details><h3>下一步</h3><p>本模块是学位英语客观题部分的收口。下一步回到整卷限时模考（120 分钟）完整走一遍：按方法总览表判断文体，用写作时间账管理节奏，再把错题本里的搭配、语法与篇章问题逐条复盘。</p>",
    "tip": "先列三段提纲再动笔：引言点题、主体两条理由加例证、结尾重申建议；交卷前按清单核对搭配、单复数、时态与格式。",
    "kps": [
      "en-19",
      "en-20",
      "en-21",
      "en-25"
    ]
  }
];

type RawEnglishNode = Omit<EnglishNode, 'levels'> & { levels: Record<TierId, Question[]> };

const RAW_NODES: RawEnglishNode[] = [
  {
    "id": 1,
    "no": "01",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-06",
    "syllabusName": "词汇辨析",
    "title": "词性先行排除法",
    "sub": "先看空格前后标志，砍掉词性不符选项",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-06 词汇辨析与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到空格先盯前后：冠词 a/an/the、介词、系动词 be、副词 very/too 各对应一种词性，先砍词性不符的选项，再在剩余项里比词义。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The tutor gave us a <em>clear</em> outline before the review session. → 空格前是 a、后接名词 outline，需要形容词；clear 是形容词，结构与句意都成立。</li><li><b>反例 ❌</b> 误选 clearly：只看中文「清楚」，它是副词，不能放在冠词与名词之间作定语，结构不成立。</li></ul><h3>判据（做完自问三句）</h3><ol><li>空格前后有没有冠词、介词、系动词或副词？</li><li>按这些标志推出需要名词、动词、形容词还是副词？</li><li>被排除的干扰项是不是词性或形式确实不符？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 只凭中文释义选答，忽略 a/an 后要可数名词单数、介词后要名词或动名词；② 把形容词和副词混用，看不出修饰对象是谁。</div><details><summary>想一想</summary><p>句子 The visitors waited ______ for the guide to return. 这里该用 patient 还是 patiently？提示：空格修饰的是动词 waited。</p></details><h3>下一步</h3><p>接着学第 2 个节点「近义动词三维对比」：词性都相符时，再按搭配对象、语义轻重、及物不及物把近义动词分开。</p>",
    "tip": "冠词、介词、系动词、副词先定词性；词性不符先排除，再比词义。",
    "mini": {
      "id": "en01m",
      "topic": "词性先行排除法",
      "q": "After the workshop, Lila wrote a ______ note to every guest who had helped the team.",
      "options": [
        "warmth",
        "warm",
        "warmly",
        "warmest"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 空格前冠词 a、后接名词 note，需要形容词作定语 → ② warm 是形容词「温暖的」，可修饰 note → ③ warmth 是名词、warmly 是副词，都不能放在 a 与名词之间；warmest 是最高级，前面应加 the → ④ 选 warm。",
      "syllabusId": "en-06"
    },
    "levels": {
      "basic": [
        {
          "id": "en01b01",
          "topic": "词性先行排除法",
          "q": "Tom gave the new arrival a brief ______ of how to find the practice room.",
          "options": [
            "explanation",
            "explain",
            "explanatory",
            "explainable"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格前 a、后接 of，需要可数名词单数 → ② explanation 名词「说明」，结构成立 → ③ explain 是动词、explanatory 是形容词、explainable 是形容词，词性均不符 → ④ 选 explanation。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01b02",
          "topic": "词性先行排除法",
          "q": "The audience waited ______ for the announced results to appear on the screen.",
          "options": [
            "patient",
            "patiently",
            "patience",
            "patients"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格在谓语 waited 之后、for 之前，修饰动词，需要副词 → ② patiently 副词「耐心地」，修饰 waited 成立 → ③ patient 是形容词、patience 是名词、patients 是名词复数，都不能修饰动词 → ④ 选 patiently。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01b03",
          "topic": "词性先行排除法",
          "q": "The handbook is ______ enough for first-year students to follow without help.",
          "options": [
            "simply",
            "simplicity",
            "simple",
            "simplify"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格在系动词 is 之后、enough 之前，需要形容词作表语 → ② simple 形容词「简单的」，与 enough 搭配自然 → ③ simply 是副词、simplicity 是名词、simplify 是动词，表语位置不符 → ④ 选 simple。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01b04",
          "topic": "词性先行排除法",
          "q": "During the mock interview, Mary kept her voice ______ and steady.",
          "options": [
            "calmness",
            "calmly",
            "calmed",
            "calm"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 结构 keep + 宾语 + 补足语，需要形容词说明 voice 的状态 → ② calm 形容词「平稳的」，与 steady 并列成立 → ③ calmness 是名词、calmly 是副词、calmed 是动词过去式，都不能作宾语补足语 → ④ 选 calm。",
          "syllabusId": "en-06"
        }
      ],
      "improve": [
        {
          "id": "en01i01",
          "topic": "词性先行排除法",
          "q": "Despite the crowded room, the tutor explained the review plan ______ to each small group.",
          "options": [
            "clear",
            "clearly",
            "clarity",
            "clarify"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格修饰动词 explained，需要副词 → ② clearly 副词「清楚地」，可修饰讲解动作 → ③ clear 是形容词、clarity 是名词、clarify 是动词，均不符 → ④ 选 clearly。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01i02",
          "topic": "词性先行排除法",
          "q": "The sudden power cut left the whole workshop in complete ______ before the rehearsal began.",
          "options": [
            "silent",
            "silently",
            "silentness",
            "silence"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格在介词 in 与形容词 complete 之后，需要名词 → ② silence 名词「寂静」，in complete silence 成立 → ③ silent 是形容词、silently 是副词，silentness 不是常用标准形式，词性不符 → ④ 选 silence。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01i03",
          "topic": "词性先行排除法",
          "q": "Before the deadline, applicants must upload a ______ copy of their identity card.",
          "options": [
            "scanned",
            "scanning",
            "scan",
            "scanner"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格前 a、后接名词 copy，需要形容词或分词作定语 → ② scanned 过去分词「扫描的」，a scanned copy 为常用说法 → ③ scanning 是动名词或现在分词、scan 是动词或名词、scanner 是设备名词，均不作此定语 → ④ 选 scanned。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01i04",
          "topic": "词性先行排除法",
          "q": "After reading the written feedback twice, Lila felt a strong ______ to rewrite the first paragraph.",
          "options": [
            "desirable",
            "desiring",
            "desire",
            "desirably"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格前形容词 strong，需要名词作 felt 的宾语 → ② desire 名词「愿望」，a strong desire to do 成立 → ③ desirable 是形容词、desiring 是分词、desirably 是副词，均不能作宾语 → ④ 选 desire。",
          "syllabusId": "en-06"
        }
      ],
      "challenge": [
        {
          "id": "en01c01",
          "topic": "词性先行排除法",
          "q": "Although most rooms on the third floor were ______ booked by the evening class, a small reading corner remained free until nine.",
          "options": [
            "heavy",
            "heavily",
            "heaviness",
            "heavier"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格在 were 与 booked 之间，修饰过去分词 booked，需要副词 → ② heavily 副词「大量地」，were heavily booked 成立 → ③ heavy 是形容词、heaviness 是名词、heavier 是比较级，均不符 → ④ 选 heavily。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01c02",
          "topic": "词性先行排除法",
          "q": "The notice on the library door stated that all borrowed materials must be returned within fourteen days, and ______ fines would apply to late items.",
          "options": [
            "regular",
            "regularly",
            "regularity",
            "regularize"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格后名词 fines，需要形容词作定语 → ② regular 形容词「规定的、常规的」，regular fines 成立 → ③ regularly 是副词、regularity 是名词、regularize 是动词，词性不符 → ④ 选 regular。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01c03",
          "topic": "词性先行排除法",
          "q": "When the projector failed again, the tutor handed out a one-page summary so that the students could follow the lecture without ______.",
          "options": [
            "difficult",
            "difficultly",
            "difficulty",
            "difficulties"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格在介词 without 后，需要名词 → ② difficulty 名词「困难」，without difficulty 为固定说法 → ③ difficult 是形容词、difficultly 不是标准副词形式，difficulties 是复数，与 without difficulty 的习惯搭配不符 → ④ 选 difficulty。",
          "syllabusId": "en-06"
        },
        {
          "id": "en01c04",
          "topic": "词性先行排除法",
          "q": "After the debate, the judges gave each speaker a short but ______ comment on structure, evidence and delivery.",
          "options": [
            "construct",
            "constructive",
            "construction",
            "constructively"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格前 but 与 short 并列修饰 comment，需要形容词 → ② constructive 形容词「建设性的」，与 short 并列成立 → ③ construct 是动词或名词、construction 是名词、constructively 是副词，均不符 → ④ 选 constructive。",
          "syllabusId": "en-06"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 2,
    "no": "02",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-24",
    "syllabusName": "词汇 2000 运用",
    "title": "近义动词三维对比",
    "sub": "搭配对象、语义轻重、及物不及物分开近义动词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-24 词汇 2000 运用与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>四个动词中文释义接近时，分三步比：先看搭配对象是人还是物、抽象还是具体，再看语义轻重是否与句中状语匹配，最后分清及物还是不及物。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> Tom <em>glanced</em> at his watch for a second, then kept listening to the talk. → 宾语是「一眼」的短暂动作，glance 表快速瞥一眼，程度与 for a second 吻合。</li><li><b>反例 ❌</b> 换成 stare：stare 是长时间盯着看，程度与 for a second 冲突；glimpse 多作名词或及物动词，不与 at 这样搭配。</li></ul><h3>判据（做完自问三句）</h3><ol><li>本句要的动作是短暂还是持续、轻度还是强烈？</li><li>宾语是人、物还是抽象概念，动词接不接这个对象？</li><li>该动词及物吗，后面要不要介词？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 只认词典共同释义就互换，不看宾语性质；② 忽略程度状语（a second、for long、completely），把轻动词选成重动词；③ 及物不及物混用，漏接介词或多接宾语。</div><details><summary>想一想</summary><p>句中 She refused / rejected the offer. 两个词都译「拒绝」，搭配对象和语气有何不同？提示：refuse 更常用在请求、邀请，reject 强调当面驳回。</p></details><h3>下一步</h3><p>接着学第 3 个节点「形近词成对辨析」：拼写长得像的词，先盯住差异字母再回语境选义。</p>",
    "tip": "先定本句义项，再比搭配对象、轻重和及物，代入复读不勉强。",
    "mini": {
      "id": "en02m",
      "topic": "近义动词三维对比",
      "q": "Tom ______ at the stranger for only a second, then turned back to his book.",
      "options": [
        "glanced",
        "stared",
        "glared",
        "peered"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 时间状语 for a second 提示动作短暂 → ② glance 表快速瞥一眼，程度与短暂时间吻合 → ③ stare 是长时间盯着、glare 是怒视、peer 是眯眼细看，程度或情绪方向不符 → ④ 选 glanced。",
      "syllabusId": "en-24"
    },
    "levels": {
      "basic": [
        {
          "id": "en02b01",
          "topic": "近义动词三维对比",
          "q": "The coach told the team that they could ______ every opponent on the field if they kept their defence tight.",
          "options": [
            "win",
            "beat",
            "earn",
            "gain"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 宾语是 opponent（对手）→ ② beat 后接对手，表示「击败某人」搭配成立 → ③ win 后接比赛或奖品，不直接接人；earn、gain 表获得，语义不符 → ④ 选 beat。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02b02",
          "topic": "近义动词三维对比",
          "q": "Prices began to ______ again after the strict controls on the market were relaxed.",
          "options": [
            "arise",
            "arouse",
            "rise",
            "raise"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语 prices 是价格，动作是「上涨」，不及物 → ② rise 不及物「上升、上涨」，prices rise 成立 → ③ raise 是及物「举起、提高」需接宾语；arise 多指问题出现，arouse 是及物「唤起」 → ④ 选 rise。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02b03",
          "topic": "近义动词三维对比",
          "q": "I can ______ you this dictionary for the weekend, but please return it before Monday.",
          "options": [
            "borrow",
            "owe",
            "charge",
            "lend"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语是借出方，宾语是 you，方向是把东西借出去 → ② lend 表「借出给某人」，lend you the dictionary 成立 → ③ borrow 是借入，方向相反；owe 欠、charge 收费，语义不符 → ④ 选 lend。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02b04",
          "topic": "近义动词三维对比",
          "q": "The manager ______ the staff's request for a longer lunch break and asked them to keep the old schedule.",
          "options": [
            "refused",
            "denied",
            "declined",
            "rejected"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 宾语是 request，语气是上级对请求的回绝 → ② refuse 表「拒绝（请求、帮助）」，refuse the request 搭配自然 → ③ deny 是否认事实、decline 是客气婉拒多用于邀请，reject 强调当面驳回提案，对象与语气不合 → ④ 选 refused。",
          "syllabusId": "en-24"
        }
      ],
      "improve": [
        {
          "id": "en02i01",
          "topic": "近义动词三维对比",
          "q": "The report tried to ______ the risk of infection by reminding residents to wear masks in crowded places.",
          "options": [
            "curb",
            "arouse",
            "raise",
            "mitigate"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 宾语 risk（风险），动作是降低风险 → ② mitigate 后接 risk 或 impact，表「减轻、缓和」搭配成立 → ③ curb 后接通胀、趋势等；arouse 唤起、raise 提高，方向相反 → ④ 选 mitigate。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02i02",
          "topic": "近义动词三维对比",
          "q": "The new exchange student soon ______ to the morning timetable after a short trial week.",
          "options": [
            "adjusted",
            "adopted",
            "admitted",
            "adjoined"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 搭配 to，宾语是 timetable，表「适应」→ ② adjust to 表「适应（安排、环境）」，主语 student 成立 → ③ adopt 采纳、admit 承认、adjoin 邻近，均不与 to 表适应 → ④ 选 adjusted。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02i03",
          "topic": "近义动词三维对比",
          "q": "The shop assistant ______ the customer ten yuan for the second-hand notebook, which was priced below the original tag.",
          "options": [
            "owed",
            "offered",
            "charged",
            "earned"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主语店家，宾语顾客，金额 ten yuan，表收费 → ② charge sb money for sth 表「向某人收费」搭配成立 → ③ owe 欠、offer 出价、earn 挣得，主语与对象方向不合 → ④ 选 charged。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02i04",
          "topic": "近义动词三维对比",
          "q": "The two sisters ______ each other of their plans before the family reunion, so nobody felt surprised by the decision.",
          "options": [
            "informed",
            "promised",
            "warned",
            "demanded"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 结构动词 + sb + of sth，宾语是 plans → ② inform sb of sth 表「告知某人某事」搭配成立 → ③ promise 后接 to do 或双宾语、warn 语气是警告、demand 是要求，介词与语义不合 → ④ 选 informed。",
          "syllabusId": "en-24"
        }
      ],
      "challenge": [
        {
          "id": "en02c01",
          "topic": "近义动词三维对比",
          "q": "Although the lecture was dull at first, the speaker gradually ______ the audience's interest with a series of real campus stories.",
          "options": [
            "arose",
            "aroused",
            "raised",
            "rose"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 宾语 interest（抽象），及物「唤起、激起」→ ② arouse 及物「唤起（兴趣、怀疑）」，arouse interest 成立 → ③ arise 与 rose 不及物，raise 是举起或提高，搭配对象不合 → ④ 选 aroused。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02c02",
          "topic": "近义动词三维对比",
          "q": "The committee will ______ the draft curriculum only after every section has been reviewed by three independent tutors.",
          "options": [
            "reject",
            "refuse",
            "deny",
            "decline"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 宾语 draft curriculum（提案），语境是评审驳回 → ② reject 表「驳回（提案、申请）」，搭配正式文件成立 → ③ refuse 多接请求或邀请、decline 客气婉拒、deny 否认事实，对象不合 → ④ 选 reject。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02c03",
          "topic": "近义动词三维对比",
          "q": "The library decided to ______ students who borrow more than eight books at once to a shorter loan period.",
          "options": [
            "offer",
            "provide",
            "supply",
            "grant"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 结构动词 + sb + sth，表「给予、授予待遇」→ ② grant 表「准予、授予（权限、期限）」，grant students a period 成立 → ③ offer 是主动提供，provide、supply 后接 with 或 for，结构与对象不合 → ④ 选 grant。",
          "syllabusId": "en-24"
        },
        {
          "id": "en02c04",
          "topic": "近义动词三维对比",
          "q": "After the injury, the athlete had to ______ his pace and focus on recovery rather than on breaking records.",
          "options": [
            "rise",
            "moderate",
            "arouse",
            "adopt"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 宾语 pace，语义是「放缓、调节节奏」→ ② moderate 作动词表「使缓和、节制」，moderate one's pace 成立 → ③ rise 不及物、arouse 唤起、adopt 采纳，语义与宾语不合 → ④ 选 moderate。",
          "syllabusId": "en-24"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 3,
    "no": "03",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-23",
    "syllabusName": "词汇 4400 领会",
    "title": "形近词成对辨析",
    "sub": "盯住拼写差异位，回语境选义",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-23 词汇 4400 领会与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>遇到拼写相近的成对词，先把两个词的差异字母圈出来，分清各自词性和核心义，再回原句看需要哪个义项、哪种词性。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The rainy weather may <em>affect</em> our outdoor practice; its <em>effect</em> on attendance was obvious last year. → affect 是动词「影响」，effect 是名词「效果、影响」，按词性分别归位。</li><li><b>反例 ❌</b> 只凭读音相近把 effect 当动词用：误写 the weather may effect the plan，既错词性又错义。</li></ul><h3>判据（做完自问三句）</h3><ol><li>两个词差在哪个字母或哪个词尾？</li><li>空格需要动词还是名词、形容词？</li><li>所选词放回句中，词性与义项都能对上吗？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 读音相近就互换，不看拼写差异；② 忽略词性（affect/effect、adapt/adopt）；③ principal（主要的/校长）与 principle（原则）按中文「原则」混选。</div><details><summary>想一想</summary><p>句子 We must adapt ourselves to the new schedule. 该用 adapt 还是 adopt？提示：adapt to 是适应，adopt 是采纳。</p></details><h3>下一步</h3><p>接着学第 4 个节点「语境褒贬定词」：借 but、though、because、so 等线索判断空格该取正面还是负面方向。</p>",
    "tip": "先圈出差异字母，分清词性与词义，再代入原句验证。",
    "mini": {
      "id": "en03m",
      "topic": "形近词成对辨析",
      "q": "The cold weather did not ______ the number of students who came to the morning workshop.",
      "options": [
        "effect",
        "affect",
        "effort",
        "afford"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 句子缺谓语动词，宾语是 the number → ② affect 动词「影响」，结构成立 → ③ effect 是名词「效果」、effort 是名词「努力」、afford 是「负担得起」，词性或语义不符 → ④ 选 affect。",
      "syllabusId": "en-23"
    },
    "levels": {
      "basic": [
        {
          "id": "en03b01",
          "topic": "形近词成对辨析",
          "q": "The teachers agreed to ______ the new grading system after a trial month in the small class.",
          "options": [
            "adopt",
            "adapt",
            "admit",
            "adjoin"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 宾语 system，语境是采纳制度 → ② adopt 动词「采纳、采用」，adopt a system 成立 → ③ adapt 是适应或改编、admit 承认、adjoin 邻近，语义不符 → ④ 选 adopt。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03b02",
          "topic": "形近词成对辨析",
          "q": "Freshmen usually need a few weeks to ______ to the pace of the degree course.",
          "options": [
            "adopt",
            "admit",
            "adapt",
            "adopt to"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格后搭配介词 to，句意表「适应课程节奏」→ ② adapt to 是固定说法，adapt 为动词，结构成立 → ③ adopt 意为采纳、admit 意为承认，均不与 to 表适应；adopt to 本身搭配错误，不能入选 → ④ 选 adapt。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03b03",
          "topic": "形近词成对辨析",
          "q": "The ______ reason for the delay was that the online materials had not been uploaded in time.",
          "options": [
            "principle",
            "principles",
            "principled",
            "principal"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格修饰名词 reason，需要形容词「主要的」→ ② principal 形容词「主要的」，principal reason 成立 → ③ principle 是名词「原则」，principled 是「有原则的」，词性与词义不符 → ④ 选 principal。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03b04",
          "topic": "形近词成对辨析",
          "q": "The club's ______ is simple: every member should share notes and respect different opinions.",
          "options": [
            "principal",
            "principle",
            "principal head",
            "principled"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格在名词所有格后作主语，需要名词「原则」→ ② principle 名词「原则」，后接冒号解释成立 → ③ principal 作名词指校长、作形容词是主要的；principled 是形容词，词性不符 → ④ 选 principle。",
          "syllabusId": "en-23"
        }
      ],
      "improve": [
        {
          "id": "en03i01",
          "topic": "形近词成对辨析",
          "q": "The ______ of the new course on the students' weekly review could be seen in the improved quiz scores.",
          "options": [
            "affect",
            "affective",
            "affects",
            "effect"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格在 the 与 of 之间，需要名词 → ② effect 名词「效果、影响」，the effect of 成立 → ③ affect 是动词、affects 是动词第三人称，affective 是形容词，词性不符 → ④ 选 effect。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03i02",
          "topic": "形近词成对辨析",
          "q": "After living abroad for two years, the young man had to ______ himself to the local customs and food.",
          "options": [
            "adapt",
            "adopt",
            "adept",
            "admit"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 搭配反身代词 + to，表使自己适应 → ② adapt oneself to 「使自己适应」成立 → ③ adopt 采纳、admit 承认，adept 是形容词「熟练的」，语义词性均不符 → ④ 选 adapt。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03i03",
          "topic": "形近词成对辨析",
          "q": "Although the plan looked loose on paper, its ______ objective was to prepare everyone for the June exam.",
          "options": [
            "principle",
            "principles",
            "principal",
            "principled"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格修饰名词 objective，需要形容词「主要的」→ ② principal 形容词「主要的」，principal objective 成立 → ③ principle(s) 是名词、principled 是形容词但意为有操守的，不符 → ④ 选 principal。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03i04",
          "topic": "形近词成对辨析",
          "q": "The tutor reminded us that one basic ______ of study is to review mistakes within two days.",
          "options": [
            "principal",
            "principle",
            "principally",
            "principled"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格在形容词 basic 后作表语，需要名词「原则」→ ② principle 名词「原则」，a basic principle 成立 → ③ principal 主要的或校长、principally 副词、principled 形容词，词性不符 → ④ 选 principle。",
          "syllabusId": "en-23"
        }
      ],
      "challenge": [
        {
          "id": "en03c01",
          "topic": "形近词成对辨析",
          "q": "It is hard to tell whether the sudden drop in quiz scores was an ______ of the new teaching method or a temporary fluctuation.",
          "options": [
            "affect",
            "affects",
            "effect",
            "affective"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格在 an 与 of 之间，需要名词 → ② effect 名词「效果」，an effect of 成立 → ③ affect、affects 是动词，affective 是形容词，词性不符 → ④ 选 effect。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03c02",
          "topic": "形近词成对辨析",
          "q": "After a careful review, the department decided to ______ the textbook revised by its own teachers rather than the imported one.",
          "options": [
            "adopt",
            "adapt",
            "admit",
            "adjoin"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 宾语 textbook，语境是选用采用 → ② adopt 「采用、选用」，adopt a textbook 成立 → ③ adapt 改编或适应、admit 承认、adjoin 邻近，语义不符 → ④ 选 adopt。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03c03",
          "topic": "形近词成对辨析",
          "q": "The speaker was a former ______ of the evening college, and he still held to the old ______ of strict self-discipline.",
          "options": [
            "principle; principal",
            "principals; principle",
            "principle; principals",
            "principal; principle"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 第一空 former 后接职位名词，第二空 old 后接表示「原则」的名词 → ② principal 作名词指校长，principle 指原则，第二组搭配成立 → ③ 其余两项把两词位置颠倒，或用了复数与职位不符 → ④ 选 principal; principle。",
          "syllabusId": "en-23"
        },
        {
          "id": "en03c04",
          "topic": "形近词成对辨析",
          "q": "The loss of the morning session did not ______ her confidence; in fact, its ______ on her later performance was quite small.",
          "options": [
            "effect; affect",
            "affect; effect",
            "affect; affect",
            "effect; effect"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 第一空助动词 did 后接动词原形，第二空 its 后接名词 → ② affect 动词「影响」、effect 名词「效果」，第二组搭配成立 → ③ 其余组合把动词名词混用，结构不成立 → ④ 选 affect; effect。",
          "syllabusId": "en-23"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 4,
    "no": "04",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-06",
    "syllabusName": "词汇辨析",
    "title": "语境褒贬定词",
    "sub": "借逻辑线索定正面/负面方向",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-06 词汇辨析与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>读句子先划 but、though、because、so 等逻辑词：转折后方向相反，因果或并列方向相同；按线索确定空格是褒义还是贬义，再到选项里匹配。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The first draft was full of ideas, <em>but</em> its grammar was so <em>messy</em> that the tutor marked every paragraph. → but 提示前后对比，前句褒义，后句取贬义 messy。</li><li><b>反例 ❌</b> 顺着前句选 fluent 或 precise：忽略 but 的反向作用，褒贬方向选反。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句中有没有 but、though、because、so、while 这类线索词？</li><li>空格与前文是同向承接还是反向转折？</li><li>所选词的褒贬色彩和方向与线索一致吗？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 不读全句，只看空格附近单词选褒义；② 把 but 当并列，方向判断成同向；③ 因果句里把结果方向选反。</div><details><summary>想一想</summary><p>句中 Though the method was new, most students found it ______ and easy to follow. 空格取正面还是负面？提示：though 引导让步，主句与从句方向相反。</p></details><h3>下一步</h3><p>接着学第 5 个节点「构词法猜生词」：用词缀和词根拆解长词，预判词性与大意。</p>",
    "tip": "先划 but/though/because/so，定空格同向还是反向，再选褒贬一致的词。",
    "mini": {
      "id": "en04m",
      "topic": "语境褒贬定词",
      "q": "The review session was short, but the feedback was ______ enough to help Lila fix several real mistakes.",
      "options": [
        "vague",
        "useless",
        "valuable",
        "dull"
      ],
      "answer": 2,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① but 转折：短但有帮助 → ② 空格取褒义，valuable 「有价值的」与 help 呼应 → ③ vague 含糊、useless 无用、dull 沉闷，都是贬义，方向相反 → ④ 选 valuable。",
      "syllabusId": "en-06"
    },
    "levels": {
      "basic": [
        {
          "id": "en04b01",
          "topic": "语境褒贬定词",
          "q": "Though the test was difficult, Tom kept a ______ attitude and finished every section calmly.",
          "options": [
            "positive",
            "negative",
            "worried",
            "hopeless"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① though 引导让步从句，题虽难，主句却要取正面态度 → ② positive 褒义「积极的」，与后半句 calmly finish 呼应 → ③ worried 焦虑、hopeless 无望、negative 消极，都是负面情绪，与让步方向相反 → ④ 选 positive。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04b02",
          "topic": "语境褒贬定词",
          "q": "Because the weather forecast warned of heavy rain, the outdoor picnic was ______ to a small classroom gathering.",
          "options": [
            "promoted",
            "reduced",
            "extended",
            "celebrated"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① because 因果：下雨导致活动缩水 → ② reduce 此处表「缩小为」，reduced to a gathering 成立，方向偏负面 → ③ promote 提升、extend 延长、celebrate 庆祝，都是正面方向，与因果不符 → ④ 选 reduced。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04b03",
          "topic": "语境褒贬定词",
          "q": "The speaker's explanation was so ______ that several listeners left the room before the questions began.",
          "options": [
            "clear",
            "amusing",
            "brief",
            "confusing"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 结果从句「听众提前离场」提示负面 → ② confusing 「令人困惑的」，解释不清导致离场 → ③ clear 清楚、amusing 有趣、brief 简短，都解释不了离场 → ④ 选 confusing。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04b04",
          "topic": "语境褒贬定词",
          "q": "The first draft was ______, so the tutor asked Mary to reorganize the paragraphs and check every example.",
          "options": [
            "organized",
            "messy",
            "polished",
            "fluent"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① so 因果：结果是要求重排，前句取贬义 → ② messy 「杂乱的」，导致需要重组 → ③ organized、polished、fluent 都是正面，与因果结果不符 → ④ 选 messy。",
          "syllabusId": "en-06"
        }
      ],
      "improve": [
        {
          "id": "en04i01",
          "topic": "语境褒贬定词",
          "q": "Although every member had a busy week, the team's response to the new workshop plan was surprisingly ______.",
          "options": [
            "cold",
            "indifferent",
            "critical",
            "enthusiastic"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① although 让步：虽忙，反应却积极 → ② enthusiastic 褒义「热情的」，与 surprisingly 呼应 → ③ cold、indifferent 冷淡、critical 批评，都是负面方向 → ④ 选 enthusiastic。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04i02",
          "topic": "语境褒贬定词",
          "q": "The new schedule was ______ to first-year students, since it listed every deadline and room in plain language.",
          "options": [
            "friendly",
            "strict",
            "complex",
            "unfair"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① since 因果：列明截止日期和教室 → ② friendly 此处表「友好易用的」，褒义与因果一致 → ③ strict 严格、complex 复杂、unfair 不公平，方向不符 → ④ 选 friendly。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04i03",
          "topic": "语境褒贬定词",
          "q": "The coach praised the group for their focus, yet warned that their teamwork still needed ______.",
          "options": [
            "praise",
            "compliment",
            "improvement",
            "celebration"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① yet 转折：表扬专注，但团队配合仍需…… → ② improvement 「改进」，与 warned 呼应 → ③ praise、compliment、celebration 都是正面评价，与转折不符 → ④ 选 improvement。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04i04",
          "topic": "语境褒贬定词",
          "q": "After the rehearsal, the director found most parts smooth, but the opening scene was still too ______.",
          "options": [
            "polished",
            "rough",
            "fluent",
            "vivid"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① but 转折：大部分顺畅，开场仍粗糙 → ② rough 「粗糙的、未打磨的」，贬义对应 → ③ polished、fluent、vivid 都是正面，方向相反 → ④ 选 rough。",
          "syllabusId": "en-06"
        }
      ],
      "challenge": [
        {
          "id": "en04c01",
          "topic": "语境褒贬定词",
          "q": "The handbook looked ______ at first, but once Lila followed its steps, she found every section clear and practical.",
          "options": [
            "helpful",
            "practical",
            "dull",
            "useful"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① but 转折：初看……，实则清晰实用 → ② 空格取贬义，dull 「枯燥乏味的」与后句褒义对比 → ③ helpful、practical、useful 都是正面，与 but 后方向相同不构成转折 → ④ 选 dull。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04c02",
          "topic": "语境褒贬定词",
          "q": "Because the online materials had not been updated for two years, the tutor's comments on them were deliberately ______.",
          "options": [
            "critical",
            "favorable",
            "warm",
            "neutral"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① because 因果：材料两年未更新 → ② critical 「批评的」，与陈旧材料的语境一致 → ③ favorable 赞许、warm 热情、neutral 中立，都解释不了对陈旧材料的态度 → ④ 选 critical。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04c03",
          "topic": "语境褒贬定词",
          "q": "The group discussion ran quietly at first; the ______ questions from the tutor finally turned it into a lively debate.",
          "options": [
            "gentle",
            "simple",
            "dull",
            "sharp"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 结果「变成热烈辩论」提示问题有力度 → ② sharp 「尖锐的、犀利的」，与 lively debate 呼应 → ③ gentle 温和、simple 简单、dull 沉闷，推不出热烈场面 → ④ 选 sharp。",
          "syllabusId": "en-06"
        },
        {
          "id": "en04c04",
          "topic": "语境褒贬定词",
          "q": "Though the student's earlier quizzes were weak, her final project showed steady progress, so the tutor judged her overall performance as ______.",
          "options": [
            "disappointing",
            "satisfactory",
            "ordinary",
            "uncertain"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① Though 让步加 so 因果：进步稳定 → ② satisfactory 「令人满意的」，褒义与 progress 呼应 → ③ disappointing 失望、ordinary 普通、uncertain 不确定，方向不符 → ④ 选 satisfactory。",
          "syllabusId": "en-06"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 5,
    "no": "05",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-23",
    "syllabusName": "词汇 4400 领会",
    "title": "构词法猜生词",
    "sub": "前缀定向、后缀定词性、词根定核心义",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-23 词汇 4400 领会与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>遇到长词先拆三段：前缀定方向（un-/in-/re-/dis- 表否定、重复、相反），后缀定词性（-tion 名词、-ful 形容词、-ly 副词、-ize 动词），词根定核心大意，再回句中确认。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The worksheet is <em>reusable</em>: students can fill it in again after the first review. → re- 表重复，-able 表可……的，结合语境猜出「可重复使用的」。</li><li><b>反例 ❌</b> 见到 in- 一律当「不」：invaluable 并非「没价值」，而是「极宝贵的」；这类反例词必须回句中核实。</li></ul><h3>判据（做完自问三句）</h3><ol><li>词能拆成前缀、词根、后缀哪几段？</li><li>后缀显示它是名词、动词、形容词还是副词？</li><li>组合出的大意放回原句说得通吗，是不是反例词？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 只拆词不回语境，猜偏义项；② 把否定前缀一律译成「不」，误判反例词；③ 只看词根忽略后缀，词性判错。</div><details><summary>想一想</summary><p>句中 The manager simplified the report so that everyone could understand it quickly. simplified 大概是什么词性、什么意思？提示：-fy 是动词后缀。</p></details><h3>下一步</h3><p>接着学第 6 个节点「动词+介词固定搭配」：按动词义推导介词方向，锁定 look after、take off 一类短语。</p>",
    "tip": "拆前缀+词根+后缀，先判词性和方向，再回句中确认大意。",
    "mini": {
      "id": "en05m",
      "topic": "构词法猜生词",
      "q": "In the sentence 'The workshop was informative for new students,' the word 'informative' most probably means ______.",
      "options": [
        "giving no information",
        "providing useful information",
        "filled with long stories",
        "easy to forget"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① informative 拆出词根 inform（告知）+ 形容词后缀 -ative → ② 结合语境「对新生有帮助」，猜为「提供有用信息的」→ ③ 第一项是否定方向、第三项偏故事性、第四项与词义无关 → ④ 选 providing useful information。",
      "syllabusId": "en-23"
    },
    "levels": {
      "basic": [
        {
          "id": "en05b01",
          "topic": "构词法猜生词",
          "q": "The word 'uncomfortable' in 'The old chair felt uncomfortable during the long lecture' most nearly means ______.",
          "options": [
            "not comfortable",
            "very comfortable",
            "comfortable again",
            "more comfortable"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先拆词：un- 是否定前缀，comfortable 是词根「舒服的」→ ② 前缀加词根组合为「不舒服的」，与旧椅子坐久的语境一致 → ③ very 表程度、again 表重复、more 表比较，都不是否定前缀 un- 的方向 → ④ 选 not comfortable。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05b02",
          "topic": "构词法猜生词",
          "q": "The teacher asked us to ______ our notes before the quiz, so we could check the main points once more.",
          "options": [
            "uncover",
            "discover",
            "recheck",
            "misread"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① once more 提示动作要再做一遍，前缀 re- 表「再次、重复」→ ② recheck 由 re- 加 check 构成，意为「重新检查」，符合课前复查笔记的语境 → ③ un-、dis- 表相反方向，mis- 表错误，均不表重复；disread 也不是标准词 → ④ 选 recheck。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05b03",
          "topic": "构词法猜生词",
          "q": "The ______ of the new teaching method could be seen in the students' higher quiz scores.",
          "options": [
            "effective",
            "effectively",
            "effecting",
            "effect"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格在定冠词 the 与介词 of 之间，语法上需要名词作主语 → ② effect 是名词「效果、影响」，the effect of the method 结构完整 → ③ effective 是形容词、effectively 是副词、effecting 是现在分词，词性都不能作 the 后面的主语 → ④ 选 effect。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05b04",
          "topic": "构词法猜生词",
          "q": "After the tutor explained the rule ______, every student in the room nodded with understanding.",
          "options": [
            "clear",
            "clearly",
            "clearful",
            "clearness"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格修饰动词 explained，-ly 是副词后缀 → ② clearly 副词「清楚地」，修饰讲解成立 → ③ clear 是形容词、clearful 为生造词、clearness 是名词，词性不符 → ④ 选 clearly。",
          "syllabusId": "en-23"
        }
      ],
      "improve": [
        {
          "id": "en05i01",
          "topic": "构词法猜生词",
          "q": "The coach found the schedule quite ______, so he agreed to join the weekend workshop.",
          "options": [
            "unreasonable",
            "disagreeable",
            "unpleasant",
            "reasonable"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① so 因果：教练同意参加 → ② reasonable 「合理的」，方向与同意参加一致 → ③ unreasonable、disagreeable、unpleasant 都是否定或负面方向，与同意参加不符 → ④ 选 reasonable。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05i02",
          "topic": "构词法猜生词",
          "q": "Many students ______ the instruction at first, but after re-reading it they understood what to hand in.",
          "options": [
            "misread",
            "reread",
            "unread",
            "disread"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① but 转折：初读误解，重读后明白 → ② mis- 表错误，misread 「误读」与转折呼应 → ③ re- 表重复、un-、dis- 表相反，disread 不是标准词，方向不符 → ④ 选 misread。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05i03",
          "topic": "构词法猜生词",
          "q": "The guide gave us a ______ account of the museum, listing room numbers, opening hours and free facilities.",
          "options": [
            "vaguely",
            "vague",
            "detailed",
            "detail"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格修饰 account，需要形容词；语境列明房间号、时间、设施 → ② detailed 「详尽的」，detail 加 -ed 构成形容词 → ③ vaguely 副词、vague 贬义「含糊的」、detail 名词，词性或方向不符 → ④ 选 detailed。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05i04",
          "topic": "构词法猜生词",
          "q": "The platform ______ the outdated clips so that learners would not click the wrong material.",
          "options": [
            "rebuilt",
            "disabled",
            "released",
            "disliked"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 语境是下架失效旧片段 → ② disable 「使失效、停用」，dis- 表相反方向，符合平台操作 → ③ rebuild 重建、release 发布方向相反，dislike 是主观厌恶，主语不符 → ④ 选 disabled。",
          "syllabusId": "en-23"
        }
      ],
      "challenge": [
        {
          "id": "en05c01",
          "topic": "构词法猜生词",
          "q": "In the passage, the word 'irregular' most probably describes a test schedule that ______.",
          "options": [
            "follows a fixed timetable",
            "has no fixed order or time",
            "is repeated every week",
            "is neatly organized"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① ir- 是 in- 的变体，表否定；regular 「规则的」→ ② 组合为「不规则的、无固定时间的」→ ③ 固定、重复、整齐都是肯定方向，与否定前缀不符 → ④ 选 has no fixed order or time。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05c02",
          "topic": "构词法猜生词",
          "q": "The handbook lists all the ______ materials needed for the workshop: pencils, paper, a timer and a mirror.",
          "options": [
            "usable",
            "useless",
            "unused",
            "userless"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① -able 后缀表「可……的」，语境是列出可用材料 → ② usable 「可用的」，与清单内容呼应 → ③ useless 无用、unused 未用，userless 生造，方向不符 → ④ 选 usable。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05c03",
          "topic": "构词法猜生词",
          "q": "The tutor ______ the difficult paragraph into three short sentences so that the class could follow it step by step.",
          "options": [
            "widened",
            "loosened",
            "lengthened",
            "simplified"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① -ify 是动词后缀，语境是把难段改简单 → ② simplify 「简化」，simplified 与 step by step 呼应 → ③ widen 加宽、loosen 放松、lengthen 加长，语义与拆解长句不符 → ④ 选 simplified。",
          "syllabusId": "en-23"
        },
        {
          "id": "en05c04",
          "topic": "构词法猜生词",
          "q": "Although the lecturer spoke quickly, his notes were well ______, with every key term repeated in a clear order.",
          "options": [
            "organize",
            "organized",
            "organization",
            "organizingly"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格在 were well 后，需要过去分词或形容词；语境条理清楚 → ② organized 「有条理的」，organize 加 -ed 成立 → ③ organize 动词原形、organization 名词、organizingly 生造副词，词性不符 → ④ 选 organized。",
          "syllabusId": "en-23"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 6,
    "no": "06",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-07",
    "syllabusName": "词组搭配",
    "title": "动词+介词固定搭配",
    "sub": "按动词本义推介词方向，锁定短语动词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-07 词组搭配 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到空格考「动词＋介词/小品词」时，先按动词本义推小品词方向，再核对后接成分，整体调取搭配。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> She <em>looked up</em> the new words in the dictionary. → look 表「看」，up 表「向上翻到」，look up 即「查阅」，后接词典条目。</li><li><b>反例 ❌</b> She looked after the words in the dictionary. → look after 是「照看人或物」，不能接词典条目，搭配对象错。</li></ul><h3>判据（做完自问三句）</h3><ol><li>空格后是介词短语还是直接宾语？</li><li>小品词方向与动词本义是否一致？</li><li>整个短语代入句中是否通顺、搭配对象是否相符？</li></ol><div class=\"note-box\"><b>常见错因：</b>只按中文释义选动词，忽略小品词；把 look after/into/up 混为一谈，凭感觉填介词。</div><details><summary>想一想</summary><p>take off 既指「飞机起飞」，也指「脱下衣物」，两义如何按宾语区分？提示：看宾语是飞机还是衣服。</p></details><h3>下一步</h3><p>接着学第 7 个节点「形容词与名词+介词词块」，把动词词块之外的形容词、名词搭配一并记牢。</p>",
    "tip": "短语动词先拆动词本义，再看小品词方向，最后核对后接成分。",
    "mini": {
      "id": "en06m",
      "topic": "动词+介词固定搭配",
      "q": "While Lily was preparing the review sheet, she ______ the new words in the pocket dictionary.",
      "options": [
        "looked up",
        "looked after",
        "looked into",
        "looked on"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 读句可知空格后接词典条目，动作是「查阅」 → ② 调取 look 短语：look up 表查阅 → ③ looked after 是照看、looked into 是调查、looked on 是旁观，搭配对象都不对 → ④ 选 looked up。",
      "syllabusId": "en-07"
    },
    "levels": {
      "basic": [
        {
          "id": "en06b01",
          "topic": "动词+介词固定搭配",
          "q": "The morning flight ______ at 8:15, so the passengers fastened their seat belts.",
          "options": [
            "took off",
            "took up",
            "took after",
            "took over"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语是 flight，动作与飞机离场有关 → ② take off 指起飞或脱下 → ③ took up 是开始从事、took after 是像长辈、took over 是接管，均不搭配航班 → ④ 选 took off。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06b02",
          "topic": "动词+介词固定搭配",
          "q": "If the essay draft is too long, please don't ______ the meeting until next week.",
          "options": [
            "put up",
            "put off",
            "put on",
            "put out"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 句意是把会议推迟到下周 → ② put off 表推迟、拖延 → ③ put up 是张贴或留宿、put on 是穿上或上演、put out 是扑灭，语义都不合 → ④ 选 put off。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06b03",
          "topic": "动词+介词固定搭配",
          "q": "Tom promised to ______ smoking after the autumn health check-up.",
          "options": [
            "give in",
            "give away",
            "give up",
            "give out"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 承诺与戒烟相关，需要「放弃」义 → ② give up 是放弃、戒除 → ③ give in 是屈服、give away 是赠送或泄露、give out 是分发，均不接吸烟作戒除对象 → ④ 选 give up。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06b04",
          "topic": "动词+介词固定搭配",
          "q": "The workshop volunteer will ______ the elderly guests during the afternoon session.",
          "options": [
            "look for",
            "look into",
            "look at",
            "look after"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 宾语是年长来宾，句意是照看 → ② look after 表照顾 → ③ look for 是寻找、look into 是调查、look at 是看着，对象与句意不符 → ④ 选 look after。",
          "syllabusId": "en-07"
        }
      ],
      "improve": [
        {
          "id": "en06i01",
          "topic": "动词+介词固定搭配",
          "q": "When the rain stopped, Lily decided to ______ the bike she had left by the gate.",
          "options": [
            "get back",
            "get off",
            "get over",
            "get away"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 句意是取回停在门口的自行车 → ② get back 表取回、找回 → ③ get off 是下车、get over 是克服、get away 是逃离，均不表取回物品 → ④ 选 get back。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06i02",
          "topic": "动词+介词固定搭配",
          "q": "The coach told the players to ______ the loose ball and pass it quickly.",
          "options": [
            "pick out",
            "pick up",
            "pick on",
            "pick at"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 场上动作是捡起球 → ② pick up 表拾起、捡起 → ③ pick out 是挑选出、pick on 是挑毛病、pick at 是抠弄，与捡球场景不符 → ④ 选 pick up。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06i03",
          "topic": "动词+介词固定搭配",
          "q": "Please ______ your coat; the meeting room heater is already on.",
          "options": [
            "take away",
            "take in",
            "take off",
            "take after"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 宾语是外套，句意是脱下衣物 → ② take off 可指脱下 → ③ take away 是带走、take in 是收留或理解、take after 是像，均不接衣物作脱去对象 → ④ 选 take off。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06i04",
          "topic": "动词+介词固定搭配",
          "q": "The committee will ______ the complaint after collecting written statements.",
          "options": [
            "look up",
            "look through",
            "look over",
            "look into"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 委员会对投诉做调查处理 → ② look into 表调查、研究 → ③ look up 是查阅、look through 是浏览、look over 是检查一遍，正式调查义最贴的是 look into → ④ 选 look into。",
          "syllabusId": "en-07"
        }
      ],
      "challenge": [
        {
          "id": "en06c01",
          "topic": "动词+介词固定搭配",
          "q": "With the degree exam only two weeks away, she had to ______ the old notes kept in the drawer.",
          "options": [
            "go over",
            "go after",
            "go by",
            "go off"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 临考复习旧笔记，需要「复习或过一遍」义 → ② go over 表复习、仔细查看 → ③ go after 是追求、go by 是遵照或经过、go off 是离开或响起，均不合复习场景 → ④ 选 go over。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06c02",
          "topic": "动词+介词固定搭配",
          "q": "The shop assistant ______ the customer's question about the refund policy patiently.",
          "options": [
            "replied for",
            "replied to",
            "replied with",
            "replied on"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 答复问题的固定搭配是 reply to → ② 核对介词：to 指向答复对象 → ③ reply for/with/on 都不是规范搭配，属于介词乱配 → ④ 选 replied to。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06c03",
          "topic": "动词+介词固定搭配",
          "q": "The team decided to ______ the abandoned plan after the budget was cut.",
          "options": [
            "give away",
            "give in",
            "give up",
            "give out"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 预算削减后放弃原计划 → ② give up 表放弃计划或尝试 → ③ give away 是赠送、give in 是让步屈服、give out 是分发耗尽，语义不符 → ④ 选 give up。",
          "syllabusId": "en-07"
        },
        {
          "id": "en06c04",
          "topic": "动词+介词固定搭配",
          "q": "The librarian ______ the old magazines before putting them on the reading shelf.",
          "options": [
            "looked for",
            "looked into",
            "looked after",
            "looked through"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 上架前快速翻看旧杂志 → ② look through 表浏览、快速翻阅 → ③ look for 是寻找、look into 是调查、look after 是照看，均不表翻阅 → ④ 选 looked through。",
          "syllabusId": "en-07"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 7,
    "no": "07",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-07",
    "syllabusName": "词组搭配",
    "title": "形容词与名词+介词词块",
    "sub": "词块整体记，逐项核对介词对象",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-07 词组搭配 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>把形容词或名词连同介词作为一个整体词块记，做题时逐项核对介词与后接对象（人还是物）。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> Tom is <em>responsible for</em> collecting the homework. → be responsible for 后接职责事项，介词 for 与「负责」搭配固定。</li><li><b>反例 ❌</b> Tom is responsible to collecting the homework. → 职责事项前用 for，用 to 只用于「对某人负责」，介词错。</li></ul><h3>判据（做完自问三句）</h3><ol><li>这个词块登记的固定介词是哪一个？</li><li>后接的是 sb 还是 sth，介词是否随之不同？</li><li>整词块代入后搭配对象与句意是否一致？</li></ol><div class=\"note-box\"><b>常见错因：</b>按中文「对…」硬套 to；混淆 grateful to sb / grateful for sth、gratitude to sb / gratitude for sth。</div><details><summary>想一想</summary><p>be keen on 与 be interested in 介词不同，记词块时怎样避免串台？提示：连介词一起背，不单背形容词。</p></details><h3>下一步</h3><p>接着学第 8 个节点「介词短语与连词搭配」，处理 in spite of、instead of 及连词不并用的规则。</p>",
    "tip": "形容词名词搭配连同介词一起背，先分清后接人还是物。",
    "mini": {
      "id": "en07m",
      "topic": "形容词与名词+介词词块",
      "q": "The students are ______ on joining the evening English drama club.",
      "options": [
        "keen",
        "responsible",
        "proud",
        "grateful"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 空格后有 on，需要与 on 搭配的形容词 → ② be keen on 表热衷于、喜爱 → ③ responsible/proud/grateful 分别配 for/of/to，不接 on → ④ 选 keen；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
      "syllabusId": "en-07"
    },
    "levels": {
      "basic": [
        {
          "id": "en07b01",
          "topic": "形容词与名词+介词词块",
          "q": "As the group leader, Tom is ______ for collecting the weekly homework.",
          "options": [
            "responsible",
            "keen",
            "proud",
            "grateful"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格后是 for，句意是负责收作业 → ② be responsible for 表负责某事 → ③ keen 配 on、proud 配 of、grateful 配 to 或 for 且表感激，搭配与句意不符 → ④ 选 responsible。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07b02",
          "topic": "形容词与名词+介词词块",
          "q": "Lily was grateful ______ the librarian for helping her find the reference books.",
          "options": [
            "for",
            "to",
            "of",
            "with"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 感激对象是人（librarian） → ② grateful to sb for sth 是固定词块 → ③ for 用于事由、of/with 不搭 grateful，介词对象错 → ④ 选 to；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07b03",
          "topic": "形容词与名词+介词词块",
          "q": "The old nurse took care ______ the children in the after-school club.",
          "options": [
            "for",
            "on",
            "of",
            "with"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 照顾某人的名词词块是 take care of → ② 核对介词 of 指向照看对象 → ③ for/on/with 均不进入该固定词块 → ④ 选 of。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07b04",
          "topic": "形容词与名词+介词词块",
          "q": "The team felt very proud ______ their debate victory.",
          "options": [
            "for",
            "of",
            "about",
            "with"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 为某事自豪的固定搭配是 be proud of → ② 介词 of 接自豪之事 → ③ for/about/with 都不是 proud 的规范介词 → ④ 选 of；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        }
      ],
      "improve": [
        {
          "id": "en07i01",
          "topic": "形容词与名词+介词词块",
          "q": "Most freshmen are interested ______ the online lecture on academic writing.",
          "options": [
            "in",
            "on",
            "at",
            "about"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 感兴趣的固定搭配是 be interested in → ② 介词 in 指向兴趣对象 → ③ on/at/about 不与 interested 构成词块 → ④ 选 in；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07i02",
          "topic": "形容词与名词+介词词块",
          "q": "The secretary is responsible ______ the minutes of the meeting.",
          "options": [
            "of",
            "for",
            "with",
            "on"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 负责会议记录，需要 be responsible for → ② for 接职责事项 → ③ of/with/on 均不是 responsible 的搭配介词 → ④ 选 for；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07i03",
          "topic": "形容词与名词+介词词块",
          "q": "We should be cautious ______ the answer before checking it against the key.",
          "options": [
            "of",
            "for",
            "about",
            "at"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 对答案持谨慎态度，be cautious about 是常见词块 → ② about 指向谨慎所及之事 → ③ of/for/at 搭配不符，属于介词乱配 → ④ 选 about。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07i04",
          "topic": "形容词与名词+介词词块",
          "q": "The children are very fond ______ the picture books in the reading corner.",
          "options": [
            "for",
            "with",
            "on",
            "of"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 喜爱某物的固定搭配是 be fond of → ② 介词 of 接喜爱对象 → ③ for/with/on 不构成该词块 → ④ 选 of；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        }
      ],
      "challenge": [
        {
          "id": "en07c01",
          "topic": "形容词与名词+介词词块",
          "q": "The head teacher praised the monitor, who was always ready ______ offer help to the whole class.",
          "options": [
            "for",
            "to",
            "with",
            "of"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格后是动词原形 offer，需要不定式符号 → ② be ready to do 表乐意做某事 → ③ for/with/of 后不能接动词原形，结构不符 → ④ 选 to。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07c02",
          "topic": "形容词与名词+介词词块",
          "q": "There is no reason ______ being late for the degree exam registration.",
          "options": [
            "for",
            "of",
            "to",
            "about"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 做某事的理由是 reason for sth 或 doing sth → ② for 指向事由 → ③ of/to/about 不进入 reason 的固定搭配 → ④ 选 for；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07c03",
          "topic": "形容词与名词+介词词块",
          "q": "The assistant was capable ______ finishing the cataloging before the deadline.",
          "options": [
            "for",
            "in",
            "of",
            "with"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 能够做某事的固定搭配是 be capable of doing → ② of 后接动名词 → ③ for/in/with 不与 capable 搭配，介词错 → ④ 选 of；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en07c04",
          "topic": "形容词与名词+介词词块",
          "q": "The club members expressed their satisfaction ______ the summer reading program.",
          "options": [
            "for",
            "of",
            "to",
            "with"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 对某事满意的固定搭配是 be satisfied with / satisfaction with → ② with 指向满意对象 → ③ for/of/to 均不搭配 satisfaction → ④ 选 with；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 8,
    "no": "08",
    "moduleId": 1,
    "moduleNo": "01",
    "moduleTitle": "词汇辨析与词组搭配",
    "syllabusId": "en-07",
    "syllabusName": "词组搭配",
    "title": "介词短语与连词搭配",
    "sub": "短语整体记牢，连词不重复并用",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-07 词组搭配 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先认介词短语整体（in spite of / because of / instead of），再记连词不并用：although 不与 but 连用，because 不与 so 连用。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>Although</em> the lecture was long, it ended before eight. → 让步从句用 although，主句不再加 but。</li><li><b>反例 ❌</b> Although the lecture was long, but it ended before eight. → although 与 but 并用，重复连词，须删去其一。</li></ul><h3>判据（做完自问三句）</h3><ol><li>空格前后是短语还是句子？短语用介词短语，句子用连词。</li><li>句子里是否已有 although/because 又加了 but/so？</li><li>look forward to 后接的是 doing 还是原形？</li></ol><div class=\"note-box\"><b>常见错因：</b>because 与 so 成对出现；把 to 当作不定式符号，误在 look forward to 后接动词原形。</div><details><summary>想一想</summary><p>in spite of 与 because of 后都接名词短语，意思方向相反，怎样按句意前后对比定方向？</p></details><h3>下一步</h3><p>接着学第 9 个节点「时间状语定时态」，从搭配转入时态，按时间标志词选谓语形式。</p>",
    "tip": "介词短语后接名词，连词不并用；介词后的 to 要接动名词。",
    "mini": {
      "id": "en08m",
      "topic": "介词短语与连词搭配",
      "q": "______ the heavy rain, the degree exam was held on schedule.",
      "options": [
        "In spite of",
        "Because of",
        "Instead of",
        "Except for"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 前后让步关系：雨大仍按时考试 → ② in spite of 表尽管、不管 → ③ because of 表因为、instead of 表代替、except for 表除了，方向都相反 → ④ 选 In spite of。",
      "syllabusId": "en-07"
    },
    "levels": {
      "basic": [
        {
          "id": "en08b01",
          "topic": "介词短语与连词搭配",
          "q": "The plane was delayed ______ the thick fog at the airport.",
          "options": [
            "because of",
            "in spite of",
            "instead of",
            "apart from"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 延误原因是浓雾 → ② because of 表因为，后接名词短语 → ③ in spite of 表让步、instead of 表代替、apart from 表除了，因果方向不符 → ④ 选 because of。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08b02",
          "topic": "介词短语与连词搭配",
          "q": "The students went to the library ______ the classroom to review their notes.",
          "options": [
            "because of",
            "instead of",
            "in spite of",
            "along with"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 去图书馆而不是去教室 → ② instead of 表代替、而不是 → ③ because of 表原因、in spite of 表让步、along with 表随同，均不合取舍义 → ④ 选 instead of。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08b03",
          "topic": "介词短语与连词搭配",
          "q": "______ his illness, Tom still handed in the homework on time.",
          "options": [
            "Because of",
            "Instead of",
            "In spite of",
            "Except for"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 带病仍按时交作业，是让步关系 → ② in spite of 表尽管 → ③ because of 表因为、instead of 表代替、except for 表除了，方向不符 → ④ 选 In spite of。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08b04",
          "topic": "介词短语与连词搭配",
          "q": "She is looking forward ______ the summer language camp.",
          "options": [
            "to join",
            "of joining",
            "for joining",
            "to joining"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① look forward to 中 to 是介词，后接动名词 → ② 词块为 look forward to doing → ③ to join 把 to 当不定式、of/for 介词乱配，结构都错 → ④ 选 to joining；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        }
      ],
      "improve": [
        {
          "id": "en08i01",
          "topic": "介词短语与连词搭配",
          "q": "______ the lecture was long, it ended before eight in the evening.",
          "options": [
            "Although",
            "Because",
            "If",
            "Unless"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前后是让步：长但结束得早 → ② although 引导让步从句，主句不再加 but → ③ because 表原因、if/unless 表条件，逻辑关系不符 → ④ 选 Although。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08i02",
          "topic": "介词短语与连词搭配",
          "q": "The draft was short, ______ it covered all three required points.",
          "options": [
            "so",
            "but",
            "because",
            "and"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 短与覆盖要点是转折关系 → ② but 表但是 → ③ so 表因果、because 表原因、and 表并列，转折方向不符 → ④ 选 but。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08i03",
          "topic": "介词短语与连词搭配",
          "q": "The report was due on Friday, ______ the student stayed up late to finish it.",
          "options": [
            "but",
            "because",
            "so",
            "although"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 截止在前，熬夜在后，是因果结果 → ② so 表所以；注意 because 与 so 不并用 → ③ but 转折、because 原因、although 让步，方向不符 → ④ 选 so。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08i04",
          "topic": "介词短语与连词搭配",
          "q": "Instead of ______ the answers, the tutor asked the class to work them out together.",
          "options": [
            "give out",
            "to give out",
            "given out",
            "giving out"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① instead of 中 of 是介词，后接动名词 → ② 形式为 instead of doing → ③ give out 原形、to give out 不定式、given out 过去分词，介词后结构都错 → ④ 选 giving out；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        }
      ],
      "challenge": [
        {
          "id": "en08c01",
          "topic": "介词短语与连词搭配",
          "q": "______ the heavy traffic, Lily arrived at the examination room ten minutes early.",
          "options": [
            "In spite of",
            "Because of",
            "Instead of",
            "In case of"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 堵车却提前到，是让步 → ② in spite of 表尽管 → ③ because of 表原因、instead of 表代替、in case of 表万一，逻辑方向不符 → ④ 选 In spite of；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08c02",
          "topic": "介词短语与连词搭配",
          "q": "The essay was accepted ______ a few minor spelling mistakes.",
          "options": [
            "because of",
            "in spite of",
            "instead of",
            "apart"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 有拼写小错仍被接受，让步关系 → ② in spite of 表尽管有 → ③ because of 表因为、instead of 表代替、apart 是形容词不能接短语，搭配错 → ④ 选 in spite of。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08c03",
          "topic": "介词短语与连词搭配",
          "q": "The couple kept the old sofa instead of ______ it away after the move.",
          "options": [
            "throw",
            "to throw",
            "throwing",
            "thrown"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① instead of 的 of 是介词，后接动名词 → ② 形式为 instead of doing → ③ throw 原形、to throw 不定式、thrown 过去分词，介词后结构错 → ④ 选 throwing；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        },
        {
          "id": "en08c04",
          "topic": "介词短语与连词搭配",
          "q": "The textbook was expensive, ______ Tom bought a copy for his review.",
          "options": [
            "so",
            "because",
            "unless",
            "but"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 贵与仍买是转折 → ② but 表但是 → ③ so 表结果、because 表原因、unless 表条件，方向不符 → ④ 选 but；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-07"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 9,
    "no": "09",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-08",
    "syllabusName": "时态",
    "title": "时间状语定时态",
    "sub": "圈时间标志词，按时态轴选谓语",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-08 时态 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先圈时间标志词，定基准时间（现在、过去、将来），再看动作状态（习惯、进行、已完成），匹配对应时态。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The lecture <em>begins</em> every Wednesday. → every Wednesday 表习惯，用一般现在时。</li><li><b>反例 ❌</b> The lecture began every Wednesday. → every Wednesday 是反复习惯，不指过去某一次，用一般过去时 began 时间轴错。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句中时间标志词指向哪个时间基准？</li><li>动作是习惯、此刻进行，还是将要发生？</li><li>选项时态与时间轴、状态是否同时吻合？</li></ol><div class=\"note-box\"><b>常见错因：</b>见到 now 还选一般现在；把 yesterday/last week 配成现在完成；忽略时刻表用一般现在表将来。</div><details><summary>想一想</summary><p>tomorrow、next May 等将来标志与既定时刻表安排，分别用什么谓语形式？提示：计划安排也可用一般现在。</p></details><h3>下一步</h3><p>接着学第 10 个节点「完成时定先后」，用 for/since/already/by the time 区分现在完成与过去完成。</p>",
    "tip": "先定时间基准再定动作状态，时刻表安排可用一般现在表将来。",
    "mini": {
      "id": "en09m",
      "topic": "时间状语定时态",
      "q": "The review lecture ______ every Wednesday evening during the preparation period.",
      "options": [
        "begins",
        "began",
        "has begun",
        "will begin"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① every Wednesday 表反复习惯，基准时间是现在 → ② 习惯动作用一般现在时 → ③ began 是过去、has begun 是完成、will begin 是将来，时间轴都不符 → ④ 选 begins。",
      "syllabusId": "en-08"
    },
    "levels": {
      "basic": [
        {
          "id": "en09b01",
          "topic": "时间状语定时态",
          "q": "Lily ______ her English diary at half past nine last night.",
          "options": [
            "wrote",
            "writes",
            "is writing",
            "will write"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① last night 是明确过去时间点 → ② 一般过去时 wrote → ③ writes 一般现在、is writing 现在进行、will write 将来，时间轴错 → ④ 选 wrote；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09b02",
          "topic": "时间状语定时态",
          "q": "Be quiet, please! The students ______ an online listening test in the computer room.",
          "options": [
            "take",
            "are taking",
            "took",
            "have taken"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 祈使句提示此刻正在发生 → ② 现在进行时 are taking → ③ take 一般现在、took 过去、have taken 完成，均不表此刻进行 → ④ 选 are taking。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09b03",
          "topic": "时间状语定时态",
          "q": "The workshop ______ on Friday morning, so we will hand in the draft before that.",
          "options": [
            "opened",
            "opens",
            "will open",
            "has opened"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 既定安排的活动，时刻表可用一般现在表将来 → ② opens 表既定安排 → ③ opened 过去、has opened 完成、will open 虽可指将来但与时刻表惯例不符 → ④ 选 opens。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09b04",
          "topic": "时间状语定时态",
          "q": "Tom ______ to the campus library every afternoon to read the reference books.",
          "options": [
            "went",
            "is going",
            "will go",
            "goes"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① every afternoon 表反复习惯 → ② 一般现在时 goes → ③ went 过去、is going 进行、will go 将来，与习惯不符 → ④ 选 goes；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        }
      ],
      "improve": [
        {
          "id": "en09i01",
          "topic": "时间状语定时态",
          "q": "The notice says the new reading room ______ from 8:00 a.m. on weekdays.",
          "options": [
            "opens",
            "opened",
            "has opened",
            "will open"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 通知里的开放时间是既定时刻表 → ② 一般现在时 opens 表安排 → ③ opened 过去、has opened 完成、will open 不用于既定时刻表 → ④ 选 opens。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09i02",
          "topic": "时间状语定时态",
          "q": "The speaker ______ a short welcome note and then introduced the guest.",
          "options": [
            "gives",
            "gave",
            "is giving",
            "will give"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① and 后 introduced 是过去时，前后动作同序列 → ② 并列一致用过去式 gave → ③ gives 现在、is giving 进行、will give 将来，与 introduced 不同轴 → ④ 选 gave。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09i03",
          "topic": "时间状语定时态",
          "q": "Right now the freshmen ______ for the English placement test in the hall.",
          "options": [
            "line up",
            "lined up",
            "are lining up",
            "have lined up"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① Right now 提示此刻进行 → ② 现在进行时 are lining up → ③ line up 一般现在、lined up 过去、have lined up 完成，状态不符 → ④ 选 are lining up；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09i04",
          "topic": "时间状语定时态",
          "q": "The degree ceremony ______ in the main hall next May.",
          "options": [
            "takes place",
            "took place",
            "has taken place",
            "will take place"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① next May 是将来时间标志 → ② 一般将来时 will take place → ③ takes place 现在、took place 过去、has taken place 完成，时间轴错 → ④ 选 will take place；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        }
      ],
      "challenge": [
        {
          "id": "en09c01",
          "topic": "时间状语定时态",
          "q": "When the bell rang, the candidates ______ the answer sheets carefully.",
          "options": [
            "were checking",
            "check",
            "checked",
            "will check"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① rang 是过去点，铃声响时正在检查答卷 → ② 过去进行时 were checking → ③ check 现在、checked 过去完成动作、will check 将来，与背景动作不符 → ④ 选 were checking。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09c02",
          "topic": "时间状语定时态",
          "q": "The library ______ for renovation last month, so we read in the dormitory.",
          "options": [
            "closes",
            "closed",
            "has closed",
            "will close"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① last month 明确过去时间 → ② 一般过去时 closed → ③ closes 现在、has closed 完成不接过去点、will close 将来，时间轴错 → ④ 选 closed；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09c03",
          "topic": "时间状语定时态",
          "q": "Every morning, Ms. Chen ______ the attendance list before the online class starts.",
          "options": [
            "checked",
            "is checking",
            "checks",
            "will check"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① Every morning 表反复习惯，starts 也是现在时 → ② 一般现在时 checks → ③ checked 过去、is checking 进行、will check 将来，与习惯不符 → ④ 选 checks；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en09c04",
          "topic": "时间状语定时态",
          "q": "The weather forecast says a cold wind ______ overnight.",
          "options": [
            "blows",
            "blew",
            "is blowing",
            "will blow"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 预报说的是夜间将来天气 → ② 一般将来时 will blow → ③ blows 现在、blew 过去、is blowing 进行，时间轴错 → ④ 选 will blow；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 10,
    "no": "10",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-08",
    "syllabusName": "时态",
    "title": "完成时定先后",
    "sub": "区分现在完成与过去完成的先后关系",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-08 时态 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到 for/since/already/yet 且关联现在，用现在完成；看到「过去的过去」或 by the time＋过去动作，用过去完成。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> She <em>has worked</em> here for three years. → for three years 延续到现在，用现在完成时。</li><li><b>反例 ❌</b> She has worked here yesterday. → yesterday 是明确过去点，不能配现在完成，应改为 worked。</li></ul><h3>判据（做完自问三句）</h3><ol><li>动作结果是否延续到现在？还是只发生在过去？</li><li>句中是否有两个过去动作，需要分出先后？</li><li>by the time 后接的是过去动作还是将来动作？</li></ol><div class=\"note-box\"><b>常见错因：</b>过去完成时滥用在无先后对比的句子；for/since 后误用一般过去；把 already 放在句中却选一般过去。</div><details><summary>想一想</summary><p>By the end of last term 与 By the end of next term 分别配什么完成时？提示：参照时间在过去还是将来。</p></details><h3>下一步</h3><p>接着学第 11 个节点「时态呼应：主从一致」，看主句过去时如何带动宾语从句与条件句的时态。</p>",
    "tip": "延续到现在用现在完成，两个过去动作分出先后用过去完成。",
    "mini": {
      "id": "en10m",
      "topic": "完成时定先后",
      "q": "Lily ______ in the language center for three years, so she knows every corner of it.",
      "options": [
        "has worked",
        "worked",
        "works",
        "will work"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① for three years 延续到现在，后半句 knows 是现在 → ② 现在完成时 has worked → ③ worked 过去不延续、works 现在不表完成、will work 将来，时间关系不符 → ④ 选 has worked。",
      "syllabusId": "en-08"
    },
    "levels": {
      "basic": [
        {
          "id": "en10b01",
          "topic": "完成时定先后",
          "q": "Tom ______ already finished reviewing the model essay before the lunch break.",
          "options": [
            "has",
            "had",
            "have",
            "will"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① already 与现在关联，主语 Tom 单数 → ② 现在完成时助动词 has → ③ had 是过去完成、have 与主语单数不一致、will 不接 finished 分词 → ④ 选 has。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10b02",
          "topic": "完成时定先后",
          "q": "We ______ each other since we entered the online degree program.",
          "options": [
            "knew",
            "have known",
            "know",
            "will know"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① since 引导起点，动作持续到现在 → ② 现在完成时 have known → ③ knew 过去、know 一般现在、will know 将来，不表延续 → ④ 选 have known；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10b03",
          "topic": "完成时定先后",
          "q": "The meeting ______ when I arrived at the conference room.",
          "options": [
            "begins",
            "has begun",
            "had begun",
            "will begin"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① arrived 是过去点，会议在到达之前开始 → ② 过去的过去用过去完成 had begun → ③ begins 现在、has begun 现在完成、will begin 将来，先后关系错 → ④ 选 had begun。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10b04",
          "topic": "完成时定先后",
          "q": "The students haven't ______ the listening recording yet.",
          "options": [
            "finish",
            "finishing",
            "finishes",
            "finished"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① haven't 后接过去分词构成完成时 → ② finished 是过去分词 → ③ finish 原形、finishing 现在分词、finishes 第三人称单数，结构都错 → ④ 选 finished。",
          "syllabusId": "en-08"
        }
      ],
      "improve": [
        {
          "id": "en10i01",
          "topic": "完成时定先后",
          "q": "By the end of last term, we ______ twelve units of the textbook.",
          "options": [
            "had covered",
            "cover",
            "have covered",
            "will cover"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① By the end of last term 参照时间在过去 → ② 过去完成时 had covered → ③ cover 现在、have covered 现在完成、will cover 将来，参照时间不符 → ④ 选 had covered；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10i02",
          "topic": "完成时定先后",
          "q": "She ______ the vocabulary list twice this week, but still mixes up some words.",
          "options": [
            "has reviewed",
            "reviewed",
            "reviews",
            "will review"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① this week 关联现在，结果延续到本周 → ② 现在完成时 has reviewed → ③ reviewed 纯过去、reviews 一般现在、will review 将来，不表已完成 → ④ 选 has reviewed。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10i03",
          "topic": "完成时定先后",
          "q": "The players ______ up before the coach arrived at the field.",
          "options": [
            "have warmed",
            "warm",
            "had warmed",
            "will warm"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① arrived 是过去点，热身在其之前 → ② 过去完成时 had warmed → ③ have warmed 现在完成、warm 现在、will warm 将来，先后关系错 → ④ 选 had warmed；代入原句通读复核，搭配对象与句意都吻合后再落笔。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10i04",
          "topic": "完成时定先后",
          "q": "The old man ______ in this cottage since he was a boy.",
          "options": [
            "lived",
            "lives",
            "will live",
            "has lived"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① since 从句表起点，居住延续到现在 → ② 现在完成时 has lived → ③ lived 过去、lives 现在不表完成、will live 将来，延续关系错 → ④ 选 has lived。",
          "syllabusId": "en-08"
        }
      ],
      "challenge": [
        {
          "id": "en10c01",
          "topic": "完成时定先后",
          "q": "By the time the opening speech ended, the audience ______ sitting in their seats for an hour.",
          "options": [
            "had been",
            "has been",
            "is",
            "was"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① ended 是过去点，此前已坐了一小时 → ② 过去完成意义用 had been → ③ has been 现在完成、is 现在、was 一般过去，先后与延续都不符 → ④ 选 had been。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10c02",
          "topic": "完成时定先后",
          "q": "The reporter noticed that nobody ______ the envelope left on the desk.",
          "options": [
            "touches",
            "had touched",
            "has touched",
            "will touch"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① noticed 是过去，信封在注意之前未被碰 → ② 过去完成时 had touched → ③ touches 现在、has touched 现在完成、will touch 将来，先后关系错 → ④ 选 had touched。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10c03",
          "topic": "完成时定先后",
          "q": "I ______ the same exercise three times before I got the answer right.",
          "options": [
            "have done",
            "do",
            "had done",
            "will do"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① got 是过去点，做题在答对之前 → ② 过去完成时 had done → ③ have done 现在完成、do 现在、will do 将来，先后关系错 → ④ 选 had done。",
          "syllabusId": "en-08"
        },
        {
          "id": "en10c04",
          "topic": "完成时定先后",
          "q": "The team ______ every key chapter, so the review session felt short.",
          "options": [
            "covers",
            "covered",
            "will cover",
            "has covered"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 已复习各章，结果影响现在的复习课感受 → ② 现在完成时 has covered → ③ covers 现在、covered 纯过去、will cover 将来，结果关联不符 → ④ 选 has covered。",
          "syllabusId": "en-08"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 11,
    "no": "11",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-08",
    "syllabusName": "时态",
    "title": "时态呼应：主从一致",
    "sub": "主句过去时，从句跟着退一档，真理例外",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-08 时态与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到主句是过去时态（said/told/asked），先把从句动词按时间退一档；只有客观真理、科学事实仍用一般现在时。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The guide told us that the castle <em>had stood</em> on the hill for three hundred years. → 主句 told 为过去，从句先于主句用过去完成。</li><li><b>反例 ❌</b> The reporter wrote that the factory <em>will close</em> next month. → 主句 wrote 为过去，从句应呼应改为 would close；will 不与过去主句同框。</li></ul><h3>判据（做完自问三句）</h3><ol><li>主句谓语是过去时态吗？是的话从句要退一档。</li><li>从句动作先于主句、与主句同时、还是后于主句？对应过去完成、一般过去、过去将来。</li><li>从句是不是客观真理或科学规律？是的话保留一般现在时。</li></ol><div class=\"note-box\"><b>常见错因：</b>见到从句就按自己想表达的时间选时态，忽略主句已是过去；把真理类句子也跟着改成过去时。</div><details><summary>想一想</summary><p>The teacher said that the earth travels around the sun. 这里为什么不用 traveled？提示：看从句内容是不是客观事实。</p></details><h3>下一步</h3><p>接着学第 12 个节点「被动语态与时态承载」，学会先判主语施受，再让 be 动词承载时态。</p>",
    "tip": "主句过去从句退一档，客观真理留一般现在。",
    "mini": {
      "id": "en11m",
      "topic": "时态呼应：主从一致",
      "q": "The tour guide told the group yesterday morning that the old castle ______ closed for repairs that winter.",
      "options": [
        "had been",
        "has been",
        "is being",
        "will be"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 主句 told 是一般过去时，按时态呼应从句要退一档 → ② 从句动作先于 told，用过去完成 had been → ③ has been 是现在完成、is being 是现在进行、will be 是将来时，都没有与过去主句呼应 → ④ 选 A。",
      "syllabusId": "en-08"
    },
    "levels": {
      "basic": [
        {
          "id": "en11b01",
          "topic": "时态呼应：主从一致",
          "q": "When the interviewer asked the intern, she answered that she ______ the filing by Friday.",
          "options": [
            "finishes",
            "finished",
            "has finished",
            "had finished"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 answered 为过去时，从句需呼应 → ② 整理档案先于回答，用过去完成 had finished → ③ finishes 一般现在、finished 一般过去、has finished 现在完成，均未体现先于过去动作 → ④ 选 D。",
          "syllabusId": "en-08"
        },
        {
          "id": "en11b02",
          "topic": "时态呼应：主从一致",
          "q": "The notice on the wall warned that the main gate ______ at 10:30 that night.",
          "options": [
            "will close",
            "would close",
            "closes",
            "has closed"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 warned 为过去时 → ② 关门在警告之后，呼应过去将来 would close → ③ will close 不与过去主句同框，closes 是一般现在，has closed 是现在完成，时间轴都不符 → ④ 选 B。",
          "syllabusId": "en-08"
        },
        {
          "id": "en11b03",
          "topic": "时态呼应：主从一致",
          "q": "Last week our tutor mentioned that the library ______ more study rooms in autumn.",
          "options": [
            "would open",
            "will open",
            "has opened",
            "opens"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 mentioned 是过去时 → ② 秋季开放在提及之后，用过去将来 would open → ③ will open 未退档，has opened 是现在完成，opens 是一般现在，都未呼应过去主句 → ④ 选 A。",
          "syllabusId": "en-08"
        },
        {
          "id": "en11b04",
          "topic": "时态呼应：主从一致",
          "q": "The physics teacher told the class that ice ______ at zero degrees Celsius.",
          "options": [
            "melted",
            "has melted",
            "melts",
            "will melt"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 told 虽为过去时，但从句是客观科学规律 → ② 真理例外，保留一般现在 melts → ③ melted 一般过去、has melted 现在完成、will melt 将来时，都误用了过去呼应 → ④ 选 C。",
          "syllabusId": "en-08"
        }
      ],
      "improve": [
        {
          "id": "en11i01",
          "topic": "时态呼应：主从一致",
          "q": "During the press conference, the mayor said the new recycling center ______ by the following spring.",
          "options": [
            "would open",
            "will open",
            "has opened",
            "opens"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句 said 为过去时 → ② 次年春季开放在发言之后，用过去将来 would open → ③ will open 未随主句退档，has opened 是现在完成，opens 是一般现在，时间呼应不对 → ④ 选 A。",
          "syllabusId": "en-08"
        },
        {
          "id": "en11i02",
          "topic": "时态呼应：主从一致",
          "q": "She admitted in her diary that she ______ the parcel three days before it was forwarded.",
          "options": [
            "has lost",
            "had lost",
            "loses",
            "will lose"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句 admitted 为过去时 → ② 丢包裹先于承认且有 three days before，用过去完成 had lost → ③ has lost 是现在完成，loses 一般现在，will lose 将来时，均未体现过去的过去 → ④ 选 B。",
          "syllabusId": "en-08"
        },
        {
          "id": "en11i03",
          "topic": "时态呼应：主从一致",
          "q": "The guide said that the Yangtze River ______ into the East China Sea.",
          "options": [
            "flowed",
            "has flowed",
            "flows",
            "will flow"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句 said 虽是过去时，从句讲自然地理事实 → ② 客观规律用一般现在 flows → ③ flowed 一般过去、has flowed 现在完成、will flow 将来时，都按过去呼应误改 → ④ 选 C。",
          "syllabusId": "en-08"
        },
        {
          "id": "en11i04",
          "topic": "时态呼应：主从一致",
          "q": "By last month, the reporter learned that the committee ______ the draft three times.",
          "options": [
            "revises",
            "revised",
            "has revised",
            "had revised"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句 learned 为过去时，从句修订先于得知 → ② 先于过去的完成动作用过去完成 had revised → ③ revises 一般现在、revised 一般过去、has revised 现在完成，均未排出先后 → ④ 选 D。",
          "syllabusId": "en-08"
        }
      ],
      "challenge": [
        {
          "id": "en11c01",
          "topic": "时态呼应：主从一致",
          "q": "She told the crowd that the rooftop garden ______ by the following spring.",
          "options": [
            "would be built",
            "will be built",
            "is built",
            "has been built"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主句 told 为过去时，从句花园在来年春季建成 → ② 过去将来被动 would be built → ③ will be built 未退档，is built 一般现在被动，has been built 现在完成被动，呼应都不对 → ④ 选 A。",
          "syllabusId": "en-08",
          "passage": "Last Saturday evening, residents gathered at the community center to hear the director's report. She told the crowd that the rooftop garden ______ by the following spring, and she added that most residents ______ the first planting plan the previous month. An elderly resident asked how often the garden would be watered, and the director explained that rainwater ______ down whenever it rained. A few students asked whether they could help, and she said they ______ the tools at the gate.",
          "passageLabel": "Passage · 节点 11"
        },
        {
          "id": "en11c02",
          "topic": "时态呼应：主从一致",
          "q": "she added that most residents ______ the first planting plan the previous month.",
          "options": [
            "approve",
            "had approved",
            "approve now",
            "will approve"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主句 added 为过去时，批准计划在前一个月 → ② 过去的过去用过去完成 had approved → ③ approve 一般现在、approve now 仍是现在语境、will approve 将来时，都未呼应过去主句 → ④ 选 B。",
          "syllabusId": "en-08",
          "passage": "Last Saturday evening, residents gathered at the community center to hear the director's report. She told the crowd that the rooftop garden ______ by the following spring, and she added that most residents ______ the first planting plan the previous month. An elderly resident asked how often the garden would be watered, and the director explained that rainwater ______ down whenever it rained. A few students asked whether they could help, and she said they ______ the tools at the gate.",
          "passageLabel": "Passage · 节点 11"
        },
        {
          "id": "en11c03",
          "topic": "时态呼应：主从一致",
          "q": "the director explained that rainwater ______ down whenever it rained.",
          "options": [
            "ran",
            "has run",
            "runs",
            "will run"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句讲雨水流淌的自然规律，属客观事实 → ② 真理例外保留一般现在 runs → ③ ran 一般过去、has run 现在完成、will run 将来时，都误随过去主句改时态 → ④ 选 C。",
          "syllabusId": "en-08",
          "passage": "Last Saturday evening, residents gathered at the community center to hear the director's report. She told the crowd that the rooftop garden ______ by the following spring, and she added that most residents ______ the first planting plan the previous month. An elderly resident asked how often the garden would be watered, and the director explained that rainwater ______ down whenever it rained. A few students asked whether they could help, and she said they ______ the tools at the gate.",
          "passageLabel": "Passage · 节点 11"
        },
        {
          "id": "en11c04",
          "topic": "时态呼应：主从一致",
          "q": "she said they ______ the tools at the gate.",
          "options": [
            "collect",
            "collected",
            "have collected",
            "could collect"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主句 said 为过去时，从句表过去语境下的许可 → ② 过去呼应 could collect → ③ collect 一般现在、collected 一般过去未体现许可语气、have collected 现在完成，均不符 → ④ 选 D。",
          "syllabusId": "en-08",
          "passage": "Last Saturday evening, residents gathered at the community center to hear the director's report. She told the crowd that the rooftop garden ______ by the following spring, and she added that most residents ______ the first planting plan the previous month. An elderly resident asked how often the garden would be watered, and the director explained that rainwater ______ down whenever it rained. A few students asked whether they could help, and she said they ______ the tools at the gate.",
          "passageLabel": "Passage · 节点 11"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 12,
    "no": "12",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-09",
    "syllabusName": "语态",
    "title": "被动语态与时态承载",
    "sub": "先看主语施受，be 随时态变形，不及物无被动",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-09 语态与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先问主语是发出者还是承受者；承受者用 be（随时态变形）+ 过去分词，不及物动词不能变被动。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> All the application forms <em>were collected</em> before the deadline. → 主语 forms 是承受者，过去时由 were 承载，配过去分词 collected。</li><li><b>反例 ❌</b> The old accident <em>was happened</em> last night. → happen 是不及物动词，没有被动式，应直接说 happened。</li></ul><h3>判据（做完自问三句）</h3><ol><li>主语主动发出动作，还是被动承受动作？</li><li>被动结构里 be 动词是否按时态变形，分词是否用过去分词？</li><li>谓语动词是不是 happen/arrive/take place/disappear 这类不及物词？是的话不能用被动。</li></ol><div class=\"note-box\"><b>常见错因：</b>漏掉 be 动词只写过去分词；情态动词后误写情态加过去分词，正确应为情态加 be 加 done。</div><details><summary>想一想</summary><p>The letter must ______ before Friday. 填 post 的什么形式？提示：情态动词后先接 be，再变过去分词。</p></details><h3>下一步</h3><p>接着学第 13 个节点「非谓语三步判形式」，在已有谓语的句子里判断该用 doing、done 还是 to do。</p>",
    "tip": "承受者用 be 加过去分词，不及物动词无被动。",
    "mini": {
      "id": "en12m",
      "topic": "被动语态与时态承载",
      "q": "All the workshop resumes ______ to the review committee before the interview week.",
      "options": [
        "will send",
        "will be sent",
        "are sending",
        "send"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 主语 resumes 是提交动作的承受者 → ② 将来时被动为 will be sent，be 由 will 承载 → ③ will send 主动、are sending 现在进行主动、send 一般现在主动，都把简历当成了发出者 → ④ 选 B。",
      "syllabusId": "en-09"
    },
    "levels": {
      "basic": [
        {
          "id": "en12b01",
          "topic": "被动语态与时态承载",
          "q": "The vintage bus ______ to the open-air museum last spring.",
          "options": [
            "was donated",
            "donated",
            "has donated",
            "is donating"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语 bus 是捐赠的承受者 → ② 去年春天用一般过去被动 was donated → ③ donated 主动过去式、has donated 主动现在完成、is donating 主动现在进行，均未用被动结构 → ④ 选 A。",
          "syllabusId": "en-09"
        },
        {
          "id": "en12b02",
          "topic": "被动语态与时态承载",
          "q": "The missing manuscript ______ in the library basement this morning.",
          "options": [
            "found",
            "was found",
            "finds",
            "has been finding"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语 manuscript 是找到的承受者 → ② 今早用一般过去被动 was found → ③ found 主动过去式、finds 一般现在、has been finding 主动完成进行，都缺被动 be 成分 → ④ 选 B。",
          "syllabusId": "en-09"
        },
        {
          "id": "en12b03",
          "topic": "被动语态与时态承载",
          "q": "All applications for the scholarship ______ before the deadline next Friday.",
          "options": [
            "will receive",
            "receive",
            "will be received",
            "are receiving"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语 applications 是收到的承受者 → ② 下周五前用将来被动 will be received → ③ will receive、receive、are receiving 都是主动形式，把申请当成了发出动作的一方 → ④ 选 C。",
          "syllabusId": "en-09"
        },
        {
          "id": "en12b04",
          "topic": "被动语态与时态承载",
          "q": "The accident ______ on a rainy night in October, so nobody was hurt.",
          "options": [
            "was happened",
            "has been happened",
            "is happened",
            "happened"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① happen 是不及物动词，没有被动式 → ② 直接用主动过去式 happened → ③ was happened、has been happened、is happened 都给不及物动词硬加被动，结构错误 → ④ 选 D。",
          "syllabusId": "en-09"
        }
      ],
      "improve": [
        {
          "id": "en12i01",
          "topic": "被动语态与时态承载",
          "q": "The old machines ______ away by the factory crew two days after the audit.",
          "options": [
            "were taken",
            "took",
            "have taken",
            "are taking"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主语 machines 是搬走的承受者，by 短语标出施事 → ② 两天后用一般过去被动 were taken → ③ took 主动过去、have taken 主动现在完成、are taking 主动进行，均非被动 → ④ 选 A。",
          "syllabusId": "en-09"
        },
        {
          "id": "en12i02",
          "topic": "被动语态与时态承载",
          "q": "Your room key ______ at the front desk whenever you leave the building.",
          "options": [
            "must return",
            "must be returned",
            "must returning",
            "must returns"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主语 key 是归还的承受者 → ② 情态动词后被动结构为 must be returned → ③ must return 主动、must returning 双谓语错误、must returns 情态后加 -s 错误，搭配都不成立 → ④ 选 B。",
          "syllabusId": "en-09"
        },
        {
          "id": "en12i03",
          "topic": "被动语态与时态承载",
          "q": "The annual village fair ______ in the square every autumn, rain or shine.",
          "options": [
            "holds",
            "is holding",
            "is held",
            "has held"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主语 fair 是举办的承受者 → ② 每年秋季用一般现在被动 is held → ③ holds、is holding、has held 都是主动形式，缺被动 be 与过去分词 → ④ 选 C。",
          "syllabusId": "en-09"
        },
        {
          "id": "en12i04",
          "topic": "被动语态与时态承载",
          "q": "The notice ______ to every household by mail last Monday.",
          "options": [
            "sent",
            "sends",
            "has sent",
            "was sent"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主语 notice 是寄送的承受者 → ② 上周一用一般过去被动 was sent → ③ sent 主动过去、sends 一般现在、has sent 主动完成，均未构成被动 → ④ 选 D。",
          "syllabusId": "en-09"
        }
      ],
      "challenge": [
        {
          "id": "en12c01",
          "topic": "被动语态与时态承载",
          "q": "The small seaside hotel on the cliff was built in 1962 and ______ last winter.",
          "options": [
            "was renovated",
            "renovated",
            "has renovated",
            "is renovating"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主语 hotel 是翻新的承受者 → ② 去年冬天用一般过去被动 was renovated → ③ renovated 主动过去、has renovated 主动完成、is renovating 主动进行，都缺被动结构 → ④ 选 A。",
          "syllabusId": "en-09",
          "passage": "The small seaside hotel on the cliff was built in 1962 and ______ last winter. The roof tiles ______ by local workers before the rainy season, and all guest rooms were furnished with new lamps. The old wooden stairs ______ during the same month, and no one was allowed to enter the west wing. A welcome board ______ at the entrance when the hotel reopened next spring.",
          "passageLabel": "Passage · 节点 12"
        },
        {
          "id": "en12c02",
          "topic": "被动语态与时态承载",
          "q": "The roof tiles ______ by local workers before the rainy season.",
          "options": [
            "replaced",
            "were replaced",
            "replace",
            "have been replacing"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主语 tiles 是更换的承受者，by 标出施事 → ② 雨季前用过去被动 were replaced → ③ replaced 主动过去、replace 一般现在、have been replacing 主动完成进行，均非被动 → ④ 选 B。",
          "syllabusId": "en-09",
          "passage": "The small seaside hotel on the cliff was built in 1962 and ______ last winter. The roof tiles ______ by local workers before the rainy season, and all guest rooms were furnished with new lamps. The old wooden stairs ______ during the same month, and no one was allowed to enter the west wing. A welcome board ______ at the entrance when the hotel reopened next spring.",
          "passageLabel": "Passage · 节点 12"
        },
        {
          "id": "en12c03",
          "topic": "被动语态与时态承载",
          "q": "The old wooden stairs ______ during the same month, and no one was allowed to enter the west wing.",
          "options": [
            "removed",
            "remove",
            "were removed",
            "have removed"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主语 stairs 是拆除的承受者 → ② 同月内用一般过去被动 were removed → ③ removed 主动过去、remove 一般现在、have removed 主动完成，都没有被动 be 成分 → ④ 选 C。",
          "syllabusId": "en-09",
          "passage": "The small seaside hotel on the cliff was built in 1962 and ______ last winter. The roof tiles ______ by local workers before the rainy season, and all guest rooms were furnished with new lamps. The old wooden stairs ______ during the same month, and no one was allowed to enter the west wing. A welcome board ______ at the entrance when the hotel reopened next spring.",
          "passageLabel": "Passage · 节点 12"
        },
        {
          "id": "en12c04",
          "topic": "被动语态与时态承载",
          "q": "A welcome board ______ at the entrance when the hotel reopened next spring.",
          "options": [
            "will place",
            "places",
            "has placed",
            "will be placed"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主语 board 是放置的承受者 → ② 明年春天用将来被动 will be placed → ③ will place、places、has placed 都是主动形式，把牌子当成了发出者 → ④ 选 D。",
          "syllabusId": "en-09",
          "passage": "The small seaside hotel on the cliff was built in 1962 and ______ last winter. The roof tiles ______ by local workers before the rainy season, and all guest rooms were furnished with new lamps. The old wooden stairs ______ during the same month, and no one was allowed to enter the west wing. A welcome board ______ at the entrance when the hotel reopened next spring.",
          "passageLabel": "Passage · 节点 12"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 13,
    "no": "13",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-10",
    "syllabusName": "非谓语动词",
    "title": "非谓语三步判形式",
    "sub": "先定非谓语，再判主被动与同时/完成/将来",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-10 非谓语动词与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>句子已有谓语且没有并列连词，其余动词先按非谓语处理；再判主被动，最后看同时、完成还是将来。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The letter <em>written</em> by the tutor answers the first question. → letter 与 write 是被动关系，用过去分词 written 作定语。</li><li><b>反例 ❌</b> The <em>writing</em> letter is posted on the notice board. → letter 不能主动写东西，被动应改为 written；同时式分词用错了方向。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句中是否已有谓语动词、且没有 and/but 之类连词？符合则剩余动词是非谓语。</li><li>非谓语与逻辑主语是主动还是被动？主动 doing/to do，被动 done/being done/to be done。</li><li>动作与谓语同时发生、先于完成、还是将要发生？对应一般式、完成式、不定式。</li></ol><div class=\"note-box\"><b>常见错因：</b>不找已有谓语，把非谓语又当成谓语；只看时间不看主被动，主动被动分词选反。</div><details><summary>想一想</summary><p>The problem ______ now is about course selection. 填 discuss 的什么形式？提示：有 now 且被动，考虑 being done。</p></details><h3>下一步</h3><p>接着学第 14 个节点「非谓语逻辑主语核对」，检查句首分词的发出者是不是主句主语。</p>",
    "tip": "先定非谓语，再判主被动，最后看时间关系。",
    "mini": {
      "id": "en13m",
      "topic": "非谓语三步判形式",
      "q": "The proposal ______ at the meeting last Friday will be reviewed again next week.",
      "options": [
        "discussed",
        "discussing",
        "discusses",
        "to discuss"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 句子已有谓语 will be reviewed，空格前无连词 → ② proposal 与 discuss 是被动关系，用过去分词 discussed → ③ discussing 主动进行、discusses 谓语形式、to discuss 主动不定式，方向或词性不符 → ④ 选 A。",
      "syllabusId": "en-10"
    },
    "levels": {
      "basic": [
        {
          "id": "en13b01",
          "topic": "非谓语三步判形式",
          "q": "The girl ______ by the window is our new classmate from Qingdao.",
          "options": [
            "sitting",
            "sits",
            "sat",
            "sit"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 已有谓语 is，girl 与 sit 是主动且同时 → ② 现在分词 sitting 作定语 → ③ sits 谓语第三人称、sat 谓语过去、sit 谓语原形，都把非谓语当成了谓语 → ④ 选 A。",
          "syllabusId": "en-10"
        },
        {
          "id": "en13b02",
          "topic": "非谓语三步判形式",
          "q": "The report ______ by the research team will be published next month.",
          "options": [
            "writing",
            "written",
            "writes",
            "write"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先找句中已有谓语 will be published，空格不再作谓语 → ② report 与 write 是被动关系，用过去分词 written 作定语 → ③ writing 是主动分词，writes/write 是谓语形式，主被动方向或词性不符 → ④ 选 B。",
          "syllabusId": "en-10"
        },
        {
          "id": "en13b03",
          "topic": "非谓语三步判形式",
          "q": "Please remember ______ the door before leaving the laboratory.",
          "options": [
            "locking",
            "lock",
            "to lock",
            "locked"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① remember 后接非谓语，关门是离开前要做的事 → ② 未发生用 remember to do，即 to lock → ③ locking 表示记得做过，lock/locked 是谓语或过去分词，搭配方向不对 → ④ 选 C。",
          "syllabusId": "en-10"
        },
        {
          "id": "en13b04",
          "topic": "非谓语三步判形式",
          "q": "The students ______ for the evening exam are carrying thick notebooks.",
          "options": [
            "wait",
            "waited",
            "to wait",
            "waiting"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 已有谓语 are carrying，students 与 wait 主动且同时 → ② 现在分词 waiting 作后置定语 → ③ wait 谓语原形、waited 被动或过去、to wait 表将来，都不符同时主动 → ④ 选 D。",
          "syllabusId": "en-10"
        }
      ],
      "improve": [
        {
          "id": "en13i01",
          "topic": "非谓语三步判形式",
          "q": "______ the instruction twice, he finally started the experiment.",
          "options": [
            "Having read",
            "Reading",
            "Read",
            "To read"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 已有谓语 started，he 与 read 主动且先于开始 → ② 主动完成用 Having read → ③ Reading 表同时、Read 过去分词被动、To read 表目的，先后或主被动不符 → ④ 选 A。",
          "syllabusId": "en-10"
        },
        {
          "id": "en13i02",
          "topic": "非谓语三步判形式",
          "q": "The products ______ in this factory are mainly exported to Southeast Asia.",
          "options": [
            "making",
            "made",
            "make",
            "to make"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 已有谓语 are exported，products 与 make 被动 → ② 过去分词 made 作定语 → ③ making 主动分词、make 谓语、to make 主动不定式，主被动方向错 → ④ 选 B。",
          "syllabusId": "en-10"
        },
        {
          "id": "en13i03",
          "topic": "非谓语三步判形式",
          "q": "The nurse warned the visitor ______ the medicine after meals.",
          "options": [
            "not taking",
            "not take",
            "not to take",
            "not taken"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① warn 后接非谓语，吃药是提醒要避免的动作 → ② warn sb. not to do，用 not to take → ③ not taking 动名词、not take 谓语原形、not taken 过去分词，搭配结构不对 → ④ 选 C。",
          "syllabusId": "en-10"
        },
        {
          "id": "en13i04",
          "topic": "非谓语三步判形式",
          "q": "The novel ______ by the young writer won a prize last month.",
          "options": [
            "writing",
            "write",
            "to write",
            "written"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 已有谓语 won，novel 与 write 被动 → ② 过去分词 written 作定语 → ③ writing 主动分词、write 谓语原形、to write 主动不定式，主被动方向错 → ④ 选 D。",
          "syllabusId": "en-10"
        }
      ],
      "challenge": [
        {
          "id": "en13c01",
          "topic": "非谓语三步判形式",
          "q": "Tom met a classmate ______ a map of the campus.",
          "options": [
            "holding",
            "held",
            "holds",
            "hold"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 已有谓语 met，classmate 与 hold 主动且同时 → ② 现在分词 holding 作定语 → ③ held 过去分词被动、holds/hold 谓语形式，主被动或词性不符 → ④ 选 A。",
          "syllabusId": "en-10",
          "passage": "On the way to the exam hall, Tom met a classmate ______ a map of the campus. The booklet ______ last year lists all the reference books on the reading list. He stopped at the notice board ______ the timetable posted by the department. The rules ______ by the teacher require every candidate to leave mobile phones outside.",
          "passageLabel": "Passage · 节点 13"
        },
        {
          "id": "en13c02",
          "topic": "非谓语三步判形式",
          "q": "The booklet ______ last year lists all the reference books on the reading list.",
          "options": [
            "compiling",
            "compiled",
            "compile",
            "to compile"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 已有谓语 lists，先判定空格为非谓语 → ② booklet 与 compile 被动，且有 last year，用过去分词 compiled → ③ compiling 主动分词、compile 谓语原形、to compile 主动不定式，方向都不对 → ④ 选 B。",
          "syllabusId": "en-10",
          "passage": "On the way to the exam hall, Tom met a classmate ______ a map of the campus. The booklet ______ last year lists all the reference books on the reading list. He stopped at the notice board ______ the timetable posted by the department. The rules ______ by the teacher require every candidate to leave mobile phones outside.",
          "passageLabel": "Passage · 节点 13"
        },
        {
          "id": "en13c03",
          "topic": "非谓语三步判形式",
          "q": "He stopped at the notice board ______ the timetable posted by the department.",
          "options": [
            "checking",
            "checked",
            "to check",
            "check"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 已有谓语 stopped，停在公告栏的目的是核对时间表 → ② 目的用不定式 to check → ③ checking 表伴随同时、checked 被动、check 谓语原形，目的关系不对 → ④ 选 C。",
          "syllabusId": "en-10",
          "passage": "On the way to the exam hall, Tom met a classmate ______ a map of the campus. The booklet ______ last year lists all the reference books on the reading list. He stopped at the notice board ______ the timetable posted by the department. The rules ______ by the teacher require every candidate to leave mobile phones outside.",
          "passageLabel": "Passage · 节点 13"
        },
        {
          "id": "en13c04",
          "topic": "非谓语三步判形式",
          "q": "The rules ______ by the teacher require every candidate to leave mobile phones outside.",
          "options": [
            "writing",
            "write",
            "to write",
            "written"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 已有谓语 require，rules 与 write 被动 → ② 过去分词 written 作定语 → ③ writing 主动分词、write 谓语、to write 主动不定式，主被动方向错 → ④ 选 D。",
          "syllabusId": "en-10",
          "passage": "On the way to the exam hall, Tom met a classmate ______ a map of the campus. The booklet ______ last year lists all the reference books on the reading list. He stopped at the notice board ______ the timetable posted by the department. The rules ______ by the teacher require every candidate to leave mobile phones outside.",
          "passageLabel": "Passage · 节点 13"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 14,
    "no": "14",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-10",
    "syllabusName": "非谓语动词",
    "title": "非谓语逻辑主语核对",
    "sub": "句首非谓语的发出者，必须等于主句主语",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-10 非谓语动词与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>句首分词或不定式的发出者，必须和主句主语是同一个人；对不上就是悬垂结构，要换主语或改从句。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>Hearing</em> the fire alarm, the residents left the building at once. → hearing 的发出者就是主句主语 residents，逻辑一致。</li><li><b>反例 ❌</b> <em>Walking</em> down the street, the old shop caught her eye. → walking 的发出者应是 she，主句主语却是 shop，属悬垂，应改为 she caught sight of the old shop。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句首非谓语（doing/done/to do）的动作是谁发出的？</li><li>这个发出者是不是紧跟其后的主句主语？</li><li>两者对不上时，是换主句主语，还是把短语改成状语从句？</li></ol><div class=\"note-box\"><b>常见错因：</b>只看短语意思通顺，不核对主语；被动分词后接的主语其实是动作发出者，造成方向错误。</div><details><summary>想一想</summary><p>To catch the early train, the suitcase was packed at dawn. 这句悬垂在哪？提示：谁要赶火车，就该谁作主语。</p></details><h3>下一步</h3><p>接着学第 15 个节点「改错①：主谓一致与情态后原形」，从挑错角度复查谓语数与情态搭配。</p>",
    "tip": "句首非谓语的发出者，必须等于主句主语。",
    "mini": {
      "id": "en14m",
      "topic": "非谓语逻辑主语核对",
      "q": "Walking along the riverside, ______ noticed a family of ducks on the bank.",
      "options": [
        "the old painter",
        "a gentle breeze",
        "the wooden bench",
        "the evening sky"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① Walking 的发出者必须是能走路的人 → ② 主句主语须与之一致，the old painter 符合 → ③ breeze/bench/sky 都不能发出 walking，属悬垂 → ④ 选 A。",
      "syllabusId": "en-10"
    },
    "levels": {
      "basic": [
        {
          "id": "en14b01",
          "topic": "非谓语逻辑主语核对",
          "q": "Having finished the homework, ______ turned on the cartoon.",
          "options": [
            "the boy",
            "the video",
            "the homework",
            "the chair"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先判断 Having finished 这一动作的发出者必须是人 → ② 主句主语 the boy 与完成作业这一动作逻辑一致 → ③ video、homework、chair 都不能主动完成作业，作主语会造成悬垂结构 → ④ 选 A。",
          "syllabusId": "en-10"
        },
        {
          "id": "en14b02",
          "topic": "非谓语逻辑主语核对",
          "q": "Baked slowly in the oven, ______ smelled sweet enough to wake the whole house.",
          "options": [
            "the kitchen",
            "the apple pie",
            "the recipe",
            "the oven"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① baked 的承受者是被烤的食物 → ② 主语 the apple pie 与 baked 被动一致 → ③ kitchen/recipe/oven 都不是被烘烤的对象，方向错 → ④ 选 B。",
          "syllabusId": "en-10"
        },
        {
          "id": "en14b03",
          "topic": "非谓语逻辑主语核对",
          "q": "To finish the task on time, ______ asked for an extra hand.",
          "options": [
            "the deadline",
            "the paperwork",
            "the intern",
            "the printer"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 要按时完成任务并请求帮忙的是人 → ② 主句主语 the intern 与 To finish 一致 → ③ deadline/paperwork/printer 不能主动 finish 任务，悬垂 → ④ 选 C。",
          "syllabusId": "en-10"
        },
        {
          "id": "en14b04",
          "topic": "非谓语逻辑主语核对",
          "q": "Hearing the bell ring, ______ rushed to the entrance hall.",
          "options": [
            "the bell",
            "the corridor",
            "the backpacks",
            "the students"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先判断 Hearing 这一动作必须由人发出并听到铃声 → ② 主句主语 the students 与听到铃声、冲出大厅的逻辑一致 → ③ bell、corridor、backpacks 既不能听也不能冲，作主语属悬垂 → ④ 选 D。",
          "syllabusId": "en-10"
        }
      ],
      "improve": [
        {
          "id": "en14i01",
          "topic": "非谓语逻辑主语核对",
          "q": "Checked against the original report, ______ contained three small errors.",
          "options": [
            "the translated summary",
            "the check mark",
            "the filing cabinet",
            "the printer"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先判断 Checked 这一动作被施加在文件上 → ② 主句主语 the translated summary 与被核对的对象一致 → ③ check mark、filing cabinet、printer 都不是被核对的具体内容，方向错误 → ④ 选 A。",
          "syllabusId": "en-10"
        },
        {
          "id": "en14i02",
          "topic": "非谓语逻辑主语核对",
          "q": "Looking up from the microscope, ______ saw the hostess wave from the doorway.",
          "options": [
            "the glass slide",
            "the lab researcher",
            "the specimen",
            "the lecture hall"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先判断 Looking up 抬头这一动作必须由人完成 → ② 主句主语 the lab researcher 与从显微镜抬头看人的逻辑一致 → ③ glass slide、specimen、lecture hall 都不能抬头，作主语会悬垂 → ④ 选 B。",
          "syllabusId": "en-10"
        },
        {
          "id": "en14i03",
          "topic": "非谓语逻辑主语核对",
          "q": "To pass the driving test, ______ must practice parallel parking every weekend.",
          "options": [
            "the road",
            "the traffic light",
            "the learner",
            "the test centre"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先判断 To pass 要通过考试并练习停车的是人 → ② 主句主语 the learner 与应考、练习的逻辑一致 → ③ road、traffic light、test centre 都不能主动应考，悬垂 → ④ 选 C。",
          "syllabusId": "en-10"
        },
        {
          "id": "en14i04",
          "topic": "非谓语逻辑主语核对",
          "q": "Built on the old harbor site, ______ now offers a wide view of the bay.",
          "options": [
            "the harbor",
            "the old crane",
            "the wave",
            "the boardwalk"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 被建在旧址上的是建筑物 → ② 主语 the boardwalk 与 Built 被动一致 → ③ harbor 是原址、crane/wave 不是被新建的观景设施，方向错 → ④ 选 D。",
          "syllabusId": "en-10"
        }
      ],
      "challenge": [
        {
          "id": "en14c01",
          "topic": "非谓语逻辑主语核对",
          "q": "Finishing the first paragraph early, ____1____ wrote a short note for the next session.",
          "options": [
            "the learner",
            "the exercise",
            "the notebook",
            "the morning"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先判断 Finishing 写完段落并写便条的发出者是人 → ② 主句主语 the learner 与完成段落、写便条的逻辑一致 → ③ exercise、notebook、morning 都不能主动完成段落，作主语悬垂 → ④ 选 A。",
          "syllabusId": "en-10",
          "passage": "A group of language learners worked through a set of rewriting exercises on Tuesday morning. Finishing the first paragraph early, ____1____ wrote a short note for the next session. Prepared with clear instructions, ____2____ felt confident before the drill. To record the pronunciation accurately, ____3____ chose a quiet corner near the window. Built from the students' own notes, ____4____ became a handy review sheet for the whole class.",
          "passageLabel": "Passage · 节点 14"
        },
        {
          "id": "en14c02",
          "topic": "非谓语逻辑主语核对",
          "q": "Prepared with clear instructions, ____2____ felt confident before the drill.",
          "options": [
            "the instruction",
            "the volunteer",
            "the timetable",
            "the pencil"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先判断 Prepared 被备好指引并感到有信心的是人 → ② 主句主语 the volunteer 与获得指引、感到自信的逻辑一致 → ③ instruction、timetable、pencil 都不能感到自信，悬垂 → ④ 选 B。",
          "syllabusId": "en-10",
          "passage": "A group of language learners worked through a set of rewriting exercises on Tuesday morning. Finishing the first paragraph early, ____1____ wrote a short note for the next session. Prepared with clear instructions, ____2____ felt confident before the drill. To record the pronunciation accurately, ____3____ chose a quiet corner near the window. Built from the students' own notes, ____4____ became a handy review sheet for the whole class.",
          "passageLabel": "Passage · 节点 14"
        },
        {
          "id": "en14c03",
          "topic": "非谓语逻辑主语核对",
          "q": "To record the pronunciation accurately, ____3____ chose a quiet corner near the window.",
          "options": [
            "the recording",
            "the window",
            "the learner",
            "the notebook"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先判断 To record 为录音而选角落的是人 → ② 主句主语 the learner 与录音、选安静角落的逻辑一致 → ③ recording、window、notebook 都不能主动录音选位，悬垂 → ④ 选 C。",
          "syllabusId": "en-10",
          "passage": "A group of language learners worked through a set of rewriting exercises on Tuesday morning. Finishing the first paragraph early, ____1____ wrote a short note for the next session. Prepared with clear instructions, ____2____ felt confident before the drill. To record the pronunciation accurately, ____3____ chose a quiet corner near the window. Built from the students' own notes, ____4____ became a handy review sheet for the whole class.",
          "passageLabel": "Passage · 节点 14"
        },
        {
          "id": "en14c04",
          "topic": "非谓语逻辑主语核对",
          "q": "Built from the students' own notes, ____4____ became a handy review sheet for the whole class.",
          "options": [
            "the classmate",
            "the students",
            "the notes",
            "the review sheet"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 由笔记编成并成为复习单的是材料成品 → ② 主语 the review sheet 与 Built 被动一致 → ③ classmate/students 是人、notes 是原材料，方向错 → ④ 选 D。",
          "syllabusId": "en-10",
          "passage": "A group of language learners worked through a set of rewriting exercises on Tuesday morning. Finishing the first paragraph early, ____1____ wrote a short note for the next session. Prepared with clear instructions, ____2____ felt confident before the drill. To record the pronunciation accurately, ____3____ chose a quiet corner near the window. Built from the students' own notes, ____4____ became a handy review sheet for the whole class.",
          "passageLabel": "Passage · 节点 14"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 15,
    "no": "15",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-22",
    "syllabusName": "常见语法错误",
    "title": "改错①：主谓一致与情态后原形",
    "sub": "情态后原形，each/every/everyone 谓语用单数",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-22 常见语法错误与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>挑错时先保证简单句只有一个谓语；情态动词后必须接动词原形；each/every/everyone 类主语谓语用单数。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>Each</em> participant <em>receives</em> a handout before the lecture. → each 作主语视为单数，谓语加 -s；情态 can/must 后接原形。</li><li><b>反例 ❌</b> Everybody <em>have</em> to sign the form, and you must <em>finishing</em> it before noon. → everybody 是单数应用 has；must 后应接原形 finish。</li></ul><h3>判据（做完自问三句）</h3><ol><li>简单句里是不是只留了一个谓语动词，没有两个动词并排？</li><li>情态动词（can/must/should/have to）后面是不是动词原形？</li><li>主语是 each/every/everyone/everybody/nobody/one of 这类单数概念吗？谓语是否一致用单数？</li></ol><div class=\"note-box\"><b>常见错因：</b>被复数插入语迷惑，或把 everybody 当成复数；情态后误加 -s、-ing 或 to。</div><details><summary>想一想</summary><p>One of the reports ______ (need) to be checked again. 谓语用单数还是复数？提示：真正主语是 one。</p></details><h3>下一步</h3><p>接着学第 16 个节点「改错②：连词不并用与平行结构」，再查连词成对与并列成分形式一致。</p>",
    "tip": "情态后接原形，each/every/everyone 谓语用单数。",
    "mini": {
      "id": "en15m",
      "topic": "改错①：主谓一致与情态后原形",
      "q": "Each of the workshop participants ______ a copy of the handout before the talk.",
      "options": [
        "receive",
        "receives",
        "are receiving",
        "receiving"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① Each of 作主语视为单数概念 → ② 谓语用单数 receives → ③ receive 复数谓语、are receiving 复数进行、receiving 非谓语，数与谓语都不符 → ④ 选 B。",
      "syllabusId": "en-22"
    },
    "levels": {
      "basic": [
        {
          "id": "en15b01",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Nobody in the meeting room ______ where the spare key was kept.",
          "options": [
            "knows",
            "know",
            "are knowing",
            "knowing"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① nobody 是单数不定代词 → ② 谓语单数 knows → ③ know 复数谓语、are knowing 复数进行且 know 不用进行、knowing 非谓语，均不符 → ④ 选 A。",
          "syllabusId": "en-22"
        },
        {
          "id": "en15b02",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "You ______ wear a seat belt during the whole drive.",
          "options": [
            "must to",
            "must",
            "musting",
            "musts"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 情态动词 must 后接动词原形 → ② 原形 wear 直接跟在 must 后，选 must → ③ must to 多不定式符号、musting 动名词、musts 加 -s，情态搭配都错 → ④ 选 B。",
          "syllabusId": "en-22"
        },
        {
          "id": "en15b03",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Every student in the tutorial group ______ to hand in the draft on Friday.",
          "options": [
            "need",
            "are needing",
            "needs",
            "needing"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先圈出主语 Every student，属于单数概念 → ② 谓语要与单数主语一致，用第三人称单数 needs → ③ need 是复数谓语，are needing 复数进行，needing 是非谓语，主谓都不一致 → ④ 选 C。",
          "syllabusId": "en-22"
        },
        {
          "id": "en15b04",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Everyone on the ferry ______ asked to stay inside when the wind picked up.",
          "options": [
            "were",
            "are",
            "have been",
            "was"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① everyone 是单数不定代词 → ② 过去语境单数被动 was asked → ③ were/are/have been 都是复数形式，与单数主语不一致 → ④ 选 D。",
          "syllabusId": "en-22"
        }
      ],
      "improve": [
        {
          "id": "en15i01",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Each ticket holder ______ allowed to bring one small bag into the hall.",
          "options": [
            "is",
            "are",
            "were",
            "have been"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先圈出主语 Each ticket holder，each 限定下视为单数 → ② 单数主语搭配单数被动 is allowed → ③ are、were、have been 都是复数形式，与单数主语不一致 → ④ 选 A。",
          "syllabusId": "en-22"
        },
        {
          "id": "en15i02",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "The new library rules ______ posted on the main notice board yesterday.",
          "options": [
            "was",
            "were",
            "is",
            "has been"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先找到真正主语 rules，是可数名词复数 → ② 昨天语境用复数被动 were posted → ③ was、is、has been 都是单数形式，与复数主语不一致 → ④ 选 B。",
          "syllabusId": "en-22"
        },
        {
          "id": "en15i03",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Passengers ______ show the boarding pass before entering the gate.",
          "options": [
            "must to",
            "must showing",
            "must",
            "must shows"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先看情态动词 must，其后必须接动词原形 → ② 原形 show 直接跟在 must 后，搭配 must → ③ must to 多了不定式符号，must showing 是动名词，must shows 加了 -s，情态搭配都错 → ④ 选 C。",
          "syllabusId": "en-22"
        },
        {
          "id": "en15i04",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "One of the classic novels on the list ______ been adapted into a film twice.",
          "options": [
            "have",
            "are",
            "were",
            "has"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先找真正主语是 one，为单数概念，不受后面 of 短语影响 → ② 单数完成用 has been adapted → ③ have、are、were 都是复数形式，与单数主语不一致 → ④ 选 D。",
          "syllabusId": "en-22"
        }
      ],
      "challenge": [
        {
          "id": "en15c01",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Every volunteer ______ given a colored armband at the gate.",
          "options": [
            "was",
            "were",
            "are",
            "have been"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先圈出主语 Every volunteer，every 限定下是单数概念 → ② 过去语境用单数被动 was given → ③ were、are、have been 都是复数，与单数主语主谓不一致 → ④ 选 A。",
          "syllabusId": "en-22",
          "passage": "A volunteer handbook was reviewed before the community fair. Every volunteer ______ given a colored armband at the gate. Nobody ______ allowed to leave the post before the shift ended. Each booth ______ keep a first-aid kit on the shelf. Two of the organizers ______ checking the stalls when the rain started.",
          "passageLabel": "Passage · 节点 15"
        },
        {
          "id": "en15c02",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Nobody ______ allowed to leave the post before the shift ended.",
          "options": [
            "were",
            "was",
            "are",
            "have been"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先看主语 nobody，是单数不定代词 → ② 过去语境用单数被动 was allowed → ③ were、are、have been 都是复数形式，数与主谓都不符 → ④ 选 B。",
          "syllabusId": "en-22",
          "passage": "A volunteer handbook was reviewed before the community fair. Every volunteer ______ given a colored armband at the gate. Nobody ______ allowed to leave the post before the shift ended. Each booth ______ keep a first-aid kit on the shelf. Two of the organizers ______ checking the stalls when the rain started.",
          "passageLabel": "Passage · 节点 15"
        },
        {
          "id": "en15c03",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Each booth ______ keep a first-aid kit on the shelf.",
          "options": [
            "must to",
            "musts",
            "must",
            "must keeping"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先看情态动词，情态后必须接动词原形 → ② 原形 keep 前面搭配 must → ③ must to 多了 to，musts 误加 -s，must keeping 是动名词，情态搭配都错 → ④ 选 C。",
          "syllabusId": "en-22",
          "passage": "A volunteer handbook was reviewed before the community fair. Every volunteer ______ given a colored armband at the gate. Nobody ______ allowed to leave the post before the shift ended. Each booth ______ keep a first-aid kit on the shelf. Two of the organizers ______ checking the stalls when the rain started.",
          "passageLabel": "Passage · 节点 15"
        },
        {
          "id": "en15c04",
          "topic": "改错①：主谓一致与情态后原形",
          "q": "Two of the organizers ______ checking the stalls when the rain started.",
          "options": [
            "was",
            "is",
            "has been",
            "were"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先找主语 Two of the organizers，是明确的复数 → ② 过去进行语境用复数 were checking → ③ was、is、has been 都是单数形式，与复数主语不一致 → ④ 选 D。",
          "syllabusId": "en-22",
          "passage": "A volunteer handbook was reviewed before the community fair. Every volunteer ______ given a colored armband at the gate. Nobody ______ allowed to leave the post before the shift ended. Each booth ______ keep a first-aid kit on the shelf. Two of the organizers ______ checking the stalls when the rain started.",
          "passageLabel": "Passage · 节点 15"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 16,
    "no": "16",
    "moduleId": 2,
    "moduleNo": "02",
    "moduleTitle": "语法基石：时态、语态与非谓语",
    "syllabusId": "en-22",
    "syllabusName": "常见语法错误",
    "title": "改错②：连词不并用与平行结构",
    "sub": "成对连词砍一边，并列项形式对齐",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-22 常见语法错误与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到 although/but、because/so 先砍一边；and/or 连接的并列项前后形式对齐，保持平行一致。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>Although it was cold, Lily kept running in the park.</em> although 引导从句，主句不再加 but；<em>The workshop teaches students to design posters and to write slogans.</em> 两个 to do 形式一致。</li><li><b>反例 ❌</b> <em>Although the lecture was long, but the audience stayed till the end.</em> although 与 but 同现，应删去 but；<em>He enjoys swimming and to read novels.</em> and 前后一边 doing 一边 to do，应改为 reading。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句中是否同时出现 although/though 与 but？</li><li>是否同时出现 because 与 so？</li><li>and/or 连接的动词、名词、形容词形式是否一致？</li></ol><div class=\"note-box\"><b>常见错因：</b>受汉语「虽然……但是……」「因为……所以……」影响，把成对连词逐字译出；并列结构一边 doing、一边 to do，平行关系被破坏。</div><details><summary>想一想</summary><p><em>Because the bus was late, so Tom missed the opening ceremony.</em> 这句要删去哪个词？提示：因果连词一对只能留一个。</p></details><h3>下一步</h3><p>接着学第 17 个节点「定语从句①：关系代词定成分」，进入模块 03 的从句关系词判断。</p>",
    "tip": "记住这一句：although 不配 but，because 不配 so，并列前后同形式。",
    "mini": {
      "id": "en16m",
      "topic": "改错②：连词不并用与平行结构",
      "q": "______ the hiking trail was muddy after the rain, the scouts still reached the campsite before dark.",
      "options": [
        "Although",
        "But",
        "Because",
        "So"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先读句意：小路泥泞，童子军仍按时到达营地，前后是让步转折；② 句首需要从属连词引导让步从句；③ but 是并列连词不能置于句首引导从句，because、so 表因果与句意不符；④ 选 Although（A）。",
      "syllabusId": "en-22"
    },
    "levels": {
      "basic": [
        {
          "id": "en16b01",
          "topic": "改错②：连词不并用与平行结构",
          "q": "The debate was canceled ______ the main speaker caught a cold.",
          "options": [
            "because",
            "but",
            "although",
            "so"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先读句意：辩论取消与主讲人感冒是因果关系；② 空格在两个分句之间，需要引导原因状语从句的连词；③ but 表转折、although 表让步，so 是并列连词且不能与 because 同现，三者逻辑都不符；④ 选 because（A）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16b02",
          "topic": "改错②：连词不并用与平行结构",
          "q": "______ the film tickets were sold out, we chose to visit the city museum instead.",
          "options": [
            "So",
            "Although",
            "Because",
            "But"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 句意：票已售完，我们改去市博物馆，前后是让步转折；② 句首需要从属连词引导让步从句；③ so 表结果、because 表原因，均与让步逻辑不符，but 是并列连词不能置于句首引导从句；④ 选 Although（B）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16b03",
          "topic": "改错②：连词不并用与平行结构",
          "q": "On the weekend Tom plans to tidy his dorm and ______ his resume.",
          "options": [
            "review",
            "reviewing",
            "to review",
            "reviewed"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先找并列标记 and，两侧应形式一致；② 前一项 to tidy 是不定式，后一项也应保留不定式；③ review 是原形、reviewing 是动名词、reviewed 是过去式，都与 to tidy 不平行；④ 选 to review（C）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16b04",
          "topic": "改错②：连词不并用与平行结构",
          "q": "The club encourages members to share ideas and ______ each other's work politely.",
          "options": [
            "criticize",
            "criticizing",
            "to criticize",
            "criticized"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 抓并列结构 to share … and …；② 两个不定式由 and 连接，形式应保持一致；③ criticize 原形、criticizing 动名词、criticized 过去式都不与 to share 平行；④ 选 to criticize（D）。",
          "syllabusId": "en-22"
        }
      ],
      "improve": [
        {
          "id": "en16i01",
          "topic": "改错②：连词不并用与平行结构",
          "q": "The library stays open on weekends ______ most of its regular readers have exams in January.",
          "options": [
            "but",
            "so",
            "though",
            "because"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 读句意：周末照常开放，尽管常客一月多有考试，属让步关系；② 空格处需要让步从属连词；③ but 是并列连词、so 表结果、because 表原因，均不契合让步；④ 选 though（C）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16i02",
          "topic": "改错②：连词不并用与平行结构",
          "q": "______ the experimental report was missing several charts, the tutor asked the student to revise it.",
          "options": [
            "Because",
            "So",
            "Although",
            "But"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前后两句是因果：缺图表，导师要求修改；② 句首需要原因连词；③ so 表结果不能引导从句，although、but 表转折，逻辑方向相反；④ 选 Because（A）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16i03",
          "topic": "改错②：连词不并用与平行结构",
          "q": "The training session helped staff in solving complaints and ______ new product information.",
          "options": [
            "memorize",
            "memorizing",
            "memorized",
            "to memorize"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 并列标记 and 前是 in solving；② 介词 in 后两侧都应接动名词，构成平行结构；③ memorize 原形、memorized 过去式、to memorize 不定式都不能与 solving 并列；④ 选 memorizing（B）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16i04",
          "topic": "改错②：连词不并用与平行结构",
          "q": "The brochure lists opening hours, ticket prices, and ______ for first-time visitors.",
          "options": [
            "how visitors reach the site",
            "reaching the site",
            "the route's arriving",
            "directions to the site"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先看并列三项：营业时间、票价、空格，都应是名词性信息；② 前两项是名词短语，空格也须是名词短语；③ how visitors reach the site 是从句、reaching the site 是动名词、the route's arriving 搭配生硬，均不平行；④ 选 directions to the site（D）。",
          "syllabusId": "en-22"
        }
      ],
      "challenge": [
        {
          "id": "en16c01",
          "topic": "改错②：连词不并用与平行结构",
          "q": "Which sentence is grammatically correct?",
          "options": [
            "Although the route was steep, but the tour group reached the summit before noon.",
            "Because the battery was dead, so the camera could not record the wedding.",
            "The coach told the players to warm up and to review the match rules before kick-off.",
            "The volunteer's job is greeting guests and record their feedback forms."
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 逐句查连词并用与平行结构；② A 中 although 与 but 同现，B 中 because 与 so 同现，均违反不并用规则；③ D 中 greeting 与 record 形式不平行；④ C 中 to warm up 与 to review 平行一致，选 C。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16c02",
          "topic": "改错②：连词不并用与平行结构",
          "q": "In the sentence \"Although the dormitory rules allow visitors after 8 p.m., but residents must sign the guest book\", which word should be removed?",
          "options": [
            "but",
            "Although",
            "after",
            "residents"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先找让步从句的引导词 Although；② 主句前又出现并列连词 but，属 although/but 并用；③ after 是时间介词、residents 是主句主语，都不是错误词；④ 应删去 but（A）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16c03",
          "topic": "改错②：连词不并用与平行结构",
          "q": "The online course requires learners to watch lectures, take notes, and ______ one short essay per week.",
          "options": [
            "submitting",
            "submit",
            "to submit",
            "submitted"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 三个并列不定式由逗号和 and 连接：to watch, take, and …；② 同一 to 后并列动词用原形；③ submitting 动名词、to submit 重复不定式、submitted 过去式都不与 take 平行；④ 选 submit（B）。",
          "syllabusId": "en-22"
        },
        {
          "id": "en16c04",
          "topic": "改错②：连词不并用与平行结构",
          "q": "______ the neighborhood café raised its prices last month, many regular customers switched to the bakery across the street.",
          "options": [
            "Although",
            "But",
            "So",
            "Because"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 句意：咖啡馆涨价，常客转去对街面包店，前后为因果；② 句首需要原因从属连词；③ although、but 表转折，so 是并列连词表结果，均不引导原因从句；④ 选 Because（D）。",
          "syllabusId": "en-22"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 17,
    "no": "17",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-11",
    "syllabusName": "定语从句",
    "title": "定语从句①：关系代词定成分",
    "sub": "先行词放回从句，缺主宾用代词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-11 定语从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>把先行词放回从句，缺主语或宾语就用关系代词：指人用 who/that，指物用 which/that。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>The librarian who helped me find the engineering books is standing by the desk.</em> librarian 放回从句作主语，指人用 who；<em>The workshop which the teacher organized last Friday focused on interview skills.</em> workshop 作 organized 的宾语，指物用 which。</li><li><b>反例 ❌</b> <em>The student which won the scholarship comes from the IT class.</em> 先行词指人却用 which，应改为 who/that；从句动词及物且宾语未出现，不能省略代词。</li></ul><h3>判据（做完自问三句）</h3><ol><li>先行词是人还是物？</li><li>放回从句后缺主语还是宾语？</li><li>从句动词是否及物、宾语是否已经出现？</li></ol><div class=\"note-box\"><b>常见错因：</b>只看先行词远近、不分析从句成分；指人误用 which；把已经出现的宾语再当空缺填代词。</div><details><summary>想一想</summary><p><em>The cake ______ my grandmother baked for the birthday party was eaten in ten minutes.</em> 空里用 who 还是 which？提示：先看先行词指人还是指物。</p></details><h3>下一步</h3><p>接着学第 18 个节点「定语从句②：whose / 介词+which / 非限制性」，处理所属关系、介词提前与逗号从句。</p>",
    "tip": "记住这一句：先还原从句，缺主宾再选代词，指人 who、指物 which。",
    "mini": {
      "id": "en17m",
      "topic": "定语从句①：关系代词定成分",
      "q": "The software engineer ______ repaired the campus computer system works in the IT office.",
      "options": [
        "which",
        "who",
        "whose",
        "whom"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先定位先行词 the software engineer，意思是软件工程师，指人；② 把先行词放回从句 ______ repaired the system，从句缺主语；③ which 只能指物，whose 表示所属关系，whom 只能作宾语，三者都不符合；④ 综合比较后选 who（B）。",
      "syllabusId": "en-11"
    },
    "levels": {
      "basic": [
        {
          "id": "en17b01",
          "topic": "定语从句①：关系代词定成分",
          "q": "The poster ______ the design team finished yesterday advertises the autumn book sale.",
          "options": [
            "who",
            "which",
            "whose",
            "what"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 the poster 指物；② 放回从句作 finished 的宾语，缺宾语代词；③ who 指人、whose 表所属、what 不引导定语从句；④ 选 which（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17b02",
          "topic": "定语从句①：关系代词定成分",
          "q": "The guest speaker ______ gave the keynote lecture majored in public policy at college.",
          "options": [
            "which",
            "whom",
            "who",
            "whose"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 the guest speaker 指人；② 从句缺主语，gave 的动作由先行词发出；③ which 指物、whom 只能作宾语、whose 表所属；④ 选 who（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17b03",
          "topic": "定语从句①：关系代词定成分",
          "q": "The notebook ______ Lina left on the reading desk belongs to the poetry club.",
          "options": [
            "which",
            "who",
            "whom",
            "whose"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 the notebook 指物；② 放回从句作 left 的宾语，缺宾语；③ who、whom 指人，whose 表所属，都不能指物作宾语；④ 选 which（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17b04",
          "topic": "定语从句①：关系代词定成分",
          "q": "The old fisherman ______ the tourists met at the pier told stories about the coastal storms.",
          "options": [
            "who",
            "which",
            "whose",
            "whom"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 the old fisherman 指人；② 从句谓语 met 已带主语 the tourists，缺宾语；③ who 作主语、which 指物、whose 表所属，都不符宾语位置；④ 选 whom（D）。",
          "syllabusId": "en-11"
        }
      ],
      "improve": [
        {
          "id": "en17i01",
          "topic": "定语从句①：关系代词定成分",
          "q": "The research paper ______ our professor wrote last semester compares online learning habits of two grade levels.",
          "options": [
            "who",
            "which",
            "whom",
            "whose"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 the research paper 是研究论文，指物；② 从句 wrote 后面缺宾语，把论文放回即 wrote the paper；③ who、whom 只能指人，whose 表示所属，都不能指物作宾语；④ 选 which（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17i02",
          "topic": "定语从句①：关系代词定成分",
          "q": "The elderly neighbor ______ waters the community garden every morning keeps a small notebook of plant names.",
          "options": [
            "who",
            "which",
            "whom",
            "whose"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 the elderly neighbor 指人；② 从句缺主语，waters 浇水这个动作由邻居发出；③ which 指物，whom 只能作宾语，whose 表所属，均不符；④ 选 who（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17i03",
          "topic": "定语从句①：关系代词定成分",
          "q": "The handwritten invitation ______ the bride sent to every relative arrived in a red envelope.",
          "options": [
            "who",
            "whom",
            "which",
            "whose"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 the handwritten invitation 是手写邀请函，指物；② 从句 sent 后面缺宾语；③ who、whom 只能指人，whose 表所属，不能指物；④ 选 which（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17i04",
          "topic": "定语从句①：关系代词定成分",
          "q": "The international student ______ the tutor interviewed last week has chosen a major in data science.",
          "options": [
            "which",
            "who",
            "whose",
            "whom"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 the international student 指人；② 从句 interviewed 已有主语 the tutor，空格处缺宾语；③ which 指物，who 作主语，whose 表所属，均不符；④ 选 whom（D）。",
          "syllabusId": "en-11"
        }
      ],
      "challenge": [
        {
          "id": "en17c01",
          "topic": "定语从句①：关系代词定成分",
          "q": "Every applicant ______ passed the online screening will receive an email inviting them to the group interview.",
          "options": [
            "which",
            "who",
            "whose",
            "whom"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词 every applicant 指人；② 从句缺主语，passed 的动作由申请人发出；③ which 指物、whose 表所属、whom 只作宾语；④ 选 who（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17c02",
          "topic": "定语从句①：关系代词定成分",
          "q": "The vintage radio set ______ the repairman collected from the old flat now plays folk songs on weekends.",
          "options": [
            "who",
            "whom",
            "which",
            "whose"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词 the vintage radio set 是老式收音机，指物；② 从句 collected 后面缺宾语；③ who、whom 指人，whose 表所属，都不能指物；④ 选 which（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17c03",
          "topic": "定语从句①：关系代词定成分",
          "q": "The young pianist ______ the critics praised after the concert has been invited to tour the northern cities.",
          "options": [
            "whom",
            "who",
            "which",
            "whose"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词 the young pianist 指人；② 从句 praised 已有主语 the critics，空格处缺宾语；③ who 作主语，which 指物，whose 表所属，均不符；④ 选 whom（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en17c04",
          "topic": "定语从句①：关系代词定成分",
          "q": "The training manual ______ the safety officer prepared for the new guards lists emergency exits and contact numbers.",
          "options": [
            "who",
            "whose",
            "whom",
            "which"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词 the training manual 是培训手册，指物；② 从句 prepared 后面缺宾语；③ who、whom 指人，whose 表所属，都不能指物；④ 选 which（D）。",
          "syllabusId": "en-11"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 18,
    "no": "18",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-11",
    "syllabusName": "定语从句",
    "title": "定语从句②：whose / 介词+which / 非限制性",
    "sub": "所属用 whose，介词提前用 which/whom",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-11 定语从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先行词与从句名词是「谁的」关系用 whose；介词提前到关系词前只用 which/whom；逗号隔开的非限制性从句不能用 that。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>The reporter whose notebook was left in the press room is calling his editor.</em> whose 表所属；<em>This is the lecture hall in which the orientation speech was held.</em> 介词 in 后接 which；<em>The new library, which opened last semester, has a rooftop reading area.</em> 非限制性从句用 which。</li><li><b>反例 ❌</b> <em>The girl, that answered the phone, works at the help desk.</em> 逗号后是非限制性从句，不能用 that，改 who；<em>The house in that we rented stands near the station.</em> 介词后不能用 that，改 which。</li></ul><h3>判据（做完自问三句）</h3><ol><li>从句名词与先行词是否构成所属关系？</li><li>介词是否提前到关系词前面？</li><li>从句是否由逗号隔开、补充说明整句？</li></ol><div class=\"note-box\"><b>常见错因：</b>所属关系漏看，仍填 who/which；介词后误用 that；把非限制性从句当限制性填 that。</div><details><summary>想一想</summary><p><em>The café ______ owner used to be a chef draws customers with homemade cookies.</em> 空里填什么？提示：café 与 owner 是「谁的」关系。</p></details><h3>下一步</h3><p>接着学第 19 个节点「定语从句③：只用 that 与关系副词」，判断最高级后与状语位置的关系词。</p>",
    "tip": "记住这一句：谁的用 whose，介词后用 which/whom，逗号后不用 that。",
    "mini": {
      "id": "en18m",
      "topic": "定语从句②：whose / 介词+which / 非限制性",
      "q": "The craftsman ______ wooden bowls are sold at the fair learned the trade from his grandfather.",
      "options": [
        "who",
        "whose",
        "which",
        "whom"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先行词 the craftsman 与从句 wooden bowls 是所属关系；② 需要表「谁的」的关系词；③ who、whom 作主宾，which 指物，都不表所属；④ 选 whose（B）。",
      "syllabusId": "en-11"
    },
    "levels": {
      "basic": [
        {
          "id": "en18b01",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The small village, in ______ the hikers spent the night, lies at the foot of the green mountain.",
          "options": [
            "which",
            "that",
            "whose",
            "who"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 介词 in 已提前到关系词前；② 介词后只能用 which（物）/whom（人），不能用 that；③ whose 表所属、who 指人，均不符；④ 选 which（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18b02",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "That novelist, ______ latest novel won the city book prize, teaches a weekly writing workshop.",
          "options": [
            "who",
            "which",
            "whose",
            "whom"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 novelist 与 latest novel 是「谁的小说」所属关系；② 需要表示所属的关系词；③ who、whom 作主宾，which 指物，都不表所属；④ 选 whose（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18b03",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The company, ______ moved to the new tower last spring, offers free language courses to staff.",
          "options": [
            "that",
            "which",
            "who",
            "whose"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 从句由逗号隔开，是非限制性补充说明；② 非限制性从句指物不能用 that；③ who 指人、whose 表所属；④ 选 which（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18b04",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The elderly gentleman for ______ the volunteers bought groceries lives on the third floor.",
          "options": [
            "who",
            "which",
            "whose",
            "whom"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 介词 for 提前，先行词指人；② 介词后指人只能用 whom；③ who 不能用于介词后，which 指物，whose 表所属；④ 选 whom（D）。",
          "syllabusId": "en-11"
        }
      ],
      "improve": [
        {
          "id": "en18i01",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The language learner, ______ pronunciation the tutor praised in the last class, now reads aloud every morning.",
          "options": [
            "who",
            "whose",
            "which",
            "whom"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 learner 与 pronunciation 构成所属关系；② 从句 praised 的宾语是 pronunciation，不再缺主宾；③ who、whom 作主宾，which 指物，均不符；④ 选 whose（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18i02",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The research lab, in ______ the battery experiment has been carried out, keeps its doors locked after 6 p.m.",
          "options": [
            "that",
            "who",
            "which",
            "whose"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 介词 in 已经提前，先行词 the research lab 指物；② 介词后只能用 which，不能用 that；③ who 指人，whose 表所属，均不符；④ 选 which（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18i03",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The journalist interviewed the local chef, ______ restaurant has been recommended in three travel guides.",
          "options": [
            "who",
            "which",
            "whom",
            "whose"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先判断先行词 chef 与从句 restaurant 之间是「谁的餐厅」所属关系；② 因此需要表示所属的关系词；③ who、whom 在从句中作主宾，which 只能指物，三者都不表所属；④ 综合比较选 whose（D）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18i04",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The coastal town, ______ the ferry reaches in forty minutes, attracts many weekend visitors in summer.",
          "options": [
            "which",
            "that",
            "who",
            "whose"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 逗号隔开为非限制性从句，先行词 the coastal town 指物；② 非限制性不能用 that；③ who 指人、whose 表所属；④ 选 which（A）。",
          "syllabusId": "en-11"
        }
      ],
      "challenge": [
        {
          "id": "en18c01",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The retired engineer, ______ notes on bridge design filled three thick folders, now volunteers at the community museum.",
          "options": [
            "who",
            "which",
            "whose",
            "whom"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词 engineer 与 notes 是所属关系；② 从句 filled 的主语是 notes，不缺主宾；③ who、whom 作主宾，which 指物，均不符；④ 选 whose（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18c02",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The conference hall, ______ the annual environmental forum was held last spring, seats about two hundred delegates.",
          "options": [
            "that",
            "in which",
            "who",
            "whose"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句是逗号隔开的非限制性结构，先行词指地点；② 介词 in 提前后只能用 which；③ that 不能用于非限制性和介词后，who 指人，whose 表所属；④ 选 in which（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18c03",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The young baker, for ______ the regular customers often leave thank-you notes, opens the shop at six each morning.",
          "options": [
            "whom",
            "who",
            "which",
            "whose"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 介词 for 提前，先行词 baker 指人；② 介词后指人只能用 whom；③ who 不能置于介词后，which 指物，whose 表所属；④ 选 whom（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en18c04",
          "topic": "定语从句②：whose / 介词+which / 非限制性",
          "q": "The old riverside warehouse, ______ has been converted into an art center, hosts free weekend exhibitions.",
          "options": [
            "who",
            "that",
            "whose",
            "which"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 逗号隔开为非限制性从句，先行词 warehouse 指物；② 非限制性不用 that；③ who 指人，whose 表所属；④ 选 which（D）。",
          "syllabusId": "en-11"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 19,
    "no": "19",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-11",
    "syllabusName": "定语从句",
    "title": "定语从句③：只用 that 与关系副词",
    "sub": "最高级后只用 that，完整从句用副词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-11 定语从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先行词被最高级、序数词、all/only/the first 修饰时只用 that；从句主谓宾完整、先行词作时间/地点/原因状语时用 when/where/why。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>This is the most useful dictionary that I have borrowed from the college library.</em> 最高级后用 that；<em>The café where we prepared for the final exam closes at ten.</em> 从句完整，where 作地点状语。</li><li><b>反例 ❌</b> <em>This is the best film which I have watched this year.</em> 最高级后应用 that；<em>The library where we visited last week is on the campus map.</em> visited 缺宾语，应用 that/which，不能用 where。</li></ul><h3>判据（做完自问三句）</h3><ol><li>先行词是否被最高级、序数词、all/only/the first 限定？</li><li>从句主谓宾是否完整？</li><li>先行词在从句里作状语还是主/宾语？</li></ol><div class=\"note-box\"><b>常见错因：</b>见地点名词就填 where，不检查从句缺不缺宾语；最高级、only 后仍用 which。</div><details><summary>想一想</summary><p><em>The first e-mail ______ the admissions office sent to applicants arrived on a Monday.</em> 关系词该用什么？提示：first 修饰先行词，且从句缺宾语。</p></details><h3>下一步</h3><p>接着学第 20 个节点「名词性从句①：that 与 whether/if」，转向主宾表同位语从句的引导词选择。</p>",
    "tip": "记住这一句：最高级序数词 only 后用 that，从句完整才用 when/where/why。",
    "mini": {
      "id": "en19m",
      "topic": "定语从句③：只用 that 与关系副词",
      "q": "The most unforgettable interview ______ Lina attended was held in the old downtown office.",
      "options": [
        "who",
        "which",
        "that",
        "where"
      ],
      "answer": 2,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先行词被最高级 most unforgettable 修饰；② 此类先行词后只用 that；③ who 指人、which 不用于最高级后、where 是关系副词；④ 选 that（C）。",
      "syllabusId": "en-11"
    },
    "levels": {
      "basic": [
        {
          "id": "en19b01",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "This is the only bookstore ______ sells the collected essays of that local writer.",
          "options": [
            "that",
            "which",
            "who",
            "where"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先看先行词前面的限定词 only；② 规则上 only 之后的限制性定语从句只能用 that；③ who 只能指人，which 不能用在 only 后，where 是地点关系副词；④ 选 that（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19b02",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The small town ______ my parents spent their childhood has a weekly open-air market.",
          "options": [
            "which",
            "that",
            "where",
            "when"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先把从句 my parents spent their childhood 单独抄出，确认主谓宾完整；② 先行词 town 在从句里作地点状语，因此用 where；③ which、that 必须在从句作主宾，when 只表时间；④ 选 where（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19b03",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "All the reports ______ the research team submitted yesterday are stored in the shared folder.",
          "options": [
            "who",
            "that",
            "where",
            "when"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 all the reports 被不定代词 all 限定；② 从句 submitted 后面缺宾语，all 之后只用 that；③ who 只能指人，where、when 都是关系副词，不能作宾语；④ 选 that（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19b04",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The afternoon ______ the scholarship results were announced felt quiet in the student lounge.",
          "options": [
            "which",
            "that",
            "where",
            "when"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 从句 the results were announced 结构完整，不缺主宾；② 先行词 the afternoon 在从句里作时间状语，因此用 when；③ which、that 必须作主宾，where 只表地点；④ 选 when（D）。",
          "syllabusId": "en-11"
        }
      ],
      "improve": [
        {
          "id": "en19i01",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The second workshop ______ the career center organized this term focused on writing personal statements.",
          "options": [
            "which",
            "who",
            "that",
            "where"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词被序数词 second 修饰；② 序数词后只用 that；③ who 指人，which 不用于序数词后，where 是副词；④ 选 that（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19i02",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The courtyard ______ the book club holds its summer readings is shaded by two old maple trees.",
          "options": [
            "which",
            "that",
            "when",
            "where"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句 the book club holds its summer readings 主谓宾完整；② 先行词 courtyard 在从句里作地点状语，用 where；③ which、that 必须在从句作主宾，when 只表时间；④ 选 where（D）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19i03",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The reason ______ the exchange program was postponed was a sudden visa policy change.",
          "options": [
            "that",
            "why",
            "which",
            "where"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词是 the reason，从句 was postponed 结构完整；② reason 在从句里作原因状语，用 why；③ that、which 必须作主宾，where 只表地点；④ 选 why（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19i04",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "Everything ______ the tutor wrote in the feedback sheet was rewritten in plain language.",
          "options": [
            "that",
            "who",
            "where",
            "when"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词是不定代词 everything；② 不定代词充当先行词时定语从句只用 that；③ who 只能指人，where、when 是关系副词；④ 选 that（A）。",
          "syllabusId": "en-11"
        }
      ],
      "challenge": [
        {
          "id": "en19c01",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The most challenging course ______ the engineering students took in their second year combined design and laboratory work.",
          "options": [
            "which",
            "who",
            "that",
            "where"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词被最高级 most challenging 修饰；② 最高级后只用 that；③ who 指人，which 不用于最高级后，where 是地点副词；④ 选 that（C）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19c02",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The renovated reading room ______ students borrow books after dinner keeps its windows open in summer.",
          "options": [
            "which",
            "where",
            "that",
            "when"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句 students borrow books after dinner 主谓宾完整；② 先行词 reading room 在从句里作地点状语，用 where；③ which、that 必须作主宾，when 只表时间；④ 选 where（B）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19c03",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The first village ______ the volunteer team visited in the mountain area has only one small primary school.",
          "options": [
            "that",
            "where",
            "when",
            "why"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词被序数词 first 修饰；② 从句 visited 缺宾语，序数词后只用 that；③ where、when、why 都是关系副词，不能作宾语；④ 选 that（A）。",
          "syllabusId": "en-11"
        },
        {
          "id": "en19c04",
          "topic": "定语从句③：只用 that 与关系副词",
          "q": "The reason ______ the online forum was shut down for a week remains unclear to most members.",
          "options": [
            "which",
            "where",
            "that",
            "why"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先行词是 the reason，从句 was shut down 结构完整；② reason 在从句里作原因状语，用 why；③ which、that 必须作主宾，where 只表地点；④ 选 why（D）。",
          "syllabusId": "en-11"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 20,
    "no": "20",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-12",
    "syllabusName": "名词性从句",
    "title": "名词性从句①：that 与 whether/if",
    "sub": "完整事实用 that，是否用 whether/if",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-12 名词性从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先抄出从句看成分：完整且陈述事实用 that；意思是「是否」用 whether/if，句首、介词后、跟 or not 时只用 whether。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> <em>The tutor believes that practice matters more than talent.</em> 从句完整，that 陈述事实；<em>Whether the exchange trip will take place depends on the final approval.</em> 句首主语从句用 whether；<em>We are discussing whether to hold the presentation online.</em> discuss 后用 whether。</li><li><b>反例 ❌</b> <em>We talked about if we should join the contest.</em> 介词 about 后应用 whether，不能用 if；<em>If the interview will be online or not has not been announced.</em> 句首且与 or not 连用，只能用 whether。</li></ul><h3>判据（做完自问三句）</h3><ol><li>从句主谓宾是否完整？</li><li>句意是陈述事实还是「是否」？</li><li>从句是否在句首、介词后或与 or not 连用？</li></ol><div class=\"note-box\"><b>常见错因：</b>见名词性从句就填 that，忽略「是否」含义；介词后误用 if；句首误用 if。</div><details><summary>想一想</summary><p><em>______ the scholarship interview will be held online has not been announced.</em> 空里用 if 还是 whether？提示：从句在句首作主语。</p></details><h3>下一步</h3><p>接着学第 21 个节点「名词性从句②：what 缺成分与陈述语序」，处理从句缺主宾与语序问题。</p>",
    "tip": "记住这一句：完整事实用 that，是否用 whether，句首介词后 or not 不用 if。",
    "mini": {
      "id": "en20m",
      "topic": "名词性从句①：that 与 whether/if",
      "q": "The coach told us ______ the team had improved steadily since the spring practice.",
      "options": [
        "whether",
        "that",
        "if",
        "what"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 抄出从句 the team had improved steadily，主谓完整；② 句意是陈述进步这一事实，不含「是否」；③ whether、if 表是否，what 需在从句作成分；④ 选 that（B）。",
      "syllabusId": "en-12"
    },
    "levels": {
      "basic": [
        {
          "id": "en20b01",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The survey suggests ______ most students check their phones during evening study hours.",
          "options": [
            "that",
            "whether",
            "if",
            "what"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 从句 most students check their phones 主谓宾完整；② 调查结论是陈述事实，不含是否；③ whether、if 表是否，what 需作成分；④ 选 that（A）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20b02",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "______ the autumn outing will be postponed depends on the weather forecast.",
          "options": [
            "If",
            "Whether",
            "That",
            "What"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 从句在句首作主语，句意是「是否延期」；② 句首主语从句只能用 whether，不能用 if；③ that 不表是否，what 需在从句作成分；④ 选 Whether（B）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20b03",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The customers are asking ______ the new café will open on weekends.",
          "options": [
            "that",
            "what",
            "whether",
            "whose"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 从句 the café will open 完整；② 顾客询问的是「是否周末营业」，含是否；③ that 陈述事实，what、whose 需在从句作成分；④ 选 whether（C）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20b04",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The committee argued about ______ to include the extra training session in the schedule.",
          "options": [
            "if",
            "that",
            "what",
            "whether"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格在介词 about 之后；② 介词后只能用 whether，不能用 if；③ that 不表是否，what 需在从句作成分；④ 选 whether（D）。",
          "syllabusId": "en-12"
        }
      ],
      "improve": [
        {
          "id": "en20i01",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The report makes clear ______ the campus recycling program has cut waste by a noticeable amount.",
          "options": [
            "whether",
            "that",
            "if",
            "what"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句 the program has cut waste 主谓宾完整，不缺成分；② 报告点明的是既成事实，句意不含是否；③ whether、if 都表是否，what 必须在从句作成分；④ 选 that（B）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20i02",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "______ the guest lecturer can attend the opening ceremony has yet to be confirmed by the department.",
          "options": [
            "That",
            "If",
            "Whether",
            "What"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句位于句首作主语，句意是「能否出席」；② 句首主语从句只用 whether；③ that 不表是否，if 不能用于句首，what 需作成分；④ 选 Whether（C）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20i03",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The researchers are discussing ______ they should publish the preliminary findings before peer review.",
          "options": [
            "whether",
            "that",
            "what",
            "which"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句 they should publish the findings 完整；② discuss 后讨论的是「是否先发」，含是否；③ that 陈述事实，what、which 需在从句作成分；④ 选 whether（A）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20i04",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The workshop flyer did not state ______ participants should bring their own notebooks or not.",
          "options": [
            "that",
            "what",
            "if",
            "whether"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句末尾紧跟 or not；② 规则上与 or not 连用时只能用 whether；③ that 不表是否，what 需作成分，if 不能这样搭配；④ 选 whether（D）。",
          "syllabusId": "en-12"
        }
      ],
      "challenge": [
        {
          "id": "en20c01",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The professor emphasized in his reply ______ every experiment must be recorded before it is repeated.",
          "options": [
            "whether",
            "that",
            "if",
            "what"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句 every experiment must be recorded 主谓完整；② 教授强调的是一条事实要求，不含是否；③ whether、if 表是否，what 需作成分；④ 选 that（B）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20c02",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "______ the oral defense will be held in the main hall or in the online meeting room is still under discussion.",
          "options": [
            "If",
            "That",
            "Whether",
            "What"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句在句首作主语，且句中给出二选一；② 句首主语从句只能用 whether；③ that 不表是否，if 不能置于句首，what 需作成分；④ 选 Whether（C）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20c03",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "After the meeting, the group talked about ______ to choose an online or offline topic for the presentation.",
          "options": [
            "if",
            "that",
            "what",
            "whether"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格位于介词 about 之后；② 介词后面只能接 whether to do 结构，不能用 if；③ that 不表是否，what 需在从句作成分；④ 选 whether（D）。",
          "syllabusId": "en-12"
        },
        {
          "id": "en20c04",
          "topic": "名词性从句①：that 与 whether/if",
          "q": "The notice on the bulletin board confirms ______ the library will extend its opening hours during the exam week.",
          "options": [
            "that",
            "what",
            "whether",
            "if"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句 the library will extend its hours 主谓宾完整；② 通知确认的是既成事实，句意不含是否；③ what 必须作成分，whether、if 都表是否；④ 选 that（A）。",
          "syllabusId": "en-12"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 21,
    "no": "21",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-12",
    "syllabusName": "名词性从句",
    "title": "名词性从句②：what 缺成分与陈述语序",
    "sub": "从句缺成分用 what/who，从句一律陈述语序",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-12 名词性从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3>\n<p>抽出名词性从句，先看从句缺不缺主语或宾语；缺成分用 what/who，再核对从句是否为陈述语序。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n  <li><b>正例 ✅</b> What he mentioned at the seminar surprised the tutor. → mentioned 缺宾语，what 作宾语，从句 what he mentioned 已是陈述语序。</li>\n  <li><b>反例 ❌</b> That he needs is a new laptop. → needs 缺宾语，that 不作成分，应改 what；I wonder where is he. → 疑问语序错误，应为 where he is。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>从句单独抄出，及物动词后有没有缺宾语？</li><li>从句缺主语还是宾语，缺成分才用 what/who？</li><li>从句主语和谓语是否已按陈述语序排好？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 把只起连接作用的 that 填进缺成分的从句；② 宾语从句沿用疑问语序，助动词提前到主语前。</div>\n<details><summary>想一想</summary><p>\"The report shows what the trainees have prepared.\" 里 what 能否换成 that？提示：看 prepared 后是否还缺宾语。</p></details>\n<h3>下一步</h3><p>接着学第 22 个节点「状语从句①：时间与条件」，把名词性从句的成分判断转到两分句之间的连词选择。</p>",
    "tip": "先抽从句查成分：缺主/宾用 what/who，that 只连接不作成分；从句主语在前谓语在后，不用疑问语序。",
    "mini": {
      "id": "en21m",
      "topic": "名词性从句②：what 缺成分与陈述语序",
      "q": "______ the team handed in at the review meeting impressed the whole workshop.",
      "options": [
        "What",
        "That",
        "Whether",
        "Which"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 抽出从句 the team handed in at the review meeting；② handed in 后缺宾语，需要连接代词 what 作宾语；③ that 只连接不作成分，whether 表是否、which 表选择，均不能补宾语；④ 选 What。",
      "syllabusId": "en-12"
    },
    "levels": {
      "basic": [
        {
          "id": "en21b01",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "On the forum, nobody knows ______ with the broken printer in the corner.",
          "options": [
            "how the repairman dealt with it",
            "how did the repairman deal with it",
            "how the repairman deal with it",
            "how the repairman dealing with it"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 宾语从句必须用陈述语序，主语 the repairman 在前；② 排除助动词 did 提前的疑问式；③ 排除缺谓语原形、只有分词的残缺项；④ 选 how the repairman dealt with it。干扰项 B 是疑问语序，C 谓语形式不符，D 缺谓语。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21b02",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "The chef wrote down ______ he needed for the weekend brunch.",
          "options": [
            "that",
            "what",
            "whether",
            "who"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 从句 he needed 后缺宾语；② 需要连接代词 what 指所需之物；③ that 不作成分，whether 表是否，who 指人，与 brunch 所需物品不符；④ 选 what。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21b03",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "______ was sold at the flea market turned out to be an old photo album.",
          "options": [
            "Which",
            "Who",
            "What",
            "That"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主语从句缺主语，指被卖掉的物品；② 用 what 引导并在从句中作主语；③ which 表选择范围、who 指人、that 不作成分，都不能补主语；④ 选 What。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21b04",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "The guide explained to the tourists when ______ in the old town.",
          "options": [
            "does the museum open",
            "opens the museum",
            "the museum does open",
            "the museum opens"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 宾语从句用陈述语序，the museum 作主语置于谓语前；② 排除助动词 does 提前的疑问式和谓语提前的倒装式；③ 一般现在时谓语用 opens；④ 选 the museum opens。",
          "syllabusId": "en-12"
        }
      ],
      "improve": [
        {
          "id": "en21i01",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "______ will take charge of the night lab has not been decided by the tutor.",
          "options": [
            "Who",
            "Whom",
            "What",
            "That"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主语从句缺主语，指人负责值班；② 指人作主语用主格 Who；③ whom 只能作宾语，what 指物，that 不作成分；④ 选 Who。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21i02",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "The remaining question is ______ the audience liked most in the short film.",
          "options": [
            "that",
            "whether",
            "what",
            "where"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 表语从句 liked 后缺宾语；② 用 what 指观众最喜欢的部分；③ that 不作成分，whether 表是否，where 作地点状语，均不能补宾语；④ 选 what。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21i03",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "The assistant told us ______ for the overdue library book.",
          "options": [
            "how much should we pay",
            "how much we should paid",
            "how much paying",
            "how much we should pay"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 宾语从句用陈述语序 we 在前；② 排除助动词 should 提前的疑问式；③ should 后接动词原形 pay，排除过去分词 paid 和动名词 paying；④ 选 how much we should pay。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21i04",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "I'm curious about ______ the speaker emphasized during the opening lecture.",
          "options": [
            "that",
            "which",
            "what",
            "whether"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 介词 about 后的从句 emphasized 缺宾语；② what 引导从句并作 emphasized 的宾语，指代演讲者强调的要点；③ that 只连接不作成分，which 表选择范围，whether 表是否，都不能补出宾语；④ 选 what。",
          "syllabusId": "en-12"
        }
      ],
      "challenge": [
        {
          "id": "en21c01",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "______ the volunteers collected from the campus stalls will be sent to the community kitchen.",
          "options": [
            "What",
            "That",
            "Which",
            "Whether"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 抽出主语从句，collected 后缺宾语；② what 引导从句并指代收集到的物品；③ that 不作成分，which 表选择，whether 表是否；④ 选 What。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21c02",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "Nobody in the office could tell the manager ______ the supply order had arrived.",
          "options": [
            "when had the supply order arrived",
            "when the supply order had arrived",
            "when the supply order arrive",
            "when arriving the supply order"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 宾语从句用陈述语序，order 作主语在前；② 排除 had 提前的疑问式；③ 过去完成时用 had arrived，排除现在时 arrive 和分词结构；④ 选 when the supply order had arrived。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21c03",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "The reviewer judged the draft only by ______ the author had argued in the first chapter.",
          "options": [
            "that",
            "whether",
            "what",
            "who"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 介词 by 后从句 argued 缺宾语；② what 指代作者论证的内容并作宾语；③ that 不作成分，whether 表是否，who 指人；④ 选 what。",
          "syllabusId": "en-12"
        },
        {
          "id": "en21c04",
          "topic": "名词性从句②：what 缺成分与陈述语序",
          "q": "______ in the locked drawer was never mentioned again at the review meeting.",
          "options": [
            "Who",
            "That",
            "Which",
            "What"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主语从句缺主语，指抽屉里的物品；② what 作从句主语；③ who 指人，that 不作成分，which 表特定选择；④ 选 What。",
          "syllabusId": "en-12"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 22,
    "no": "22",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-13",
    "syllabusName": "状语从句",
    "title": "状语从句①：时间与条件",
    "sub": "时间条件连词选逻辑，主将从现、unless=if not",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-13 状语从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3>\n<p>先拆出主从句译出逻辑，再选时间或条件连词；时间、条件从句遵循主将从现，unless 等于 if not。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n  <li><b>正例 ✅</b> You will miss the drill unless you hurry. = If you don't hurry, you will miss the drill；As soon as the bell rings, we start the review.</li>\n  <li><b>反例 ❌</b> If it will rain tomorrow, we stay home. → 条件从句误用将来时，应改 rains；unless 句中再叠 not，双重否定语义反而乱。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>两分句是时间先后还是条件关系？</li><li>从句动作发生在主句之后，从句用一般现在还是将来时？</li><li>unless 是否可以改写成 if not，语义是否一致？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 条件从句误用一般将来时；② 见到否定就用 unless，忽略 unless 本身已含否定，不再叠 not。</div>\n<details><summary>想一想</summary><p>\"I will call you when the parcel arrives.\" 里 arrives 能否换成 will arrive？提示：时间从句用现在时表将来。</p></details>\n<h3>下一步</h3><p>接着学第 23 个节点「状语从句②：让步/原因/结果」，继续处理另外三类状语连词。</p>",
    "tip": "先译主从句定时间或条件；时间条件从句用现在时表将来；unless 本身含否定，等于 if not，不再叠 not。",
    "mini": {
      "id": "en22m",
      "topic": "状语从句①：时间与条件",
      "q": "You can keep the bike for the weekend ______ you return it by Sunday evening.",
      "options": [
        "if",
        "unless",
        "though",
        "because"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 前后两句是条件关系：归还车辆是借车的前提；② if 引导肯定条件；③ unless 等于 if not，代入后语义相反，though 让步、because 原因均不符；④ 选 if。",
      "syllabusId": "en-13"
    },
    "levels": {
      "basic": [
        {
          "id": "en22b01",
          "topic": "状语从句①：时间与条件",
          "q": "As soon as the bus ______, we will carry the workshop materials onto the platform.",
          "options": [
            "arrives",
            "will arrive",
            "arrived",
            "has arrived"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① as soon as 引导时间从句，遵循主将从现；② 从句用一般现在时 arrives；③ 排除将来时 will arrive、过去时 arrived 和完成时 has arrived；④ 选 arrives。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22b02",
          "topic": "状语从句①：时间与条件",
          "q": "The playground stays empty ______ the last bell rings at the afternoon session.",
          "options": [
            "if",
            "unless",
            "because",
            "while"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 句意为「直到最后铃响操场才不空」，条件关系用 unless；② unless 等于 if not；③ if 代入语义反了，because 原因、while 同时均不符；④ 选 unless。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22b03",
          "topic": "状语从句①：时间与条件",
          "q": "Lily practiced the dialogue ______ the voice coach told her to stop the take.",
          "options": [
            "while",
            "if",
            "unless",
            "until"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 后句是动作持续到的时间点，用 until；② while 表同时，if、unless 表条件，均不接停止时点；③ 主句延续动作到 until 从句结束；④ 选 until。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22b04",
          "topic": "状语从句①：时间与条件",
          "q": "Please check the door again ______ you leave the reading room.",
          "options": [
            "unless",
            "because",
            "when",
            "although"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句动作发生在后句离开的时间点，用 when 引导时间从句；② unless 条件、because 原因、although 让步均不符；③ 从句用一般现在时表将来；④ 选 when。",
          "syllabusId": "en-13"
        }
      ],
      "improve": [
        {
          "id": "en22i01",
          "topic": "状语从句①：时间与条件",
          "q": "If it ______ tomorrow, the outdoor drill will be moved indoors.",
          "options": [
            "will rain",
            "rains",
            "rained",
            "rain"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① if 条件从句遵循主将从现，从句用一般现在时；② 主语 it 第三人称单数，谓语用 rains；③ 排除将来时、过去时和原形；④ 选 rains。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22i02",
          "topic": "状语从句①：时间与条件",
          "q": "______ the rain stops, the rescue team can set out along the trail.",
          "options": [
            "Unless",
            "Until",
            "As soon as",
            "Because"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 后句是条件满足后立即发生的时间关系；② as soon as 表一……就；③ unless 表除非、until 表持续到、because 原因，均不符；④ 选 As soon as。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22i03",
          "topic": "状语从句①：时间与条件",
          "q": "You won't finish the review ______ you stop chatting with your deskmate.",
          "options": [
            "if",
            "while",
            "after",
            "unless"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 句意为「不停止聊天就完不成复习」，unless 等于 if not；② if 代入语义相反；③ while 同时、after 时间先后均不符；④ 选 unless。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22i04",
          "topic": "状语从句①：时间与条件",
          "q": "The trainees kept taking notes ______ the tutor was demonstrating the experiment.",
          "options": [
            "while",
            "unless",
            "because",
            "until"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 两个动作同时进行，用 while 引导时间从句；② unless 条件、because 原因、until 持续到均不符；③ while 后接进行态 demonstrates；④ 选 while。",
          "syllabusId": "en-13"
        }
      ],
      "challenge": [
        {
          "id": "en22c01",
          "topic": "状语从句①：时间与条件",
          "q": "The delivery rider will wait at the back gate ______ the customer confirms the order through the app.",
          "options": [
            "until",
            "unless",
            "though",
            "because"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 等待动作持续到顾客确认订单为止，用 until；② unless 条件、though 让步、because 原因均不符；③ 从句用一般现在时 confirms 表将来；④ 选 until。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22c02",
          "topic": "状语从句①：时间与条件",
          "q": "______ the workstation is freed up, the next guest cannot check in at the front desk.",
          "options": [
            "If",
            "Unless",
            "While",
            "After"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 句意为「工位不腾出就不能办理入住」，unless = if not；② if 代入语义相反；③ while 同时、after 时间先后均不符；④ 选 Unless。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22c03",
          "topic": "状语从句①：时间与条件",
          "q": "I will send you the revised worksheet ______ I finish marking the essays tonight.",
          "options": [
            "unless",
            "though",
            "as soon as",
            "until"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 批改完成后立即发送，用 as soon as 表一……就；② unless 条件、though 让步、until 持续到均不符；③ 从句 finish 用一般现在时；④ 选 as soon as。",
          "syllabusId": "en-13"
        },
        {
          "id": "en22c04",
          "topic": "状语从句①：时间与条件",
          "q": "Do not touch the cables ______ the technician has switched off the power.",
          "options": [
            "if",
            "when",
            "because",
            "until"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 禁止触碰持续到断电为止，用 until；② if 条件、when 时间点、because 原因均不符；③ 从句现在完成时 has switched off 表先于主句；④ 选 until。",
          "syllabusId": "en-13"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 23,
    "no": "23",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-13",
    "syllabusName": "状语从句",
    "title": "状语从句②：让步/原因/结果",
    "sub": "让步原因结果连词，形用 so、名用 such",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-13 状语从句与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3>\n<p>译主从句定让步、原因或结果关系；结果状语按名词用 such、形容词用 so 配 that。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n  <li><b>正例 ✅</b> Although the rehearsal ran late, the performers stayed calm；It was such a crowded bus that Lily stood near the door；The notes were so detailed that the senior borrowed them.</li>\n  <li><b>反例 ❌</b> Although it was raining, but we went out. → although 与 but 不并用；It was so a crowded bus that… → 名词短语前应用 such，不用 so。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>两句之间是转折让步、因果原因还是结果补充？</li><li>空格后是名词短语还是形容词，决定 such 还是 so？</li><li>句中是否已有 but 或 so，避免连词并用？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① although 后又加 but，because 后又加 so；② 名词短语前误用 so，形容词前误用 such。</div>\n<details><summary>想一想</summary><p>\"It was such an inspiring lecture that several students signed up.\" 中 such 能否换成 so？提示：an inspiring lecture 是名词短语。</p></details>\n<h3>下一步</h3><p>接着学第 24 个节点「虚拟语气①：if 三时公式」，从陈述状语转入与事实相反的假设句。</p>",
    "tip": "先判让步、原因、结果；so 后接形容词，such 后接名词短语；although 不搭 but，because 不搭 so。",
    "mini": {
      "id": "en23m",
      "topic": "状语从句②：让步/原因/结果",
      "q": "The soup was ______ hot that nobody could take the first sip.",
      "options": [
        "so",
        "such",
        "very",
        "too"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 空格后是形容词 hot，结果状语用 so…that；② such 后接名词短语，very、too 不能配 that 构成结果句；③ so + adj. + that 表如此……以至于；④ 选 so。",
      "syllabusId": "en-13"
    },
    "levels": {
      "basic": [
        {
          "id": "en23b01",
          "topic": "状语从句②：让步/原因/结果",
          "q": "______ the rehearsal ran late, the performers kept smiling on stage.",
          "options": [
            "Although",
            "Because",
            "If",
            "Unless"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前后两句是转折让步关系，用 Although；② because 原因、if 与 unless 条件均不符；③ although 引导让步从句，主句不再加 but；④ 选 Although。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23b02",
          "topic": "状语从句②：让步/原因/结果",
          "q": "It was ______ a crowded bus that Lily had to stand near the door.",
          "options": [
            "so",
            "such",
            "very",
            "too"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格后是名词短语 a crowded bus，结果状语用 such…that；② so 后必须接形容词，very、too 不能与 that 构成结果句；③ such 搭配名词短语，修饰 crowded bus；④ 选 such。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23b03",
          "topic": "状语从句②：让步/原因/结果",
          "q": "______ you have finished the quiz, you may take a short break outside.",
          "options": [
            "Unless",
            "Although",
            "While",
            "Since"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句是既成原因：既然测验已完成，用 Since 引导原因从句；② unless 条件、although 让步、while 同时均不符；③ since 表既然；④ 选 Since。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23b04",
          "topic": "状语从句②：让步/原因/结果",
          "q": "The notebook was ______ full that no new stickers could fit on the pages.",
          "options": [
            "such",
            "very",
            "so",
            "too"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空格后是形容词 full，结果状语用 so…that 结构；② such 后接名词短语，very、too 不与 that 搭配；③ so 修饰形容词 full，表如此满以至于；④ 选 so。",
          "syllabusId": "en-13"
        }
      ],
      "improve": [
        {
          "id": "en23i01",
          "topic": "状语从句②：让步/原因/结果",
          "q": "______ the coffee was bitter, it helped Tom finish the evening report.",
          "options": [
            "Although",
            "But",
            "Because",
            "If"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前后是让步转折：咖啡虽苦却有帮助；② Although 引导让步从句，主句不再加 But；③ because 原因、if 条件不符；④ 选 Although。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23i02",
          "topic": "状语从句②：让步/原因/结果",
          "q": "It was ______ an inspiring lecture that several students signed up later.",
          "options": [
            "so",
            "such",
            "too",
            "very"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格后是名词短语 an inspiring lecture，结果句用 such…that；② so 后接形容词，too、very 不能配 that；③ such 搭配名词短语，修饰 inspiring lecture；④ 选 such。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23i03",
          "topic": "状语从句②：让步/原因/结果",
          "q": "The team cancelled the morning hike ______ the path was covered in ice.",
          "options": [
            "although",
            "since",
            "because",
            "while"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 后句是取消行程的直接原因，用 because；② although 让步、while 同时不符；③ since 多表既然的已知理由，此处直接原因用 because 更准；④ 选 because。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23i04",
          "topic": "状语从句②：让步/原因/结果",
          "q": "The puzzle looked ______ simple that nobody checked the second step.",
          "options": [
            "such",
            "such a",
            "very",
            "so"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 空格后是形容词 simple，结果状语用 so…that；② such、such a 后接名词短语，very 不能配 that；③ so 修饰形容词 simple，表如此简单以至于；④ 选 so。",
          "syllabusId": "en-13"
        }
      ],
      "challenge": [
        {
          "id": "en23c01",
          "topic": "状语从句②：让步/原因/结果",
          "q": "______ the old textbook is full of handwritten notes, it is still kept on the reference shelf.",
          "options": [
            "Although",
            "Because",
            "Since",
            "Unless"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 笔记虽多却仍保留，前后是让步关系；② Although 引导让步从句；③ because、since 原因，unless 条件均不符；④ 选 Although。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23c02",
          "topic": "状语从句②：让步/原因/结果",
          "q": "The notes the junior collected were ______ detailed that the senior borrowed them before the mock test.",
          "options": [
            "such",
            "so",
            "very",
            "too"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格后是形容词 detailed，结果状语用 so…that；② such 后接名词短语，very、too 不与 that 搭配；③ so 修饰 detailed，表笔记如此详细以至于；④ 选 so。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23c03",
          "topic": "状语从句②：让步/原因/结果",
          "q": "It was ______ a tight schedule that the group could not spare time for lunch.",
          "options": [
            "so",
            "too",
            "such",
            "very"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 空格后是名词短语 a tight schedule，结果句用 such…that；② so 后接形容词，too、very 不配 that；③ such 搭配名词短语，修饰 tight schedule；④ 选 such。",
          "syllabusId": "en-13"
        },
        {
          "id": "en23c04",
          "topic": "状语从句②：让步/原因/结果",
          "q": "______ the assignment is due on Friday, let's start the outline tonight.",
          "options": [
            "Although",
            "Unless",
            "Though",
            "Since"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前句是已知理由：既然作业周五截止，用 Since 引导原因从句；② although、though 表让步，unless 表条件，均不符；③ since 表既然，接既成事实；④ 选 Since。",
          "syllabusId": "en-13"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 24,
    "no": "24",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-14",
    "syllabusName": "虚拟语气",
    "title": "虚拟语气①：if 三时公式",
    "sub": "if 三时公式：现在/过去/将来各套对应形式",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-14 虚拟语气与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3>\n<p>先判断假设与现在、过去还是将来相反，再按三时公式套从句与主句形式。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n  <li><b>正例 ✅</b> If I were you, I would accept the offer.（现在）；If she had left earlier, she would have caught the ferry.（过去）；If it were to rain, the event would be put off.（将来）</li>\n  <li><b>反例 ❌</b> If I were you, I will accept. → 现在虚拟主句应为 would do；If she had left, she would catch it. → 过去虚拟主句漏 have done。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>句中假设是与现在、过去还是将来事实相反？</li><li>if 从句和主句各自对应的动词形式选对没有？</li><li>be 动词在现在虚拟中是否统一用 were？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 现在虚拟主句误用 will do；② 过去虚拟主句漏掉 have done，只写 would do。</div>\n<details><summary>想一想</summary><p>\"If the letter had been delivered yesterday, the reply would have arrived.\" 属于哪一类虚拟？提示：yesterday 指向过去。</p></details>\n<h3>下一步</h3><p>接着学第 25 个节点「虚拟语气②：should 型与含蓄条件」，处理建议命令类动词和无 if 的含蓄假设。</p>",
    "tip": "先标相反时间：现在 did/were→would do；过去 had done→would have done；将来 were to/should do→would do。",
    "mini": {
      "id": "en24m",
      "topic": "虚拟语气①：if 三时公式",
      "q": "If I ______ the route, I would have turned left at the crossing.",
      "options": [
        "noticed",
        "had noticed",
        "notice",
        "would notice"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 主句 would have turned 指向与过去相反；② 过去虚拟从句用 had done；③ 从句应为 had noticed；④ 选 had noticed。干扰项 A 是过去式、C 是现在式、D 是 would 形式，均不符过去虚拟。",
      "syllabusId": "en-14"
    },
    "levels": {
      "basic": [
        {
          "id": "en24b01",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If the desk ______ nearer the window, the drafts would look brighter in the morning.",
          "options": [
            "is",
            "were",
            "will be",
            "was"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 would look 指向与现在相反；② 现在虚拟从句 be 动词统一用 were；③ 排除陈述式 is、was 和将来时 will be；④ 选 were。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24b02",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If she ______ earlier, she would have caught the last ferry to the island.",
          "options": [
            "left",
            "leaves",
            "had left",
            "has left"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 would have caught 是与过去相反的虚拟；② 从句按过去虚拟用 had done 形式；③ 排除过去式 left、现在式 leaves 和现在完成式 has left；④ 选 had left。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24b03",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If I were you, I ______ the part-time offer right away.",
          "options": [
            "accept",
            "accepted",
            "will accept",
            "would accept"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 与现在相反，主句用 would + 动词原形；② 排除原形 accept、过去式 accepted 和陈述将来 will accept；③ would accept 符合现在虚拟主句；④ 选 would accept。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24b04",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If it ______ to rain tomorrow, the field event would be put off until next week.",
          "options": [
            "were",
            "was",
            "will be",
            "has been"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 时间 tomorrow 指向与将来事实相反；② 将来虚拟从句用 were to do，be 动词用 were；③ 排除 was、will be、has been 等陈述形式；④ 选 were。",
          "syllabusId": "en-14"
        }
      ],
      "improve": [
        {
          "id": "en24i01",
          "topic": "虚拟语气①：if 三时公式",
          "q": "The trainees ______ better if they had reviewed the notes before the drill.",
          "options": [
            "would perform",
            "performed",
            "would have performed",
            "had performed"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句 had reviewed 是过去虚拟标记；② 对照过去虚拟主句公式，相应配 would have done 形式；③ 排除 would perform、过去式 performed 和 had performed 等非对应形式；④ 选 would have performed。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24i02",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If the vendor knew the shelf price, he ______ the goods right now.",
          "options": [
            "would offer",
            "offered",
            "will offer",
            "offers"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 从句 knew 是过去式形式，指向与现在相反；② 主句用 would do；③ 排除过去式、will offer 和第三人称单数 offers；④ 选 would offer。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24i03",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If the letter ______ delivered yesterday, the reply would have arrived this morning.",
          "options": [
            "was",
            "had been",
            "is",
            "would be"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① yesterday 与 would have arrived 共同指向过去虚拟；② 邮件被送达，从句被动结构用 had been done；③ 排除 was、is、would be 等非对应形式；④ 选 had been。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24i04",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If the equipment ______ to fail during the show, the rehearsal would be recorded as backup.",
          "options": [
            "fails",
            "will fail",
            "had failed",
            "were"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① during the show 指向将来假设；② 将来虚拟从句用 were to do，be 动词用 were；③ 排除一般现在、将来和过去完成形式；④ 选 were。",
          "syllabusId": "en-14"
        }
      ],
      "challenge": [
        {
          "id": "en24c01",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If the chef ______ the salt by mistake, the sauce would not have been served to guests.",
          "options": [
            "didn't add",
            "hadn't added",
            "doesn't add",
            "wouldn't add"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主句 would not have been served 是过去虚拟标记；② 对照过去虚拟从句公式，用 had done 的否定形式 hadn't added；③ 排除现在式、过去陈述式和 wouldn't add 等干扰项；④ 选 hadn't added。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24c02",
          "topic": "虚拟语气①：if 三时公式",
          "q": "The garden ______ greener if someone watered the plants each morning.",
          "options": [
            "is",
            "will be",
            "was",
            "would be"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 从句 watered 是过去式形式，指向与现在相反；② 主句用 would be 结构；③ 排除陈述式 is、was 和将来 will be；④ 选 would be。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24c03",
          "topic": "虚拟语气①：if 三时公式",
          "q": "They would have booked the studio earlier if they ______ the real deadline.",
          "options": [
            "knew",
            "know",
            "had known",
            "would know"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主句 would have booked 是过去虚拟标记；② 对照过去虚拟从句公式，按规则用 had known；③ 排除过去式 knew、现在式 know 和 would know 等干扰项；④ 选 had known。",
          "syllabusId": "en-14"
        },
        {
          "id": "en24c04",
          "topic": "虚拟语气①：if 三时公式",
          "q": "If the coach ______ change his mind, the substitute would join the team tonight.",
          "options": [
            "should",
            "will",
            "would",
            "has"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① tonight 指向与将来相反的假设；② 将来虚拟从句可用 should + 动词原形；③ 排除 will、would、has 等陈述形式；④ 选 should。",
          "syllabusId": "en-14"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 25,
    "no": "25",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-14",
    "syllabusName": "虚拟语气",
    "title": "虚拟语气②：should 型与含蓄条件",
    "sub": "should 型从句与 without/but for/otherwise 含蓄条件",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-14 虚拟语气与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3>\n<p>见到建议、命令、要求类动词，从句用 (should) + 动词原形；没有 if 时靠 without、but for、otherwise 识别含蓄条件。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n  <li><b>正例 ✅</b> The tutor suggested that the draft (should) be read twice；But for the warning sign, the walkers would have taken the wrong path；Lily hurried off; otherwise she would have missed the bus.</li>\n  <li><b>反例 ❌</b> The boss demanded that the report is submitted. → 应用 (should) be submitted；Without the map, she gets lost. → 含蓄条件主句应用 would do，不用陈述时态。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>主句动词是否属于建议、命令、要求、坚持一类？</li><li>从句动词用原形还是 should + 原形，被动形式是否齐备？</li><li>句中有无 without、but for、otherwise 暗示假设，主句是否配 would/could 形式？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① suggest 类动词后从句按陈述时态用了 reads/is submitted；② 含蓄条件句主句仍按事实时态写，漏掉 would have done。</div>\n<details><summary>想一想</summary><p>\"Without the spare battery, the recorder would not last through the lecture.\" 中 without 起到什么作用？提示：它相当于哪个条件从句。</p></details>\n<h3>下一步</h3><p>接着学第 26 个节点「倒装与强调」，把虚拟句式转入特殊语序和强调结构。</p>",
    "tip": "建议命令要求类动词后从句用 (should) 原形；without、but for、otherwise 引出含蓄条件，主句配 would/could (have) do。",
    "mini": {
      "id": "en25m",
      "topic": "虚拟语气②：should 型与含蓄条件",
      "q": "The monitor proposed that the break ______ to ten minutes before the peer review.",
      "options": [
        "be extended",
        "is extended",
        "extends",
        "will extend"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① propose 是建议类动词，从句用 (should) + 原形；② 从句是被动，应为 be extended；③ 排除陈述式 is extended、第三人称 extends 和将来 will extend；④ 选 be extended。",
      "syllabusId": "en-14"
    },
    "levels": {
      "basic": [
        {
          "id": "en25b01",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The tutor suggested that every student ______ the draft before the peer review.",
          "options": [
            "reads",
            "read",
            "has read",
            "reading"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① suggest 是建议类动词，从句用 (should) + 动词原形；② 主动原形 read；③ 排除第三人称 reads、完成式 has read 和分词 reading；④ 选 read。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25b02",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The department insisted that the weekly report ______ before Friday.",
          "options": [
            "submitted",
            "is submitted",
            "will submit",
            "be submitted"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① insist 是要求类动词，从句用 (should) + 原形；② 报告被提交，被动形式 be submitted；③ 排除过去分词、陈述被动和将来主动；④ 选 be submitted。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25b03",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "______ the warning sign, the walkers would have taken the wrong mountain path.",
          "options": [
            "With",
            "Because of",
            "But for",
            "Besides"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句 would have taken 是含蓄条件虚拟；② but for 引出要不是的隐含条件；③ with、because of、besides 都不构成含蓄条件；④ 选 But for。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25b04",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "Lily hurried to the station; ______, she would have missed the last bus.",
          "options": [
            "otherwise",
            "however",
            "therefore",
            "besides"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 后句是与事实相反的假设：否则就赶不上车；② otherwise 引出含蓄条件；③ however 转折、therefore 因果、besides 递进均不符；④ 选 otherwise。",
          "syllabusId": "en-14"
        }
      ],
      "improve": [
        {
          "id": "en25i01",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The boss demanded that the invoice ______ by the end of the working day.",
          "options": [
            "be issued",
            "is issued",
            "issues",
            "issued"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① demand 是要求类动词，从句用 (should) + 原形；② 发票被开具，被动 be issued；③ 排除陈述被动、主动三单和过去分词；④ 选 be issued。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25i02",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The coach ordered that the newcomers ______ to the starting line.",
          "options": [
            "returned",
            "return",
            "returns",
            "returning"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① order 是命令类动词，从句用动词原形；② 主动式 return；③ 排除过去式、第三人称 returns 和分词 returning；④ 选 return。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25i03",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "Without the spare battery, the recorder ______ through the whole lecture.",
          "options": [
            "did not last",
            "will not last",
            "would not last",
            "hasn't lasted"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① without 引出含蓄条件，指向与现在相反；② 主句用 would not + 原形；③ 排除过去、将来和现在完成陈述式；④ 选 would not last。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25i04",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The rehearsal ran two hours behind; ______, the performers would have left before the evening show.",
          "options": [
            "therefore",
            "instead",
            "moreover",
            "otherwise"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 后句是相反假设：否则演员早已离场；② otherwise 引出含蓄条件；③ therefore 因果、instead 替代、moreover 递进均不符；④ 选 otherwise。",
          "syllabusId": "en-14"
        }
      ],
      "challenge": [
        {
          "id": "en25c01",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The review panel proposed that the revised chapter ______ once more before submission.",
          "options": [
            "be checked",
            "is checked",
            "checks",
            "checked"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① propose 后从句用 (should) + 原形；② 章节被复核，被动 be checked；③ 排除陈述被动、主动三单和过去分词；④ 选 be checked。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25c02",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "The librarian insisted that the borrowed maps ______ back before the holiday.",
          "options": [
            "are returned",
            "be returned",
            "return",
            "returned"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① insist 后从句用 (should) + 原形；② 地图被归还，被动 be returned；③ 排除陈述被动、主动原形和过去分词；④ 选 be returned。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25c03",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "But for the raincoat, the hiker ______ soaked through on the muddy trail.",
          "options": [
            "got",
            "had got",
            "would have got",
            "will get"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① but for 引出与过去相反的含蓄条件；② 主句用 would have done；③ 排除过去式、过去完成和将来陈述式；④ 选 would have got。",
          "syllabusId": "en-14"
        },
        {
          "id": "en25c04",
          "topic": "虚拟语气②：should 型与含蓄条件",
          "q": "Without the glossary at the back, the new reader ______ the old poem.",
          "options": [
            "didn't understand",
            "doesn't understand",
            "won't understand",
            "would not understand"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① without 引出含蓄条件，指向与现在相反；② 主句用 would not understand；③ 排除过去、现在和将来陈述式；④ 选 would not understand。",
          "syllabusId": "en-14"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 26,
    "no": "26",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-15",
    "syllabusName": "倒装与强调",
    "title": "倒装与强调",
    "sub": "否定词/only 句首触发倒装，强调句去框架还原",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-15 倒装与强调与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到否定词或 only+状语位于句首，先触发部分倒装：把助动词或 be 动词提到主语前；看到 It is/was…that 框架，先去掉框架还原句子。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> Never <em>had he received</em> such a warm welcome before the ceremony. → Never 置句首，助动词 had 提前到主语 he 前。</li><li><b>反例 ❌</b> Never he had received such a warm welcome. → 否定词置句首却没倒装，助动词仍留在主语后，结构错误。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句首是否为否定词、only+状语或 so/such 引发的倒装触发语？</li><li>触发后是否把助动词/be/情态动词提到了主语前面？</li><li>强调句去掉 It is/was 和 that 后，句子是否仍成分完整？</li></ol><div class=\"note-box\"><b>常见错因：</b>把部分倒装写成全倒装；only 修饰主语时误倒装；强调句误选 which/where。</div><details><summary>想一想</summary><p>Only after the rehearsal ___ how difficult the solo was. 提示：先找 only 修饰的是状语还是主语。</p></details><h3>下一步</h3><p>接着学第 27 个节点「主谓一致」，练习先划插入语、再看齐主语单复数。</p>",
    "tip": "否定词句首助动词提前；强调句去框架后句子仍完整。",
    "mini": {
      "id": "en26m",
      "topic": "倒装与强调",
      "q": "Never ___ such a lively class discussion before the English workshop.",
      "options": [
        "he had joined",
        "had he joined",
        "he joined",
        "joined he"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 句首 Never 是否定词，属于部分倒装触发语；② 部分倒装把助动词 had 提到主语 he 前；③ A、C 仍是陈述语序，D 把动词直接提前属于全倒装，均不符合规则；④ 选 had he joined（B）。",
      "syllabusId": "en-15"
    },
    "levels": {
      "basic": [
        {
          "id": "en26b01",
          "topic": "倒装与强调",
          "q": "Seldom ___ the club win a home game in the past three seasons.",
          "options": [
            "does the club win",
            "the club wins",
            "the club does win",
            "wins the club"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① Seldom 是否定频率副词，置句首触发部分倒装；② 一般现在时借用助动词 does 并提到主语 the club 前；③ B 为陈述语序，C 多保留了陈述结构，D 把动词直接前置属于全倒装；④ 选 does the club win（A）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26b02",
          "topic": "倒装与强调",
          "q": "Only by practicing speeches in the mirror ___ Tom overcome his stage fear.",
          "options": [
            "Tom overcame",
            "did Tom overcome",
            "Tom overcomes",
            "overcame Tom"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① Only 后接方式状语 by practicing…，置句首触发部分倒装；② 过去时借用助动词 did 提前到主语 Tom 前；③ A、C 是陈述语序，D 把实义动词前置属于全倒装，均不对；④ 选 did Tom overcome（B）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26b03",
          "topic": "倒装与强调",
          "q": "It was the handwritten note ___ made the old photo feel special.",
          "options": [
            "who",
            "what",
            "that",
            "which"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 本句为 It is/was…that 强调句框架，被强调部分是物 the handwritten note；② 去掉框架后 the handwritten note made the old photo feel special 成分完整；③ who 只指人，what 不能作强调连词，which 不用于强调句；④ 选 that（C）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26b04",
          "topic": "倒装与强调",
          "q": "Never ___ such a warm welcome before the opening ceremony.",
          "options": [
            "he had received",
            "he did receive",
            "received he",
            "had he received"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① Never 置句首触发部分倒装；② 过去完成时把助动词 had 提到主语 he 前；③ A、B 仍是陈述语序，C 把实义动词直接前置属于全倒装；④ 选 had he received（D）。",
          "syllabusId": "en-15"
        }
      ],
      "improve": [
        {
          "id": "en26i01",
          "topic": "倒装与强调",
          "q": "Not until the lights had gone out ___ how late the night had become.",
          "options": [
            "Lily noticed",
            "did Lily notice",
            "Lily did notice",
            "noticed Lily"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① Not until 位于句首触发部分倒装；② 一般过去时借用助动词 did 提前到主语 Lily 前；③ A、C 为陈述语序，D 把实义动词前置属于全倒装，结构不符；④ 选 did Lily notice（B）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26i02",
          "topic": "倒装与强调",
          "q": "So loudly ___ the rehearsal pianist play that the neighbors knocked on the wall.",
          "options": [
            "the pianist played",
            "the pianist did play",
            "did the pianist play",
            "played the pianist"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① So+副词 loudly 位于句首触发部分倒装；② 过去时借用助动词 did 提前到主语 the pianist 前；③ A、B 是陈述语序，D 把实义动词前置属于全倒装；④ 选 did the pianist play（C）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26i03",
          "topic": "倒装与强调",
          "q": "It was in the small reading room ___ the two classmates first met last autumn.",
          "options": [
            "that",
            "which",
            "where",
            "when"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 被强调部分是地点状语 in the small reading room，框架为 It was…that；② 去掉框架后 the two classmates first met in the small reading room last autumn 完整；③ where 是关系副词不用于强调句，which 指物不作强调连词，when 表时间，均不符；④ 选 that（A）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26i04",
          "topic": "倒装与强调",
          "q": "Rarely ___ a workshop instructor stay after class to answer every last question.",
          "options": [
            "an instructor stays",
            "the instructor does stay",
            "stays an instructor",
            "does an instructor stay"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① Rarely 是否定频率副词，置句首触发部分倒装；② 一般现在时借用助动词 does 提前到主语 an instructor 前；③ A、B 为陈述语序，C 把动词直接前置属于全倒装；④ 选 does an instructor stay（D）。",
          "syllabusId": "en-15"
        }
      ],
      "challenge": [
        {
          "id": "en26c01",
          "topic": "倒装与强调",
          "q": "Not a single page of the draft ___ back to the editor before the deadline.",
          "options": [
            "the author sent",
            "the author did send",
            "did the author send",
            "sent the author"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 否定名词短语 Not a single page 位于句首触发部分倒装；② 过去时借用助动词 did 提前到主语 the author 前；③ A、B 是陈述语序，D 把实义动词前置属于全倒装；④ 选 did the author send（C）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26c02",
          "topic": "倒装与强调",
          "q": "It was the repeated feedback from his tutor ___ helped him restructure the whole paper.",
          "options": [
            "who",
            "that",
            "which",
            "what"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 被强调部分是事物 the repeated feedback，框架为 It was…that；② 去掉框架后 the repeated feedback helped him restructure the whole paper 完整；③ who 只指人，which 不作强调连词，what 不能引导强调句；④ 选 that（B）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26c03",
          "topic": "倒装与强调",
          "q": "Only when the last applause died away ___ the singer breathe a sigh of relief.",
          "options": [
            "did the singer breathe",
            "the singer breathed",
            "the singer did breathe",
            "breathed the singer"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① Only+时间状语从句位于句首触发部分倒装；② 过去时借用助动词 did 提前到主语 the singer 前；③ B、C 为陈述语序，D 把实义动词前置属于全倒装；④ 选 did the singer breathe（A）。",
          "syllabusId": "en-15"
        },
        {
          "id": "en26c04",
          "topic": "倒装与强调",
          "q": "Hardly ___ the community center when volunteers began to hand out refreshments.",
          "options": [
            "the visitors arrived",
            "arrived the visitors",
            "the visitors did arrive",
            "had the visitors arrived"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① Hardly…when 结构中 Hardly 置句首触发部分倒装；② 先于 began 完成的动作用过去完成时，助动词 had 提前到主语 the visitors 前；③ A、C 是陈述语序且时态不当，B 为全倒装；④ 选 had the visitors arrived（D）。",
          "syllabusId": "en-15"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 27,
    "no": "27",
    "moduleId": 3,
    "moduleNo": "03",
    "moduleTitle": "从句与特殊句式",
    "syllabusId": "en-16",
    "syllabusName": "主谓一致",
    "title": "主谓一致",
    "sub": "划掉插入语，并列连词就近看齐主语",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-16 主谓一致与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先划掉 with/as well as/together with 等插入短语找真主语；并列连词就近时看齐紧邻主语；记住 the number of 用单数、a number of 用复数。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> Tom, as well as his roommates, <em>gets</em> up early on Saturday. → 划掉 as well as 短语，真主语 Tom 单数，谓语用 gets。</li><li><b>反例 ❌</b> Tom, as well as his roommates, <em>get</em> up early. → 被插入短语里的复数名词带偏，谓语没有跟真主语一致。</li></ul><h3>判据（做完自问三句）</h3><ol><li>主语后有没有 with/as well as/together with 插入短语，是否已划掉？</li><li>neither…nor / either…or 下是否按就近原则看齐紧邻主语？</li><li>the number of 与 a number of 是否分别用单数、复数？</li></ol><div class=\"note-box\"><b>常见错因：</b>被插入短语中的复数名词带偏；就近原则看成就远；把 a number of 误当单数。</div><details><summary>想一想</summary><p>Neither the coach nor the players ___ allowed to leave early. 提示：空格前最近的主语是哪一个？</p></details><h3>下一步</h3><p>接着学第 28 个节点「首句定主题抓基调」，进入完形填空：先读首句定话题与褒贬方向。</p>",
    "tip": "插入语先划掉；并列连词就近；the number of 单、a number of 复。",
    "mini": {
      "id": "en27m",
      "topic": "主谓一致",
      "q": "The box together with two notebooks ___ on the desk by the window.",
      "options": [
        "are",
        "were",
        "is",
        "have been"
      ],
      "answer": 2,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 划掉 together with two notebooks 这一插入短语；② 真主语 the box 为单数，谓语用单数；③ A、B、D 都是复数形式，被插入短语里的 notebooks 带偏；④ 选 is（C）。",
      "syllabusId": "en-16"
    },
    "levels": {
      "basic": [
        {
          "id": "en27b01",
          "topic": "主谓一致",
          "q": "Neither the coach nor the players ___ allowed to leave the field early.",
          "options": [
            "are",
            "is",
            "was",
            "has been"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① neither…nor 结构按就近原则，看齐紧邻主语 the players；② players 为复数，谓语用复数 are；③ B、C、D 都是单数形式，错按就近之前的 the coach 判定；④ 选 are（A）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27b02",
          "topic": "主谓一致",
          "q": "A number of students ___ waiting outside the language lab.",
          "options": [
            "is",
            "are",
            "was",
            "has been"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① a number of 表示「许多」，后接复数名词，谓语用复数；② 主语 a number of students 为复数；③ A、C、D 均为单数形式，把 a number of 误当成 the number of；④ 选 are（B）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27b03",
          "topic": "主谓一致",
          "q": "The number of registered applicants ___ beyond the organizers' expectation.",
          "options": [
            "are",
            "were",
            "is",
            "have been"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① the number of 表示「……的数量」，作整体看待，谓语用单数；② 主语 the number 为单数；③ A、B、D 都是复数形式，错按复数名词 applicants 判定；④ 选 is（C）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27b04",
          "topic": "主谓一致",
          "q": "Tom, as well as his two roommates, ___ up early on Saturday to practice the oral test.",
          "options": [
            "get",
            "are getting",
            "have got",
            "gets"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先划掉 as well as his two roommates 这一插入短语，不把它算进主语；② 真主语 Tom 为单数，谓语要用单数 gets；③ A、B、C 都是复数形式，被插入短语里的 roommates 带偏；④ 选 gets（D）。",
          "syllabusId": "en-16"
        }
      ],
      "improve": [
        {
          "id": "en27i01",
          "topic": "主谓一致",
          "q": "Either the manager or the clerks ___ to sign the delivery list before noon.",
          "options": [
            "needs",
            "need",
            "is needing",
            "has needed"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① either…or 按就近原则看齐紧邻主语 the clerks；② clerks 为复数，谓语用复数 need；③ A、C、D 均为单数形式，错按 the manager 判定；④ 选 need（B）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27i02",
          "topic": "主谓一致",
          "q": "The professor, together with his research assistants, ___ attending the online seminar tonight.",
          "options": [
            "is",
            "are",
            "were",
            "have been"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先划掉 together with his research assistants 插入短语，只看主语本身；② 真主语 the professor 为单数，谓语用单数 is；③ B、C、D 都是复数形式，被 assistants 带偏；④ 选 is（A）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27i03",
          "topic": "主谓一致",
          "q": "Neither the teacher nor the textbooks ___ mention that irregular verb form.",
          "options": [
            "does",
            "do",
            "has",
            "was"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① neither…nor 就近看齐紧邻主语 the textbooks；② textbooks 为复数，助动词用复数 do；③ A、C、D 都是单数形式，错按 the teacher 判定；④ 选 do（D）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27i04",
          "topic": "主谓一致",
          "q": "A number of old magazines in the reading corner ___ been donated by retired teachers.",
          "options": [
            "has",
            "is",
            "have",
            "was"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① a number of 后接复数名词，谓语用复数；② 与 been 搭配的复数助动词为 have；③ A、D 为单数，B 不能与 been 构成完成式；④ 选 have（C）。",
          "syllabusId": "en-16"
        }
      ],
      "challenge": [
        {
          "id": "en27c01",
          "topic": "主谓一致",
          "q": "Each of the handwritten notes ___ a different piece of advice for the new students.",
          "options": [
            "carry",
            "carries",
            "are carrying",
            "have carried"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① each 作主语中心词时表单数，谓语用单数；② 主语 each of the notes 视为单数，选 carries；③ A、C、D 都是复数形式，被后面的 notes 带偏；④ 选 carries（B）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27c02",
          "topic": "主谓一致",
          "q": "The list of exam topics and reference books ___ posted on the bulletin board yesterday.",
          "options": [
            "were",
            "are",
            "have been",
            "was"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 划掉 of exam topics and reference books 介词短语，真主语 the list 为单数；② yesterday 表过去，单数过去式用 was；③ A、B、C 均为复数形式，被短语里的 books 带偏；④ 选 was（D）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27c03",
          "topic": "主谓一致",
          "q": "Neither the essays nor the recorded interview ___ included in the course pack.",
          "options": [
            "is",
            "are",
            "were",
            "have been"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① neither…nor 结构按就近原则，看齐紧邻主语 the recorded interview；② interview 为单数，谓语用单数 is；③ B、C、D 都是复数形式，错按前面的 essays 判定；④ 选 is（A）。",
          "syllabusId": "en-16"
        },
        {
          "id": "en27c04",
          "topic": "主谓一致",
          "q": "Mary, together with her classmates from the debate club, ___ preparing for the final match this weekend.",
          "options": [
            "are",
            "were",
            "is",
            "have been"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先划掉 together with her classmates 插入短语，真主语只看 Mary；② Mary 为单数，谓语用单数 is；③ A、B、D 都是复数形式，被 classmates 带偏；④ 选 is（C）。",
          "syllabusId": "en-16"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 28,
    "no": "28",
    "moduleId": 4,
    "moduleNo": "04",
    "moduleTitle": "完形填空：语境与搭配",
    "syllabusId": "en-26",
    "syllabusName": "完形填空语境理解",
    "title": "首句定主题抓基调",
    "sub": "读首句定话题、时态与褒贬基调",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-26 完形填空语境理解与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>完形首句一般不设空：先精读首句，圈出主角、场景、核心事件和情感词，定下话题与褒贬基调，再拿这个方向去筛选项。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 首句「Lily joined a pottery workshop」，后文选 nervous、appreciated 等贴合课堂尝试的基调；与场景无关的商场、机场类选项先排除。</li><li><b>反例 ❌</b> 不读首句直接看选项，按单句通顺选词，选了与主线场景无关的词，导致后文语境接不上。</li></ul><h3>判据（做完自问三句）</h3><ol><li>首句的主角、场景、核心事件分别是什么？</li><li>首句带正面还是负面情感，后文选项是否与这个方向一致？</li><li>话题不符的选项是否已先排除？</li></ol><div class=\"note-box\"><b>常见错因：</b>只看空格所在句子的通顺度，忽略首句定下的话题和基调；把中性叙述误读成强烈褒贬。</div><details><summary>想一想</summary><p>首句「After three failed attempts, Mei signed up again.」后文最可能褒扬哪种品质？提示：抓住 again 与 failed 的对比。</p></details><h3>下一步</h3><p>接着学第 29 个节点「逻辑关系词判定」，按转折、因果、递进、举例四类句间关系选连接词。</p>",
    "tip": "首句定主角、场景与褒贬；方向相反的选项先排除。",
    "mini": {
      "id": "en28m",
      "topic": "首句定主题抓基调",
      "q": "The first sentence of a cloze reads: \"Lily had saved pocket money for months to buy her first violin.\" The main tone of the passage is likely ___.",
      "options": [
        "indifferent",
        "hopeful and earnest",
        "dismissive",
        "frightened"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 首句主角 Lily 攒钱数月买第一把小提琴，事件带期待感；② 基调应为正面、认真的；③ indifferent 与 dismissive 是冷淡，frightened 是害怕，均与首句方向不符；④ 选 hopeful and earnest（B）。",
      "syllabusId": "en-26"
    },
    "levels": {
      "basic": [
        {
          "id": "en28b01",
          "topic": "首句定主题抓基调",
          "q": "A cloze opens with \"Tom had spent every winter holiday in his grandfather's mountain village.\" The passage tone is most likely ___.",
          "options": [
            "warm and familiar",
            "cold and formal",
            "angry and disappointed",
            "frightened and silent"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句讲 Tom 每年寒假都在祖父山村，场景是家庭旧居；② 基调偏亲切熟悉；③ cold and formal 冷淡正式，angry 与 frightened 情感方向相反，均与首句不符；④ 选 warm and familiar（A）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en28b02",
          "topic": "首句定主题抓基调",
          "q": "A cloze opens with \"Ms. Wang's first year as head librarian was full of small problems.\" The narrator's overall attitude is likely ___.",
          "options": [
            "admiring",
            "matter-of-fact",
            "joyful",
            "indifferent"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句客观陈述第一年遇到小问题，没有强烈褒贬；② 叙述口径偏平实；③ admiring 与 joyful 是拔高的正面态度，indifferent 是漠不关心，都超出首句语气；④ 选 matter-of-fact（B）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en28b03",
          "topic": "首句定主题抓基调",
          "q": "The opening line: \"After three failed attempts, Mei still signed up for the speech contest again.\" The story most likely emphasizes ___.",
          "options": [
            "luck and chance",
            "family pressure",
            "perseverance",
            "quiet boredom"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句对比三次失败与再次报名，突出不放弃；② 落点是坚持与勇气；③ luck and chance 讲运气，family pressure 讲外力，quiet boredom 讲厌倦，均与 again 传达的方向不符；④ 选 perseverance（C）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en28b04",
          "topic": "首句定主题抓基调",
          "q": "The first sentence: \"The old wooden bridge had stood over the river for nearly a hundred years.\" The topic is most likely ___.",
          "options": [
            "a modern shopping mall",
            "a worn-out local landmark",
            "an international airport",
            "a sports stadium"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句主角是百年老木桥，场景为地方旧物；② 话题应为老旧地标；③ modern mall、airport、stadium 与老桥场景完全不符；④ 选 a worn-out local landmark（D）。",
          "syllabusId": "en-26"
        }
      ],
      "improve": [
        {
          "id": "en28i01",
          "topic": "首句定主题抓基调",
          "q": "A cloze opens: \"On the first day of the computer class, the sixty-year-old learner wrote every step in a small notebook.\" Which word best fits the overall mood?",
          "options": [
            "careful and earnest",
            "careless and rushed",
            "nervous and hostile",
            "proud and dismissive"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 首句细节：把每一步记进小本子，体现认真；② 基调是踏实恳切；③ careless 与 hostile 方向负面，proud and dismissive 是傲慢，均与记笔记的细节不符；④ 选 careful and earnest（C）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en28i02",
          "topic": "首句定主题抓基调",
          "q": "Opening: \"The newcomers found the workshop quiet, and the other participants hardly looked up.\" The atmosphere is likely ___.",
          "options": [
            "cold and distant",
            "warm and welcoming",
            "noisy and cheerful",
            "lively and casual"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 首句细节：安静、旁人不抬头，互动很少；② 氛围偏疏远；③ warm、cheerful、lively 都是热闹热情，与 hardly looked up 的细节相反；④ 选 cold and distant（A）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en28i03",
          "topic": "首句定主题抓基调",
          "q": "The opening sentence tells us the hero is repairing an old bicycle he rescued from a junkyard. His later workshop will most likely be described ___.",
          "options": [
            "purely comic",
            "coldly scientific",
            "totally imaginary",
            "affectionately and in detail"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 首句讲从废车场救回旧自行车，带有爱惜之意；② 后文描写会细致而有感情；③ purely comic 只讲滑稽，coldly scientific 讲冷硬分析，totally imaginary 讲虚构，都与爱惜旧物不符；④ 选 affectionately and in detail（D）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en28i04",
          "topic": "首句定主题抓基调",
          "q": "The cloze begins \"Although the recipe looked simple, every step of the baking test surprised the class.\" The narrator's tone toward the task is likely ___.",
          "options": [
            "bored",
            "surprised and curious",
            "angry and tired",
            "completely indifferent"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 首句转折：看似简单却步步出人意料；② 叙述带意外与好奇；③ bored、angry、indifferent 都是负面冷漠，与 surprised 的线索不符；④ 选 surprised and curious（B）。",
          "syllabusId": "en-26"
        }
      ],
      "challenge": [
        {
          "id": "en28c01",
          "topic": "首句定主题抓基调",
          "q": "Choose the best word for blank 1.",
          "options": [
            "confident",
            "nervous",
            "proud",
            "bored"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 首句定下 Lily 初次参加陶艺工坊的场景；② 空后说她以前从没碰过陶土，初次上手应偏紧张；③ confident 与 proud 是自信自豪，bored 是厌倦，都与第一次尝试的处境不符；④ 选 nervous（B）。",
          "syllabusId": "en-26",
          "passage": "Last Saturday morning, Lily joined a small pottery workshop held in the community center. The room smelled of wet clay, and each table was piled with clay, wooden tools and damp cloths. At first, Lily felt ____1____ because she had never touched clay before, but the teacher moved slowly and encouraged every learner to try again.\n\nBy noon, her uneven bowl had finally taken shape. She held it up carefully, and the other learners around the table ____2____ and praised her first work. She realized that clumsy hands could still produce something ____3____ when given enough time and patient guidance.\n\nOn the way home, Lily did not feel tired at all. She already looked forward to the next ____4____, planning to make a mug for her grandmother.",
          "passageLabel": "Cloze · 节点 28"
        },
        {
          "id": "en28c02",
          "topic": "首句定主题抓基调",
          "q": "Choose the best word for blank 2.",
          "options": [
            "smiled",
            "ignored",
            "doubted",
            "forgot"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 段首基调是学员互相鼓励、完成第一件作品；② 并列动词后是 praised，前面应同为正面反应；③ ignored、doubted 是负面反应，forgot 与表扬并列不通；④ 选 smiled（A）。",
          "syllabusId": "en-26",
          "passage": "Last Saturday morning, Lily joined a small pottery workshop held in the community center. The room smelled of wet clay, and each table was piled with clay, wooden tools and damp cloths. At first, Lily felt ____1____ because she had never touched clay before, but the teacher moved slowly and encouraged every learner to try again.\n\nBy noon, her uneven bowl had finally taken shape. She held it up carefully, and the other learners around the table ____2____ and praised her first work. She realized that clumsy hands could still produce something ____3____ when given enough time and patient guidance.\n\nOn the way home, Lily did not feel tired at all. She already looked forward to the next ____4____, planning to make a mug for her grandmother.",
          "passageLabel": "Cloze · 节点 28"
        },
        {
          "id": "en28c03",
          "topic": "首句定主题抓基调",
          "q": "Choose the best word for blank 3.",
          "options": [
            "terrible",
            "broken",
            "useful",
            "heavy"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 全文基调正向：笨拙的手在耐心指导下也能做出成品；② something 后应为正面评价；③ terrible、broken 是负面，heavy 与评价语境无关；④ 选 useful（C）。",
          "syllabusId": "en-26",
          "passage": "Last Saturday morning, Lily joined a small pottery workshop held in the community center. The room smelled of wet clay, and each table was piled with clay, wooden tools and damp cloths. At first, Lily felt ____1____ because she had never touched clay before, but the teacher moved slowly and encouraged every learner to try again.\n\nBy noon, her uneven bowl had finally taken shape. She held it up carefully, and the other learners around the table ____2____ and praised her first work. She realized that clumsy hands could still produce something ____3____ when given enough time and patient guidance.\n\nOn the way home, Lily did not feel tired at all. She already looked forward to the next ____4____, planning to make a mug for her grandmother.",
          "passageLabel": "Cloze · 节点 28"
        },
        {
          "id": "en28c04",
          "topic": "首句定主题抓基调",
          "q": "Choose the best word for blank 4.",
          "options": [
            "meal",
            "holiday",
            "lecture",
            "session"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 首句话题是陶艺工坊活动，结尾期待下一次同类安排；② next 后应指下一次工坊时段；③ meal、holiday、lecture 都偏离陶艺活动话题；④ 选 session（D）。",
          "syllabusId": "en-26",
          "passage": "Last Saturday morning, Lily joined a small pottery workshop held in the community center. The room smelled of wet clay, and each table was piled with clay, wooden tools and damp cloths. At first, Lily felt ____1____ because she had never touched clay before, but the teacher moved slowly and encouraged every learner to try again.\n\nBy noon, her uneven bowl had finally taken shape. She held it up carefully, and the other learners around the table ____2____ and praised her first work. She realized that clumsy hands could still produce something ____3____ when given enough time and patient guidance.\n\nOn the way home, Lily did not feel tired at all. She already looked forward to the next ____4____, planning to make a mug for her grandmother.",
          "passageLabel": "Cloze · 节点 28"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 29,
    "no": "29",
    "moduleId": 4,
    "moduleNo": "04",
    "moduleTitle": "完形填空：语境与搭配",
    "syllabusId": "en-26",
    "syllabusName": "完形填空语境理解",
    "title": "逻辑关系词判定",
    "sub": "按转折、因果、递进、举例判定连接词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-26 完形填空语境理解与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先读空格前后两句，判断语义方向：相反用 but/however/although，相承因果用 because/so/therefore，同向补充用 also/besides，具体展开用 for example。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 前句「练习又累又长」，后句「大家开始期待」，方向相反，选 <em>but</em> 表转折。</li><li><b>反例 ❌</b> 前后方向相反却选 therefore，把转折误判成因果，句间逻辑与连接词冲突。</li></ul><h3>判据（做完自问三句）</h3><ol><li>前后两句是同向延续还是反向转折？</li><li>是原因结果、补充递进还是举例展开？</li><li>所选连接词是否与前后语义方向一致？</li></ol><div class=\"note-box\"><b>常见错因：</b>把 however 与 therefore 混用；although 与 but 并用；只看连接词本身意思，不核对前后语义方向。</div><details><summary>想一想</summary><p>「The shop is narrow and dusty, ___ regular customers keep coming back.」该填转折还是因果？提示：比较两句的情感方向。</p></details><h3>下一步</h3><p>接着学第 30 个节点「上下文复现线索」，用原词、近义反义和代词指代锁定同指对象。</p>",
    "tip": "先判前后同向还是反向，再选转折、因果、递进或举例。",
    "mini": {
      "id": "en29m",
      "topic": "逻辑关系词判定",
      "q": "The rehearsal ran late, ___ the students kept practicing the last chorus.",
      "options": [
        "so",
        "but",
        "because",
        "therefore"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 前句「排练拖到很晚」，后句「学生仍在练最后一段合唱」；② 晚了仍坚持，方向相反，为转折；③ so、therefore 表结果，because 表原因，都不能连接相反方向；④ 选 but（B）。",
      "syllabusId": "en-26"
    },
    "levels": {
      "basic": [
        {
          "id": "en29b01",
          "topic": "逻辑关系词判定",
          "q": "The morning schedule was crowded, ___ Mei still finished all the drills before lunch.",
          "options": [
            "but",
            "so",
            "because",
            "besides"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句日程拥挤，后句仍完成全部练习，方向相反；② 判定为转折；③ so 表结果，because 表原因，besides 表递进补充，均不能连接相反方向；④ 选 but（A）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en29b02",
          "topic": "逻辑关系词判定",
          "q": "Tom missed the last bus; ___, he had to walk home in the rain.",
          "options": [
            "however",
            "therefore",
            "although",
            "for example"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句错过末班车，后句冒雨步行回家，前后为因果结果；② 判定用结果连接词；③ however 表转折，although 引导让步，for example 表举例，均不符因果；④ 选 therefore（B）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en29b03",
          "topic": "逻辑关系词判定",
          "q": "___ the lesson was difficult at first, the learners gradually caught up after extra practice.",
          "options": [
            "Because",
            "So",
            "Although",
            "Besides"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句课程起初难，后句额外练习后跟上，前后让步转折；② 句首用 Although；③ Because 表原因，So 表结果，Besides 表递进，均不引导让步；④ 选 Although（C）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en29b04",
          "topic": "逻辑关系词判定",
          "q": "The reading room is quiet and well lit; ___, it offers free reference books to every visitor.",
          "options": [
            "but",
            "however",
            "because",
            "besides"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句讲安静明亮，后句又提供免费参考书，同向补充；② 判定为递进；③ but、however 表转折，because 表原因，均不符同向补充；④ 选 besides（D）。",
          "syllabusId": "en-26"
        }
      ],
      "improve": [
        {
          "id": "en29i01",
          "topic": "逻辑关系词判定",
          "q": "The villagers had no regular bus service for years; ___, young people still chose to stay and open small shops.",
          "options": [
            "therefore",
            "besides",
            "however",
            "for example"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前句多年不通公交，后句年轻人仍留下开店，方向相反；② 判定为转折；③ therefore 表结果，besides 表递进，for example 表举例，均不符转折；④ 选 however（C）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en29i02",
          "topic": "逻辑关系词判定",
          "q": "___ the deadline was only three days away, the team divided the tasks and finished on time.",
          "options": [
            "Although",
            "Because",
            "So",
            "For example"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前句期限只剩三天，后句分工后按时完成，前后让步转折；② 句首用 Although；③ Because 表原因，So 表结果，For example 表举例，均不引导让步；④ 选 Although（A）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en29i03",
          "topic": "逻辑关系词判定",
          "q": "The writing course covers paragraph structure; ___, it teaches how to choose a clear topic.",
          "options": [
            "however",
            "but",
            "therefore",
            "besides"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前句讲段落结构，后句补充讲选题，同向叠加；② 判定为递进；③ however、but 表转折，therefore 表结果，均不符补充；④ 选 besides（D）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en29i04",
          "topic": "逻辑关系词判定",
          "q": "The old machine broke down again; ___, the repairman had to order a rare spare part.",
          "options": [
            "however",
            "so",
            "although",
            "besides"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前句机器再次故障，后句必须订购稀有零件，前后为因果结果；② 判定用结果连接词；③ however 表转折，although 表让步，besides 表递进，均不符因果；④ 选 so（B）。",
          "syllabusId": "en-26"
        }
      ],
      "challenge": [
        {
          "id": "en29c01",
          "topic": "逻辑关系词判定",
          "q": "Choose the best word for blank 1.",
          "options": [
            "and",
            "but",
            "so",
            "because"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前句店面狭小积灰，后句老顾客仍常回来，方向相反；② 判定为转折；③ and 表并列，so 表结果，because 表原因，均不能连接相反方向；④ 选 but（B）。",
          "syllabusId": "en-26",
          "passage": "Mr. Li runs a small second-hand bookshop near the college. The shop is narrow and dusty, ____1____ regular customers keep coming back for its quiet corner and cheap paperbacks.\n\nMany visitors first walk in by chance. ____2____ a student may stop to borrow a dictionary and end up staying for an hour, enjoying the old shelves and soft music.\n\nThe shop does not sell expensive gifts or fancy stationery. ____3____, its income comes mostly from worn paperbacks and old magazines. Mr. Li knows most regular readers by name, ____4____ the shop feels less like a business and more like a shared reading room.",
          "passageLabel": "Cloze · 节点 29"
        },
        {
          "id": "en29c02",
          "topic": "逻辑关系词判定",
          "q": "Choose the best word for blank 2.",
          "options": [
            "For example",
            "However",
            "Besides",
            "Therefore"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前句说很多访客偶然进店，空后用一个学生的具体情形展开；② 判定为举例；③ However 表转折，Besides 表递进，Therefore 表结果，均不用于举例；④ 选 For example（A）。",
          "syllabusId": "en-26",
          "passage": "Mr. Li runs a small second-hand bookshop near the college. The shop is narrow and dusty, ____1____ regular customers keep coming back for its quiet corner and cheap paperbacks.\n\nMany visitors first walk in by chance. ____2____ a student may stop to borrow a dictionary and end up staying for an hour, enjoying the old shelves and soft music.\n\nThe shop does not sell expensive gifts or fancy stationery. ____3____, its income comes mostly from worn paperbacks and old magazines. Mr. Li knows most regular readers by name, ____4____ the shop feels less like a business and more like a shared reading room.",
          "passageLabel": "Cloze · 节点 29"
        },
        {
          "id": "en29c03",
          "topic": "逻辑关系词判定",
          "q": "Choose the best word for blank 3.",
          "options": [
            "Besides",
            "However",
            "Therefore",
            "Although"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前句不卖昂贵礼品和花哨文具，后句收入主要靠旧平装书和旧杂志，前后相承说明经营内容；② 判定为结果承接；③ Besides 表递进，However 表转折，Although 表让步，均不符承接；④ 选 Therefore（C）。",
          "syllabusId": "en-26",
          "passage": "Mr. Li runs a small second-hand bookshop near the college. The shop is narrow and dusty, ____1____ regular customers keep coming back for its quiet corner and cheap paperbacks.\n\nMany visitors first walk in by chance. ____2____ a student may stop to borrow a dictionary and end up staying for an hour, enjoying the old shelves and soft music.\n\nThe shop does not sell expensive gifts or fancy stationery. ____3____, its income comes mostly from worn paperbacks and old magazines. Mr. Li knows most regular readers by name, ____4____ the shop feels less like a business and more like a shared reading room.",
          "passageLabel": "Cloze · 节点 29"
        },
        {
          "id": "en29c04",
          "topic": "逻辑关系词判定",
          "q": "Choose the best word for blank 4.",
          "options": [
            "but",
            "because",
            "although",
            "so"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前句店主能叫出常客名字，后句书店更像共享阅览室，前后为因果结果；② 判定用结果连接词；③ but 表转折，because 表原因，although 表让步，均不符结果；④ 选 so（D）。",
          "syllabusId": "en-26",
          "passage": "Mr. Li runs a small second-hand bookshop near the college. The shop is narrow and dusty, ____1____ regular customers keep coming back for its quiet corner and cheap paperbacks.\n\nMany visitors first walk in by chance. ____2____ a student may stop to borrow a dictionary and end up staying for an hour, enjoying the old shelves and soft music.\n\nThe shop does not sell expensive gifts or fancy stationery. ____3____, its income comes mostly from worn paperbacks and old magazines. Mr. Li knows most regular readers by name, ____4____ the shop feels less like a business and more like a shared reading room.",
          "passageLabel": "Cloze · 节点 29"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 30,
    "no": "30",
    "moduleId": 4,
    "moduleNo": "04",
    "moduleTitle": "完形填空：语境与搭配",
    "syllabusId": "en-26",
    "syllabusName": "完形填空语境理解",
    "title": "上下文复现线索",
    "sub": "原词、近义反义与代词指代锁定对象",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-26 完形填空语境理解与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>找空格时由近及远检索：原词复现、同义/反义复现、代词 it/they/this/that 锁定与前文同指的对象，再代回原句验证。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 前文「a regular visitor brought a jar of jam」，后文空格用 <em>it</em> 指代这罐果酱，指代对象明确。</li><li><b>反例 ❌</b> 见复数名词就用 it、见单数名词就用 they，代词与所指单复数或概念不一致，指代落空。</li></ul><h3>判据（做完自问三句）</h3><ol><li>空格对应的名词在前文哪里出现过，是原词还是同义/反义？</li><li>代词指代的对象是单数还是复数，是人、物还是抽象概念？</li><li>代回原句后，指代是否清楚、语义是否连贯？</li></ol><div class=\"note-box\"><b>常见错因：</b>只盯本句找指代，忽略前文复现的概念；代词与先行词单复数不一致；把近义复现当成同根词误选。</div><details><summary>想一想</summary><p>「The kitchen serves warm meals to elderly residents, and ___ always look forward to the lunch.」提示：空格后动词 look 是复数形式。</p></details><h3>下一步</h3><p>接着学第 31 个节点「固定搭配与短语动词锁定」，按空格前后的介词和宾语框架锁定词块。</p>",
    "tip": "由近及远找复现；代词单复数与人称必须与先行词一致。",
    "mini": {
      "id": "en30m",
      "topic": "上下文复现线索",
      "q": "The old lamp flickered on the desk; ___ had been left on all night.",
      "options": [
        "it",
        "they",
        "she",
        "one"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 前文先行词 the old lamp 是单数事物；② 空格处用单数代词 it 指代；③ they 表复数，she 指人，one 表泛指同类，均与 lamp 不符；④ 选 it（A）。",
      "syllabusId": "en-26"
    },
    "levels": {
      "basic": [
        {
          "id": "en30b01",
          "topic": "上下文复现线索",
          "q": "The children carried their tents to the campsite; ___ were pitched near the stream.",
          "options": [
            "it",
            "they",
            "he",
            "this"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 their tents 为复数事物；② 空格处用复数代词 they 指代；③ it、this 表单数，he 指人，均与 tents 单复数或概念不符；④ 选 they（B）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en30b02",
          "topic": "上下文复现线索",
          "q": "Mei bought a vintage notebook, and ___ was filled with handwritten class notes.",
          "options": [
            "they",
            "those",
            "it",
            "one"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 a vintage notebook 为单数事物；② 用单数代词 it 指代这本笔记本；③ they、those 表复数，one 泛指同类，均不符；④ 选 it（C）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en30b03",
          "topic": "上下文复现线索",
          "q": "The workshop was full of wooden tools and damp cloths; ___ helped each learner shape a small clay bowl.",
          "options": [
            "These tools",
            "This cloth",
            "That lamp",
            "Those books"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前文复现概念是 wooden tools and damp cloths；② 帮助塑形的是这些工具；③ This cloth 只指一块布，That lamp、Those books 在前文未出现，概念不符；④ 选 These tools（A）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en30b04",
          "topic": "上下文复现线索",
          "q": "The coach's patient encouragement mattered most; ___ kept Tom calm on stage.",
          "options": [
            "they",
            "those",
            "this",
            "it"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先行词 the coach's patient encouragement 为单数抽象概念；② 用单数代词 it 指代这份鼓励；③ they、those 表复数，this 作指示词不能直接承接抽象主语，均不符；④ 选 it（D）。",
          "syllabusId": "en-26"
        }
      ],
      "improve": [
        {
          "id": "en30i01",
          "topic": "上下文复现线索",
          "q": "The reading corner offered worn paperbacks and old magazines; most regular readers enjoyed ___ for their quiet stories.",
          "options": [
            "them",
            "it",
            "him",
            "one"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 worn paperbacks and old magazines 为复数事物；② 用复数代词 them 指代这些读物；③ it 表单数，him 指人，one 泛指同类，均不符；④ 选 them（A）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en30i02",
          "topic": "上下文复现线索",
          "q": "The new syllabus listed twenty-five knowledge points; each of ___ would be reviewed before the exam.",
          "options": [
            "it",
            "its",
            "them",
            "that"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 twenty-five knowledge points 为复数；② each of 后要接复数宾格 them；③ it、that 表单数，its 是物主代词不能作宾语，均不符；④ 选 them（C）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en30i03",
          "topic": "上下文复现线索",
          "q": "The villagers preserved an old wooden bridge; ___ had stood over the river for nearly a hundred years.",
          "options": [
            "they",
            "this",
            "these",
            "it"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先行词 an old wooden bridge 为单数事物；② 用单数代词 it 指代这座桥；③ they、these 表复数，this 作指示词不直接承接先行词，均不符；④ 选 it（D）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en30i04",
          "topic": "上下文复现线索",
          "q": "The pottery workshop encouraged clumsy hands; a first uneven bowl could still become a ___ piece after patient guidance.",
          "options": [
            "useless",
            "useful",
            "broken",
            "heavy"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前文复现线索：学习者完成第一件作品并被表扬，基调正面；② 空格应为正面评价词，与 useless 构成反义复现；③ broken、heavy 与评价语境无关，useless 方向相反；④ 选 useful（B）。",
          "syllabusId": "en-26"
        }
      ],
      "challenge": [
        {
          "id": "en30c01",
          "topic": "上下文复现线索",
          "q": "Choose the best word for blank 1.",
          "options": [
            "she",
            "they",
            "it",
            "one"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前文复现对象是 elderly residents（复数人）；② 空格后 look 为复数动词，代词用 they；③ she 指单数女性，it 指物，one 泛指，均与 residents 不符；④ 选 they（B）。",
          "syllabusId": "en-26",
          "passage": "Anna volunteers at a community kitchen every Saturday. The kitchen serves warm meals to elderly residents who live alone, and ____1____ always look forward to the weekly lunch.\n\nLast winter, a regular visitor brought in a jar of homemade jam. The kitchen volunteers accepted ____2____ gratefully and shared it with the other guests.\n\nMany elderly residents feel lonely after their children move away. Small acts like a hot meal or a friendly chat make ____3____ feel welcome in the neighborhood.\n\nAnna enjoys this work not because of praise, but because she can see real changes. Every smiling face at the table reminds her why ____4____ matters.",
          "passageLabel": "Cloze · 节点 30"
        },
        {
          "id": "en30c02",
          "topic": "上下文复现线索",
          "q": "Choose the best word for blank 2.",
          "options": [
            "them",
            "him",
            "it",
            "her"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前文复现对象是 a jar of homemade jam（单数事物）；② 志愿者感激地收下它，用单数代词 it；③ them 表复数，him、her 指人，均与果酱不符；④ 选 it（C）。",
          "syllabusId": "en-26",
          "passage": "Anna volunteers at a community kitchen every Saturday. The kitchen serves warm meals to elderly residents who live alone, and ____1____ always look forward to the weekly lunch.\n\nLast winter, a regular visitor brought in a jar of homemade jam. The kitchen volunteers accepted ____2____ gratefully and shared it with the other guests.\n\nMany elderly residents feel lonely after their children move away. Small acts like a hot meal or a friendly chat make ____3____ feel welcome in the neighborhood.\n\nAnna enjoys this work not because of praise, but because she can see real changes. Every smiling face at the table reminds her why ____4____ matters.",
          "passageLabel": "Cloze · 节点 30"
        },
        {
          "id": "en30c03",
          "topic": "上下文复现线索",
          "q": "Choose the best word for blank 3.",
          "options": [
            "him",
            "it",
            "her",
            "them"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前文复现对象是 Many elderly residents（复数人）；② make 后面接复数宾格 them；③ him、her 是单数人称代词，it 指物，都与 residents 不符；④ 选 them（D）。",
          "syllabusId": "en-26",
          "passage": "Anna volunteers at a community kitchen every Saturday. The kitchen serves warm meals to elderly residents who live alone, and ____1____ always look forward to the weekly lunch.\n\nLast winter, a regular visitor brought in a jar of homemade jam. The kitchen volunteers accepted ____2____ gratefully and shared it with the other guests.\n\nMany elderly residents feel lonely after their children move away. Small acts like a hot meal or a friendly chat make ____3____ feel welcome in the neighborhood.\n\nAnna enjoys this work not because of praise, but because she can see real changes. Every smiling face at the table reminds her why ____4____ matters.",
          "passageLabel": "Cloze · 节点 30"
        },
        {
          "id": "en30c04",
          "topic": "上下文复现线索",
          "q": "Choose the best word for blank 4.",
          "options": [
            "this work",
            "this meal",
            "this chair",
            "this street"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前文复现概念是 Anna 在社区厨房做的志愿工作；② why 后应指这份工作；③ this meal、this chair、this street 都是局部事物，与「real changes」和上文工作话题不符；④ 选 this work（A）。",
          "syllabusId": "en-26",
          "passage": "Anna volunteers at a community kitchen every Saturday. The kitchen serves warm meals to elderly residents who live alone, and ____1____ always look forward to the weekly lunch.\n\nLast winter, a regular visitor brought in a jar of homemade jam. The kitchen volunteers accepted ____2____ gratefully and shared it with the other guests.\n\nMany elderly residents feel lonely after their children move away. Small acts like a hot meal or a friendly chat make ____3____ feel welcome in the neighborhood.\n\nAnna enjoys this work not because of praise, but because she can see real changes. Every smiling face at the table reminds her why ____4____ matters.",
          "passageLabel": "Cloze · 节点 30"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 31,
    "no": "31",
    "moduleId": 4,
    "moduleNo": "04",
    "moduleTitle": "完形填空：语境与搭配",
    "syllabusId": "en-27",
    "syllabusName": "完形填空词汇与搭配",
    "title": "固定搭配与短语动词锁定",
    "sub": "先看介词与宾语框架，锁定固定搭配",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-27 完形填空词汇与搭配与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到空格先盯前后介词、宾语和句型，按固定搭配框架锁定词，再看语义是否通顺。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> look forward to ______：to 是介词，后接动名词 attending，框架成立再读语义。</li><li><b>反例 ❌</b> 只看中文意思选动词原形，忽略介词 to 的词性，留下搭配硬伤。</li></ul><h3>判据（做完自问三句）</h3><ol><li>空格前后有没有固定介词或宾语框架？</li><li>所选词能否放进 take part in / be proud of 这类词块？</li><li>代入后语义与语境是否一致？</li></ol><div class=\"note-box\"><b>常见错因：</b>把短语动词里的介词当普通介词随意替换；或只按词义选词，忽略搭配对象。</div><details><summary>想一想</summary><p>“take ______ place” 该填什么？提示：先回忆表示“举行”的固定短语，而不是单独想 place 的意思。</p></details><h3>下一步</h3><p>接着学第 32 个节点「完形近义词按语境定」，在搭配成立后再按语境区分近义选项。</p>",
    "tip": "搭配是硬约束：框架不成立，语义再好也排除。",
    "mini": {
      "id": "en31m",
      "topic": "固定搭配与短语动词锁定",
      "q": "Lily's sister is looking forward to ______ the concert next weekend.",
      "options": [
        "attend",
        "attending",
        "attended",
        "attends"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先看空格前框架 look forward to，其中 to 是介词，后面不能接动词原形；② 介词后要求接动名词 doing 形式；③ attend 是动词原形、attended 是过去式、attends 是第三人称单数，都不能跟在介词 to 后面；④ 因此选 attending。",
      "syllabusId": "en-27"
    },
    "levels": {
      "basic": [
        {
          "id": "en31b01",
          "topic": "固定搭配与短语动词锁定",
          "q": "The children took an active part ______ the summer camp held by the library.",
          "options": [
            "in",
            "on",
            "at",
            "with"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先看动词框架 take part，表示参与活动时固定搭配介词 in；② 空格后是图书馆举办的夏令营这一活动；③ on/at/with 都不与 take part 构成参与活动的搭配，属于介词搭配错误；④ 因此选 in。",
          "syllabusId": "en-27"
        },
        {
          "id": "en31b02",
          "topic": "固定搭配与短语动词锁定",
          "q": "Mr. Wang is proud ______ his students' progress in the final review.",
          "options": [
            "with",
            "of",
            "for",
            "about"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 形容词框架 be proud 后面固定接介词 of，表示为……感到骄傲；② 空格后是学生在复习中取得的进步这一对象；③ with/for/about 都不构成 be proud 的固定词块，属于介词错配；④ 因此选 of。",
          "syllabusId": "en-27"
        },
        {
          "id": "en31b03",
          "topic": "固定搭配与短语动词锁定",
          "q": "Please put ______ your coat before you walk out into the cold morning air.",
          "options": [
            "up",
            "off",
            "on",
            "out"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 动词短语 put on 表示穿上，与 coat 这一衣物搭配；② 语境是清晨冷风出门，需要穿上外套；③ put up 张贴、put off 推迟、put out 扑灭，语义都与穿衣不符；④ 因此选 on。",
          "syllabusId": "en-27"
        },
        {
          "id": "en31b04",
          "topic": "固定搭配与短语动词锁定",
          "q": "The workshop will ______ place next Friday in the teaching building.",
          "options": [
            "hold",
            "make",
            "get",
            "take"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 固定短语 take place 表示举行、发生，主语通常是活动；② 句子主语 workshop 与 take place 搭配使用；③ hold 表示举办时常用被动形式，make/get 不与 place 构成短语，属于短语动词错配；④ 因此选 take。",
          "syllabusId": "en-27"
        }
      ],
      "improve": [
        {
          "id": "en31i01",
          "topic": "固定搭配与短语动词锁定",
          "q": "After the long climb, everyone stopped to ______ breath at the top of the hill.",
          "options": [
            "catch",
            "lose",
            "hold",
            "save"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 固定搭配 catch one's breath 表示停下歇口气；② 语境是长时间爬山后在山顶停下休息；③ lose breath 搭配不当，hold breath 是憋气，save breath 指省力气，均不符合停下休息的语境；④ 因此选 catch。",
          "syllabusId": "en-27"
        },
        {
          "id": "en31i02",
          "topic": "固定搭配与短语动词锁定",
          "q": "The two teams ______ turns to clean up the community garden last month.",
          "options": [
            "made",
            "took",
            "gave",
            "put"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 固定短语 take turns 表示轮流做某事；② 空格后是 turns，动作是两队轮流打扫社区花园；③ made/gave/put 都不与 turns 构成轮流的短语，属于动词搭配错误；④ 因此选 took。",
          "syllabusId": "en-27"
        },
        {
          "id": "en31i03",
          "topic": "固定搭配与短语动词锁定",
          "q": "Don't ______ up hope even if the first draft receives a harsh comment.",
          "options": [
            "put",
            "turn",
            "give",
            "look"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 短语 give up 表示放弃，后面可接名词或动名词；② 语境是初稿被严厉批评也不要放弃希望；③ put up 张贴、turn up 调高或出现、look up 查阅，都不接 hope 表示放弃；④ 因此选 give。",
          "syllabusId": "en-27"
        },
        {
          "id": "en31i04",
          "topic": "固定搭配与短语动词锁定",
          "q": "The librarian reminded us to pay ______ attention to the printed timetable on the wall.",
          "options": [
            "many",
            "much",
            "little",
            "close"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 固定搭配 pay close attention to 表示密切关注；② 空格后是墙上打印的课程时间表；③ many/little 不能修饰 attention，much 虽可说但不与 pay…attention 形成该固定词块，属于搭配对象不符；④ 因此选 close。",
          "syllabusId": "en-27"
        }
      ],
      "challenge": [
        {
          "id": "en31c01",
          "topic": "固定搭配与短语动词锁定",
          "q": "Choose the best word for blank 1.",
          "options": [
            "joined",
            "joins",
            "joining",
            "join"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位空格所在句 look forward to ______ in the weekly discussion；② 这里 to 是介词，搭配框架要求接动名词 doing；③ joined 是过去式、joins 是第三人称单数、join 是动词原形，都不能跟在介词 to 后面；④ 因此选 joining。",
          "syllabusId": "en-27",
          "passage": "Lily joined the reading club at the community library last spring, and she quickly made several new friends. On Saturday afternoons, members take turns to prepare tea and look after the books on the wooden shelves. Most of them look forward to ____1____ in the weekly discussion, because each session brings a new story. Last month, the club decided to take part ____2____ a city reading fair. They put ____3____ a small notice on the wall, inviting every reader to share a favorite poem. The activity turned out a great success, and everyone was proud ____4____ their warm welcome.",
          "passageLabel": "Cloze · 节点 31"
        },
        {
          "id": "en31c02",
          "topic": "固定搭配与短语动词锁定",
          "q": "Choose the best word for blank 2.",
          "options": [
            "in",
            "on",
            "at",
            "with"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位搭配框架 take part ______ a city reading fair；② 表示参与活动时固定搭配 take part in，介词必须是 in；③ on/at/with 都不与 take part 搭配，属于介词框架错误；④ 因此选 in。",
          "syllabusId": "en-27",
          "passage": "Lily joined the reading club at the community library last spring, and she quickly made several new friends. On Saturday afternoons, members take turns to prepare tea and look after the books on the wooden shelves. Most of them look forward to ____1____ in the weekly discussion, because each session brings a new story. Last month, the club decided to take part ____2____ a city reading fair. They put ____3____ a small notice on the wall, inviting every reader to share a favorite poem. The activity turned out a great success, and everyone was proud ____4____ their warm welcome.",
          "passageLabel": "Cloze · 节点 31"
        },
        {
          "id": "en31c03",
          "topic": "固定搭配与短语动词锁定",
          "q": "Choose the best word for blank 3.",
          "options": [
            "off",
            "on",
            "out",
            "up"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位动词短语 put ______ a small notice on the wall；② put up 表示张贴，与通知这一对象搭配；③ put off 推迟、put on 穿上、put out 扑灭，都不接通知表示张贴；④ 因此选 up。",
          "syllabusId": "en-27",
          "passage": "Lily joined the reading club at the community library last spring, and she quickly made several new friends. On Saturday afternoons, members take turns to prepare tea and look after the books on the wooden shelves. Most of them look forward to ____1____ in the weekly discussion, because each session brings a new story. Last month, the club decided to take part ____2____ a city reading fair. They put ____3____ a small notice on the wall, inviting every reader to share a favorite poem. The activity turned out a great success, and everyone was proud ____4____ their warm welcome.",
          "passageLabel": "Cloze · 节点 31"
        },
        {
          "id": "en31c04",
          "topic": "固定搭配与短语动词锁定",
          "q": "Choose the best word for blank 4.",
          "options": [
            "with",
            "of",
            "for",
            "about"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位形容词框架 be proud ______ their warm welcome；② proud 后面固定接介词 of，表示为……感到骄傲；③ with/for/about 都不构成 be proud 的固定词块，属于介词错配；④ 因此选 of。",
          "syllabusId": "en-27",
          "passage": "Lily joined the reading club at the community library last spring, and she quickly made several new friends. On Saturday afternoons, members take turns to prepare tea and look after the books on the wooden shelves. Most of them look forward to ____1____ in the weekly discussion, because each session brings a new story. Last month, the club decided to take part ____2____ a city reading fair. They put ____3____ a small notice on the wall, inviting every reader to share a favorite poem. The activity turned out a great success, and everyone was proud ____4____ their warm welcome.",
          "passageLabel": "Cloze · 节点 31"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 32,
    "no": "32",
    "moduleId": 4,
    "moduleNo": "04",
    "moduleTitle": "完形填空：语境与搭配",
    "syllabusId": "en-27",
    "syllabusName": "完形填空词汇与搭配",
    "title": "完形近义词按语境定",
    "sub": "近义选项按轻重、色彩、对象逐项排除",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-27 完形填空词汇与搭配与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>四个近义选项先比语义轻重、感情色彩、搭配对象和词义范围，逐项排除再定答案。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 照片 remind the students of their trip：remind sb of sth 搭配锁定，语义也贴合。</li><li><b>反例 ❌</b> 只看中文都像“记得”，不辨主语与宾语，错选 remember。</li></ul><h3>判据（做完自问三句）</h3><ol><li>选项褒贬是否与 but/though 标示的方向一致？</li><li>搭配对象是人还是物，及物不及物分清了吗？</li><li>词义范围与轻重程度是否匹配语境？</li></ol><div class=\"note-box\"><b>常见错因：</b>被共同汉语释义带偏，不查搭配；把 -ed/-ing 形容词修饰对象用反。</div><details><summary>想一想</summary><p>rise 与 raise 谁接宾语？提示：先想及物与不及物，再看主语是水位还是人。</p></details><h3>下一步</h3><p>接着学第 33 个节点「先易后难＋代入复核」，把选好的词放回通篇检查连贯。</p>",
    "tip": "先查搭配对象，再比褒贬轻重，最后看范围。",
    "mini": {
      "id": "en32m",
      "topic": "完形近义词按语境定",
      "q": "The old photograph ______ the students of their first school trip to the botanical garden.",
      "options": [
        "reminded",
        "remembered",
        "recalled",
        "repeated"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 四个选项都与记忆有关，先看搭配对象：空格后是 the students of their trip；② remind sb of sth 是固定结构，语义是照片提醒学生想起往事；③ remember 主语通常是人，recall 后直接接事物，repeat 表示重复，搭配与语义均不符；④ 因此选 reminded。",
      "syllabusId": "en-27"
    },
    "levels": {
      "basic": [
        {
          "id": "en32b01",
          "topic": "完形近义词按语境定",
          "q": "The community center ______ the tired visitors with a map of the old town.",
          "options": [
            "provided",
            "offered",
            "supplied",
            "afforded"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 看搭配框架：空格后是 visitors with a map；② provide sb with sth 是标准搭配，语义是活动中心给游客提供地图；③ offer 后接双宾语不接 with，supply 多用于供货，afford 表示负担得起，搭配对象不符；④ 因此选 provided。",
          "syllabusId": "en-27"
        },
        {
          "id": "en32b02",
          "topic": "完形近义词按语境定",
          "q": "Tom ______ his seat to the elderly lady carrying a basket of vegetables.",
          "options": [
            "lent",
            "offered",
            "borrowed",
            "handed"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 语境是让座给老人，先看搭配：offer one's seat to sb 表示主动让出座位；② 空格后是 his seat to the lady；③ lend/borrow 涉及借出借入，hand 侧重亲手递东西，都不用于让座这一搭配；④ 因此选 offered。",
          "syllabusId": "en-27"
        },
        {
          "id": "en32b03",
          "topic": "完形近义词按语境定",
          "q": "The lecture was so ______ that several listeners closed their notebooks early.",
          "options": [
            "bored",
            "interested",
            "boring",
            "exciting"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先辨感情色彩：空格修饰 lecture（事物），要用 -ing 形容词；② 后文提前合上笔记本，说明讲座令人乏味；③ bored 修饰人感到无聊，interested 与后文相反，exciting 色彩相反，搭配对象或色彩不符；④ 因此选 boring。",
          "syllabusId": "en-27"
        },
        {
          "id": "en32b04",
          "topic": "完形近义词按语境定",
          "q": "After the rain, the river ______ quickly and covered the stone path near the bridge.",
          "options": [
            "raised",
            "arose",
            "lifted",
            "rose"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先辨及物与不及物：河水上涨用不及物动词 rise；② 语境是雨后水位快速上涨淹没河边小路；③ raise 是及物动词需要接宾语，arise 多指问题出现，lift 指举起，搭配对象与语义不符；④ 因此选 rose。",
          "syllabusId": "en-27"
        }
      ],
      "improve": [
        {
          "id": "en32i01",
          "topic": "完形近义词按语境定",
          "q": "The teacher ______ Tom's careless handwriting but praised his careful reasoning.",
          "options": [
            "criticized",
            "praised",
            "appreciated",
            "ignored"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 句中 but 与 praised 形成转折，前半句感情色彩应为负面；② 空格后是粗心的笔迹；③ praised/appreciated 色彩正面与 but 冲突，ignored 表示忽略不构成转折，语义方向不符；④ 因此选 criticized。",
          "syllabusId": "en-27"
        },
        {
          "id": "en32i02",
          "topic": "完形近义词按语境定",
          "q": "The medicine is ______ for a mild headache, but it cannot replace a doctor's advice.",
          "options": [
            "ready",
            "suitable",
            "eager",
            "fond"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 看搭配对象：空格后是 for a mild headache，be suitable for 表示适合；② 语义是这种药适合轻度头痛；③ ready for 是准备好，eager/fond 主语多为人，搭配对象不符；④ 因此选 suitable。",
          "syllabusId": "en-27"
        },
        {
          "id": "en32i03",
          "topic": "完形近义词按语境定",
          "q": "A small noise outside the window ______ the baby, who woke up and began to cry.",
          "options": [
            "pleased",
            "amused",
            "annoyed",
            "interested"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 后文醒来哭闹，说明噪音让宝宝不悦，感情色彩负面；② 搭配对象是婴儿；③ pleased/amused/interested 色彩正面，与哭闹结果矛盾；④ 因此选 annoyed。",
          "syllabusId": "en-27"
        },
        {
          "id": "en32i04",
          "topic": "完形近义词按语境定",
          "q": "The two sisters ______ in the same school for nearly ten years before moving abroad.",
          "options": [
            "learned",
            "knew",
            "taught",
            "studied"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 词义范围：study 侧重在学校学习，可接地点与时间；② 语境是姐妹在同一所学校近十年；③ learn 侧重学会知识，know 表示认识，teach 表示教书，搭配学校这一场景不符；④ 因此选 studied。",
          "syllabusId": "en-27"
        }
      ],
      "challenge": [
        {
          "id": "en32c01",
          "topic": "完形近义词按语境定",
          "q": "Choose the best word for blank 1.",
          "options": [
            "guided",
            "led",
            "showed",
            "directed"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位空格：guide ______ them around the weaving rooms；② show sb around 是固定搭配，表示带某人参观各处；③ guide/lead 不与 around 构成参观框架，direct 侧重指路，搭配对象不符；④ 因此选 showed。",
          "syllabusId": "en-27",
          "passage": "Last summer, a group of twelve students visited an old textile museum in the town center. The guide ____1__ them around the weaving rooms and explained how cotton cloth was spun, dyed and woven into shirts and scarves. Most visitors felt ____2__ by the quiet displays, although a few children grew restless after the first hour and asked to leave earlier. At the exit, the museum shop ____3__ a free bookmark to every guest as a small souvenir. The students said the trip was ____4__ for anyone who wants to know how everyday clothes are made.",
          "passageLabel": "Cloze · 节点 32"
        },
        {
          "id": "en32c02",
          "topic": "完形近义词按语境定",
          "q": "Choose the best word for blank 2.",
          "options": [
            "impressed",
            "bored",
            "tired",
            "worried"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 although 后的转折：少数孩子坐不住，前半句多数人应是正面感受；② be impressed by 表示对……印象深刻；③ bored/tired 与 although 后的负面同向，worried 在窗口内无依据，色彩不符；④ 因此选 impressed。",
          "syllabusId": "en-27",
          "passage": "Last summer, a group of twelve students visited an old textile museum in the town center. The guide ____1__ them around the weaving rooms and explained how cotton cloth was spun, dyed and woven into shirts and scarves. Most visitors felt ____2__ by the quiet displays, although a few children grew restless after the first hour and asked to leave earlier. At the exit, the museum shop ____3__ a free bookmark to every guest as a small souvenir. The students said the trip was ____4__ for anyone who wants to know how everyday clothes are made.",
          "passageLabel": "Cloze · 节点 32"
        },
        {
          "id": "en32c03",
          "topic": "完形近义词按语境定",
          "q": "Choose the best word for blank 3.",
          "options": [
            "supplied",
            "offered",
            "presented",
            "provided"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位框架：shop ______ a bookmark to every guest；② offer sth to sb 表示主动向某人提供某物；③ supply/provide 多用于供货且搭配 with/for，present 侧重颁发正式礼物，搭配对象与语境不符；④ 因此选 offered。",
          "syllabusId": "en-27",
          "passage": "Last summer, a group of twelve students visited an old textile museum in the town center. The guide ____1__ them around the weaving rooms and explained how cotton cloth was spun, dyed and woven into shirts and scarves. Most visitors felt ____2__ by the quiet displays, although a few children grew restless after the first hour and asked to leave earlier. At the exit, the museum shop ____3__ a free bookmark to every guest as a small souvenir. The students said the trip was ____4__ for anyone who wants to know how everyday clothes are made.",
          "passageLabel": "Cloze · 节点 32"
        },
        {
          "id": "en32c04",
          "topic": "完形近义词按语境定",
          "q": "Choose the best word for blank 4.",
          "options": [
            "ready",
            "eager",
            "fond",
            "suitable"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位框架：trip was ______ for anyone who…；② be suitable for 表示适合某类人；③ ready for 是准备好，eager/fond 主语多为人，搭配对象不符；④ 因此选 suitable。",
          "syllabusId": "en-27",
          "passage": "Last summer, a group of twelve students visited an old textile museum in the town center. The guide ____1__ them around the weaving rooms and explained how cotton cloth was spun, dyed and woven into shirts and scarves. Most visitors felt ____2__ by the quiet displays, although a few children grew restless after the first hour and asked to leave earlier. At the exit, the museum shop ____3__ a free bookmark to every guest as a small souvenir. The students said the trip was ____4__ for anyone who wants to know how everyday clothes are made.",
          "passageLabel": "Cloze · 节点 32"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 33,
    "no": "33",
    "moduleId": 4,
    "moduleNo": "04",
    "moduleTitle": "完形填空：语境与搭配",
    "syllabusId": "en-26",
    "syllabusName": "完形填空语境理解",
    "title": "先易后难＋代入复核",
    "sub": "难题标记回填，通读复核主谓时态指代",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-26 完形填空语境理解与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>第一遍只填有把握的空，难题标记回填；选完全文通读，查主谓、时态与指代连贯。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 复数主语配复数谓语，代词回指明确的女性人物，通篇时态一致。</li><li><b>反例 ❌</b> 卡住就凭感觉选最长项，交卷前不复核，导致时态和指代打架。</li></ul><h3>判据（做完自问三句）</h3><ol><li>主语单复数与谓语一致吗？</li><li>全段时态是否统一，过去式混进现在故事了吗？</li><li>it/she/they 指得清吗，有没有两可指代？</li></ol><div class=\"note-box\"><b>常见错因：</b>跳过难题直接定稿；回填时只看空格句，不看前后文线索。</div><details><summary>想一想</summary><p>句中 he 可指两个人时怎么办？提示：回填时换成明确名字，或把句子拆开改写。</p></details><h3>下一步</h3><p>接着学第 34 个节点「细节题：先题后文圈定位词」，进入阅读理解的定位练习。</p>",
    "tip": "填完全文通读一遍：主谓、时态、指代各查一次。",
    "mini": {
      "id": "en33m",
      "topic": "先易后难＋代入复核",
      "q": "If a cloze blank is hard on the first reading, what should you do first?",
      "options": [
        "Mark it and return after easier blanks",
        "Choose the longest option at once",
        "Skip the whole paragraph",
        "Copy the word from the previous sentence"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先易后难：第一遍只填有把握的空，难题暂时跳过；② 拿不准的空格做上标记，靠后文线索再回填；③ 凭选项长短或随意抄写都不是复核流程，跳过段落会丢掉上下文；④ 因此选 Mark it and return after easier blanks。",
      "syllabusId": "en-26"
    },
    "levels": {
      "basic": [
        {
          "id": "en33b01",
          "topic": "先易后难＋代入复核",
          "q": "After filling the easy blanks, which check should you run before handing in?",
          "options": [
            "Read the whole passage again for agreement and reference",
            "Change every answer to the longest word",
            "Check only the spelling of each option",
            "Remove all pronouns from the sentences"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 回填后通读通篇，复核主谓一致、时态一致与指代连贯；② 这三项是交卷前的固定检查；③ 按长短换词、只查拼写、删除代词都不是复核要求，反而会破坏句子；④ 因此选 Read the whole passage again for agreement and reference。",
          "syllabusId": "en-26"
        },
        {
          "id": "en33b02",
          "topic": "先易后难＋代入复核",
          "q": "The club members ______ at the gate every Saturday and bring their own notebooks.",
          "options": [
            "meets",
            "meet",
            "meeting",
            "met"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 代入复核先看主语：members 是复数；② 时间状语 every Saturday 表示一般现在时；③ meets 是第三人称单数，meeting 是非谓语，met 时态与一般现在不符；④ 因此选 meet。",
          "syllabusId": "en-26"
        },
        {
          "id": "en33b03",
          "topic": "先易后难＋代入复核",
          "q": "When 'she' appears later in the paragraph, what must you check first?",
          "options": [
            "That the word sounds polite",
            "That the letter is capitalized",
            "That it refers to one clear female person",
            "That it follows a long sentence"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 复核指代：代词必须能回指到前文明确的对象；② she 应指代一个明确的女性人物；③ 礼貌与否、大小写、句子长短都不是指代连贯的判据，指代不清属于硬错；④ 因此选 That it refers to one clear female person。",
          "syllabusId": "en-26"
        },
        {
          "id": "en33b04",
          "topic": "先易后难＋代入复核",
          "q": "A blank you marked on the first round should be filled mainly by ______.",
          "options": [
            "the option you first liked",
            "the longest available option",
            "the word repeated in the title only",
            "clues from nearby sentences after other blanks are done"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 回填时回到上下文，读空格前后句子寻找线索；② 其他空填好后语篇更完整，线索更清楚；③ 凭第一印象或选项长短没有依据，标题孤词不能锁定答案，属于脱离语境；④ 因此选 clues from nearby sentences after other blanks are done。",
          "syllabusId": "en-26"
        }
      ],
      "improve": [
        {
          "id": "en33i01",
          "topic": "先易后难＋代入复核",
          "q": "The old piano in the hall still ______ a clear tune although its keys are dusty.",
          "options": [
            "produces",
            "produce",
            "produced",
            "producing"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 通读复核：主语 piano 是单数，后半句 are dusty 是一般现在时；② 前半句也用一般现在时的第三人称单数；③ produce 是复数形式、produced 时态不一致、producing 是非谓语，主谓与时态不符；④ 因此选 produces。",
          "syllabusId": "en-26"
        },
        {
          "id": "en33i02",
          "topic": "先易后难＋代入复核",
          "q": "After the visitors left, the guide checked that ______ had returned the borrowed keys.",
          "options": [
            "them",
            "they",
            "their",
            "theirs"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 复核句子成分：空格在宾语从句中作主语；② 指代前文 visitors 用主格 they；③ them 是宾格、their/theirs 是物主代词，不能作主语，成分不符；④ 因此选 they。",
          "syllabusId": "en-26"
        },
        {
          "id": "en33i03",
          "topic": "先易后难＋代入复核",
          "q": "Which sentence needs a second-round check because its reference is unclear?",
          "options": [
            "Tom gave his brother a book, and he read it on the bus.",
            "Lily bought a red scarf and wore it every winter.",
            "The dog chased the cat into the garden.",
            "The students finished their tasks before noon."
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 指代复核：he 在 Tom 与 brother 之间可指两人，对象不明；② 其余选项代词 it/their 都回指单一对象；③ 指代不清必须在回填时换名字或改句式，不能沿用模糊代词；④ 因此选 Tom gave his brother a book, and he read it on the bus。",
          "syllabusId": "en-26"
        },
        {
          "id": "en33i04",
          "topic": "先易后难＋代入复核",
          "q": "When re-reading the finished cloze, which mismatch signals a likely error?",
          "options": [
            "A pronoun that refers to a clear noun",
            "A verb agreeing with a plural subject",
            "A past-tense verb in a present-tense story",
            "A repeated topic word in the first sentence"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 复核三条：主谓一致、时态一致、指代连贯；② 全文讲现在的故事却出现过去式动词，时态冲突；③ 代词回指明确、主谓一致、首句主题词复现都是正常项，不是错误信号；④ 因此选 A past-tense verb in a present-tense story。",
          "syllabusId": "en-26"
        }
      ],
      "challenge": [
        {
          "id": "en33c01",
          "topic": "先易后难＋代入复核",
          "q": "Choose the best word for blank 1.",
          "options": [
            "arrives",
            "arrive",
            "arrived",
            "arriving"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 通读定位主语 members，是复数；② 全段 every Friday 表一般现在时，谓语用复数原形；③ arrives 是三单、arrived 时态冲突、arriving 是非谓语，主谓不符；④ 因此选 arrive。",
          "syllabusId": "en-26",
          "passage": "Every Friday afternoon, a small book club meets in the warm community reading room after lunch, and the door opens at half past four. The members ____1__ at the door ten minutes early and choose a quiet seat near the window. Last month, they discussed a novel about a young painter, and ____2__ voted to read the last chapter together once more. Each member brings a paper notebook, and ____3__ writes down three questions before the next meeting. The club welcomes every new reader; if you visit, you will soon feel that ____4__ are already part of the friendly team.",
          "passageLabel": "Cloze · 节点 33"
        },
        {
          "id": "en33c02",
          "topic": "先易后难＋代入复核",
          "q": "Choose the best word for blank 2.",
          "options": [
            "them",
            "their",
            "they",
            "theirs"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位从句并列谓语 voted，空格作主语；② 回指前文 they discussed 的主语，用主格；③ them 是宾格、their/theirs 是物主代词，不能作主语，成分不符；④ 因此选 they。",
          "syllabusId": "en-26",
          "passage": "Every Friday afternoon, a small book club meets in the warm community reading room after lunch, and the door opens at half past four. The members ____1__ at the door ten minutes early and choose a quiet seat near the window. Last month, they discussed a novel about a young painter, and ____2__ voted to read the last chapter together once more. Each member brings a paper notebook, and ____3__ writes down three questions before the next meeting. The club welcomes every new reader; if you visit, you will soon feel that ____4__ are already part of the friendly team.",
          "passageLabel": "Cloze · 节点 33"
        },
        {
          "id": "en33c03",
          "topic": "先易后难＋代入复核",
          "q": "Choose the best word for blank 3.",
          "options": [
            "he",
            "they",
            "him",
            "their"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位主语 Each member，是单数；② 单数主语搭配单数代词；③ they/their 表复数，him 是宾格不能作主语，数与成分不符；④ 因此选 he。",
          "syllabusId": "en-26",
          "passage": "Every Friday afternoon, a small book club meets in the warm community reading room after lunch, and the door opens at half past four. The members ____1__ at the door ten minutes early and choose a quiet seat near the window. Last month, they discussed a novel about a young painter, and ____2__ voted to read the last chapter together once more. Each member brings a paper notebook, and ____3__ writes down three questions before the next meeting. The club welcomes every new reader; if you visit, you will soon feel that ____4__ are already part of the friendly team.",
          "passageLabel": "Cloze · 节点 33"
        },
        {
          "id": "en33c04",
          "topic": "先易后难＋代入复核",
          "q": "Choose the best word for blank 4.",
          "options": [
            "I",
            "he",
            "it",
            "you"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位条件句 if you visit，前后人称应保持一致；② 后半句 feel that ______ are part of the team 承接 you；③ I/he 与人称链条不符，it 不能指人，指代连贯被破坏；④ 因此选 you。",
          "syllabusId": "en-26",
          "passage": "Every Friday afternoon, a small book club meets in the warm community reading room after lunch, and the door opens at half past four. The members ____1__ at the door ten minutes early and choose a quiet seat near the window. Last month, they discussed a novel about a young painter, and ____2__ voted to read the last chapter together once more. Each member brings a paper notebook, and ____3__ writes down three questions before the next meeting. The club welcomes every new reader; if you visit, you will soon feel that ____4__ are already part of the friendly team.",
          "passageLabel": "Cloze · 节点 33"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 34,
    "no": "34",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-03",
    "syllabusName": "阅读理解细节题",
    "title": "细节题：先题后文圈定位词",
    "sub": "圈专名数字大写词，按题文同序定位",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-03 阅读理解细节题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先读题干，圈出专名、数字、年份、大写词作定位词，按题文同序回原文找句。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 题干问 Ms. Liu 的发言，用 Ms. Liu 回原文定位到首段附近那句。</li><li><b>反例 ❌</b> 不圈定位词通读全文找答案，时间不够还容易被干扰项带走。</li></ul><h3>判据（做完自问三句）</h3><ol><li>题干里哪个词最唯一、只出现一次？</li><li>定位句落在第几段，与题目顺序一致吗？</li><li>找到的句子能否直接回答题干疑问？</li></ol><div class=\"note-box\"><b>常见错因：</b>把普通动词或代词当定位词；定位后跳读太远，找到错误段落。</div><details><summary>想一想</summary><p>数字 1920 和普通名词 clock，谁更好定位？提示：看哪个词在原文只出现一次。</p></details><h3>下一步</h3><p>接着学第 35 个节点「细节题：三行窗口比对同义替换」，在定位句附近核对选项。</p>",
    "tip": "定位词越唯一越好：专名、数字、大写词优先。",
    "mini": {
      "id": "en34m",
      "topic": "细节题：先题后文圈定位词",
      "q": "Which word in a question is the best locator for a detail question?",
      "options": [
        "A proper noun, number or capitalized word",
        "The most common verb in the passage",
        "The title of the whole section",
        "A pronoun such as it or they"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 细节题先读题干，圈出专名、数字、年份、大写词作定位词；② 再按题文同序回原文找对应句子；③ 常见动词、章节标题、代词都缺少唯一指向，无法快速定位；④ 因此选 A proper noun, number or capitalized word。",
      "syllabusId": "en-03"
    },
    "levels": {
      "basic": [
        {
          "id": "en34b01",
          "topic": "细节题：先题后文圈定位词",
          "q": "On which floor does the book sale open?",
          "options": [
            "On the first floor",
            "On the second floor",
            "On the third floor",
            "On the fourth floor"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 题干定位词是 floor；② 回原文首句定位到 third floor；③ first/second/fourth 在窗口内均无依据，属于楼层被偷换；④ 因此选 On the third floor。",
          "syllabusId": "en-03",
          "passage": "The school book sale opens on the third floor of the library. It runs from nine in the morning until four in the afternoon this Saturday.",
          "passageLabel": "Micro 1 · 节点 34"
        },
        {
          "id": "en34b02",
          "topic": "细节题：先题后文圈定位词",
          "q": "How long does Ms. Chen spend reviewing last week's notes?",
          "options": [
            "Ten minutes",
            "Twenty minutes",
            "Thirty minutes",
            "Forty minutes"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 题干定位词是 Ms. Chen 与 reviewing notes；② 回原文定位到 twenty minutes；③ ten/thirty/forty 分钟在窗口内均无依据，属于数字被偷换；④ 因此选 Twenty minutes。",
          "syllabusId": "en-03",
          "passage": "Ms. Chen starts her morning class at 8:30 and reviews last week's notes for twenty minutes.",
          "passageLabel": "Micro 2 · 节点 34"
        },
        {
          "id": "en34b03",
          "topic": "细节题：先题后文圈定位词",
          "q": "When will the nature club plant trees?",
          "options": [
            "On April 18",
            "On March 8",
            "On April 8",
            "On May 18"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 题干定位词是 plant trees 与日期；② 回原文定位到 April 18；③ March 8、April 8、May 18 月份或日期被改动，窗口内无依据；④ 因此选 On April 18。",
          "syllabusId": "en-03",
          "passage": "The nature club will plant trees along the riverbank on April 18. Members should meet at the main gate at eight o'clock.",
          "passageLabel": "Micro 3 · 节点 34"
        },
        {
          "id": "en34b04",
          "topic": "细节题：先题后文圈定位词",
          "q": "Where does Tom return the borrowed dictionary?",
          "options": [
            "In the reading corner",
            "In the classroom hall",
            "On the top shelf",
            "To the front desk"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 题干定位词是 Tom 与 dictionary；② 回原文定位到 front desk；③ reading corner、classroom hall、top shelf 在窗口内均未出现，属于地点无中生有；④ 因此选 To the front desk。",
          "syllabusId": "en-03",
          "passage": "Tom returns the borrowed dictionary to the front desk after he finishes the translation exercise.",
          "passageLabel": "Micro 4 · 节点 34"
        }
      ],
      "improve": [
        {
          "id": "en34i01",
          "topic": "细节题：先题后文圈定位词",
          "q": "In which year was the town hall clock made?",
          "options": [
            "In 1920",
            "In 1930",
            "In 1940",
            "In 1950"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 题干定位词是 year 与 clock；② 回原文首句定位到 1920；③ 1930/1940/1950 与窗口年份不符，属于数字改头换面；④ 因此选 In 1920。",
          "syllabusId": "en-03",
          "passage": "The old clock in the town hall was made in 1920. It stopped working during a heavy snowstorm in winter, and the repairman fixed it two weeks later.",
          "passageLabel": "Micro 5 · 节点 34"
        },
        {
          "id": "en34i02",
          "topic": "细节题：先题后文圈定位词",
          "q": "What prize did Lily win in the speech contest?",
          "options": [
            "First prize",
            "Second prize",
            "Third prize",
            "No prize"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 题干定位词是 Lily 与 prize；② 回原文定位到 second prize；③ first/third prize 与原文名次不符，no prize 否定了获奖事实，属于对象偷换；④ 因此选 Second prize。",
          "syllabusId": "en-03",
          "passage": "Three students from Grade Two joined the city speech contest, and Lily won second prize with a talk about city parks.",
          "passageLabel": "Micro 6 · 节点 34"
        },
        {
          "id": "en34i03",
          "topic": "细节题：先题后文圈定位词",
          "q": "Who prepared this week's mushroom soup?",
          "options": [
            "The elderly residents",
            "The shop owners",
            "Volunteers from the nearby college",
            "The community nurses"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 题干定位词是 mushroom soup 与 prepared；② 回原文定位到 volunteers from the nearby college；③ residents、shop owners、nurses 在窗口内均不是制作者，属于对象偷换；④ 因此选 Volunteers from the nearby college。",
          "syllabusId": "en-03",
          "passage": "The community kitchen serves warm soup to elderly residents every Wednesday. This week, mushroom soup was prepared by volunteers from the nearby college.",
          "passageLabel": "Micro 7 · 节点 34"
        },
        {
          "id": "en34i04",
          "topic": "细节题：先题后文圈定位词",
          "q": "Why is the editing workshop held in Room 207?",
          "options": [
            "Because Room 207 is bigger than the hall",
            "Because the main hall has no seats",
            "Because fewer students signed up",
            "Because the main hall is being painted"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 题干定位词是 Room 207 与 why；② 回原文定位原因从句 the main hall is being painted；③ 面积更大、没有座位、报名更少在窗口内均无依据，属于原因无中生有；④ 因此选 Because the main hall is being painted。",
          "syllabusId": "en-03",
          "passage": "The workshop on photo editing will be held in Room 207, because the main hall is being painted for the new term.",
          "passageLabel": "Micro 8 · 节点 34"
        }
      ],
      "challenge": [
        {
          "id": "en34c01",
          "topic": "细节题：先题后文圈定位词",
          "q": "When will this year's reading fair take place?",
          "options": [
            "On May 12",
            "On May 20",
            "On April 12",
            "On May 2"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 题干定位词是 this year's fair 与 when；② 回原文第二段定位到 May 12；③ May 20、April 12、May 2 月份或日期被改动，窗口内无依据；④ 因此选 On May 12。",
          "syllabusId": "en-03",
          "passage": "Maple Street Community Library holds a reading fair every spring. This year, the fair will take place on May 12 in the library garden, behind the main building. Visitors can choose books from four long tables: picture books for children, novels for adults, history books, and travel guides. Ms. Liu, the head librarian, will give a short talk at ten o'clock on how to borrow books through the new app. Last year, more than two hundred readers joined the fair, and about sixty volunteers helped carry books and guide visitors. This year, the club expects a larger crowd, so three extra tables will be set up near the gate. Readers who come before nine thirty will receive a free bookmark, while supplies last. The fair ends at five in the afternoon, and all leftover books will be donated to a nearby primary school.",
          "passageLabel": "Passage · 节点 34"
        },
        {
          "id": "en34c02",
          "topic": "细节题：先题后文圈定位词",
          "q": "Who will give a short talk at ten o'clock?",
          "options": [
            "A primary school teacher",
            "Ms. Liu, the head librarian",
            "A volunteer from the college",
            "A travel guide writer"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 题干定位词是 ten o'clock 与 short talk；② 回原文定位到 Ms. Liu, the head librarian；③ 小学老师、高校志愿者、游记作家在窗口内均无依据，属于人物偷换；④ 因此选 Ms. Liu, the head librarian。",
          "syllabusId": "en-03",
          "passage": "Maple Street Community Library holds a reading fair every spring. This year, the fair will take place on May 12 in the library garden, behind the main building. Visitors can choose books from four long tables: picture books for children, novels for adults, history books, and travel guides. Ms. Liu, the head librarian, will give a short talk at ten o'clock on how to borrow books through the new app. Last year, more than two hundred readers joined the fair, and about sixty volunteers helped carry books and guide visitors. This year, the club expects a larger crowd, so three extra tables will be set up near the gate. Readers who come before nine thirty will receive a free bookmark, while supplies last. The fair ends at five in the afternoon, and all leftover books will be donated to a nearby primary school.",
          "passageLabel": "Passage · 节点 34"
        },
        {
          "id": "en34c03",
          "topic": "细节题：先题后文圈定位词",
          "q": "How many volunteers helped at last year's fair?",
          "options": [
            "About twenty",
            "About forty",
            "About sixty",
            "About two hundred"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 题干定位词是 last year 与 volunteers；② 回原文定位到 about sixty volunteers；③ twenty/forty 数字不符，two hundred 是读者人数而非志愿者，属于对象与数字混淆；④ 因此选 About sixty。",
          "syllabusId": "en-03",
          "passage": "Maple Street Community Library holds a reading fair every spring. This year, the fair will take place on May 12 in the library garden, behind the main building. Visitors can choose books from four long tables: picture books for children, novels for adults, history books, and travel guides. Ms. Liu, the head librarian, will give a short talk at ten o'clock on how to borrow books through the new app. Last year, more than two hundred readers joined the fair, and about sixty volunteers helped carry books and guide visitors. This year, the club expects a larger crowd, so three extra tables will be set up near the gate. Readers who come before nine thirty will receive a free bookmark, while supplies last. The fair ends at five in the afternoon, and all leftover books will be donated to a nearby primary school.",
          "passageLabel": "Passage · 节点 34"
        },
        {
          "id": "en34c04",
          "topic": "细节题：先题后文圈定位词",
          "q": "What will happen to the leftover books after the fair?",
          "options": [
            "They will be sold at the gate",
            "They will be kept in the app",
            "They will be returned to publishers",
            "They will be donated to a nearby primary school"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 题干定位词是 leftover books；② 回原文末句定位到 donated to a nearby primary school；③ 门口出售、存入应用、退回出版社在窗口内均无依据，属于去向偷换；④ 因此选 They will be donated to a nearby primary school。",
          "syllabusId": "en-03",
          "passage": "Maple Street Community Library holds a reading fair every spring. This year, the fair will take place on May 12 in the library garden, behind the main building. Visitors can choose books from four long tables: picture books for children, novels for adults, history books, and travel guides. Ms. Liu, the head librarian, will give a short talk at ten o'clock on how to borrow books through the new app. Last year, more than two hundred readers joined the fair, and about sixty volunteers helped carry books and guide visitors. This year, the club expects a larger crowd, so three extra tables will be set up near the gate. Readers who come before nine thirty will receive a free bookmark, while supplies last. The fair ends at five in the afternoon, and all leftover books will be donated to a nearby primary school.",
          "passageLabel": "Passage · 节点 34"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 35,
    "no": "35",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-03",
    "syllabusName": "阅读理解细节题",
    "title": "细节题：三行窗口比对同义替换",
    "sub": "三行窗口内做同义替换，核对范围词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-03 阅读理解细节题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>定位后只读前后一两句的三行窗口，把原文说法与选项逐项做同义替换比对。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> most…finish…before dinner 对应 most…complete…before the evening meal，范围词不变。</li><li><b>反例 ❌</b> 把范围词换掉（most 变 all、often 变 always）还误判为同义。</li></ul><h3>判据（做完自问三句）</h3><ol><li>选项关键词是否与原文构成同义替换？</li><li>范围、频率词有没有被扩大或绝对化？</li><li>答案是否落在定位句前后一两句的窗口内？</li></ol><div class=\"note-box\"><b>常见错因：</b>凭印象选读起来最顺的项；跨段找依据，被范围绝对化干扰项带偏。</div><details><summary>想一想</summary><p>usually 可以换成 always 吗？提示：先比两者的频率范围，再看窗口原句。</p></details><h3>下一步</h3><p>接着学第 36 个节点「细节题：干扰项四套路」，系统识别常见错项。</p>",
    "tip": "只在三行窗口内比对，范围词不许扩大或绝对化。",
    "mini": {
      "id": "en35m",
      "topic": "细节题：三行窗口比对同义替换",
      "q": "After locating the sentence, what should you do in the two surrounding lines?",
      "options": [
        "Compare the original wording with each option's synonyms",
        "Read every other paragraph first",
        "Memorize every word in the window",
        "Choose the option that looks longest"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 定位后只读定位句前后一两句的三行窗口；② 把原文说法与选项逐项做同义替换比对；③ 跨段寻找、逐词背诵、按长短选择都不在窗口比对范围内；④ 因此选 Compare the original wording with each option's synonyms。",
      "syllabusId": "en-03"
    },
    "levels": {
      "basic": [
        {
          "id": "en35b01",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "Which option matches the sentence?",
          "options": [
            "All members finish homework after dinner",
            "Most members complete their homework before the evening meal",
            "Few members do homework before dinner",
            "The members never finish homework early"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 窗口句是 Most…finish…before dinner；② most 对应 most，finish 对应 complete，before dinner 对应 before the evening meal，同义替换成立；③ All/Few/Never 把范围词换掉，与原文不符；④ 因此选 Most members complete their homework before the evening meal。",
          "syllabusId": "en-03",
          "passage": "Most of the club members finish their homework before dinner.",
          "passageLabel": "Micro 1 · 节点 35"
        },
        {
          "id": "en35b02",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "What does the workshop usually start with?",
          "options": [
            "A long final exam",
            "A discussion of next week's plan",
            "A brief review of the previous lesson",
            "A free talk about hobbies"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 窗口句是 often begins with a short review；② often 对应 usually，begins with 对应 start with，short 对应 brief，last lesson 对应 previous lesson；③ 长考试、下周计划、爱好闲谈均无同义依据；④ 因此选 A brief review of the previous lesson。",
          "syllabusId": "en-03",
          "passage": "The workshop often begins with a short review of the last lesson.",
          "passageLabel": "Micro 2 · 节点 35"
        },
        {
          "id": "en35b03",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "Which statement matches the passage?",
          "options": [
            "The café always serves cold drinks",
            "The café only sells hot drinks in summer",
            "The café serves cold drinks every morning",
            "The café seldom offers cold drinks in winter"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先定位窗口句 rarely serves cold drinks in winter；② rarely 对应 seldom，serve 对应 offer，季节 winter 保留不变；③ always/every morning 把频率绝对化，only sells hot drinks in summer 把季节与对象都调换了；④ 因此选 The café seldom offers cold drinks in winter。",
          "syllabusId": "en-03",
          "passage": "The café rarely serves cold drinks in winter.",
          "passageLabel": "Micro 3 · 节点 35"
        },
        {
          "id": "en35b04",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "What did several visitors say about the exhibition?",
          "options": [
            "They found it simple to understand",
            "They thought it too difficult to follow",
            "They complained about the ticket price",
            "They praised the long introduction"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 窗口句是 easy to follow；② easy 对应 simple，follow 对应 understand，同义替换成立；③ too difficult 与原意相反，票价投诉、长篇介绍在窗口内无依据；④ 因此选 They found it simple to understand。",
          "syllabusId": "en-03",
          "passage": "Several visitors commented that the exhibition was easy to follow.",
          "passageLabel": "Micro 4 · 节点 35"
        }
      ],
      "improve": [
        {
          "id": "en35i01",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "How many students passed the first quiz independently?",
          "options": [
            "All students",
            "About half of the class",
            "Only a few students",
            "None of the students"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先定位窗口句 Nearly half of the students passed without any help；② nearly half 对应 about half，without any help 对应 independently 独立完成；③ All/Only a few/None 把范围扩大或缩小，与原句的近半数不符；④ 因此选 About half of the class。",
          "syllabusId": "en-03",
          "passage": "Nearly half of the students in the class passed the first quiz without any help.",
          "passageLabel": "Micro 5 · 节点 35"
        },
        {
          "id": "en35i02",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "What effect did the reporter say the new bridge would have?",
          "options": [
            "It would block the old road",
            "It would increase traffic on the old road",
            "It would cut down traffic on the old road",
            "It would replace all old roads"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先定位窗口句 reduce traffic along the old road；② reduce 对应 cut down 削减，along 对应 on，old road 保留；③ block/increase 与 reduce 的方向相反，replace all old roads 把道路范围过度扩大；④ 因此选 It would cut down traffic on the old road。",
          "syllabusId": "en-03",
          "passage": "The reporter pointed out that the new bridge would reduce traffic along the old road.",
          "passageLabel": "Micro 6 · 节点 35"
        },
        {
          "id": "en35i03",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "When does the museum sometimes stay open longer?",
          "options": [
            "When it rains on weekends",
            "When new paintings arrive",
            "When the ticket office is closed",
            "When school groups reserve ahead of time"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 窗口句是 extends its opening hours when school groups book in advance；② extend hours 对应 stay open longer，book 对应 reserve，in advance 对应 ahead of time；③ 下雨、新画到、售票处关门在窗口内无依据；④ 因此选 When school groups reserve ahead of time。",
          "syllabusId": "en-03",
          "passage": "The museum occasionally extends its opening hours when school groups book in advance.",
          "passageLabel": "Micro 7 · 节点 35"
        },
        {
          "id": "en35i04",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "What did the lecturer emphasize about good notes?",
          "options": [
            "They make review more efficient",
            "They are required for every exam",
            "They should be copied from the board",
            "They matter less than the textbook"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 窗口句是 careful notes help students review the course more efficiently；② help review 对应 make review，efficiently 对应 efficient；③ 每场考试必备、照抄板书、不如课本重要在窗口内无依据，属于无中生有；④ 因此选 They make review more efficient。",
          "syllabusId": "en-03",
          "passage": "The lecturer stressed that careful notes help students review the course more efficiently.",
          "passageLabel": "Micro 8 · 节点 35"
        }
      ],
      "challenge": [
        {
          "id": "en35c01",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "How do most classrooms store recyclable waste?",
          "options": [
            "They use one big box for everything",
            "They keep two boxes, one for paper and one for bottles",
            "They put all waste in plastic bags",
            "They leave the waste near the window"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位句 Most classrooms keep two boxes near the door；② two boxes 对应选项 two boxes，one for paper/one for plastic bottles 同义替换；③ 一个大箱全装、塑料袋装、放窗边在窗口内无依据，属于方式偷换；④ 因此选 They keep two boxes, one for paper and one for bottles。",
          "syllabusId": "en-03",
          "passage": "Greenfield Primary School runs a recycling project every term. Most classrooms keep two boxes near the door: one for paper and one for plastic bottles. Students usually sort the waste before Friday, and a small group of volunteers checks the boxes every Wednesday morning. The project began three years ago, and since then the school has sent away nearly four bags of waste each month. Teachers often say that the project helps students form a careful habit in daily life. Last semester, about eighty students joined a weekend cleanup in the nearby park. A few pupils occasionally forget their labels, so their boxes are checked again after lunch. The school occasionally invites parents to visit and see how the sorting works, and nearly every parent who comes praises the students' work.",
          "passageLabel": "Passage · 节点 35"
        },
        {
          "id": "en35c02",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "What do the volunteers do every Wednesday morning?",
          "options": [
            "They collect plastic bottles from home",
            "They teach students to write labels",
            "They check the two boxes in each classroom",
            "They hold a cleanup in the park"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位句 volunteers checks the boxes every Wednesday morning；② check 对应 check，boxes 对应 two boxes，时间保留；③ 从家收瓶、教写标签、公园清扫在窗口内无依据，属于动作偷换；④ 因此选 They check the two boxes in each classroom。",
          "syllabusId": "en-03",
          "passage": "Greenfield Primary School runs a recycling project every term. Most classrooms keep two boxes near the door: one for paper and one for plastic bottles. Students usually sort the waste before Friday, and a small group of volunteers checks the boxes every Wednesday morning. The project began three years ago, and since then the school has sent away nearly four bags of waste each month. Teachers often say that the project helps students form a careful habit in daily life. Last semester, about eighty students joined a weekend cleanup in the nearby park. A few pupils occasionally forget their labels, so their boxes are checked again after lunch. The school occasionally invites parents to visit and see how the sorting works, and nearly every parent who comes praises the students' work.",
          "passageLabel": "Passage · 节点 35"
        },
        {
          "id": "en35c03",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "What do teachers often say about the project?",
          "options": [
            "It teaches students to buy recycled products",
            "It replaces the school science lessons",
            "It helps parents sort waste at home",
            "It helps students build a careful daily habit"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位句 project helps students form a careful habit in daily life；② form 对应 build，careful habit 保留，daily life 对应 daily；③ 购买再生产品、替代科学课、在家帮父母分类在窗口内无依据，属于对象偷换；④ 因此选 It helps students build a careful daily habit。",
          "syllabusId": "en-03",
          "passage": "Greenfield Primary School runs a recycling project every term. Most classrooms keep two boxes near the door: one for paper and one for plastic bottles. Students usually sort the waste before Friday, and a small group of volunteers checks the boxes every Wednesday morning. The project began three years ago, and since then the school has sent away nearly four bags of waste each month. Teachers often say that the project helps students form a careful habit in daily life. Last semester, about eighty students joined a weekend cleanup in the nearby park. A few pupils occasionally forget their labels, so their boxes are checked again after lunch. The school occasionally invites parents to visit and see how the sorting works, and nearly every parent who comes praises the students' work.",
          "passageLabel": "Passage · 节点 35"
        },
        {
          "id": "en35c04",
          "topic": "细节题：三行窗口比对同义替换",
          "q": "Which statement about the project matches the passage?",
          "options": [
            "A few pupils sometimes forget their labels",
            "All pupils remember their labels every time",
            "Most parents refuse to visit the school",
            "The project started only last semester"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位句 A few pupils occasionally forget their labels；② a few 对应 a few，occasionally 对应 sometimes，forget labels 保留；③ All/every time 把范围绝对化，parents refuse 与原文相反，started last semester 与三年前开始不符；④ 因此选 A few pupils sometimes forget their labels。",
          "syllabusId": "en-03",
          "passage": "Greenfield Primary School runs a recycling project every term. Most classrooms keep two boxes near the door: one for paper and one for plastic bottles. Students usually sort the waste before Friday, and a small group of volunteers checks the boxes every Wednesday morning. The project began three years ago, and since then the school has sent away nearly four bags of waste each month. Teachers often say that the project helps students form a careful habit in daily life. Last semester, about eighty students joined a weekend cleanup in the nearby park. A few pupils occasionally forget their labels, so their boxes are checked again after lunch. The school occasionally invites parents to visit and see how the sorting works, and nearly every parent who comes praises the students' work.",
          "passageLabel": "Passage · 节点 35"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 36,
    "no": "36",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-03",
    "syllabusName": "阅读理解细节题",
    "title": "细节题：干扰项四套路",
    "sub": "认出偷换对象、绝对化、无中生有、答非所问四类干扰项",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-03 阅读理解细节题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到细节题选项，先回定位句核对对象、范围和依据，再按四种干扰套路逐项排除。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 原文说 <em>most</em> students ride to school，选项写成 <em>all</em> students 时，立刻识别为范围扩大，排除。</li><li><b>反例 ❌</b> 只看选项里出现了原文原词就选，没核对动作发出者与范围词，结果被偷换对象或绝对化选项带走。</li></ul><h3>判据（做完自问三句）</h3><ol><li>选项说的动作发出者和承受者，与定位句是不是同一个对象？</li><li>范围词 some、most、often 与 all、always、never 是否被改宽或改绝对？</li><li>选项内容在定位句前后一两句内有没有依据？它答的是不是题干问的问题？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 把原词复现当成正确信号，忽略限定条件被删；② 用常识补出原文没说的环节，落入无中生有；③ 选项本身在文中出现，但回答的是别的问题，属于答非所问。</div><details><summary>想一想</summary><p>选项说「所有居民都参加了清理」，而原文只有「一些居民」，这是四套路里的哪一种？提示：先圈数量范围词再比对。</p></details><h3>下一步</h3><p>接着学第 37 个节点「主旨题①：首尾段＋段首句」，从找细节转向概括全篇主干。</p>",
    "tip": "回定位句核对对象、范围词与依据；偷换对象、扩大绝对、无中生有、答非所问四类干扰逐项排除。",
    "mini": {
      "id": "en36m",
      "topic": "细节题：干扰项四套路",
      "q": "Last month, Riverside High School put up a covered bike shed beside the main gate. Most students who ride to school park there now, and two bicycle clubs hold their weekly meetings inside the shed on Friday afternoons. The school says only a few students have lost keys to the shed lock so far. According to the passage, where do the two bicycle clubs hold their weekly meetings?",
      "options": [
        "In the classroom on the second floor",
        "Inside the new covered bike shed",
        "In the park behind the school",
        "At the members' homes"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 定位词 bicycle clubs、weekly meetings → ② 回原文定位第二句，地点是 inside the shed；③ A 二楼教室、C 校后公园、D 成员家中在窗口内均无依据，属无中生有；④ 选 B。",
      "syllabusId": "en-03"
    },
    "levels": {
      "basic": [
        {
          "id": "en36b01",
          "topic": "细节题：干扰项四套路",
          "q": "According to the passage, what do volunteers sort every Wednesday morning?",
          "options": [
            "Paper, glass and metal",
            "Old clothes and shoes",
            "Broken furniture and toys",
            "Food waste and garden leaves"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位词 volunteers、sort、Wednesday morning → ② 原文第一句“sort paper, glass and metal”直接对应；③ B 衣物鞋履、D 厨余落叶窗口内无依据，属无中生有；C 家具末句说 rarely receive，对象被偷换；④ 选 A。",
          "syllabusId": "en-03",
          "passage": "Every Wednesday morning, volunteers at the riverside recycling station sort paper, glass and metal collected by local residents. Most of the collected paper is pressed into bundles and sent to a nearby factory. Last year, the station began accepting old batteries in a separate locked box; a small number of residents still leave batteries in the general waste. The volunteers say the station serves about forty households each week, and they rarely receive broken furniture.",
          "passageLabel": "Passage · 节点 36（一）"
        },
        {
          "id": "en36b02",
          "topic": "细节题：干扰项四套路",
          "q": "The passage says old batteries are accepted ______.",
          "options": [
            "In the general waste bin",
            "In a separate locked box",
            "At the nearby factory",
            "In the residents' homes"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位词 batteries → ② 第三句“accepting old batteries in a separate locked box”；③ A 说居民把电池丢入一般垃圾，是少数居民的错误做法，偷换了处理渠道；C 工厂收的是打包纸类，D 家中与原文无关；④ 选 B。",
          "syllabusId": "en-03",
          "passage": "Every Wednesday morning, volunteers at the riverside recycling station sort paper, glass and metal collected by local residents. Most of the collected paper is pressed into bundles and sent to a nearby factory. Last year, the station began accepting old batteries in a separate locked box; a small number of residents still leave batteries in the general waste. The volunteers say the station serves about forty households each week, and they rarely receive broken furniture.",
          "passageLabel": "Passage · 节点 36（一）"
        },
        {
          "id": "en36b03",
          "topic": "细节题：干扰项四套路",
          "q": "What can we learn about the number of households the station serves?",
          "options": [
            "It serves all households in the town every week",
            "It receives over a hundred households each week",
            "It serves about forty households each week",
            "It stops serving households in winter"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位词 households → ② 末句“about forty households each week”；③ A 用 all 把范围扩大成全镇，是绝对化套路；B 数字改成一百多，属偷换数字；D 冬季停运原文未提，无中生有；④ 选 C。",
          "syllabusId": "en-03",
          "passage": "Every Wednesday morning, volunteers at the riverside recycling station sort paper, glass and metal collected by local residents. Most of the collected paper is pressed into bundles and sent to a nearby factory. Last year, the station began accepting old batteries in a separate locked box; a small number of residents still leave batteries in the general waste. The volunteers say the station serves about forty households each week, and they rarely receive broken furniture.",
          "passageLabel": "Passage · 节点 36（一）"
        },
        {
          "id": "en36b04",
          "topic": "细节题：干扰项四套路",
          "q": "What does the passage say students must bring themselves?",
          "options": [
            "Clay",
            "Tools",
            "A finished mug",
            "Their own aprons"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位词 bring → ② 第二句“students must bring their own aprons”；③ A 黏土、B 工具是工作室提供的，选项把提供方偷换；C 成品杯子原文未提，无中生有；④ 选 D。",
          "syllabusId": "en-03",
          "passage": "At the Maple Pottery Workshop, Lila teaches hand-building classes to beginners every Saturday. She supplies clay and tools, but students must bring their own aprons. Most pieces fired in the workshop are left to dry for a week before glazing. Only a few students have asked to take their unfinished work home mid-course, and the workshop keeps a small shelf for those pieces.",
          "passageLabel": "Passage · 节点 36（二）"
        }
      ],
      "improve": [
        {
          "id": "en36i01",
          "topic": "细节题：干扰项四套路",
          "q": "According to the passage, on which days does the lab open after class?",
          "options": [
            "Mondays and Fridays",
            "Tuesdays and Thursdays",
            "Wednesdays and Saturdays",
            "Every day after school"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位词 open after class → ② 首句“on Tuesdays and Thursdays”；③ A、C 把两天换成别的星期，属偷换对象；D 用 every day 把范围扩大，是绝对化套路；④ 选 B。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-03",
          "passage": "Since last autumn, the school science lab has opened its doors after class on Tuesdays and Thursdays. Students who join the lab build small electric circuits and grow bean plants in clear jars. Most experiments are designed by the science teacher, though a few groups have added their own questions about seed growth. Last term, nearly sixty students took part in at least one session, and about half of them returned regularly. The lab does not provide microscopes, and it has never run a chemistry experiment with real chemicals; some students have asked about computer programming, but that topic is not yet included.",
          "passageLabel": "Passage · 节点 36 提升"
        },
        {
          "id": "en36i02",
          "topic": "细节题：干扰项四套路",
          "q": "What do most experiment designs in the lab come from?",
          "options": [
            "The science teacher",
            "The students' own questions",
            "Published chemistry textbooks",
            "Outside expert visitors"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位词 experiment designs → ② 第二句“Most experiments are designed by the science teacher”；③ B 是少数小组补充的问题，把少数当成多数，范围被改；C 教材、D 外聘专家窗口内无依据，无中生有；④ 选 A。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-03",
          "passage": "Since last autumn, the school science lab has opened its doors after class on Tuesdays and Thursdays. Students who join the lab build small electric circuits and grow bean plants in clear jars. Most experiments are designed by the science teacher, though a few groups have added their own questions about seed growth. Last term, nearly sixty students took part in at least one session, and about half of them returned regularly. The lab does not provide microscopes, and it has never run a chemistry experiment with real chemicals; some students have asked about computer programming, but that topic is not yet included.",
          "passageLabel": "Passage · 节点 36 提升"
        },
        {
          "id": "en36i03",
          "topic": "细节题：干扰项四套路",
          "q": "The passage suggests that the lab ______.",
          "options": [
            "Has run several real chemistry experiments",
            "Provides microscopes for each group",
            "Has not yet included computer programming",
            "Belongs to the town's public museum"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 逐项回窗口核对 → ② 末句“that topic is not yet included”对应 C；③ A 与原文“never run a chemistry experiment”相反，B 与“does not provide microscopes”相反，D 归属场所被偷换；④ 选 C。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-03",
          "passage": "Since last autumn, the school science lab has opened its doors after class on Tuesdays and Thursdays. Students who join the lab build small electric circuits and grow bean plants in clear jars. Most experiments are designed by the science teacher, though a few groups have added their own questions about seed growth. Last term, nearly sixty students took part in at least one session, and about half of them returned regularly. The lab does not provide microscopes, and it has never run a chemistry experiment with real chemicals; some students have asked about computer programming, but that topic is not yet included.",
          "passageLabel": "Passage · 节点 36 提升"
        },
        {
          "id": "en36i04",
          "topic": "细节题：干扰项四套路",
          "q": "Which statement about the participants last term is correct?",
          "options": [
            "All sixty students returned every week",
            "Only a few students joined the sessions",
            "More than a hundred students took part",
            "About half of the participants returned regularly"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位词 last term、participants → ② 第三句“nearly sixty…about half returned regularly”；③ A 用 all 绝对化，且把定期参加说成每周；B 人数说成很少，与近六十相反；C 数字扩到一百多，范围夸大；④ 选 D。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-03",
          "passage": "Since last autumn, the school science lab has opened its doors after class on Tuesdays and Thursdays. Students who join the lab build small electric circuits and grow bean plants in clear jars. Most experiments are designed by the science teacher, though a few groups have added their own questions about seed growth. Last term, nearly sixty students took part in at least one session, and about half of them returned regularly. The lab does not provide microscopes, and it has never run a chemistry experiment with real chemicals; some students have asked about computer programming, but that topic is not yet included.",
          "passageLabel": "Passage · 节点 36 提升"
        }
      ],
      "challenge": [
        {
          "id": "en36c01",
          "topic": "细节题：干扰项四套路",
          "q": "What kind of notices may residents pin on the boards?",
          "options": [
            "Commercial posters from large shops",
            "Official announcements of town festivals",
            "Signed notices with a phone number",
            "Long advertisements lasting half a year"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位词 notices may pin → ② 第一段“each notice must be signed with a phone number”；③ A 被 council refused，B 原文说 never used 发布节日通知，D 与两周内取下相反，均属对象或条件被偷换；④ 选 C。",
          "syllabusId": "en-03",
          "passage": "Over the past year, the town council has put up eight wooden notice boards along the main shopping street. Local residents may pin up small advertisements for second-hand bicycles, piano lessons and lost pets, but each notice must be signed with a phone number and taken down within two weeks. Most notices are taken down on time, though a few remain pinned for over a month. The boards were painted three times last spring, after rain left the first layer pale. A survey carried out among shopkeepers suggested that most visitors read the notices while waiting outside the bakery. The council has refused to allow commercial posters from large shops, and it has never used the boards to announce town festivals. Some residents have asked whether notices for job offers should be added, but the council says this kind of notice will be considered next year.",
          "passageLabel": "Passage · 节点 36 挑战"
        },
        {
          "id": "en36c02",
          "topic": "细节题：干扰项四套路",
          "q": "What happened after the first layer of paint turned pale?",
          "options": [
            "The boards were painted three times last spring",
            "All eight boards were replaced with metal ones",
            "Rain washed every notice off the boards",
            "Shopkeepers moved the boards indoors"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位词 pale、paint → ② 第二段首句“painted three times last spring”；③ B 换成金属板无依据，C 把雨水留漆色淡说成冲掉通知，对象偷换；D 移到室内原文未提，无中生有；④ 选 A。",
          "syllabusId": "en-03",
          "passage": "Over the past year, the town council has put up eight wooden notice boards along the main shopping street. Local residents may pin up small advertisements for second-hand bicycles, piano lessons and lost pets, but each notice must be signed with a phone number and taken down within two weeks. Most notices are taken down on time, though a few remain pinned for over a month. The boards were painted three times last spring, after rain left the first layer pale. A survey carried out among shopkeepers suggested that most visitors read the notices while waiting outside the bakery. The council has refused to allow commercial posters from large shops, and it has never used the boards to announce town festivals. Some residents have asked whether notices for job offers should be added, but the council says this kind of notice will be considered next year.",
          "passageLabel": "Passage · 节点 36 挑战"
        },
        {
          "id": "en36c03",
          "topic": "细节题：干扰项四套路",
          "q": "What does the survey among shopkeepers suggest?",
          "options": [
            "Visitors usually notice festivals on the boards",
            "Most visitors avoid waiting outside the bakery",
            "Large shops prefer posting inside the bakery",
            "Most visitors read the notices while waiting at the bakery"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位词 survey、shopkeepers → ② 第二段“most visitors read the notices while waiting outside the bakery”；③ A 节日通知不在板上，B 与原文相反，C 大店偏好无依据，属无中生有；④ 选 D。",
          "syllabusId": "en-03",
          "passage": "Over the past year, the town council has put up eight wooden notice boards along the main shopping street. Local residents may pin up small advertisements for second-hand bicycles, piano lessons and lost pets, but each notice must be signed with a phone number and taken down within two weeks. Most notices are taken down on time, though a few remain pinned for over a month. The boards were painted three times last spring, after rain left the first layer pale. A survey carried out among shopkeepers suggested that most visitors read the notices while waiting outside the bakery. The council has refused to allow commercial posters from large shops, and it has never used the boards to announce town festivals. Some residents have asked whether notices for job offers should be added, but the council says this kind of notice will be considered next year.",
          "passageLabel": "Passage · 节点 36 挑战"
        },
        {
          "id": "en36c04",
          "topic": "细节题：干扰项四套路",
          "q": "What will the council consider next year?",
          "options": [
            "Allowing commercial posters from large shops",
            "Adding notices for job offers",
            "Painting the boards more often",
            "Replacing the bakery's waiting area"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位词 next year → ② 末句“notices for job offers…considered next year”；③ A 商业海报已被拒绝，C 刷漆频次未提，D 面包店等候区无依据，均属无中生有或答非所问；④ 选 B。",
          "syllabusId": "en-03",
          "passage": "Over the past year, the town council has put up eight wooden notice boards along the main shopping street. Local residents may pin up small advertisements for second-hand bicycles, piano lessons and lost pets, but each notice must be signed with a phone number and taken down within two weeks. Most notices are taken down on time, though a few remain pinned for over a month. The boards were painted three times last spring, after rain left the first layer pale. A survey carried out among shopkeepers suggested that most visitors read the notices while waiting outside the bakery. The council has refused to allow commercial posters from large shops, and it has never used the boards to announce town festivals. Some residents have asked whether notices for job offers should be added, but the council says this kind of notice will be considered next year.",
          "passageLabel": "Passage · 节点 36 挑战"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 37,
    "no": "37",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-02",
    "syllabusName": "阅读理解主旨题",
    "title": "主旨题①：首尾段＋段首句",
    "sub": "略读首尾段与段首句，各写一句话笔记串起主干",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-02 阅读理解主旨题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>做主旨题先略读首段、末段和每段首句，每段写一句话笔记，串起全篇主干再选。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 首段引出旧线停运，中间段讲清淤改造，末段收束为绿道；把三句笔记串起来，主旨即「旧线改造成绿道」。</li><li><b>反例 ❌</b> 被某段例子或细节吸引，选了只讲一个物件、一个问题的选项，没能覆盖全篇。</li></ul><h3>判据（做完自问三句）</h3><ol><li>首段和末段分别在引入话题还是收束结论？</li><li>每段首句串起来能不能连成一条完整主线？</li><li>候选主旨是否覆盖了各段笔记，而不是只落在某一段的细节上？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 读细节读到一半就定主旨，忽略段落之间的推进；② 把段首句里的人名、地名当成全篇中心；③ 时间紧张时直接选带高频原词的大项，没回头核对首尾段。</div><details><summary>想一想</summary><p>一篇讲港口修缮的文章，末段还留着「捕鱼与游览如何平衡」的疑问，主旨能不能只写「港口修复一新」？提示：看末段态度是收束还是转折。</p></details><h3>下一步</h3><p>接着学第 38 个节点「主旨题②：高频词与范围」，用高频词和选项范围再筛一遍主旨。</p>",
    "tip": "略读首尾段与段首句，逐段写一句话笔记；主旨要覆盖全篇主干，不被某段细节带走。",
    "mini": {
      "id": "en37m",
      "topic": "主旨题①：首尾段＋段首句",
      "q": "The old railway line beside the hill stopped carrying trains ten years ago. Last spring, a group of local runners cleared the weeds along the track, and last summer the path was opened to walkers and cyclists. Now the route connects the two parks at the edge of town, and weekly cleanup walks keep it tidy. A few residents still worry about broken fences, but most agree the old line has become a useful green route. What is this passage mainly about?",
      "options": [
        "Why trains stopped using the old railway line",
        "How the old railway line turned into a green route",
        "The history of the two town parks",
        "Problems of broken fences along the hill"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 题干 mainly about 走主旨题流程；② 首段引出旧线停运，中间段讲清淤开放，末段收束为绿道；③ A 只讲停运原因、C 只讲公园历史、D 只讲局部问题，都是以偏概全；④ 选 B。",
      "syllabusId": "en-02"
    },
    "levels": {
      "basic": [
        {
          "id": "en37b01",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What is this passage mainly about?",
          "options": [
            "How the museum's local-history display was rearranged",
            "Why old maps were sold to another town",
            "The history of household tools a century ago",
            "Problems in the museum's reading corner"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 略读首句即话题「museum rearranged its local-history display」；② 后两句讲陈列调整与参观者反馈；③ B 地图外售、C 工具史、D 阅读角问题在窗口内无依据，属局部或无中生有；④ 选 A。",
          "syllabusId": "en-02",
          "passage": "Last winter, the town museum rearranged its local-history display. Old maps, household tools and school photos were moved onto lighter wooden shelves, and short notes were added beside each item. The first visitors after the reopening said the notes helped them understand how families lived here a century ago. The curator plans to add a children's reading corner next year.",
          "passageLabel": "Passage · 节点 37（一）"
        },
        {
          "id": "en37b02",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What is the main idea of this passage?",
          "options": [
            "A new tea house opened near the small bridge",
            "The old town's signposts were renewed and now guide visitors",
            "Shopkeepers complain about narrow lanes",
            "Green paint has become a fashionable color"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句讲旧镇更换褪色路标，第二句讲新路标指引茶馆与小桥；② 末句讲店主反馈与来年复查；③ A 新茶馆、C 抱怨窄巷、D 油漆潮流均属局部细节或无中生有；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Over the past two months, the old town has replaced faded wooden signposts along its narrow lanes. The new posts carry clearer arrows to the tea houses and the small bridge, and they were painted in a soft green to match the lane walls. Most shopkeepers say visitors now find their way without asking for directions. The council will inspect the posts again next spring.",
          "passageLabel": "Passage · 节点 37（二）"
        },
        {
          "id": "en37b03",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What does the passage mainly discuss?",
          "options": [
            "A fee-charging fitness club by the lake",
            "The history of the park pavilion",
            "An evening walking group in Pine Park",
            "Why jackets are needed after sunset"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句即话题「evening walking group met at the east gate of Pine Park」；② 后两句讲活动路线与入队提醒；③ A 收费俱乐部与原文不收费用相反，B 凉亭史、D 外套原因只是局部细节；④ 选 C。",
          "syllabusId": "en-02",
          "passage": "For three years, an evening walking group has met at the east gate of Pine Park. Members walk slowly around the lake twice, then stretch near the pavilion before going home. New members are welcome, though older members suggest bringing a light jacket after sunset. The group does not charge any fee, and it keeps no membership list; anyone can join on any evening.",
          "passageLabel": "Passage · 节点 37（三）"
        },
        {
          "id": "en37b04",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "The passage is mainly about ______.",
          "options": [
            "How to train a children's choir",
            "The history of the school hall",
            "Poems written by younger students",
            "The school choir's spring concert and its plans"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 首句讲合唱团春季演出，第二句讲演唱与朗诵安排；② 末句讲下月到社区中心重演；③ A 训练方法、B 礼堂史原文未提，C 学生诗歌只是节目细节，以偏概全；④ 选 D。",
          "syllabusId": "en-02",
          "passage": "Last Friday, the school choir held its spring concert in the school hall. Twenty members sang six short songs, and two younger students read poems between the songs. Parents and teachers filled the front rows, and several guests recorded parts of the performance. The choir will repeat the program at the community center next month, and the director invites new members to try out this term.",
          "passageLabel": "Passage · 节点 37（四）"
        }
      ],
      "improve": [
        {
          "id": "en37i01",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What is the passage mainly about?",
          "options": [
            "The history of fishing boats in Greenstone Bay",
            "The repair of Greenstone Bay harbor and its unresolved balance",
            "Why residents dislike walkers on the pier",
            "Plans for a new seaside promenade"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 三段首句分别讲港口冷清、码头修缮、计划未完；② 末段收束为捕鱼与游览的平衡仍待观察；③ A 渔船史、C 反对步行者、D 新建海滨步道都只覆盖局部或超出原文；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Two years ago, the fishing harbor at Greenstone Bay was mostly quiet: sheds along the pier had fallen into disrepair, and few boats returned after winter. Residents were divided: some wanted a pleasure walkway, while others hoped fishing families could keep working there. Last spring, the council repaired the pier deck and added a roof over the fish stalls. A few walkers began to use the outer path at weekends. Most visitors now come for the fresh fish and the bay view, not for a formal promenade. The plan is unfinished: the council hopes to add fishing-history boards, and the families ask for better cold storage. Whether the harbor can balance fishing work and visitor walks will be watched over the next two seasons.",
          "passageLabel": "Passage · 节点 37 提升"
        },
        {
          "id": "en37i02",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "According to the first paragraph, what were some residents divided over?",
          "options": [
            "Whether to repair the wooden roofs",
            "Whether to sell the fish stalls online",
            "Whether to invite more visitors in winter",
            "Whether the pier should serve fishing families or walkers"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 first paragraph、divided → ② 第一段末句两种意见：改步行道还是保留捕鱼；③ A 修屋顶、B 线上卖鱼、C 冬季邀客在首段均无依据，属无中生有；④ 选 D。",
          "syllabusId": "en-02",
          "passage": "Two years ago, the fishing harbor at Greenstone Bay was mostly quiet: sheds along the pier had fallen into disrepair, and few boats returned after winter. Residents were divided: some wanted a pleasure walkway, while others hoped fishing families could keep working there. Last spring, the council repaired the pier deck and added a roof over the fish stalls. A few walkers began to use the outer path at weekends. Most visitors now come for the fresh fish and the bay view, not for a formal promenade. The plan is unfinished: the council hopes to add fishing-history boards, and the families ask for better cold storage. Whether the harbor can balance fishing work and visitor walks will be watched over the next two seasons.",
          "passageLabel": "Passage · 节点 37 提升"
        },
        {
          "id": "en37i03",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What do most visitors come to the harbor for now?",
          "options": [
            "Fresh fish and the bay view",
            "The formal seaside promenade",
            "Information boards on fishing history",
            "Cold storage facilities"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 visitors come for → ② 第二段末句“fresh fish and the view of the bay”；③ B 与原文“not for a formal promenade”相反，C 信息板是明年计划，D 冷库是渔民诉求，均答非所问；④ 选 A。",
          "syllabusId": "en-02",
          "passage": "Two years ago, the fishing harbor at Greenstone Bay was mostly quiet: sheds along the pier had fallen into disrepair, and few boats returned after winter. Residents were divided: some wanted a pleasure walkway, while others hoped fishing families could keep working there. Last spring, the council repaired the pier deck and added a roof over the fish stalls. A few walkers began to use the outer path at weekends. Most visitors now come for the fresh fish and the bay view, not for a formal promenade. The plan is unfinished: the council hopes to add fishing-history boards, and the families ask for better cold storage. Whether the harbor can balance fishing work and visitor walks will be watched over the next two seasons.",
          "passageLabel": "Passage · 节点 37 提升"
        },
        {
          "id": "en37i04",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What does the last paragraph suggest about the plan?",
          "options": [
            "It has already been fully completed",
            "The cold storage problem was solved last spring",
            "It still leaves open questions for the next two seasons",
            "Visitors will no longer use the outer path"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 last paragraph → ② 末段首句“still not finished”，末句讲接下来两季继续观察；③ A 与未完成相反，B 冷库仍是诉求未解决，D 步行路径原文未提；④ 选 C。",
          "syllabusId": "en-02",
          "passage": "Two years ago, the fishing harbor at Greenstone Bay was mostly quiet: sheds along the pier had fallen into disrepair, and few boats returned after winter. Residents were divided: some wanted a pleasure walkway, while others hoped fishing families could keep working there. Last spring, the council repaired the pier deck and added a roof over the fish stalls. A few walkers began to use the outer path at weekends. Most visitors now come for the fresh fish and the bay view, not for a formal promenade. The plan is unfinished: the council hopes to add fishing-history boards, and the families ask for better cold storage. Whether the harbor can balance fishing work and visitor walks will be watched over the next two seasons.",
          "passageLabel": "Passage · 节点 37 提升"
        }
      ],
      "challenge": [
        {
          "id": "en37c01",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What is the main idea of the whole passage?",
          "options": [
            "Why the town needs a new old people's home",
            "The history of clock makers in the country",
            "The repair of the town clock tower and questions still open",
            "Problems between local writers and school children"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 三段首句：钟楼报时、停摆失修、修缮后重启；末段讲未来仍未定；② 主干即钟楼修缮与未决问题；③ A 养老院、B 全国钟表史、D 作家与儿童矛盾均超出文章范围；④ 选 C。",
          "syllabusId": "en-02",
          "passage": "For nearly a century, the stone clock tower at Market Square has marked the hours for the town. Five years ago, the clock stopped: its wooden frame had warped, and the bell could no longer swing freely. Many residents worried the tower would be hidden behind new shop signs, and some argued the money should go to the old people's home instead. After two winters of discussion, the town repaired the frame and cleaned the bell. The clock struck again last spring, and the square below was repaved with pale stones. Local writers now use the tower as a meeting mark, and school children are shown its gears on history visits. Still, the future is unsettled: the town has not decided whether to light the face at night, and a few residents say the chime disturbs early-morning sleep. The council will collect opinions before deciding on lighting and chime hours.",
          "passageLabel": "Passage · 节点 37 挑战"
        },
        {
          "id": "en37c02",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What did the first paragraph say was wrong with the clock?",
          "options": [
            "Its wooden frame warped and the bell could not swing",
            "Its face was covered by shop signs already",
            "Its gears were stolen by visitors",
            "Its bell had been sold to another town"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 first paragraph、wrong → ② 第一段“wooden frame had warped, bell could no longer swing freely”；③ B 招牌遮挡只是居民担忧，C 齿轮被盗、D 钟声他售均无依据；④ 选 A。",
          "syllabusId": "en-02",
          "passage": "For nearly a century, the stone clock tower at Market Square has marked the hours for the town. Five years ago, the clock stopped: its wooden frame had warped, and the bell could no longer swing freely. Many residents worried the tower would be hidden behind new shop signs, and some argued the money should go to the old people's home instead. After two winters of discussion, the town repaired the frame and cleaned the bell. The clock struck again last spring, and the square below was repaved with pale stones. Local writers now use the tower as a meeting mark, and school children are shown its gears on history visits. Still, the future is unsettled: the town has not decided whether to light the face at night, and a few residents say the chime disturbs early-morning sleep. The council will collect opinions before deciding on lighting and chime hours.",
          "passageLabel": "Passage · 节点 37 挑战"
        },
        {
          "id": "en37c03",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "How do local people now use the tower?",
          "options": [
            "They hold history exams beside it",
            "They store school records in it",
            "They sell pale stones below it",
            "They take it as a meeting mark in the square"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 use the tower → ② 第二段“use the tower as a meeting mark”；③ A 历史考试、B 存档案、C 卖石板在原文均无依据，属无中生有；④ 选 D。",
          "syllabusId": "en-02",
          "passage": "For nearly a century, the stone clock tower at Market Square has marked the hours for the town. Five years ago, the clock stopped: its wooden frame had warped, and the bell could no longer swing freely. Many residents worried the tower would be hidden behind new shop signs, and some argued the money should go to the old people's home instead. After two winters of discussion, the town repaired the frame and cleaned the bell. The clock struck again last spring, and the square below was repaved with pale stones. Local writers now use the tower as a meeting mark, and school children are shown its gears on history visits. Still, the future is unsettled: the town has not decided whether to light the face at night, and a few residents say the chime disturbs early-morning sleep. The council will collect opinions before deciding on lighting and chime hours.",
          "passageLabel": "Passage · 节点 37 挑战"
        },
        {
          "id": "en37c04",
          "topic": "主旨题①：首尾段＋段首句",
          "q": "What has the council not yet decided?",
          "options": [
            "Whether to repair the wooden frame",
            "Whether to light the clock face at night",
            "Whether to repave the square stones",
            "Whether to show the gears to children"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 not yet decided → ② 末段“not yet decided whether to light the face at night”；③ A 木架已修好，C 石板已重铺，D 齿轮已带儿童参观，均与原文相反；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "For nearly a century, the stone clock tower at Market Square has marked the hours for the town. Five years ago, the clock stopped: its wooden frame had warped, and the bell could no longer swing freely. Many residents worried the tower would be hidden behind new shop signs, and some argued the money should go to the old people's home instead. After two winters of discussion, the town repaired the frame and cleaned the bell. The clock struck again last spring, and the square below was repaved with pale stones. Local writers now use the tower as a meeting mark, and school children are shown its gears on history visits. Still, the future is unsettled: the town has not decided whether to light the face at night, and a few residents say the chime disturbs early-morning sleep. The council will collect opinions before deciding on lighting and chime hours.",
          "passageLabel": "Passage · 节点 37 挑战"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 38,
    "no": "38",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-02",
    "syllabusName": "阅读理解主旨题",
    "title": "主旨题②：高频词与范围",
    "sub": "圈高频核心词，排除以偏概全与超出文章范围的选项",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-02 阅读理解主旨题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>主旨题先圈反复出现的核心高频词，再排除只讲局部细节的以偏概全项和大到超出文章范围的过宽项。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 全文反复出现 club、members、paper，候选标题「成长中的学生报社社团」既含高频词，又覆盖各段，保留。</li><li><b>反例 ❌</b> 选了「学校报纸发展史」这类大到全国全校历史的标题，超出本文只讲一个社团的范围；或选只讲印刷预算的局部细节项。</li></ul><h3>判据（做完自问三句）</h3><ol><li>反复出现的核心概念有哪些？候选标题里有没有这些高频词？</li><li>选项是不是只摘了某一段的例子或问题？</li><li>选项是否大到把文章没谈的背景、全国情况也包了进来？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 把段落细节当成全篇主旨，以偏概全；② 偏好大而全的标题，忽略范围超出文章；③ 只靠单词出现次数判断，没核对高频词之间的关系。</div><details><summary>想一想</summary><p>文章只写本校一个报社，标题却用「中国校园报纸史」，问题出在哪一端？提示：对照文章实际讨论范围。</p></details><h3>下一步</h3><p>接着学第 39 个节点「推断题①：只推一步」，从概括主干转到基于证据的合理延伸。</p>",
    "tip": "圈高频核心词对齐选项；细节项以偏概全、大标题超出范围，两类都排除。",
    "mini": {
      "id": "en38m",
      "topic": "主旨题②：高频词与范围",
      "q": "Recycling habits have changed quickly on this campus. Students now separate paper from plastic, and most dorm bins carry two labels. The collection trucks arrive twice a week, and dorm leaders check labels during evening rounds. A small corner of the recycling corner still holds mixed waste, but the clear aim is to cut the amount sent to landfill. What is the best title for this passage?",
      "options": [
        "Changing recycling habits on campus",
        "How to label a dorm bin",
        "The work of collection trucks",
        "Problems with mixed waste in dormitories"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 高频词 recycling、habits、campus 反复出现；② 首句即主旨「校园回收习惯正在改变」；③ B 标签方法、C 卡车工作、D 混放问题都只覆盖局部细节，属以偏概全；④ 选 A。",
      "syllabusId": "en-02"
    },
    "levels": {
      "basic": [
        {
          "id": "en38b01",
          "topic": "主旨题②：高频词与范围",
          "q": "Which is the best title for this passage?",
          "options": [
            "Why students dislike steamed vegetables",
            "The cafeteria's lighter menu changes",
            "The history of the school salad bar",
            "Recipes for fruit cups on Mondays"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 高频词 cafeteria、menu、lighter 反复出现；② 首句讲食堂菜单调整，后两句讲菜品与反馈；③ A 只讲蔬菜抱怨、C 沙拉吧史、D 果杯菜谱都是局部细节；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Over the term, the school cafeteria has changed its menu several times. Fruit cups replaced sweet desserts on Mondays, and steamed vegetables now appear beside rice on Wednesdays. Most students say they prefer the lighter lunch, though a few still miss the fried snacks. The kitchen will keep the new salad bar open through the spring term, and it posts the weekly menu outside the canteen door.",
          "passageLabel": "Passage · 节点 38（一）"
        },
        {
          "id": "en38b02",
          "topic": "主旨题②：高频词与范围",
          "q": "The main idea of the passage is ______.",
          "options": [
            "Travel plans for a coastal holiday",
            "Host families' daily routines at home",
            "A coming student exchange program and its arrangements",
            "Why the spring holiday is important"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 高频词 exchange program、school、arrangements 串起主线；② 首句点明秋季交换项目，后两句讲安排与待定名单；③ A 海边度假、B 寄宿家庭日常、D 春假意义都超出本文范围；④ 选 C。",
          "syllabusId": "en-02",
          "passage": "The student exchange program between our school and a coastal school starts next autumn. Six students from each side will spend two weeks living with host families and attending classes. The first meeting covered travel plans and daily routines, and teachers will hold another session next month. No student has been chosen yet; the list will be posted after the spring holiday.",
          "passageLabel": "Passage · 节点 38（二）"
        },
        {
          "id": "en38b03",
          "topic": "主旨题②：高频词与范围",
          "q": "What does the passage mainly talk about?",
          "options": [
            "Complaints about crowded buses on weekends",
            "The history of the city bus company",
            "Why riders prefer morning trips",
            "A revision of the riverside bus timetable"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 高频词 timetable、riverside route、revision 对应主线；② 首句讲公司修订河边线路时刻；③ A 周末拥挤抱怨、B 公司史、C 偏好早班车都只覆盖局部或无依据；④ 选 D。",
          "syllabusId": "en-02",
          "passage": "Last month, the city bus company revised the timetable for the riverside route. Three morning trips were added, while one late evening trip was removed. The new timetable aims to match the rush hours, and notices have been posted at every stop. Most regular riders agree the buses are less crowded on weekday mornings, though some complain about the cut evening trip.",
          "passageLabel": "Passage · 节点 38（三）"
        },
        {
          "id": "en38b04",
          "topic": "主旨题②：高频词与范围",
          "q": "Which title best fits the passage?",
          "options": [
            "A popular outdoor chess corner at the community center",
            "Rules of local chess matches",
            "Why younger residents prefer indoor games",
            "The history of the old community center"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 高频词 chess boards、community center、popular 串起主线；② 首句讲屋檐下两块棋盘，后两句讲使用与维修；③ B 比赛规则、C 室内游戏偏好、D 中心史都超出范围；④ 选 A。",
          "syllabusId": "en-02",
          "passage": "Under the eave of the old community center, two outdoor chess boards have been in use since last spring. Most afternoons, older players gather there, and younger residents stop to watch the matches. The center has printed short rule cards in both languages used locally, and it repairs cracked boards whenever the weather turns dry. Everyone agrees the boards are the most popular corner of the center.",
          "passageLabel": "Passage · 节点 38（四）"
        }
      ],
      "improve": [
        {
          "id": "en38i01",
          "topic": "主旨题②：高频词与范围",
          "q": "What is the best title for the passage?",
          "options": [
            "A history of school newspapers in the country",
            "How to interview teachers and classmates",
            "A growing student newspaper club at school",
            "Problems with the printing budget"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 高频词 club、members、newspaper 反复出现；② 三段讲社团起步、成长与未决问题；③ A 全国校报史范围过大，B 采访方法是局部动作，D 预算问题只是末段细节；④ 选 C。",
          "syllabusId": "en-02",
          "passage": "Six months ago, seventh-graders started the school newspaper club. They meet every Thursday to choose stories, interview teachers and classmates, and lay out the paper. Each issue carries a report on a school event, a short interview with a staff member, and a page of students' jokes and drawings. The club has grown steadily: the first issue had four pages and five members, now it has twelve regular members, and some classes ask in advance which event will be covered. The adviser says the biggest change is that students notice their own opinions deserve printing. The members still argue about whether to include sports results, and the printing budget limits copies. Even so, the paper has become a regular part of school life.",
          "passageLabel": "Passage · 节点 38 提升"
        },
        {
          "id": "en38i02",
          "topic": "主旨题②：高频词与范围",
          "q": "Which of the following appears in every issue?",
          "options": [
            "A report on a school event",
            "Full sports match results",
            "Twelve student jokes and drawings",
            "An interview with a local writer"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 every issue → ② 第一段末句“a report on a school event”每期都有；③ B 体育成绩仍在争论，C 十二是成员数而非笑话数，D 本地作家采访无依据；④ 选 A。",
          "syllabusId": "en-02",
          "passage": "Six months ago, seventh-graders started the school newspaper club. They meet every Thursday to choose stories, interview teachers and classmates, and lay out the paper. Each issue carries a report on a school event, a short interview with a staff member, and a page of students' jokes and drawings. The club has grown steadily: the first issue had four pages and five members, now it has twelve regular members, and some classes ask in advance which event will be covered. The adviser says the biggest change is that students notice their own opinions deserve printing. The members still argue about whether to include sports results, and the printing budget limits copies. Even so, the paper has become a regular part of school life.",
          "passageLabel": "Passage · 节点 38 提升"
        },
        {
          "id": "en38i03",
          "topic": "主旨题②：高频词与范围",
          "q": "According to the adviser, what is the biggest change?",
          "options": [
            "The paper now has eight pages",
            "The club has twelve teacher members",
            "Classes stop asking about upcoming events",
            "Students feel their own opinions deserve printing"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 adviser、biggest change → ② 第二段末句“students now notice their own opinions deserve to be printed”；③ A 八页是版面而非变化，B 十二是学生成员不是教师，C 与原文相反；④ 选 D。",
          "syllabusId": "en-02",
          "passage": "Six months ago, seventh-graders started the school newspaper club. They meet every Thursday to choose stories, interview teachers and classmates, and lay out the paper. Each issue carries a report on a school event, a short interview with a staff member, and a page of students' jokes and drawings. The club has grown steadily: the first issue had four pages and five members, now it has twelve regular members, and some classes ask in advance which event will be covered. The adviser says the biggest change is that students notice their own opinions deserve printing. The members still argue about whether to include sports results, and the printing budget limits copies. Even so, the paper has become a regular part of school life.",
          "passageLabel": "Passage · 节点 38 提升"
        },
        {
          "id": "en38i04",
          "topic": "主旨题②：高频词与范围",
          "q": "What point does the passage still leave open?",
          "options": [
            "Whether the club meets on Thursdays",
            "Whether to cover sports results in the paper",
            "Whether the paper prints students' drawings",
            "Whether five members wrote the first issue"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 leave open → ② 末段“argue about whether to include sports results”；③ A 周四聚会已定，C 学生画稿每期都有，D 首期五人是明写事实，均非未决；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Six months ago, seventh-graders started the school newspaper club. They meet every Thursday to choose stories, interview teachers and classmates, and lay out the paper. Each issue carries a report on a school event, a short interview with a staff member, and a page of students' jokes and drawings. The club has grown steadily: the first issue had four pages and five members, now it has twelve regular members, and some classes ask in advance which event will be covered. The adviser says the biggest change is that students notice their own opinions deserve printing. The members still argue about whether to include sports results, and the printing budget limits copies. Even so, the paper has become a regular part of school life.",
          "passageLabel": "Passage · 节点 38 提升"
        }
      ],
      "challenge": [
        {
          "id": "en38c01",
          "topic": "主旨题②：高频词与范围",
          "q": "What is the main topic of the passage?",
          "options": [
            "The fishing boats that sail past Cape Elm",
            "The history of summer houses below the cliff",
            "A public meeting about local holidaymakers",
            "The reopened lighthouse and its uncertain future"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 高频词 lighthouse、reopen、future 串起主线；② 三段讲灯塔失修、重开参观、未来用途有分歧；③ A 渔船、B 夏季屋史、C 度假者会议都只覆盖局部；④ 选 D。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-02",
          "passage": "For most of the last century, the grey lighthouse on Cape Elm guided fishing boats home along the reef. It was closed to visitors for nearly twenty years, and the spiral stairs grew dusty while families built summer houses below the cliff. Three years ago, a small local association asked to reopen the lighthouse. They cleaned the lamp room, repaired the stairs and printed leaflets about its history. Last summer, guided tours began on weekends, and visitors climbed to the lamp room to watch the sunset over the sea. The association reports that most visitors come from the town itself, with a few holidaymakers staying nearby. The lighthouse is now one of the few landmarks the town still keeps. Some members want to open the ground floor as a small café, while others argue it should stay a quiet memorial to the fishing past. Before any change, the association plans to hold a public meeting to hear both sides.",
          "passageLabel": "Passage · 节点 38 挑战"
        },
        {
          "id": "en38c02",
          "topic": "主旨题②：高频词与范围",
          "q": "Why was the lighthouse closed for nearly twenty years?",
          "options": [
            "The lamp room had been sold to visitors",
            "The passage does not give a single clear reason; it only says stairs grew dusty",
            "The association needed the spiral stairs as storage",
            "Fishing families moved away from the town"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 closed twenty years → ② 第一段只说楼梯积灰、关闭状态，未给出单一明确原因；③ A 灯室出售、C 楼梯做仓库、D 渔家搬走均无依据，属无中生有；④ 选 B。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-02",
          "passage": "For most of the last century, the grey lighthouse on Cape Elm guided fishing boats home along the reef. It was closed to visitors for nearly twenty years, and the spiral stairs grew dusty while families built summer houses below the cliff. Three years ago, a small local association asked to reopen the lighthouse. They cleaned the lamp room, repaired the stairs and printed leaflets about its history. Last summer, guided tours began on weekends, and visitors climbed to the lamp room to watch the sunset over the sea. The association reports that most visitors come from the town itself, with a few holidaymakers staying nearby. The lighthouse is now one of the few landmarks the town still keeps. Some members want to open the ground floor as a small café, while others argue it should stay a quiet memorial to the fishing past. Before any change, the association plans to hold a public meeting to hear both sides.",
          "passageLabel": "Passage · 节点 38 挑战"
        },
        {
          "id": "en38c03",
          "topic": "主旨题②：高频词与范围",
          "q": "What do most visitors to the lighthouse come from?",
          "options": [
            "The town itself",
            "Other seaside towns",
            "Foreign countries",
            "The nearby summer-house factories"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 most visitors come from → ② 第二段“most visitors come from the town itself”；③ B 其他海滨镇、C 外国、D 夏季屋工厂在原文均无依据，属无中生有；④ 选 A。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-02",
          "passage": "For most of the last century, the grey lighthouse on Cape Elm guided fishing boats home along the reef. It was closed to visitors for nearly twenty years, and the spiral stairs grew dusty while families built summer houses below the cliff. Three years ago, a small local association asked to reopen the lighthouse. They cleaned the lamp room, repaired the stairs and printed leaflets about its history. Last summer, guided tours began on weekends, and visitors climbed to the lamp room to watch the sunset over the sea. The association reports that most visitors come from the town itself, with a few holidaymakers staying nearby. The lighthouse is now one of the few landmarks the town still keeps. Some members want to open the ground floor as a small café, while others argue it should stay a quiet memorial to the fishing past. Before any change, the association plans to hold a public meeting to hear both sides.",
          "passageLabel": "Passage · 节点 38 挑战"
        },
        {
          "id": "en38c04",
          "topic": "主旨题②：高频词与范围",
          "q": "What disagreement remains among association members?",
          "options": [
            "Whether to repair the spiral stairs",
            "Whether to print history leaflets",
            "Whether to turn the ground floor into a café",
            "Whether to keep the lamp room cleaned"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 disagreement、members → ② 末段“some want…a small café, while others argue…memorial”；③ A 楼梯已修好，B 传单已印，D 灯室已清洁，均为已完成事项；④ 选 C。 ⑤ 回原文核对，答案只认窗口内原句，不凭常识补。",
          "syllabusId": "en-02",
          "passage": "For most of the last century, the grey lighthouse on Cape Elm guided fishing boats home along the reef. It was closed to visitors for nearly twenty years, and the spiral stairs grew dusty while families built summer houses below the cliff. Three years ago, a small local association asked to reopen the lighthouse. They cleaned the lamp room, repaired the stairs and printed leaflets about its history. Last summer, guided tours began on weekends, and visitors climbed to the lamp room to watch the sunset over the sea. The association reports that most visitors come from the town itself, with a few holidaymakers staying nearby. The lighthouse is now one of the few landmarks the town still keeps. Some members want to open the ground floor as a small café, while others argue it should stay a quiet memorial to the fishing past. Before any change, the association plans to hold a public meeting to hear both sides.",
          "passageLabel": "Passage · 节点 38 挑战"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 39,
    "no": "39",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-04",
    "syllabusName": "阅读理解推断题",
    "title": "推断题①：只推一步",
    "sub": "找证据句后只做一步合理延伸，排除多步假设项",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-04 阅读理解推断题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>推断题先找到证据句，把明写事实圈出来，再只做一步合乎逻辑的延伸，需要额外假设或跨多步的选项排除。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 证据句说「晴天里脱了外套点头」，一步推出「屋里暖和到可以脱外套」，不追加「他打算承包车站」之类假设。</li><li><b>反例 ❌</b> 由「商品新鲜」推出「店主一定赚了大钱」，中间缺了销量、定价等环节，跨了多步，排除。</li></ul><h3>判据（做完自问三句）</h3><ol><li>证据句明写了哪些事实和倾向？推断是不是紧贴这些事实？</li><li>从证据到选项只跨了一步，还是需要再补一个常识或假设？</li><li>选项与原文倾向是否相反，或把可能说成了必然？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 把关联当因果、把可能当必然，推得太远；② 用自己的经历补原文没说的环节；③ 选了原文直接明写的句子，那不是推断题要的延伸。</div><details><summary>想一想</summary><p>「周末交通还没观察到，会员人数取决于后续客流」，能否直接推出「周日一定开门」？提示：看证据是确定结论还是待定条件。</p></details><h3>下一步</h3><p>接着学第 40 个节点「推断题②：态度与写作目的」，练从褒贬词和转折句判断作者立场。</p>",
    "tip": "先找证据句圈明写事实，只推一步；要额外假设、跨多步、与原文相反的选项一律排除。",
    "mini": {
      "id": "en39m",
      "topic": "推断题①：只推一步",
      "q": "The library's reading room was almost empty on Tuesday morning. Most desks stood unoccupied, and the few readers wore quiet jackets. A notice on the door said the new study tables would arrive next week. Lila glanced at the empty desks and pulled out her notebook. What can be inferred about Tuesday morning?",
      "options": [
        "The reading room was usually full every morning",
        "Few readers were using the reading room then",
        "The study tables had already arrived",
        "Lila came to borrow novels"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 证据句「almost empty」「most desks unoccupied」；② 一步推出当时读者很少；③ A 平时全满无依据，C 与下周才到相反，D 借小说原文未提；④ 选 B。",
      "syllabusId": "en-04"
    },
    "levels": {
      "basic": [
        {
          "id": "en39b01",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred about this Monday night?",
          "options": [
            "The laundromat was less crowded than usual",
            "All machines broke down after seven",
            "The power check had already started",
            "Customers prefer dryers on weekends"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：平日晚七点后通常很忙，本周一晚只有两台烘干机在转；② 一步推出比平时冷清；③ B 机器全坏、C 断电检查已开始、D 周末偏好均无依据；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "At the corner laundromat, the machines are usually busy after seven on weekday evenings, with customers waiting for a free dryer. Most customers come alone, and few chat while waiting. On this Monday night, however, only two dryers were running, and the attendants had little to fold. A sign near the door announced a power check next Wednesday morning, when the machines will be briefly switched off.",
          "passageLabel": "Passage · 节点 39（一）"
        },
        {
          "id": "en39b02",
          "topic": "推断题①：只推一步",
          "q": "What does the old traveler's action suggest?",
          "options": [
            "He disliked the repainted walls",
            "He felt the room was warm enough to take off his coat",
            "He wanted to buy the station building",
            "He was waiting for a heater delivery"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：新装两台暖气，老者看后点头并脱下外套；② 一步推出屋里已暖和到可脱外套；③ A 与点头相反，C 购楼、D 等暖气到货无依据；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "The waiting room of the old station had cracked walls and no heating last winter, and visitors often sat with their coats on. The old station had stood quiet since the last train stopped two years before. This spring, painters repainted the walls and workers installed two new heaters. On Friday, an old traveler looked around, nodded slowly, and took off his coat before finding a seat.",
          "passageLabel": "Passage · 节点 39（二）"
        },
        {
          "id": "en39b03",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred about the donated books?",
          "options": [
            "They were brought by relatives responding to requests",
            "They had been missing from the clinic for years",
            "They were placed on the shelf over the weekend",
            "Most of them were expensive reference books"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：周五架子半空，周日晚又被图画书和短篇故事填满；② 一步推出周末期间补放上了架子；③ A 应请求送人、B 失踪多年、D 昂贵参考书均无依据；④ 选 C。",
          "syllabusId": "en-04",
          "passage": "A small shelf outside the village clinic holds donated books for waiting patients. The shelf was half empty on Friday, but by Sunday evening it was filled again with picture books and short stories. The nurse said the new titles had been left by a family that had visited the clinic last month, and the shelf is checked once each week.",
          "passageLabel": "Passage · 节点 39（三）"
        },
        {
          "id": "en39b04",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred from the walkers' behavior?",
          "options": [
            "The rain had stopped for a whole month",
            "Walkers preferred to wear boots indoors",
            "The volunteers removed the muddy section entirely",
            "The gravel had made the wet section passable"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：志愿者在最湿路段铺了新碎石，周日下午路人不用抬靴即可走过；② 一步推出碎石让湿路段可通行；③ A 一月无雨、B 室内穿靴、C 整段泥路被移除均无依据；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "The footpath through the pine wood was muddy after last week's rain, and walkers had lifted their boots to cross the wettest section. On Saturday, volunteers laid fresh gravel along that section, and by Sunday afternoon walkers were stepping across it without lifting their boots. Volunteers spent two hours spreading the stones before the path reopened. The path leads to the small wooden bridge at the far end of the wood.",
          "passageLabel": "Passage · 节点 39（四）"
        }
      ],
      "improve": [
        {
          "id": "en39i01",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred about the shop last autumn?",
          "options": [
            "It was already crowded with weekend shoppers",
            "Most clothes had been advertised online",
            "The owner bought stock from a distant factory",
            "Supply and display were still not steady"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 证据句：起初多是送旧衣的居民，货架常半空；② 一步推出货源与陈列尚不稳定；③ A 周末拥挤与半空相反，B 线上广告、C 远厂进货无依据；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "Last autumn, a second-hand clothing shop opened on a side street near the market. At first, most customers were residents dropping off old coats and trousers, and the shelves were often partly empty. The owner priced each item with a handwritten tag and kept a basket of clean socks by the door. By spring, the window was fuller, and a few shoppers stayed to compare jackets and sweaters. She said she had not advertised, yet she recognized most faces from the neighborhood. A regular customer noted the tags were easy to read and the clothes smelled fresh after washing. She now asks donors to bring only clean, undamaged items. She hopes to open on Sunday mornings next year, but the decision depends on weekend traffic.",
          "passageLabel": "Passage · 节点 39 提升"
        },
        {
          "id": "en39i02",
          "topic": "推断题①：只推一步",
          "q": "What does the owner recognizing most faces suggest?",
          "options": [
            "Most customers came from the neighborhood",
            "The owner remembered every donor's name",
            "Shoppers arrived from faraway towns",
            "Advertising had reached many strangers"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 证据句：未做广告，店主仍认得多数面孔，来自附近街区；② 一步推出顾客多为街坊；③ B 记得姓名无依据，C 远镇来客与原文相反，D 广告触达陌生人与未广告相反；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "Last autumn, a second-hand clothing shop opened on a side street near the market. At first, most customers were residents dropping off old coats and trousers, and the shelves were often partly empty. The owner priced each item with a handwritten tag and kept a basket of clean socks by the door. By spring, the window was fuller, and a few shoppers stayed to compare jackets and sweaters. She said she had not advertised, yet she recognized most faces from the neighborhood. A regular customer noted the tags were easy to read and the clothes smelled fresh after washing. She now asks donors to bring only clean, undamaged items. She hopes to open on Sunday mornings next year, but the decision depends on weekend traffic.",
          "passageLabel": "Passage · 节点 39 提升"
        },
        {
          "id": "en39i03",
          "topic": "推断题①：只推一步",
          "q": "Why did the regular customer mention the tags and smell?",
          "options": [
            "To complain about the shop's prices",
            "To suggest the owner wash more clothes",
            "To give reasons the clothes were acceptable",
            "To ask for a separate sock basket"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 证据句：老顾客说标签易读、洗后气味清新；② 一步推出他在说明衣物可取的理由；③ A 抱怨价格、B 建议多洗、D 要单独袜篮均无依据；④ 选 C。",
          "syllabusId": "en-04",
          "passage": "Last autumn, a second-hand clothing shop opened on a side street near the market. At first, most customers were residents dropping off old coats and trousers, and the shelves were often partly empty. The owner priced each item with a handwritten tag and kept a basket of clean socks by the door. By spring, the window was fuller, and a few shoppers stayed to compare jackets and sweaters. She said she had not advertised, yet she recognized most faces from the neighborhood. A regular customer noted the tags were easy to read and the clothes smelled fresh after washing. She now asks donors to bring only clean, undamaged items. She hopes to open on Sunday mornings next year, but the decision depends on weekend traffic.",
          "passageLabel": "Passage · 节点 39 提升"
        },
        {
          "id": "en39i04",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred about Sunday opening next year?",
          "options": [
            "It has already been confirmed by the council",
            "It is uncertain and tied to weekend traffic",
            "It will replace the Saturday morning hours",
            "It depends on donations from regular customers"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 证据句：周日开门是希望，决定取决于周末客流是否稳定；② 一步推出尚未确定、与客流挂钩；③ A 已确认与原文相反，C 替代周六、D 取决于常客捐赠无依据；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "Last autumn, a second-hand clothing shop opened on a side street near the market. At first, most customers were residents dropping off old coats and trousers, and the shelves were often partly empty. The owner priced each item with a handwritten tag and kept a basket of clean socks by the door. By spring, the window was fuller, and a few shoppers stayed to compare jackets and sweaters. She said she had not advertised, yet she recognized most faces from the neighborhood. A regular customer noted the tags were easy to read and the clothes smelled fresh after washing. She now asks donors to bring only clean, undamaged items. She hopes to open on Sunday mornings next year, but the decision depends on weekend traffic.",
          "passageLabel": "Passage · 节点 39 提升"
        }
      ],
      "challenge": [
        {
          "id": "en39c01",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred about the first reopening evening?",
          "options": [
            "It failed to attract any local audience",
            "It was held only for outside film clubs",
            "The hall drew a sizeable local crowd",
            "Most viewers had come from distant towns"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 证据句：首场重开近百人坐满礼堂；② 一步推出本地到场人数可观；③ A 无人到场与百人相反，B 只对外电影俱乐部无依据，D 远镇来客未提；④ 选 C。",
          "syllabusId": "en-04",
          "passage": "The Rialto, the town's only cinema, had been closed for five years; its screen had faded, and the red seats were cracked at the edges. When local residents proposed reopening it, some townsfolk doubted the plan: younger viewers, they said, watched films on their phones at home, and no one would pay to sit in an old hall. Last winter, the group repaired the screen and replaced ten worn seats. The first reopening evening showed two old local films, and nearly a hundred people filled the hall. After the show, older viewers described scenes to their grandchildren, while younger visitors checked the old film posters by the entrance. The hall now runs two shows a month, and tickets sell out before the weekend. Organizers have not decided whether to invite outside film clubs, and they still need money to repair the remaining seats. Even so, the doubters' main worry, that audiences would stay home, has not appeared so far.",
          "passageLabel": "Passage · 节点 39 挑战"
        },
        {
          "id": "en39c02",
          "topic": "推断题①：只推一步",
          "q": "What did the younger visitors do at the display?",
          "options": [
            "They looked at old film posters near the entrance",
            "They described old scenes to their grandchildren",
            "They bought new phones at the entrance",
            "They repaired cracked seats in the hall"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 证据句：年轻参观者在入口旁翻看旧电影海报展；② 一步推出他们看了入口海报；③ B 是老年观众的行为，对象被偷换；C 买手机、D 修座椅无依据；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "The Rialto, the town's only cinema, had been closed for five years; its screen had faded, and the red seats were cracked at the edges. When local residents proposed reopening it, some townsfolk doubted the plan: younger viewers, they said, watched films on their phones at home, and no one would pay to sit in an old hall. Last winter, the group repaired the screen and replaced ten worn seats. The first reopening evening showed two old local films, and nearly a hundred people filled the hall. After the show, older viewers described scenes to their grandchildren, while younger visitors checked the old film posters by the entrance. The hall now runs two shows a month, and tickets sell out before the weekend. Organizers have not decided whether to invite outside film clubs, and they still need money to repair the remaining seats. Even so, the doubters' main worry, that audiences would stay home, has not appeared so far.",
          "passageLabel": "Passage · 节点 39 挑战"
        },
        {
          "id": "en39c03",
          "topic": "推断题①：只推一步",
          "q": "What can be inferred about tickets these months?",
          "options": [
            "They remain unsold before weekends",
            "The organizers must invite outside clubs",
            "The hall has enough money for all seats",
            "Demand is stronger than the doubters expected"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 证据句：每月两场，票在周末前售罄；② 一步推出需求比质疑者预想的强；③ A 售罄与未售相反，B 邀请俱乐部尚未决定，C 座椅资金仍缺；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "The Rialto, the town's only cinema, had been closed for five years; its screen had faded, and the red seats were cracked at the edges. When local residents proposed reopening it, some townsfolk doubted the plan: younger viewers, they said, watched films on their phones at home, and no one would pay to sit in an old hall. Last winter, the group repaired the screen and replaced ten worn seats. The first reopening evening showed two old local films, and nearly a hundred people filled the hall. After the show, older viewers described scenes to their grandchildren, while younger visitors checked the old film posters by the entrance. The hall now runs two shows a month, and tickets sell out before the weekend. Organizers have not decided whether to invite outside film clubs, and they still need money to repair the remaining seats. Even so, the doubters' main worry, that audiences would stay home, has not appeared so far.",
          "passageLabel": "Passage · 节点 39 挑战"
        },
        {
          "id": "en39c04",
          "topic": "推断题①：只推一步",
          "q": "Which worry of the doubters has not come true so far?",
          "options": [
            "That the seats would remain cracked",
            "That audiences would prefer staying home",
            "That old films would fade away",
            "That outside clubs would refuse to visit"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 证据句：质疑者担心观众待在家里，而目前这种情况尚未出现；② 一步推出该担忧未应验；③ A 座椅仍待修、C 旧片褪色、D 外俱乐部拒绝均非质疑者的原话；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "The Rialto, the town's only cinema, had been closed for five years; its screen had faded, and the red seats were cracked at the edges. When local residents proposed reopening it, some townsfolk doubted the plan: younger viewers, they said, watched films on their phones at home, and no one would pay to sit in an old hall. Last winter, the group repaired the screen and replaced ten worn seats. The first reopening evening showed two old local films, and nearly a hundred people filled the hall. After the show, older viewers described scenes to their grandchildren, while younger visitors checked the old film posters by the entrance. The hall now runs two shows a month, and tickets sell out before the weekend. Organizers have not decided whether to invite outside film clubs, and they still need money to repair the remaining seats. Even so, the doubters' main worry, that audiences would stay home, has not appeared so far.",
          "passageLabel": "Passage · 节点 39 挑战"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 40,
    "no": "40",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-04",
    "syllabusName": "阅读理解推断题",
    "title": "推断题②：态度与写作目的",
    "sub": "抓转折后褒贬词，分清作者立场与他人观点",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-04 阅读理解推断题与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>态度题盯 but、however 后的褒贬形容词和副词，分清是作者立场还是文中他人观点，再判断写作目的。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 前文承认小路安全，however 后指出窄桥、湿滑等问题，作者态度是「有保留的肯定」，而非全盘否定。</li><li><b>反例 ❌</b> 把文中家长、顾客或老评论者的抱怨当成作者本人的态度，或忽略转折后评价，只按首段褒贬词下结论。</li></ul><h3>判据（做完自问三句）</h3><ol><li>褒贬形容词、副词出现在哪一句？but、however 之后作者真正倾向什么？</li><li>这句话是作者在评价，还是在转述老师、家长、顾客等人的看法？</li><li>作者目的是赞扬、批评、提建议，还是中立陈述双方观点？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 混淆作者立场与文中他人观点；② 只看首段基调，漏看转折后的真实态度；③ 把中立陈述误判为强烈支持或反对。</div><details><summary>想一想</summary><p>段落里「一位家长抱怨颜色显汗渍」，作者接着说自己暂不下结论，作者态度是否等于这位家长？提示：分清转述与表态。</p></details><h3>下一步</h3><p>接着学第 41 个节点「词义猜测：上下文线索」，把阅读推断能力用到生词释义上。</p>",
    "tip": "盯转折后褒贬词，区分作者与他人观点；再判断作者是赞扬、批评、建议还是中立陈述。",
    "mini": {
      "id": "en40m",
      "topic": "推断题②：态度与写作目的",
      "q": "The new timetable makes morning buses less crowded, and most riders welcome the change. However, the cut evening trip has left several residents who work late without a direct ride. The city should reconsider that last change while keeping the morning improvement. What is the author's attitude toward the evening trip cut?",
      "options": [
        "Fully supportive",
        "Mildly approving",
        "Dissatisfied and suggesting a rethink",
        "Completely indifferent"
      ],
      "answer": 2,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 证据句：however 后指出晚班削减给晚归居民造成不便，末句建议重新考虑；② 一步推出作者不满并希望调整；③ A 全力支持、B 轻度赞同、D 完全冷淡均与建议语气相反；④ 选 C。",
      "syllabusId": "en-04"
    },
    "levels": {
      "basic": [
        {
          "id": "en40b01",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the author's attitude to the online lecture option?",
          "options": [
            "It should be banned at once",
            "It has useful sides but carries a real weakness",
            "It works perfectly for every student",
            "It attracts only commuters"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前文承认线上选项帮到通勤学生，yet 后指出被滥用、错过讨论；② 作者态度是有可取处也有真问题；③ A 立即取缔无依据，C 完美适用与缺点相反，D 只吸引通勤者范围被缩窄；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "The college now allows students to watch some lectures online from home. Most lectures still require in-class attendance, and the online option has helped a few students with long commutes. Yet the policy, the writer notes, is often abused: some students log in and never take notes, and the discussion they miss cannot be filmed again. The college has not yet decided whether to limit this option.",
          "passageLabel": "Passage · 节点 40（一）"
        },
        {
          "id": "en40b02",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the writer's attitude toward the dance piece?",
          "options": [
            "Dismissive",
            "Coldly reserved",
            "Enthusiastic",
            "Uncertain whether it ran too long"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：作者称短舞蹈片段是 highlight；② 褒义词 highlight 推出作者赞赏；③ A 轻蔑、B 冷淡与褒义相反，D 时长犹豫原文未提；注意末句老年评论者只赞话剧是他人观点，不混同；④ 选 C。",
          "syllabusId": "en-04",
          "passage": "Last weekend's open-air theater festival gave most pieces a warm welcome. The acting in the street comedy was lively, though the sound balance was uneven in the second half. The writer found the short dance piece the highlight, while a couple of elderly reviewers praised only the spoken plays. The festival ran across two evenings on the square near the town hall.",
          "passageLabel": "Passage · 节点 40（二）"
        },
        {
          "id": "en40b03",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the author's tone in this paragraph?",
          "options": [
            "Strongly against the vendors",
            "Strongly against the school",
            "Praising the new rules warmly",
            "Objectively presenting both sides"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：先报学校说法，再报摊贩意见，末句明说作者未选边；② 语气为中立呈现双方；③ A 反摊贩、B 反学校、C 热情赞扬都与中立相反；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "New rules limit where snack vendors may set up near the school gate. The school says the rules keep the entrance clear and safer for arriving children. Some vendors, however, argue that the marked spots are too small and too far from the gate; the writer reports both views without choosing a side in this paragraph. A second round of talks is planned for next month.",
          "passageLabel": "Passage · 节点 40（三）"
        },
        {
          "id": "en40b04",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the author's purpose in this paragraph?",
          "options": [
            "To point out a problem and a needed condition",
            "To describe the subway station's design",
            "To explain the rules of bike parking",
            "To praise the cheap price of shared bikes"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 证据句：先说起初被赞便宜，but 后指出乱停问题，末句提出需划清停车点；② 写作目的是指出问题并提出所需条件；③ B 车站设计、C 停车规则、D 赞扬低价都只是局部或让步内容；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "Three months ago, the town put up shared bikes near the subway station. The scheme was praised at first for its cheap price, but users soon found many bikes parked badly on the pavement. Unless the city adds clear parking spots, the service will hardly win back regular riders. The station manager has asked for extra racks along the street.",
          "passageLabel": "Passage · 节点 40（四）"
        }
      ],
      "improve": [
        {
          "id": "en40i01",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the author's overall attitude toward the cycle path?",
          "options": [
            "Wholly negative and demanding its closure",
            "Fully satisfied with every section",
            "Cautiously positive, noting remaining problems",
            "Indifferent to users' safety"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前文认可路宽安全，however 后列窄桥、湿滑等问题；末段明确不主张关闭；② 整体态度是谨慎肯定并指出遗留问题；③ A 全盘否定、B 完全满意、D 漠不关心均与转折和建议不符；④ 选 C。",
          "syllabusId": "en-04",
          "passage": "When the riverside cycle path opened last spring, it was praised for giving riders a safe route away from the main road; parents said children could ride there without crossing traffic. However, several issues have appeared. The path narrows at two old bridges, where riders and walkers slow down to pass carefully. Parts of the surface stay wet after rain, and a few users have slipped on loose gravel near the turns. The town's own survey shows most riders still prefer the path to the busy road. The writer does not argue for closing it; rather, he suggests widening the bridge sections and adding shared-use signs. A scheme quickly welcomed, he notes, still needs steady small repairs before it can be called fully successful.",
          "passageLabel": "Passage · 节点 40 提升"
        },
        {
          "id": "en40i02",
          "topic": "推断题②：态度与写作目的",
          "q": "Which problem do riders meet at the old bridges?",
          "options": [
            "The path narrows and slows two kinds of users",
            "The surface dries too quickly after rain",
            "Walkers are banned from the bridge deck",
            "The bridges are closed to cyclists"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 old bridges → ② 第二段“path narrows at two old bridges, riders and walkers slow down”；③ B 干得太快与湿滑相反，C 禁止行人、D 关闭自行车道均无依据；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "When the riverside cycle path opened last spring, it was praised for giving riders a safe route away from the main road; parents said children could ride there without crossing traffic. However, several issues have appeared. The path narrows at two old bridges, where riders and walkers slow down to pass carefully. Parts of the surface stay wet after rain, and a few users have slipped on loose gravel near the turns. The town's own survey shows most riders still prefer the path to the busy road. The writer does not argue for closing it; rather, he suggests widening the bridge sections and adding shared-use signs. A scheme quickly welcomed, he notes, still needs steady small repairs before it can be called fully successful.",
          "passageLabel": "Passage · 节点 40 提升"
        },
        {
          "id": "en40i03",
          "topic": "推断题②：态度与写作目的",
          "q": "What does the town's own survey show?",
          "options": [
            "Most users prefer the busy road",
            "The path has no wet sections at all",
            "Riders ask for a new riverside scheme",
            "Most riders still prefer the path to the road"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位 survey → ② 第二段末句“most riders still prefer the path to the busy road”；③ A 偏好大路与原文相反，B 全无湿段与雨天湿滑相反，C 要求新方案无依据；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "When the riverside cycle path opened last spring, it was praised for giving riders a safe route away from the main road; parents said children could ride there without crossing traffic. However, several issues have appeared. The path narrows at two old bridges, where riders and walkers slow down to pass carefully. Parts of the surface stay wet after rain, and a few users have slipped on loose gravel near the turns. The town's own survey shows most riders still prefer the path to the busy road. The writer does not argue for closing it; rather, he suggests widening the bridge sections and adding shared-use signs. A scheme quickly welcomed, he notes, still needs steady small repairs before it can be called fully successful.",
          "passageLabel": "Passage · 节点 40 提升"
        },
        {
          "id": "en40i04",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the author's main purpose?",
          "options": [
            "To praise the wide surface and cheap rental",
            "To suggest improvements rather than closing the path",
            "To report complaints from busy-road drivers",
            "To describe the history of the old bridges"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 证据句：作者不主张关闭，而是建议加宽桥段、增设共用标识；② 写作目的是提改进而非停运；③ A 赞扬表面与租金、C 司机抱怨、D 桥梁史均非目的；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "When the riverside cycle path opened last spring, it was praised for giving riders a safe route away from the main road; parents said children could ride there without crossing traffic. However, several issues have appeared. The path narrows at two old bridges, where riders and walkers slow down to pass carefully. Parts of the surface stay wet after rain, and a few users have slipped on loose gravel near the turns. The town's own survey shows most riders still prefer the path to the busy road. The writer does not argue for closing it; rather, he suggests widening the bridge sections and adding shared-use signs. A scheme quickly welcomed, he notes, still needs steady small repairs before it can be called fully successful.",
          "passageLabel": "Passage · 节点 40 提升"
        }
      ],
      "challenge": [
        {
          "id": "en40c01",
          "topic": "推断题②：态度与写作目的",
          "q": "What is the author's attitude toward the uniform change?",
          "options": [
            "He strongly supports the new grey color",
            "He strongly rejects the change as a mistake",
            "He believes the school must reverse the decision",
            "He holds a reserved, non-committal view so far"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 证据句：作者既不辩护为完美成功，也不称之为错误，认为还需时间判断；② 态度是保留、暂不表态；③ A 强支持、B 强否定、C 要求回退均与原文相反；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "Last autumn, the school changed its uniform jacket from dark blue to light grey. The change came after parents complained for years that dark jackets showed every mark, and the school promised the new color would wash more easily. Reactions have been mixed. Several teachers say the grey jackets look neat in the morning line, and some students admit the color feels lighter in summer. On the other hand, some parents complain grey shows sweat stains more clearly, and a few students find the jackets dull beside their old dark coats. The school's notice says only that fabric and price have not changed. The writer has followed the debate: he does not defend the change as a perfect success, nor call it a mistake. A uniform color, he notes, is minor; the real questions are whether the jackets hold up through winter and whether poorer families can afford them. More time will be needed before a fair judgment.",
          "passageLabel": "Passage · 节点 40 挑战"
        },
        {
          "id": "en40c02",
          "topic": "推断题②：态度与写作目的",
          "q": "What complaint do some parents raise about the grey jackets?",
          "options": [
            "The color washes too slowly",
            "Sweat stains show more clearly",
            "The fabric has grown thicker",
            "The price has risen sharply"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 parents complain → ② 第二段“grey shows sweat stains more clearly”；③ A 洗得慢、C 布料变厚、D 涨价均与原文相反或无依据；注意这是家长观点，不代表作者；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "Last autumn, the school changed its uniform jacket from dark blue to light grey. The change came after parents complained for years that dark jackets showed every mark, and the school promised the new color would wash more easily. Reactions have been mixed. Several teachers say the grey jackets look neat in the morning line, and some students admit the color feels lighter in summer. On the other hand, some parents complain grey shows sweat stains more clearly, and a few students find the jackets dull beside their old dark coats. The school's notice says only that fabric and price have not changed. The writer has followed the debate: he does not defend the change as a perfect success, nor call it a mistake. A uniform color, he notes, is minor; the real questions are whether the jackets hold up through winter and whether poorer families can afford them. More time will be needed before a fair judgment.",
          "passageLabel": "Passage · 节点 40 挑战"
        },
        {
          "id": "en40c03",
          "topic": "推断题②：态度与写作目的",
          "q": "What does the school's own notice say?",
          "options": [
            "The fabric and price have not changed",
            "The new color is a perfect success",
            "The old dark blue will return next year",
            "Parents' complaints are unfounded"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 school's own notice → ② 第二段末句“fabric and price have not changed”；③ B 完美成功是作者不认同的说法，C 恢复深蓝、D 抱怨无据均无依据；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "Last autumn, the school changed its uniform jacket from dark blue to light grey. The change came after parents complained for years that dark jackets showed every mark, and the school promised the new color would wash more easily. Reactions have been mixed. Several teachers say the grey jackets look neat in the morning line, and some students admit the color feels lighter in summer. On the other hand, some parents complain grey shows sweat stains more clearly, and a few students find the jackets dull beside their old dark coats. The school's notice says only that fabric and price have not changed. The writer has followed the debate: he does not defend the change as a perfect success, nor call it a mistake. A uniform color, he notes, is minor; the real questions are whether the jackets hold up through winter and whether poorer families can afford them. More time will be needed before a fair judgment.",
          "passageLabel": "Passage · 节点 40 挑战"
        },
        {
          "id": "en40c04",
          "topic": "推断题②：态度与写作目的",
          "q": "What does the author think should be judged later?",
          "options": [
            "Whether teachers prefer dark blue coats",
            "Whether grey looks dull beside other colors",
            "Whether jackets last through winter and remain affordable",
            "Whether students join the morning line on time"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位 judge later → ② 末段“whether the jackets hold up through the winter and whether poorer families can still afford them”；③ A 教师偏好、B 灰色显暗是学生看法、D 准时列队均非作者待判问题；④ 选 C。",
          "syllabusId": "en-04",
          "passage": "Last autumn, the school changed its uniform jacket from dark blue to light grey. The change came after parents complained for years that dark jackets showed every mark, and the school promised the new color would wash more easily. Reactions have been mixed. Several teachers say the grey jackets look neat in the morning line, and some students admit the color feels lighter in summer. On the other hand, some parents complain grey shows sweat stains more clearly, and a few students find the jackets dull beside their old dark coats. The school's notice says only that fabric and price have not changed. The writer has followed the debate: he does not defend the change as a perfect success, nor call it a mistake. A uniform color, he notes, is minor; the real questions are whether the jackets hold up through winter and whether poorer families can afford them. More time will be needed before a fair judgment.",
          "passageLabel": "Passage · 节点 40 挑战"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 41,
    "no": "41",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-05",
    "syllabusName": "阅读速度与长难句",
    "title": "词义猜测：上下文线索",
    "sub": "借解释、对比、因果线索猜出生词并代回验证",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-05 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "tip": "先看词性搭配，再抓上下文线索，候选义代回原句读通才算数。",
    "content": "<h3>一句话方法</h3>\n<p>碰到画线生词先判词性与搭配，再抓解释、对比、因果线索猜义，最后把候选义代回原句读通。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n<li><b>正例 ✅</b> The plan was <em>voluntary</em>; that is, no one was forced to join. 后句 that is 解释“没人被强迫”，故 voluntary 意为“自愿的”。</li>\n<li><b>反例 ❌</b> 只按词根或熟词常见义硬猜，把 voluntary 当成“志愿兵的”，不看冒号后的解释，也不代回句子验证。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>画线词在句中作什么词性、跟什么搭配？</li><li>前后句是解释、对比还是因果关系？</li><li>候选义代回原句后通顺、褒贬一致吗？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 脱离语境只背熟义，熟词僻义被当成常见义；② 把对比、因果方向看反，选出与线索相反的词。</div>\n<details><summary>想一想</summary><p>若画线词后面跟 but，前后句语义一般同向还是反向？提示：先找转折连词再定褒贬方向。</p></details>\n<h3>下一步</h3><p>接着学第 42 个节点「长难句拆主干＋阅读时间分配」：猜出生词后，还要学会把长句子拆成主干来读。</p>",
    "mini": {
      "id": "en41m",
      "topic": "词义猜测：上下文线索",
      "q": "Lily found the old lesson plan rather cryptic; that is, it was written so unclearly that even she could not follow the steps. The word 'cryptic' in the sentence probably means ___.",
      "options": [
        "清晰易懂的",
        "含义隐晦、费解的",
        "精心打印的",
        "激动人心的"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先看 cryptic 作宾语补语，描述 lesson plan → ② 后句 that is 是解释线索，“unclearly”直接同义复现 → ③ 再看褒贬为负向、难懂 → ④ 选 1。干扰项 0 与 unclearly 相反；2、3 与解释线索和上下文情绪均不符，属于脱离语境按熟义硬猜。",
      "syllabusId": "en-05"
    },
    "levels": {
      "basic": [
        {
          "id": "en41b01",
          "topic": "词义猜测：上下文线索",
          "q": "The technician was wary of the machine: in other words, she kept watching it closely before pressing any button. 'Wary' probably means ___.",
          "options": [
            "粗心的",
            "放松的",
            "谨慎警惕的",
            "熟练的"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位 wary 修饰主语 she → ② 冒号后 in other words 给出解释，“先观察再动手”是谨慎表现 → ③ 代入后通顺、褒贬一致 → ④ 选 2。干扰项 0、1 与“先观察再操作”相反；3 讲技术熟练度，与警惕情绪无关。",
          "syllabusId": "en-05"
        },
        {
          "id": "en41b02",
          "topic": "词义猜测：上下文线索",
          "q": "Tom expected the exam to be exhausting, but the questions turned out surprisingly facile. 'Facile' probably means ___.",
          "options": [
            "简单容易的",
            "疲惫的",
            "复杂困难的",
            "陌生的"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先看 but 构成转折对比 → ② 前文 expecting exhausting，转折后语义反向，facile 应与“累人、难”相反 → ③ 代回“题目出人意料地简单”通顺 → ④ 选 0。干扰项 2 与转折方向相反；1 照搬前句 exhausting；3 原文无“陌生”线索。",
          "syllabusId": "en-05"
        },
        {
          "id": "en41b03",
          "topic": "词义猜测：上下文线索",
          "q": "Because the rain was relentless all afternoon, the outdoor workshop had to be moved indoors. 'Relentless' probably means ___.",
          "options": [
            "断断续续的",
            "猛烈不停的",
            "提前停的",
            "温柔轻柔的"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① because 表因果，结果是活动被迫移入室内 → ② 反推原因：雨下得持续不停才会迫使转移 → ③ 代入“雨一直下个不停”因果成立 → ④ 选 1。干扰项 0、3 若是轻柔阵雨不会迫使转移；2 与“all afternoon”持续时间矛盾。",
          "syllabusId": "en-05"
        },
        {
          "id": "en41b04",
          "topic": "词义猜测：上下文线索",
          "q": "The librarian sorted the returned books and shelved them before locking the room. Here 'shelved' most likely means ___.",
          "options": [
            "把书丢弃处理",
            "给书打折扣",
            "把书借出登记",
            "把书放上书架摆放"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① shelved 是谓语动词，宾语是 books，发生在图书馆场景 → ② 与 sorted、returned 并列，动作对象是归还图书 → ③ 按场景搭配推为“上架归位” → ④ 选 3。干扰项 0 丢书、1 打折、2 借出登记均与还书流程和搭配对象不符。",
          "syllabusId": "en-05"
        }
      ],
      "improve": [
        {
          "id": "en41i01",
          "topic": "词义猜测：上下文线索",
          "q": "Unlike her younger brother, who rushes into every debate without preparation, Anna is deliberate about every choice she makes. 'Deliberate' probably means ___.",
          "options": [
            "匆忙草率的",
            "经过深思熟虑的",
            "完全随意的",
            "犹豫不决的"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① unlike 引出对比对象，brother 是“不加准备就冲上去” → ② 对比项语义相反，deliberate 应是与匆忙相对的“慎重” → ③ 代入“她做每个选择都先想清楚”通顺 → ④ 选 1。干扰项 0、2 与对比方向相反；3 偏向“拿不定主意”，原文强调审慎而非迟疑。",
          "syllabusId": "en-05"
        },
        {
          "id": "en41i02",
          "topic": "词义猜测：上下文线索",
          "q": "The online course received scant praise from the reviewers: only one short sentence mentioned its design, and most comments criticized the exercises. 'Scant' probably means ___.",
          "options": [
            "大量充分的",
            "几乎没有的、稀少的",
            "公开热烈的",
            "勉强及格的"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① scant 修饰 praise，冒号后是补充证据 → ② “only one short sentence”说明赞誉很少，criticized 为主流 → ③ 按程度线索选“稀少” → ④ 选 2。干扰项 0 与 only 相反；1 无“热烈”依据；3 把评价对象错当成评分，原文未谈及格与否。",
          "syllabusId": "en-05"
        },
        {
          "id": "en41i03",
          "topic": "词义猜测：上下文线索",
          "q": "The old bridge had deteriorated so badly that pedestrians were advised to avoid it. 'Deteriorated' probably means ___.",
          "options": [
            "变得破旧失修",
            "被重新粉刷一新",
            "被扩建加宽",
            "被拆除清空"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① so…that 表因果，结果是建议行人避开 → ② 反推桥的状态变差，才需要绕行 → ③ 代入“桥损坏失修”因果一致 → ④ 选 0。干扰项 1、2 都是向好变化，与“避开”不符；3 拆除后桥已不存在，也就无需再“avoid it”。",
          "syllabusId": "en-05"
        },
        {
          "id": "en41i04",
          "topic": "词义猜测：上下文线索",
          "q": "The coach trimmed the training list by cutting three long-distance events, keeping only the short sprints. Here 'trimmed' most likely means ___.",
          "options": [
            "修剪树枝",
            "平整场地",
            "装饰点缀",
            "削减删减"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① trimmed 作谓语，宾语是 training list，后接 cutting three events 作解释 → ② 按搭配对象（清单、条目）取“删减”僻义 → ③ 代回“教练砍掉三项长跑”通顺 → ④ 选 3。干扰项 0、2 取熟义“修剪、装饰”，搭配不到 list；1 平整场地与训练清单无关。",
          "syllabusId": "en-05"
        }
      ],
      "challenge": [
        {
          "id": "en41c01",
          "topic": "词义猜测：上下文线索",
          "q": "In the passage, the word 'hesitant' most nearly means ___.",
          "options": [
            "迫不及待的",
            "犹豫不决、放不开的",
            "熟练自信的",
            "生气不满的"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位第一段“most participants were hesitant” → ② 冒号后解释“从未用过工具、担心越修越坏”，说明放不开、不敢动手 → ③ 代入后与后文逐渐敢动手形成对照 → ④ 选 1。干扰项 0、2 与担心情绪相反；3 原文无“生气”线索。",
          "syllabusId": "en-05",
          "passage": "Last spring, the neighborhood center started a small repair workshop for elderly residents. At first, most participants were hesitant: they had never used tools before, and they worried that their attempts would only make the broken chairs worse. The volunteers, however, were patient and methodical. They demonstrated each step slowly, and encouraged the residents to try again whenever a joint slipped or a screw refused to turn. Within two weeks, the participants' confidence grew noticeably. They no longer watched from the sidelines; they began to reupholster cushions and glue cracked tables on their own. One retired teacher, who had previously kept to herself, even offered to explain the rules to newcomers. The organizers were surprised by how quickly the group adapted. What had begun as a cautious experiment turned into a regular weekly gathering that people looked forward to.",
          "passageLabel": "Passage · 节点 41"
        },
        {
          "id": "en41c02",
          "topic": "词义猜测：上下文线索",
          "q": "In the passage, the word 'methodical' most nearly means ___.",
          "options": [
            "杂乱无章的",
            "缓慢拖沓的",
            "有条不紊、按步骤来的",
            "随意即兴的"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位“volunteers were patient and methodical” → ② 后文“demonstrated each step slowly”是解释线索，说明志愿者一步步示范 → ③ 与 patient 并列，应是褒义的有条理 → ④ 选 2。干扰项 0、3 为贬义杂乱，与示范行为相反；1 只强调慢，未体现按步骤安排。",
          "syllabusId": "en-05",
          "passage": "Last spring, the neighborhood center started a small repair workshop for elderly residents. At first, most participants were hesitant: they had never used tools before, and they worried that their attempts would only make the broken chairs worse. The volunteers, however, were patient and methodical. They demonstrated each step slowly, and encouraged the residents to try again whenever a joint slipped or a screw refused to turn. Within two weeks, the participants' confidence grew noticeably. They no longer watched from the sidelines; they began to reupholster cushions and glue cracked tables on their own. One retired teacher, who had previously kept to herself, even offered to explain the rules to newcomers. The organizers were surprised by how quickly the group adapted. What had begun as a cautious experiment turned into a regular weekly gathering that people looked forward to.",
          "passageLabel": "Passage · 节点 41"
        },
        {
          "id": "en41c03",
          "topic": "词义猜测：上下文线索",
          "q": "The phrase 'kept to herself' suggests that the retired teacher ___.",
          "options": [
            "喜欢独处、不主动与人交往",
            "总是主动帮助他人",
            "负责保管集体物品",
            "把自己锁在房间里"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位“who had previously kept to herself” → ② 后文转折“even offered to explain the rules to newcomers”，说明以前与现在相反，以前不主动与人接触 → ③ 按上下文反推短语义为“独处、不交往” → ④ 选 0。干扰项 1 与转折后的表现同向；2 误解了 keep 的搭配；3 过度引申为锁门，原文无依据。",
          "syllabusId": "en-05",
          "passage": "Last spring, the neighborhood center started a small repair workshop for elderly residents. At first, most participants were hesitant: they had never used tools before, and they worried that their attempts would only make the broken chairs worse. The volunteers, however, were patient and methodical. They demonstrated each step slowly, and encouraged the residents to try again whenever a joint slipped or a screw refused to turn. Within two weeks, the participants' confidence grew noticeably. They no longer watched from the sidelines; they began to reupholster cushions and glue cracked tables on their own. One retired teacher, who had previously kept to herself, even offered to explain the rules to newcomers. The organizers were surprised by how quickly the group adapted. What had begun as a cautious experiment turned into a regular weekly gathering that people looked forward to.",
          "passageLabel": "Passage · 节点 41"
        },
        {
          "id": "en41c04",
          "topic": "词义猜测：上下文线索",
          "q": "In the passage, the word 'adapted' most nearly means ___.",
          "options": [
            "拒绝参加活动",
            "变得疲惫消沉",
            "模仿他人动作",
            "适应新环境并融入"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定位“how quickly the group adapted” → ② 前文讲参与者从观望到自己动手、再到互相介绍，说明逐渐适应工坊环境 → ③ 代回“群体很快适应并融入”与全篇走向一致 → ④ 选 3。干扰项 0 与积极参与相反；1 无疲惫消沉线索；2 把适应误解为模仿动作。",
          "syllabusId": "en-05",
          "passage": "Last spring, the neighborhood center started a small repair workshop for elderly residents. At first, most participants were hesitant: they had never used tools before, and they worried that their attempts would only make the broken chairs worse. The volunteers, however, were patient and methodical. They demonstrated each step slowly, and encouraged the residents to try again whenever a joint slipped or a screw refused to turn. Within two weeks, the participants' confidence grew noticeably. They no longer watched from the sidelines; they began to reupholster cushions and glue cracked tables on their own. One retired teacher, who had previously kept to herself, even offered to explain the rules to newcomers. The organizers were surprised by how quickly the group adapted. What had begun as a cautious experiment turned into a regular weekly gathering that people looked forward to.",
          "passageLabel": "Passage · 节点 41"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 42,
    "no": "42",
    "moduleId": 5,
    "moduleNo": "05",
    "moduleTitle": "阅读理解：定位、主旨、推断与词义",
    "syllabusId": "en-05",
    "syllabusName": "阅读速度与长难句",
    "title": "长难句拆主干＋阅读时间分配",
    "sub": "圈谓语找主谓宾，剥离修饰，按略读定位顺序控时",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-05 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "tip": "先说出谁做了什么，再回看从句和插入语；单篇 9—10 分钟，卡住先标记。",
    "content": "<h3>一句话方法</h3>\n<p>读长难句先圈谓语、找主谓宾主干，再把插入语、从句、分词短语当修饰剥离；做题按略读建地图、先题后文定位的顺序安排时间。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n<li><b>正例 ✅</b> The report, which was written by the team, showed a rise. 剥离 which 从句后主干是 The report showed a rise，先读懂主干再回看修饰。</li>\n<li><b>反例 ❌</b> 一遇到插入语和从句就逐词硬译，卡在生僻词上反复推敲，整篇阅读超时还没定位到题目区间。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>句子谓语动词是谁、主干主语和宾语分别是什么？</li><li>哪些成分是插入语、定语从句或分词修饰？</li><li>单篇阅读是否控制在 9—10 分钟，卡住的题是否标记后回填？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 把修饰成分当成主干，导致偷换主语；② 逐字阅读、忽视略读定位，时间被生词耗尽。</div>\n<details><summary>想一想</summary><p>两个逗号之间的成分通常是什么？提示：先判断它能否独立作谓语。</p></details>\n<h3>下一步</h3><p>接着学第 43 个节点「英译汉①：先拆句子找主干」：把阅读拆主干的方法用到英译汉翻译上。</p>",
    "mini": {
      "id": "en42m",
      "topic": "长难句拆主干＋阅读时间分配",
      "q": "句子 'The report, which was written by the research team, showed a steady rise in reading scores.' 主干是 ___.",
      "options": [
        "The report showed a steady rise in reading scores.",
        "The research team wrote the report.",
        "Reading scores rose every week.",
        "The report was written by the team."
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先圈谓语动词，主句谓语是 showed → ② 两个逗号之间 which 引导的定语从句是修饰，先剥离 → ③ 主干 = 主语 The report + 谓语 showed + 宾语 rise in scores → ④ 选 0。干扰项 1、3 把定语从句内容当成主干；2 偷换了句子主语，原文未逐周递增。",
      "syllabusId": "en-05"
    },
    "levels": {
      "basic": [
        {
          "id": "en42b01",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "The books borrowed by the evening class have been returned to the shelf. 剥离修饰后，句子主干是 ___.",
          "options": [
            "The books have been returned.",
            "The evening class borrowed books.",
            "The shelf was borrowed.",
            "Books were bought for the class."
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 找谓语 have been returned，主语是 the books → ② borrowed by the evening class 是过去分词作后置定语，先剥离 → ③ 主干为“书已归还” → ④ 选 0。干扰项 1 把分词定语当成谓语；2、3 偷换主语与宾语；4 原文无购买动作。",
          "syllabusId": "en-05"
        },
        {
          "id": "en42b02",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "做一篇阅读时，时间紧张最合理的做法是 ___.",
          "options": [
            "先通读全文三遍再做题",
            "略读首尾段与段首句建地图，再先题后文定位作答",
            "卡住的题反复推敲直到选出",
            "把所有生词逐个查完再读"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 阅读顺序应先略读建地图，再带题定位 → ② 时间紧张时先做定位明确的题，卡住的题标记后回填 → ③ 逐词通读、逐个查词都会耗尽时间 → ④ 选 1。干扰项 0、3、4 都是把时间花在通读和推敲上，不符合先题后文、限时定位的策略。",
          "syllabusId": "en-05"
        },
        {
          "id": "en42b03",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "Walking past the workshop, Tom noticed a notice taped to the door. 句中 Walking past the workshop 是 ___.",
          "options": [
            "主句的谓语动作",
            "宾语从句",
            "时间背景的分词修饰",
            "并列分句"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句谓语是 noticed，主语 Tom → ② 句首现在分词短语交代背景时间，不是谓语 → ③ 主干为“汤姆注意到一张通知” → ④ 选 2。干扰项 0 把分词当谓语；1、4 误判为从句或并列句，句中没有连词和从句引导词。",
          "syllabusId": "en-05"
        },
        {
          "id": "en42b04",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "The machine, according to the technician, needs a monthly check. 主干信息是 ___.",
          "options": [
            "技师认为机器每月要检查",
            "技师每月检查机器",
            "机器属于技师",
            "机器需要每月检修"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 圈谓语 needs，主语 the machine → ② according to the technician 是插入语，交代信息来源，先剥离 → ③ 主干为“机器需要每月检修” → ④ 选 3。干扰项 0 把插入语当主干；1 偷换动作发出者；2 原文未谈及归属。",
          "syllabusId": "en-05"
        }
      ],
      "improve": [
        {
          "id": "en42i01",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "The proposal that the students handed in yesterday was discussed briefly at the meeting. 剥离从句后主干是 ___.",
          "options": [
            "The proposal was discussed.",
            "The students handed in a proposal.",
            "The meeting lasted briefly.",
            "The students attended the meeting."
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句谓语 was discussed，主语 the proposal → ② that the students handed in yesterday 是定语从句，修饰 proposal，先剥离 → ③ 主干为“建议被讨论” → ④ 选 0。干扰项 1 把从句动作当成主干；2、3 偷换主语；briefly 是修饰讨论方式，不是会议时长。",
          "syllabusId": "en-05"
        },
        {
          "id": "en42i02",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "Those who finish the basic exercises first, according to the tutor, may move on to the improve tasks. 主干是 ___.",
          "options": [
            "辅导老师最先完成练习",
            "先完成基础练习的人可以进入提升任务",
            "基础练习比提升任务更难",
            "老师把任务分给全班"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 圈谓语 may move on，主语 those → ② who finish…first 是定语从句，according to the tutor 是插入语，均先剥离 → ③ 主干为“先完成基础练习的人可进入提升任务” → ④ 选 1。干扰项 0 误把插入语来源当主语；2 原文无难度比较；3 无分配动作。",
          "syllabusId": "en-05"
        },
        {
          "id": "en42i03",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "整卷 120 分钟，阅读部分时间安排最稳妥的是 ___.",
          "options": [
            "把时间全部留给最后一篇阅读",
            "先写作文再做阅读",
            "四篇约 33 分钟，单篇 9—10 分钟，超时标记后回填",
            "每篇读到完全没有生词为止"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 阅读四篇建议约 33 分钟，单篇 9—10 分钟 → ② 单题超时先标记跳过，最后回填，不留白 → ③ 写作需另留 25—30 分钟，不能挤占阅读 → ④ 选 2。干扰项 0 厚此薄彼；1 顺序颠倒；4 追求零生词会超时。",
          "syllabusId": "en-05"
        },
        {
          "id": "en42i04",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "The workshop collects old books, repairs damaged covers, and sells them to raise money for the library. 句中并列谓语的主干是 ___.",
          "options": [
            "收集书是为了卖掉封面",
            "图书馆负责修补旧书",
            "修补由买书人完成",
            "收集、修补、转售三个并列动作，主语都是 workshop"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 找三个并列谓语 collects、repairs、sells，主语都是 the workshop → ② to raise money 是目的状语，先剥离 → ③ 主干为工坊依次完成收集、修补、转售 → ④ 选 3。干扰项 0 误解 sells them 的对象；1、2 偷换动作发出者。",
          "syllabusId": "en-05"
        }
      ],
      "challenge": [
        {
          "id": "en42c01",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "句子 'The plan, which had been prepared by a small group of evening-class teachers, aimed to introduce a weekly reading corner…' 的主干是 ___.",
          "options": [
            "计划旨在设立一个每周读书角",
            "教师们准备了一份小组计划",
            "读书角由学生装饰而成",
            "晚间课程计划准备了一间教室"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 圈谓语 aimed，主语 the plan → ② which 从句说明计划由谁准备，是修饰成分，先剥离 → ③ 主干为“计划旨在设立读书角” → ④ 选 0。干扰项 1 把定语从句当主干；2、3 偷换主语，学生装饰与本句无关。",
          "syllabusId": "en-05",
          "passage": "The plan, which had been prepared by a small group of evening-class teachers, aimed to introduce a weekly reading corner where students could share books they had finished during the week. The room, decorated with posters that the previous term's students had drawn, was on the second floor of the community center, above the repair workshop. On the first afternoon, only a handful of visitors arrived; however, the teachers who stayed to read aloud noticed that several passers-by paused at the doorway before continuing on their way. The organizers, confident that the idea would grow slowly rather than burst into popularity overnight, decided to keep the corner open for at least two more months before judging its success. By the fourth week, the number of regular visitors had doubled, and a few students, who had once sat in silence, began to recommend novels to each other after class.",
          "passageLabel": "Passage · 节点 42"
        },
        {
          "id": "en42c02",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "句中 'where students could share books…' 修饰的是 ___.",
          "options": [
            "一间教室",
            "读书角",
            "晚间课程",
            "修补工坊"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① where 引导定语从句，回找先行词 → ② 从句紧跟 a weekly reading corner，说明学生在该地点分享图书 → ③ 从句内 they had finished 又是 books 的定语，不影响先行词判断 → ④ 选 1。干扰项 0 把房间当先行词；2、3 与从句地点关系不符。",
          "syllabusId": "en-05",
          "passage": "The plan, which had been prepared by a small group of evening-class teachers, aimed to introduce a weekly reading corner where students could share books they had finished during the week. The room, decorated with posters that the previous term's students had drawn, was on the second floor of the community center, above the repair workshop. On the first afternoon, only a handful of visitors arrived; however, the teachers who stayed to read aloud noticed that several passers-by paused at the doorway before continuing on their way. The organizers, confident that the idea would grow slowly rather than burst into popularity overnight, decided to keep the corner open for at least two more months before judging its success. By the fourth week, the number of regular visitors had doubled, and a few students, who had once sat in silence, began to recommend novels to each other after class.",
          "passageLabel": "Passage · 节点 42"
        },
        {
          "id": "en42c03",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "句子 'The room, decorated with posters that the previous term's students had drawn, was on the second floor…' 剥离修饰后主干是 ___.",
          "options": [
            "海报是上学期学生画的",
            "学生装饰了二楼房间",
            "房间在二楼",
            "工坊位于社区中心楼下"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 圈谓语 was on，主语 the room → ② decorated with posters 是分词修饰，that 从句修饰 posters，均先剥离 → ③ 主干为“房间在二楼” → ④ 选 2。干扰项 0、1 把修饰成分当主干；3 地点方向与原文 second floor 不符。",
          "syllabusId": "en-05",
          "passage": "The plan, which had been prepared by a small group of evening-class teachers, aimed to introduce a weekly reading corner where students could share books they had finished during the week. The room, decorated with posters that the previous term's students had drawn, was on the second floor of the community center, above the repair workshop. On the first afternoon, only a handful of visitors arrived; however, the teachers who stayed to read aloud noticed that several passers-by paused at the doorway before continuing on their way. The organizers, confident that the idea would grow slowly rather than burst into popularity overnight, decided to keep the corner open for at least two more months before judging its success. By the fourth week, the number of regular visitors had doubled, and a few students, who had once sat in silence, began to recommend novels to each other after class.",
          "passageLabel": "Passage · 节点 42"
        },
        {
          "id": "en42c04",
          "topic": "长难句拆主干＋阅读时间分配",
          "q": "根据 'the idea would grow slowly rather than burst into popularity overnight'，组织者判断这项活动 ___.",
          "options": [
            "会立刻火爆全城",
            "应在一周内判断成败",
            "注定失败应尽快停办",
            "会缓慢发展，需留足观察期"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 先抓主干：organizers 决定再开两个月再评判 → ② rather than 对比“慢慢发展”与“一夜走红” → ③ 由此推出活动需要留足观察期 → ④ 选 3。干扰项 0 与 slowly 相反；1 与 two more months 矛盾；2 无失败依据，属于过度推断。",
          "syllabusId": "en-05",
          "passage": "The plan, which had been prepared by a small group of evening-class teachers, aimed to introduce a weekly reading corner where students could share books they had finished during the week. The room, decorated with posters that the previous term's students had drawn, was on the second floor of the community center, above the repair workshop. On the first afternoon, only a handful of visitors arrived; however, the teachers who stayed to read aloud noticed that several passers-by paused at the doorway before continuing on their way. The organizers, confident that the idea would grow slowly rather than burst into popularity overnight, decided to keep the corner open for at least two more months before judging its success. By the fourth week, the number of regular visitors had doubled, and a few students, who had once sat in silence, began to recommend novels to each other after class.",
          "passageLabel": "Passage · 节点 42"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 43,
    "no": "43",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-18",
    "syllabusName": "英译汉句法转换",
    "title": "英译汉①：先拆句子找主干",
    "sub": "按连词关系词切分，标出主句主谓宾再重组",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-18 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "tip": "先切分找主句主干，再把从句修饰按汉语语序前置或拆短句。",
    "content": "<h3>一句话方法</h3>\n<p>英译汉先按连词、关系词、介词、分词切分句子，标出主句主谓宾，再把从句和修饰成分按汉语语序重组。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n<li><b>正例 ✅</b> The students who finished early handed in sheets and left. 主干 students handed in and left，定语 who finished early 前置为“提前答完的学生”，译文通顺。</li>\n<li><b>反例 ❌</b> 不切分句子就逐词直译，把定语从句也按英语顺序铺开，译文出现“被……被……”的堆砌长句。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>主句的主语、谓语、宾语分别是什么？</li><li>哪些从句或非谓语在修饰主干？</li><li>译文按汉语语序把修饰前置或拆短句了吗？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 把从句内容当成主干，偷换动作发出者；② 保留英语被动与长定语，汉语译文拗口不通。</div>\n<details><summary>想一想</summary><p>遇到 which/who 引导的从句，第一步应先判断它在句子里的地位还是直接翻译？提示：先剥离看主干。</p></details>\n<h3>下一步</h3><p>接着学第 44 个节点「英译汉②：词义随搭配与上下文」：主干理清后，再解决一词多义怎么选义。</p>",
    "mini": {
      "id": "en43m",
      "topic": "英译汉①：先拆句子找主干",
      "q": "下列译文最准确的一项是（ ）：The students who finished the paper early handed in their answer sheets and left the hall quietly.",
      "options": [
        "提前答完试卷的学生交上答卷，安静地离开了大厅。",
        "学生们早早做完论文，把答卷交给大厅，安静地离开。",
        "提前交卷的学生被大厅留下，安静地写完答案。",
        "学生们在大厅里安静地练习，然后交上试卷离开。"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先拆句：主句主语 the students，谓语 and 连接 handed in 与 left → ② who finished the paper early 是定语从句，剥离后先译主干 → ③ 再把定语前置为“提前答完试卷的”，quietly 修饰离开 → ④ 选 0。干扰项 1 把 hall 误作交卷地点；2 被动关系译反；3 把 finish the paper 误作“练习”。",
      "syllabusId": "en-18"
    },
    "levels": {
      "basic": [
        {
          "id": "en43b01",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The volunteer recorded the guests' names on a yellow clipboard.",
          "options": [
            "志愿者把客人的名字记在黄色夹板上。",
            "志愿者用黄色夹板录下客人的声音。",
            "客人把名字写在黄色木板上交给志愿者。",
            "志愿者给黄色夹板起了客人的名字。"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 找主干：主语 the volunteer，谓语 recorded，宾语 names → ② on a yellow clipboard 是地点介词短语，先剥离 → ③ 主干“志愿者记录名字”，再补地点 → ④ 选 0。干扰项 1 把 recorded 误作录音；2 偷换主语；3 误解 clipboard 与搭配。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43b02",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：When the bell rang, the participants put down their pens and checked the last page.",
          "options": [
            "铃声响了，参与者把笔放进口袋，翻到最后一页。",
            "铃响时，参与者放下笔，检查了最后一页。",
            "当铃被敲响，钢笔被放下，最后一页被检查。",
            "参与者响过铃声后，把笔和最后一页收了起来。"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句主语 the participants，并列谓语 put down 与 checked → ② when 引导时间状语从句，先译主干再前置 → ③ their pens、the last page 分别为宾语 → ④ 选 1。干扰项 0 把 put down 误作放进口袋；2 保留被动堆砌；3 偷换铃声发出者。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43b03",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The notebook that Tom borrowed from the library belongs to the reading club.",
          "options": [
            "汤姆借了图书馆，俱乐部把笔记本给他。",
            "读书俱乐部把笔记本借给了图书馆。",
            "汤姆从图书馆借走的笔记本属于读书俱乐部。",
            "图书馆从汤姆那里拿走了笔记本。"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主干：主语 the notebook，谓语 belongs to，宾语 the reading club → ② that Tom borrowed from the library 是定语从句，前置为“汤姆从图书馆借走的” → ③ 关系词 that 作从句宾语，不另译 → ④ 选 2。干扰项 0、1、3 均把介词方向与所属关系译反。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43b04",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The organizer checked the list, distributed the worksheets and waited for everyone to sit down.",
          "options": [
            "组织者把名单、讲义和座位都发给了大家。",
            "名单被核对后，讲义被组织者坐下等待。",
            "组织者坐在名单旁，分发讲义并等待名单。",
            "组织者核对名单、分发讲义，然后等大家入座。"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 找三个并列谓语 checked、distributed、waited，主语都是 the organizer → ② 三个动作按先后并列，for everyone to sit down 是 waited 的对象 → ③ 主干依次译出即可 → ④ 选 3。干扰项 0 把并列动作合并成一次发放；1 被动堆砌且主语错乱；2 把 wait 误作坐着等名单。",
          "syllabusId": "en-18"
        }
      ],
      "improve": [
        {
          "id": "en43i01",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The report submitted by the research team yesterday focuses on how reading habits change after short reviews.",
          "options": [
            "研究小组昨天在报告里练习阅读习惯，然后改变了复习方式。",
            "研究小组昨天提交的报告重点讨论了短时复习之后阅读习惯如何变化。",
            "报告被小组提交，习惯在复习后被阅读并改变。",
            "研究团队昨天参观了阅读习惯，重点在短时复习上。"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主干：主语 the report，谓语 focuses on，宾语是 how 引导的名词性从句 → ② submitted by the team 是过去分词作定语，yesterday 为时间状语，先剥离 → ③ 宾语从句再按汉语语序译出 → ④ 选 1。干扰项 0 把 report 误作练习；2 被动堆砌且从句未理顺；3 把 focuses on 误作参观。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43i02",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：Faced with a long list of unfamiliar words, the learner chose to review them in groups rather than one by one.",
          "options": [
            "一张长单词表面对学习者，他选择一组一组地从头读到尾。",
            "生词太多，学习者决定一个一个背，而不是分组。",
            "面对一长串生词，这位学习者选择分组复习，而不是逐个背诵。",
            "学习者把生词分成小组，面对长清单逐个改掉。"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句主语 the learner，谓语 chose，宾语 to review them → ② Faced with… 是分词状语，先剥离；rather than 对比两种方式 → ③ 主干为“选择分组而非逐个” → ④ 选 2。干扰项 0 把状语主语译错；1 把 rather than 方向译反；3 把 review 误作改掉。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43i03",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The idea that the workshop should open on weekends was raised by several residents who lived nearby.",
          "options": [
            "工坊周末开门的主意被几位居民在附近居住提出。",
            "附近居民提出周末应该离开工坊，去其他地方。",
            "几位居民在周末开办了工坊并住在附近。",
            "几位住在附近的居民提出了工坊应在周末开放的建议。"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主干：主语 the idea，谓语 was raised → ② that…weekends 是同位语从句，who lived nearby 修饰 residents，均前置或重组 → ③ 被动句按汉语转成主动“居民提出建议” → ④ 选 3。干扰项 0 被动堆砌、语序生硬；1 把 open 误作离开；2 把 raised 误作开办。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43i04",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The new reading platform will be tested by twenty volunteers before it opens to all members.",
          "options": [
            "新阅读平台向全体会员开放前，将先由二十名志愿者试用。",
            "二十名志愿者将被平台测试，然后全体会员开放。",
            "新平台测试了二十名志愿者，之后向会员打开。",
            "志愿者在平台上测试会员，开放前先看二十人。"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主干：主语 platform，谓语 will be tested，by 短语给出执行者 → ② before 引导时间状语从句 → ③ 被动转主动“由志愿者试用”，时间从句前置 → ④ 选 0。干扰项 1 把被动施受译反；2、3 把 volunteers 误作被测试对象；4 宾语错乱。",
          "syllabusId": "en-18"
        }
      ],
      "challenge": [
        {
          "id": "en43c01",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The suggestions collected from last month's survey, which covered both morning classes and evening classes, were discussed at the monthly meeting held in the community center.",
          "options": [
            "上月问卷收集到的建议覆盖了晨课与晚课，已在社区中心召开的月会上讨论。",
            "上月的调查被收集，早晚课在社区中心被讨论，建议在月会上被收集。",
            "社区中心的月度会议讨论了如何安排晨课和晚课。",
            "上个月调查建议早晚课都去社区中心开会。"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主干：主语 the suggestions，谓语 were discussed → ② collected from survey 与 which 从句都是修饰 suggestions，held in… 修饰 meeting → ③ 各修饰按汉语前置，被动自然化 → ④ 选 0。干扰项 1 被动堆砌、从句归属错乱；2 把讨论对象误成课程安排；3 误解 suggestions 为建议开会。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43c02",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：Having finished the first draft, the tutor asked each student to mark the sentences that still needed rewriting.",
          "options": [
            "初稿完成后，学生把需要改写的句子标给了老师。",
            "完成初稿后，老师让每位学生标出仍需改写的句子。",
            "老师写完第一份草稿，学生在句子上标出需要重写。",
            "学生们完成初稿后，被老师要求改掉所有句子。"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主句主语 the tutor，谓语 asked，宾语 each student → ② Having finished… 是分词状语，that still needed rewriting 修饰 sentences → ③ 主干为“老师要求学生标出句子” → ④ 选 1。干扰项 0 把执行者换成学生；2 混淆分词逻辑主语；3 把 still needed 误成所有句子都要改。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43c03",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The notice said that members should return borrowed books before Friday, and that any damaged item had to be reported to the librarian.",
          "options": [
            "通知说会员周五前借书，损坏的物品报告给图书管理员。",
            "管理员在周五前收到归还的书，并报告破损通知。",
            "通知写道：会员应在周五前归还借阅图书，如有破损须告知管理员。",
            "会员应该在周五前归还通知，损坏物品向图书馆报告。"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主干：主语 the notice，谓语 said，后接两个 that 并列宾语从句 → ② 第一从句 return borrowed books，第二从句 damaged item 报告给管理员 → ③ 两从句按汉语顺序译出 → ④ 选 2。干扰项 0 把 return 误作借；1 偷换主语；3 把 notice 误作归还对象。",
          "syllabusId": "en-18"
        },
        {
          "id": "en43c04",
          "topic": "英译汉①：先拆句子找主干",
          "q": "下列译文最准确的一项是（ ）：The more regularly the students review what they have learned, the more confidently they answer questions in class.",
          "options": [
            "学生越多复习，学到的东西就越多，回答问题也越快。",
            "课堂上回答问题越自信，学生复习得就越有规律。",
            "规律性复习使学生在课堂上没有信心回答问题。",
            "学生复习所学内容越有规律，课堂上回答问题就越有信心。"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 识别 the more…the more… 比较结构，前句为条件、后句为结果 → ② what they have learned 是 review 的宾语从句 → ③ 主干为“复习越有规律，回答越有信心” → ④ 选 3。干扰项 0 把 regularly 误作多少；1 因果倒置；2 把 confidently 译反为没信心。",
          "syllabusId": "en-18"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 44,
    "no": "44",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-17",
    "syllabusName": "英译汉词义选择",
    "title": "英译汉②：词义随搭配与上下文",
    "sub": "看搭配与话题选义，固定短语不逐词硬译",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-17 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "tip": "先看动宾、形名搭配，再按话题场景选义，代回译文核对自然度。",
    "content": "<h3>一句话方法</h3>\n<p>一词多义先看前后搭配与话题场景，按动词宾语、名词修饰关系选定汉语词义，再代回译文核对是否自然。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n<li><b>正例 ✅</b> The center will take measures to reduce noise. take measures 是固定搭配，译为“采取措施”，不把 take 直译成“拿”。</li>\n<li><b>反例 ❌</b> 只取单词最常见的熟义，把 run a workshop 译成“在工坊后面跑”，脱离搭配和场景硬译。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>关键词与什么词搭配（动宾、形名、介词短语）？</li><li>话题场景支持哪个义项？</li><li>选定义项代回译文是否自然、不生硬？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 按最熟词义直译，忽略搭配义与僻义；② 把固定短语拆开逐词解释，译文与原意相反。</div>\n<details><summary>想一想</summary><p>make an impression 里 make 该译“制造”还是“留下”？提示：看宾语是发现还是印象。</p></details>\n<h3>下一步</h3><p>接着学第 45 个节点「英译汉③：词性转换」：词义选定后，再通过词性转换让汉语译文更通顺。</p>",
    "mini": {
      "id": "en44m",
      "topic": "英译汉②：词义随搭配与上下文",
      "q": "下列译文最准确的一项是（ ）：The scientist made an important discovery about how bees recognize colors.",
      "options": [
        "科学家在蜜蜂辨色方面有了一项重要发现。",
        "科学家制造了一项关于蜜蜂颜色的重要发明。",
        "科学家对蜜蜂的颜色做了重要印象。",
        "蜜蜂认出了科学家关于颜色的重要成果。"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先看搭配 make an important discovery，discovery 与 recognize 挂钩 → ② make 此处取“做出（发现）”，不是“制造” → ③ 话题是蜜蜂辨色，bees 是 recognize 主语 → ④ 选 0。干扰项 1 把 discovery 误作发明；2 把 discovery 误作印象；3 偷换主语。",
      "syllabusId": "en-17"
    },
    "levels": {
      "basic": [
        {
          "id": "en44b01",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：The center will take measures to reduce noise near the reading room.",
          "options": [
            "中心将采取措施减少阅览室附近的噪音。",
            "中心会拿一把尺子去测量阅览室附近的噪音。",
            "噪音被中心测量，阅览室附近减少了一把尺子。",
            "阅览室附近的噪音被减少，中心拿走了措施。"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 固定搭配 take measures 意为“采取措施” → ② 宾语是 reduce noise，话题为降噪 → ③ take 不按“拿、测量”直译 → ④ 选 0。干扰项 1 把 measure 误作尺子；2、3 逐词硬译 measure 与 take，汉语不通。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44b02",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：Mrs. Chen runs a small repair workshop behind the community center.",
          "options": [
            "陈女士在工坊后面跑过社区中心。",
            "陈女士在社区中心后面开办并经营一家小型维修工坊。",
            "小工坊被陈女士开在社区中心前面并修理跑道。",
            "社区中心后面的修理工坊由陈女士运行机器。"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 看搭配 run + 机构（workshop），此处义为“经营、开办” → ② 地点 behind the community center 作状语 → ③ 按场景选“经营”而非奔跑 → ④ 选 1。干扰项 0 取 run 的奔跑义；2 把 behind 译反并误解 runway；3 把 run 误作运行机器。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44b03",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：It took her three months to break the habit of checking messages during class.",
          "options": [
            "她用三个月时间打断了课堂上的消息习惯。",
            "她把课堂上的消息打破了，花了三个月。",
            "她花了三个月才改掉上课看消息的习惯。",
            "三个月后，她打断了上课发消息的人。"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 固定搭配 break the habit 意为“改掉习惯” → ② of checking messages 是 habit 的定语 → ③ break 此处不取“打断、打破” → ④ 选 2。干扰项 0、1 按字面译“打断、打破”；3 把 habit 误作发消息的人。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44b04",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：The lecture covers the history of paper-making from the Song dynasty to today.",
          "options": [
            "讲座盖住了宋代到今天的造纸历史。",
            "纸张在讲座上被覆盖，从宋代保存到今天。",
            "讲座把造纸史从宋代覆盖到今天的纸面。",
            "讲座内容涵盖从宋代到今天的造纸历史。"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 搭配 cover + 话题（history），义为“涵盖、涉及” → ② from…to… 是时间范围状语 → ③ cover 不取“覆盖、盖住”的物理义 → ④ 选 3。干扰项 0、1、2 均按“覆盖”字面直译，搭配对象与汉语搭配不通。",
          "syllabusId": "en-17"
        }
      ],
      "improve": [
        {
          "id": "en44i01",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：The trainer will deliver a short speech before the volunteers start their task.",
          "options": [
            "培训师会在志愿者送货之前发表简短讲话。",
            "志愿者开始任务前，培训师将做一段简短发言。",
            "培训师把一份演讲稿交给志愿者，然后开始任务。",
            "志愿者在任务前把简短发言递交给培训师。"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 搭配 deliver a speech 意为“发表讲话”，不译“递送” → ② before 从句交代先后顺序 → ③ 话题是培训活动，deliver 取发言义 → ④ 选 1。干扰项 0 取 delivery 送货义；2、3 把 deliver 误作递交稿子。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44i02",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：The tutor fixed a spare pen to the notebook and wrote the contact number on the cover.",
          "options": [
            "辅导老师把笔记本和备用笔修理好，封面上写着日期。",
            "辅导老师确定了一支备用笔，把联系人号码写在封面上。",
            "辅导老师把一支备用笔固定在笔记本上，并在封面写下联系电话。",
            "备用笔被固定在封面上，笔记本写好了联系日期。"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 搭配 fix A to B，此处义为“把 A 固定在 B 上” → ② on the cover 是写号码的位置 → ③ fixed 不取“修理、确定”义 → ④ 选 2。干扰项 0 取修理义；1 取确定义；3 把 contact number 误作日期。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44i03",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：From the survey results, the researchers drew the conclusion that short reviews help retention.",
          "options": [
            "研究者从问卷结果中画画，得出短时复习有助于记忆的结论。",
            "调查结果被研究者画成表格，结论是复习很短。",
            "研究者把结论画进问卷，认为短时复习有帮助。",
            "研究者根据调查结果得出结论：短时复习有助于巩固记忆。"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 固定搭配 draw the conclusion 意为“得出结论” → ② that 从句是 conclusion 的内容 → ③ draw 不取绘画义 → ④ 选 3。干扰项 0、1、2 均按 draw 的绘画义直译，搭配对象错乱。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44i04",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：The reading club holds its weekly meeting in the room upstairs.",
          "options": [
            "读书俱乐部每周在楼上房间召开例会。",
            "读书俱乐部把书抱在楼上房间里。",
            "楼上的房间被俱乐部握住，每周一次。",
            "俱乐部每周把会议举办在楼上拿着的房间里。"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 搭配 hold a meeting 意为“召开会议” → ② in the room upstairs 是地点状语 → ③ hold 不取“握住、抱着” → ④ 选 0。干扰项 1 取握持义；2 被动直译；3 把 holding 房间当成拿在手里的房间。",
          "syllabusId": "en-17"
        }
      ],
      "challenge": [
        {
          "id": "en44c01",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：After retiring, Mr. Lin took up painting watercolors and joined the community art group.",
          "options": [
            "林先生退休后拿起颜料，把社区美术组拆开了。",
            "退休后林先生拿起水彩，加入了社区艺术小组。",
            "林先生退休后开始学画水彩，并加入了社区美术小组。",
            "林先生把绘画水彩占用了，退休后才加入美术组。"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 搭配 take up + 爱好（painting），义为“开始从事、学着做” → ② joined the group 是并列动作 → ③ take up 不取“拿起、占用”字面义 → ④ 选 2。干扰项 0 把 joined 误作拆开；1 取拿起义不够准确；3 取占用义且语序生硬。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44c02",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：Halfway through the paper, the student realized she had run out of time and hurried to finish the last passage.",
          "options": [
            "试卷做了一半，学生意识到时间不够了，急忙做完最后一篇。",
            "学生把时间用完跑掉了，最后一篇被匆匆写完。",
            "半张试卷跑完后，学生冲出时间，匆忙结束最后一段。",
            "做卷中途，学生发现自己没时间了，便加快速度做完最后一篇。"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 短语 run out of time 意为“时间用完、时间不够” → ② hurried to finish 是结果动作 → ③ run out 不取“跑掉、冲出” → ④ 选 3。干扰项 0 虽接近但未点出 run out 的短语义；1 取跑掉义；2 逐词硬译“冲出时间”。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44c03",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：The workshop offers beginners a chance to practice basic repair skills under guidance.",
          "options": [
            "工坊为初学者提供在指导下练习基础维修技能的机会。",
            "初学者在工坊下面抓住机会修理基础技能。",
            "工坊把机会送给初学者，让他们指导别人维修。",
            "基础技能被工坊提供，初学者在指导下修理机会。"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 搭配 offer sb. a chance 意为“给某人提供机会” → ② under guidance 是方式状语，practice skills 是 chance 的内容 → ③ offer 不取“送、递” → ④ 选 0。干扰项 1 把 beginners 误作执行者；2 把 under guidance 译反；3 把 opportunity 误作可修理对象。",
          "syllabusId": "en-17"
        },
        {
          "id": "en44c04",
          "topic": "英译汉②：词义随搭配与上下文",
          "q": "下列译文最准确的一项是（ ）：Small daily reviews make a real difference to how much students remember after a month.",
          "options": [
            "每天的小复习被制造出来，对学生记住多少有差异。",
            "每天少量的复习能真正影响学生一个月后能记住多少。",
            "学生记住一个月后有多大差别，取决于日常复习制造。",
            "日常复习制造了不同，学生一个月后记得更多更少。"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 固定搭配 make a difference 意为“有影响、起作用” → ② how much… 是 to 的宾语从句 → ③ make 不取“制造” → ④ 选 1。干扰项 0、3、4 均按 make/ difference 字面直译，“制造差异”汉语不通且改变原意。",
          "syllabusId": "en-17"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 45,
    "no": "45",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-17",
    "syllabusName": "英译汉词义选择",
    "title": "英译汉③：词性转换",
    "sub": "名词转动词、形副互换，避免逐词硬译",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-17 与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "tip": "直译最生硬的名词转成动词，形副按汉语习惯互换，主干清楚搭配自然。",
    "content": "<h3>一句话方法</h3>\n<p>英译汉时把英语名词、动词、形容词、副词按汉语习惯互相转换，如名词转动词、形容词转副词，避免逐词硬译。</p>\n<h3>正例 vs 反例</h3>\n<ul>\n<li><b>正例 ✅</b> Her quick understanding of the rule made the team confident. 名词 understanding 转成动词“理解得很快”，译文“她对规则理解得很快，小组很有信心”。</li>\n<li><b>反例 ❌</b> 保留英语词性直译，译成“她的快速理解给了小组信心”，名词堆砌，汉语读起来拗口。</li>\n</ul>\n<h3>判据（做完自问三句）</h3>\n<ol><li>句中哪个名词直译后最生硬，能否转成汉语动词？</li><li>形容词、副词是否按汉语习惯互换？</li><li>转换后句子主干清楚、搭配自然吗？</li></ol>\n<div class=\"note-box\"><b>常见错因：</b>① 词性一律照搬，导致“的”字堆砌；② 转换时改变原意，把修饰对象译错。</div>\n<details><summary>想一想</summary><p>encouragement 是名词，译成汉语时最适合转成哪类词？提示：看它后面带不带动作内容。</p></details>\n<h3>下一步</h3><p>接着学第 46 个节点「英译汉④：被动转主动与长定语拆分」：在词性转换基础上处理被动语态与长定语。</p>",
    "mini": {
      "id": "en45m",
      "topic": "英译汉③：词性转换",
      "q": "下列译文最通顺的一项是（ ）：Her quick understanding of the instruction made the group confident about the plan.",
      "options": [
        "她对指令理解得很快，这让小组对方案很有信心。",
        "她的快速理解使小组对计划有信心。",
        "指令被她快速理解，小组计划变得自信。",
        "她理解指令的快使计划让小组感到信心。"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 原句 understanding 是名词，直译“快速的理解”偏生硬 → ② 转成汉语动词“理解得很快”更通顺 → ③ make the group confident 转译为“让小组有信心” → ④ 选 0。干扰项 1 保留名词直译，汉语拗口；2 把 confident 误作计划；3 词性转换错误，“理解的快”不通。",
      "syllabusId": "en-17"
    },
    "levels": {
      "basic": [
        {
          "id": "en45b01",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The teacher gave a clear explanation of the new rule.",
          "options": [
            "老师把新规则解释得很清楚。",
            "老师给了新规则一个清晰的解释动作。",
            "新规则被老师清晰解释。",
            "老师的解释清楚地规则了新内容。"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 名词 explanation 直译“解释”偏生硬，转成汉语动词“解释” → ② clear 转成补语“很清楚” → ③ 主干为“老师解释规则” → ④ 选 0。干扰项 1 保留名词堆砌；2 被动直译仍生硬；3 把 explanation 误转动词“规则”。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45b02",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The newcomer was warmly welcomed by the reading club.",
          "options": [
            "阅读俱乐部冷冷地欢迎了新来的人。",
            "阅读俱乐部热情地欢迎了这位新成员。",
            "新来的人被俱乐部温暖地欢迎着。",
            "新成员把温暖带给了阅读俱乐部。"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 副词 warmly 修饰 welcomed，转译为汉语形容词“热情”加副词“地” → ② 被动转主动，俱乐部作主语 → ③ 词义与方向保持一致 → ④ 选 1。干扰项 0 把 warmly 译反；2 被动保留、语序生硬；3 偷换主语与动作。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45b03",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：His refusal to join the discussion surprised the other members.",
          "options": [
            "其他成员被他的讨论拒绝吓了一跳。",
            "他的拒绝讨论让其他成员感到惊喜。",
            "他拒绝加入讨论，这让其他成员感到意外。",
            "他对讨论的拒绝动作让别人感到意外。"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 名词 refusal 转成动词“拒绝加入” → ② to join the discussion 是 refusal 的内容 → ③ surprised 译为“感到意外” → ④ 选 2。干扰项 0 被动直译、成分错乱；1 把 surprised 误作惊喜；3 保留名词“拒绝动作”，汉语生硬。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45b04",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The rapid growth of the reading corner surprised the organizers.",
          "options": [
            "阅读角落生长很快，组织者很吃惊。",
            "阅读角发展迅速，让组织者感到意外。",
            "组织者被阅读角落的快速生长吓到。",
            "阅读角的迅速发展出乎组织者意料。"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 名词 growth 在此转译为“发展”，避免“生长”的字面义 → ② rapid 修饰 growth，译为“迅速” → ③ surprised 转译为“出乎意料” → ④ 选 3。干扰项 0 把 growth 误作生长；1 虽接近但“发展迅速”未落实名词转换；2 被动直译且“吓到”改变原意。",
          "syllabusId": "en-17"
        }
      ],
      "improve": [
        {
          "id": "en45i01",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The writer's description of the village brought back memories for many residents.",
          "options": [
            "作家对村庄的描述让许多居民回忆起往事。",
            "作家描述村庄，被居民带回了记忆。",
            "村庄被作家描写，回忆带回给居民。",
            "许多居民的记忆被作家描述得很生动。"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 名词 description 转成动词“描述（村庄）” → ② brought back memories 译为“唤起回忆” → ③ 主干主语为作家，从句顺译 → ④ 选 1。干扰项 0 保留名词“描述”偏生硬；2、3 被动直译，施受关系错乱；4 把 memories 误作被描述对象。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45i02",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The learner made a careful comparison between the two versions of the text.",
          "options": [
            "学习者把两个版本小心地比较了一遍。",
            "学习者对两份文本做了细心的比较。",
            "学习者仔细比较了文本的两个版本。",
            "两个版本被学习者细心地比较起来。"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 名词 comparison 转成动词“比较” → ② 形容词 careful 转为副词“仔细” → ③ between the two versions 作比较对象 → ④ 选 2。干扰项 0 保留比较对象语序生硬；1 保留名词“比较”；3 被动直译，主语被动化。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45i03",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：She succeeded in organizing the weekend book sale after several practice sessions.",
          "options": [
            "她成功后组织了周末售书，经过几次练习。",
            "她在几次练习后成功了周末售书活动。",
            "周末售书活动被她几次练习后组织成功。",
            "经过几次演练，她成功办成了周末售书活动。"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① succeed in doing 译为“成功办成、做好” → ② organizing 动名词转成汉语动词“办成” → ③ after…sessions 前置为“经过几次演练” → ④ 选 3。干扰项 0 把 after 误作成功后；1 把 succeeded 误作及物动词；2 被动直译。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45i04",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The manager's suggestion of splitting the list into two groups won support from the team.",
          "options": [
            "经理建议把清单分成两组，得到了团队支持。",
            "经理的建议拆分清单被团队支持分成两组。",
            "清单被分成两组，团队支持了经理的建议。",
            "团队把支持分给经理，并建议拆分清单。"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 名词 suggestion 转成动词“建议” → ② splitting… 是建议内容 → ③ won support 译为“得到支持” → ④ 选 0。干扰项 1 保留名词堆砌、被动生硬；2 偷换支持对象；3 把 support 误作可分配物品。",
          "syllabusId": "en-17"
        }
      ],
      "challenge": [
        {
          "id": "en45c01",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The steady improvement of her listening skills gave her confidence in speaking English in public.",
          "options": [
            "她听力稳步提高，这让她有信心当众说英语。",
            "听力技能的稳定改进给了她公开说英语的信心。",
            "她的听力水平稳步提升，使她敢于当众开口说英语。",
            "她在公开场合说英语的信心来自听力的稳定改进。"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 名词 improvement 转成动词“提升、提高” → ② 形容词 steady 转为状语“稳步” → ③ confidence 译为“有信心、敢于” → ④ 选 2。干扰项 0 接近但未落实名词转动词；1 保留名词“改进、信心”堆砌；3 把主宾关系倒置。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45c02",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：The coach's encouragement to keep practicing was the main reason for the team's rapid progress.",
          "options": [
            "教练的鼓励被团队快速进步的主要原因。",
            "团队进步很快，主要因为教练鼓励他们坚持练习。",
            "教练鼓励继续练习，这是团队进步迅速的主要原因。",
            "团队的快速进步主要来自教练的鼓励坚持练习。"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 名词 encouragement 转成动词“鼓励（坚持练习）” → ② to keep practicing 是鼓励内容 → ③ rapid progress 译为“进步迅速” → ④ 选 3。干扰项 0 缺谓语、被动不通；1 把 encouragement 保留为名词且因果语序错位；2 接近但“鼓励坚持练习”未完成词性转换。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45c03",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：A clear presentation of the rules helps new members understand the system more easily.",
          "options": [
            "把规则讲清楚，有助于新成员更容易地理解这套体系。",
            "规则的清晰展示帮助新成员更容易理解系统。",
            "新成员被规则清楚地介绍，体系理解得更容易。",
            "规则清晰地被展示，帮助新成员轻松理解体系。"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 名词 presentation 转成动词“讲清楚” → ② 形容词 clear 转为补语 → ③ helps new members understand 顺译为“有助于新成员理解” → ④ 选 0。干扰项 1 保留名词“展示”；2、3 被动直译，主语与施受关系错乱。",
          "syllabusId": "en-17"
        },
        {
          "id": "en45c04",
          "topic": "英译汉③：词性转换",
          "q": "下列译文最通顺的一项是（ ）：His refusal to give up the difficult task showed his determination to finish the course on time.",
          "options": [
            "他拒绝放弃这项困难任务，体现出他决心按时修完这门课程。",
            "他不肯放弃这项难题，说明他下定决心按时修完课程。",
            "困难任务被他放弃，决心按时完成课程。",
            "他对困难任务的拒绝放弃展示了他准时完成课程的决心。"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 名词 refusal 转成动词“不肯放弃” → ② determination 转译为“下定决心” → ③ on time 译为“按时” → ④ 选 1。干扰项 0 接近但“拒绝放弃”偏生硬；2 被动译反，与原意相反；3 保留名词“拒绝放弃、决心”堆砌。",
          "syllabusId": "en-17"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 46,
    "no": "46",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-18",
    "syllabusName": "英译汉句法转换",
    "title": "英译汉④：被动转主动与长定语拆分",
    "sub": "被动句找施动者转主动，长定语后置拆短句按汉语重组",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-18 英译汉句法转换与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到 be 加过去分词先找施动者，能转主动就不堆“被”字；长定语先判断长短，太长就拆成短句按汉语语序重组。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> The goods were delivered to the warehouse by the courier who joined the team last spring. → 去年春天入职的快递员把货物送到了仓库。被动转主动，较短的 who 从句前置作定语。</li><li><b>反例 ❌</b> 货物被去年春天加入团队的快递员被送到了仓库。两个“被”字堆叠，定语过长，读起来拗口。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句中有没有 be 加过去分词，施动者到底是谁？</li><li>定语从句短到可以前置作“……的”，还是太长需要拆开？</li><li>译文是否少用“被”字，语序符合汉语习惯？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 逢被动必译“被”，汉语被动腔过重；② 长定语全部前置成一串“……的……的”，句子读不通。</div><details><summary>想一想</summary><p>The report written by the new trainee will be sent to the manager. 中 written by... 该前置还是拆分？提示：先看它修饰谁、有多长。</p></details><h3>下一步</h3><p>接着学第 47 个节点「英译汉⑤：代词指代与省略补充」，落实代词所指并补出汉语省略成分。</p>",
    "tip": "被动找施动者转主动，长定语拆开按汉语语序排，少用“被”字。",
    "mini": {
      "id": "en46m",
      "topic": "英译汉④：被动转主动与长定语拆分",
      "q": "下列译文最恰当的一项是（ ）：The broken water heater in the dormitory has been repaired by the maintenance worker this morning.",
      "options": [
        "宿舍里坏掉的热水器今天早上被维修工人修好了。",
        "维修工人今天早上修好了宿舍里那台坏掉的热水器。",
        "宿舍被坏掉的热水器被维修工人修好，今天早上。",
        "坏掉的热水器在宿舍被维修工人修，今天早上修好的工人。"
      ],
      "answer": 1,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先找被动结构 has been repaired，by 后 maintenance worker 是施动者 → ② 把施动者提为汉语主语“维修工人”，被动转主动 → ③ 地点定语 in the dormitory 前置为“宿舍里”，this morning 译为“今天早上” → ④ 选 1。干扰项 0 保留“被”字被动腔重；2 双被动堆叠且主被动颠倒；3 把工人误当被修饰对象，指代错位。",
      "syllabusId": "en-18"
    },
    "levels": {
      "basic": [
        {
          "id": "en46b01",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The packages were collected by the volunteer before the rain started.",
          "options": [
            "志愿者在下雨前把包裹收好了。",
            "包裹被志愿者收集在雨开始前。",
            "志愿者收集包裹，雨开始被收好。",
            "包裹在雨前被志愿者被收，收集者是志愿者。"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 被动 were collected 的施动者是 the volunteer → ② 转主动，以志愿者作汉语主语；before the rain started 译为“下雨前” → ③ 地点时间状语按汉语习惯前置 → ④ 选 0。干扰项 1 保留“被”字且语序生硬；2 把雨误作被收集对象，主被动颠倒；3 双被动堆叠并重复施动者。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46b02",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The old clock which was made in France a century ago has been kept by the museum.",
          "options": [
            "博物馆保存着那台百年前法国制造的老钟。",
            "老钟被博物馆被保存，它一百年前在法国做。",
            "法国制造的老钟一百年前被博物馆做出来了。",
            "博物馆被老钟保存，它是法国一百年前的。"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主干 the old clock has been kept，by the museum 是施动者 → ② which 从句较短，前置为“百年前法国制造的”；被动转主动以博物馆作主语 → ③ kept 译为“保存”，不能误作制造 → ④ 选 1。干扰项 0 双被动堆叠；2 把 kept 误作 made，语义错；3 主被动颠倒，博物馆被老钟保存。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46b03",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The materials for the workshop will be prepared by the teaching group tomorrow.",
          "options": [
            "教学小组明天会准备好工作坊的材料。",
            "工作坊的材料明天被教学小组准备，准备者是教学组。",
            "教学组将被工作坊材料准备好，在明天。",
            "明天材料被准备好，教学小组准备工作坊。"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 被动 will be prepared，施动者是 the teaching group → ② 转主动，以教学小组作主语；for the workshop 译为“工作坊的” → ③ tomorrow 译为“明天”，prepare 译为“准备好” → ④ 选 2。干扰项 0 被动腔重并重复施动者；1 主被动颠倒，教学组被材料准备；3 信息残缺，丢了材料与准备关系。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46b04",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The notice posted on the bulletin board was read by every student in the hall.",
          "options": [
            "大厅里每个学生都读了公告栏上张贴的通知。",
            "公告栏上的通知被大厅里每个学生被读了一遍。",
            "每个学生被通知读，贴在公告栏上。",
            "通知张贴在公告板，学生在大厅被读通知。"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 被动 was read，施动者是 every student in the hall → ② posted on the bulletin board 是后置定语，前置为“公告栏上张贴的通知”；被动转主动 → ③ 地点 in the hall 译为“大厅里” → ④ 选 3。干扰项 0 双被动堆叠；1 主被动颠倒，学生被通知读；2 语序割裂，读通知的关系错位。",
          "syllabusId": "en-18"
        }
      ],
      "improve": [
        {
          "id": "en46i01",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The survey carried out among evening-class trainees shows that the new schedule has been welcomed by most participants.",
          "options": [
            "在夜校学员中开展的调查显示，新日程受到了大多数学员的欢迎。",
            "夜校学员被调查显示，新计划被大多数学员欢迎，欢迎者是学员。",
            "调查被夜校学员执行，新日程欢迎了大多数参与者。",
            "大多数学员被调查开展，新日程被学员欢迎，在晚上班级。"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主干 The survey shows that...，carried out among... 是后置定语修饰 survey → ② 定语前置为“在夜校学员中开展的调查”；has been welcomed by 译为“受到……欢迎”，保留自然表达 → ③ most participants 译为“大多数学员” → ④ 选 0。干扰项 1 被动腔重并重复施动者；2 主被动颠倒，调查被学员执行；3 定语错位，学员被调查开展。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46i02",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The proposal, which had been drafted by the young engineer after three rounds of discussion, was approved at yesterday's meeting.",
          "options": [
            "昨天会议上批准了那份由年轻工程师经过三轮讨论起草的提案。",
            "提案被年轻工程师起草了三轮讨论，昨天会议被批准。",
            "年轻工程师被提案批准，经过三轮讨论，在昨天会上。",
            "三轮讨论后的提案被工程师批准，会议昨天起草了它。"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主干 the proposal was approved，which 从句是较长定语 → ② 从句按汉语拆成“由年轻工程师经过三轮讨论起草的”，先定语后主句；at yesterday's meeting 译为“昨天会议上” → ③ approved 译为“批准”，drafted 译为“起草” → ④ 选 2。干扰项 0 被动堆砌；1 主被动颠倒，工程师被提案批准；3 起草与批准的对象错位。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46i03",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The letters sent to the applicants last Friday will be answered by the office early next week.",
          "options": [
            "办公室将在下周初答复上周五寄给申请者的那些信件。",
            "上周五被寄给申请者的信被办公室回答，在下周初。",
            "申请者被信件寄到上周五，办公室回答了申请者。",
            "办公室寄信给申请者，下周初被答复的是信件。"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 被动 will be answered，施动者是 the office → ② sent to the applicants last Friday 是后置定语，前置为“上周五寄给申请者的那些信件”；转主动以办公室作主语 → ③ early next week 译为“下周初”，answered 译为“答复” → ④ 选 3。干扰项 0 双被动堆叠；1 主被动颠倒，申请者被信件寄到；2 把寄出与答复的对象搞反。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46i04",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The program designed for new trainees is now being watched by learners in twelve city centers.",
          "options": [
            "为新学员设计的项目目前正在十二家城市中心供学员观看。",
            "新学员被设计了项目，十二家中心的学习者正被观看。",
            "项目被设计给新学员，观看者是十二家中心的学习者。",
            "十二家城市中心被项目观看，学习者设计新项目。"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 被动 is now being watched，施动者是 learners in twelve city centers → ② designed for new trainees 前置为“为新学员设计的项目”；现在进行被动按汉语译为“正在……供观看” → ③ twelve city centers 译为“十二家城市中心” → ④ 选 1。干扰项 0 主被动颠倒，新学员被设计项目；2 被动腔重、观看者重复；3 中心被项目观看，语义全反。",
          "syllabusId": "en-18"
        }
      ],
      "challenge": [
        {
          "id": "en46c01",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The textbooks collected by the volunteer team before the semester began will be distributed to children in the mountain village, where they have been lacking suitable reading materials for years.",
          "options": [
            "志愿团队在开学前收集的教材将分发给山村儿童；多年来那里一直缺少合适的读物。",
            "教材被志愿团队收集在学期开始前，将被分发给山村孩子，他们被缺少读物多年。",
            "山村儿童被教材收集，多年来缺少合适读物，志愿团队分发教材。",
            "学期前收集的教材将分发，儿童在山里缺少读物，团队被分发教材。"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主干 the textbooks will be distributed to children；collected by... 是后置定语 → ② 定语前置为“志愿团队在开学前收集的教材”；where 从句拆开另起一句“多年来那里一直缺少合适的读物” → ③ in the mountain village 译为“山村”，distributed 译为“分发” → ④ 选 0。干扰项 1 双被动堆叠；2 主被动颠倒，儿童被教材收集；3 信息残缺，分发关系错位。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46c02",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The system developed by the IT department after a month of trial has been adopted by three branches, and its user manual will be printed next month.",
          "options": [
            "信息技术部门试运行一个月后开发的系统已被三家分公司采用，使用手册将于下月印制。",
            "信息技术部门试运行一个月后开发的系统已被三家分公司采用，下月还将印制使用手册。",
            "三家分公司被系统开发，试运行一个月后采用了手册，下月印制。",
            "系统被部门开发一个月，三家分公司采用它，手册被部门打印下个月。"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 主干 the system has been adopted by three branches；developed by... 是后置定语 → ② 定语前置为“信息技术部门试运行一个月后开发的系统”；后半句 its user manual 转主动表述“下月还将印制使用手册” → ③ printed 译为“印制”，next month 译为“下月” → ④ 选 1。干扰项 0 后半句保留被动腔；2 主被动颠倒，分公司被系统开发；3 双被动堆叠且语序混乱。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46c03",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：The workers who were trained at the local center last winter are now responsible for the machines that will be moved to the new workshop next month.",
          "options": [
            "去年冬天在本地培训中心受训的工人，现在负责那些下月将搬到新车间的机器。",
            "工人们被去年冬天中心培训，机器将被搬到新车间，工人被机器负责。",
            "本地中心培训了工人，新车间下月被搬走机器，机器负责工人。",
            "工人去年冬天被培训，机器将搬到新车间，工人负责被移动的车间。"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① who 从句修饰 workers，that 从句修饰 machines，分别判断长短 → ② 两个从句都较短，前置为“去年冬天在本地培训中心受训的工人”“下月将搬到新车间的机器” → ③ are responsible for 译为“负责”，new workshop 译为“新车间” → ④ 选 2。干扰项 0 被动腔重且工人被机器负责；1 主被动颠倒，车间被搬走机器；3 把车间误作被移动对象，指代错位。",
          "syllabusId": "en-18"
        },
        {
          "id": "en46c04",
          "topic": "英译汉④：被动转主动与长定语拆分",
          "q": "下列译文最恰当的一项是（ ）：When the reading corner was set up in the dormitory last term, books donated by graduates were placed on the shelves, and rules about borrowing were posted on the wall by the student union.",
          "options": [
            "上学期宿舍阅读角设立时，毕业生捐赠的图书摆上了书架，借阅规则由学生会贴在了墙上。",
            "阅读角被设立在宿舍，毕业生被捐书，书架被放上书，学生会被规则张贴。",
            "上学期学生会设立阅读角，毕业生捐赠书架，图书贴在墙上。",
            "宿舍阅读角被上学期设立，规则被学生借出，毕业生捐书上墙。"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 三个被动结构分别找施动者：set up 无明确施动用无主句，placed 的施动者泛指，posted by the student union 转主动 → ② donated by graduates 前置为“毕业生捐赠的图书”；last term 译为“上学期” → ③ rules about borrowing 译为“借阅规则”，student union 译为“学生会” → ④ 选 3。干扰项 0 全句被动堆砌；1 信息错位，学生会与规则关系颠倒；2 把 books 误作书架、posted 误作借出。",
          "syllabusId": "en-18"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 47,
    "no": "47",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-18",
    "syllabusName": "英译汉句法转换",
    "title": "英译汉⑤：代词指代与省略补充",
    "sub": "代词回读落实所指，英语省略的主语宾语按汉语补出",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-18 英译汉句法转换与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>译前先回读上文，把 it/they/this/those 落实到具体所指；英语省略的主语、宾语、动词按汉语习惯补出，不照搬英文省略。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> Lily finished the report and handed it to her tutor before the seminar. → 莉莉写完报告，就在研讨课前交给了辅导老师。it 落实为“报告”，后半句补出主语。</li><li><b>反例 ❌</b> 莉莉写完它，在研讨课前交给他。it 未落实、指代模糊，him 也未对应到具体人。</li></ul><h3>判据（做完自问三句）</h3><ol><li>句中代词能否在上文找到明确所指？</li><li>英文省略的成分，汉语是否需要补出才通顺？</li><li>译文指代是否前后一致、不悬空？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 代词直接照译“它/他/这”，所指不清；② 沿用英语省略习惯丢主语，中文句子缺头少尾。</div><details><summary>想一想</summary><p>This is why the evening classes were cancelled. 中 This 指代什么？提示：回到上一句找原因。</p></details><h3>下一步</h3><p>接着学第 48 个节点「汉译英①：四步成句」，从英译汉转入汉译英的句子搭建。</p>",
    "tip": "代词先回读落实是谁/什么，汉语缺的主语宾语按习惯补出。",
    "mini": {
      "id": "en47m",
      "topic": "英译汉⑤：代词指代与省略补充",
      "q": "下列译文最恰当的一项是（ ）：Tom opened the drawer and found a set of old coins; he kept them in a small wooden box.",
      "options": [
        "汤姆打开抽屉，找到一套旧硬币，把它们放在一个小木盒里。",
        "汤姆打开它，找到一套旧硬币，他把它放在小木盒里。",
        "抽屉被汤姆打开，硬币被他保存，盒子是木制的。",
        "汤姆打开抽屉找到旧硬币，他把硬币留在抽屉里。"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先回读上文：the drawer 是“抽屉”，a set of old coins 是“一套旧硬币” → ② them 指代硬币，译为“它们”，kept in a small wooden box 译为“放在一个小木盒里” → ③ 后半句省略的主语“他”按汉语补出 → ④ 选 0。干扰项 1 把 drawer 误代成 it、coins 误代成 it；2 被动堆砌，本句无需转被；3 把 kept in box 误作留在抽屉，语义错。",
      "syllabusId": "en-18"
    },
    "levels": {
      "basic": [
        {
          "id": "en47b01",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：The café on the corner serves homemade cakes; many students visit it after class.",
          "options": [
            "街角那家咖啡馆供应自制蛋糕，下课后很多学生都去那里。",
            "街角咖啡馆供应蛋糕，许多学生下课后访问它。",
            "蛋糕被咖啡馆自制，学生们课后去买它。",
            "街角的店供应蛋糕，很多学生课后参观它们。"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① it 回读上文指代 the café，是“街角那家咖啡馆” → ② visit it 译为“去那里”，不生硬直译“访问它” → ③ homemade cakes 译为“自制蛋糕”，after class 译为“下课后” → ④ 选 0。干扰项 1 it 照译、visit 直译“访问”；2 主被动颠倒，蛋糕被咖啡馆自制；3 it 误作复数“它们”，指代对象错。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47b02",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：Maria finished her chemistry homework and left it on the desk before going out.",
          "options": [
            "玛丽亚做完化学作业，出门前把它放在了书桌上。",
            "玛丽亚做完作业，把化学留在桌上，然后出去了。",
            "化学作业被玛丽亚做完，它被放在桌子上出门前。",
            "玛丽亚离开作业，把桌子留在出门前。"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① it 回读指代 her chemistry homework，是“化学作业” → ② left it on the desk 译为“把它放在书桌上”，before going out 译为“出门前” → ③ 后半句省略主语按汉语补出 → ④ 选 1。干扰项 0 把 it 误代成“化学”，作业被丢掉；2 被动堆砌；3 leave 误作“离开”，桌子被留下，语义全反。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47b03",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：This is the reason why the workshop was moved to the larger room.",
          "options": [
            "这就是工作坊搬到更大房间的原因。",
            "这是工作坊被搬到大房间，理由是这。",
            "工作坊被大房间搬走，这是理由。",
            "更大房间移动了工作坊，这就是原因。"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① This 在句首指上文提到的情况，译“这”即可，不悬空 → ② the reason why... 译为“……的原因”；was moved to 译为“搬到” → ③ the larger room 译为“更大房间”，workshop 译为“工作坊” → ④ 选 2。干扰项 0 This 重复成“理由是这”，指代拖沓；1 主被动颠倒，工作坊被房间搬走；3 move 误作“移动了”，主宾关系错。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47b04",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：The old photo reminded Lily of her childhood; she kept it for over twenty years.",
          "options": [
            "那张旧照片让莉莉想起童年，她已经保存了它二十多年。",
            "旧照片提醒莉莉童年，它被她保存了二十年以上。",
            "莉莉想起照片，童年被保存了二十多年。",
            "童年让莉莉记起旧照片，她保留了二十多年。"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① it 回读指代 the old photo，是“那张旧照片” → ② remind sb. of sth. 译为“让某人想起某事”，不直译“提醒”；kept 译为“保存” → ③ over twenty years 译为“二十多年” → ④ 选 3。干扰项 0 remind 误译且被动堆砌；1 it 误代成童年；2 主宾颠倒，童年被照片记起。",
          "syllabusId": "en-18"
        }
      ],
      "improve": [
        {
          "id": "en47i01",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：The company updated its training materials, and this helped new employees pick up the rules faster.",
          "options": [
            "公司更新了培训材料，这有助于新员工更快掌握规则。",
            "公司更新了它的材料，这帮助新员工捡起规则更快。",
            "材料被公司更新，这帮助员工捡起培训，更快。",
            "新员工被材料更新，这帮助公司掌握规则。"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① this 回读上文指“公司更新培训材料”这件事，译为“这” → ② its 指代 company，译为“公司的”；pick up 在此是“掌握”，不是“捡起” → ③ new employees 译为“新员工”，faster 译为“更快” → ④ 选 0。干扰项 1 pick up 误作“捡起”；2 被动堆砌且培训被捡起；3 主被动颠倒，员工被材料更新。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47i02",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：Between the two reading rooms, the smaller one is often used for group discussion; it has four round tables.",
          "options": [
            "两间阅览室中，较小的那间常用来小组讨论，里面有四张圆桌。",
            "两间阅览室中，小的那个常被讨论，它有四张圆桌。",
            "圆桌被较小阅览室使用，讨论有四张桌子。",
            "小阅览室用于小组讨论，它们有四张圆桌。"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① one 指代 the reading room，it 同样回读这间较小的阅览室 → ② is often used for 译为“常用来”；group discussion 译为“小组讨论” → ③ four round tables 译为“四张圆桌”，it 转译为“里面”更自然 → ④ 选 2。干扰项 0 used for 误作“被讨论”；1 主被动颠倒，圆桌被阅览室使用；2 it 误作复数“它们”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47i03",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：Tom missed the morning lecture, so the tutor lent him the notes taken in class.",
          "options": [
            "汤姆错过了上午的课，于是辅导老师把课堂笔记借给了他。",
            "汤姆错过讲座，辅导老师把笔记借给了课堂。",
            "上午讲座被汤姆错过，他把笔记借给老师。",
            "笔记被辅导老师借出，汤姆错过了课堂，他借了老师。"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① him 回读指代 Tom，是“汤姆”；the notes taken in class 是“课堂笔记” → ② lent him 译为“借给他”，so 译为“于是” → ③ missed the morning lecture 译为“错过了上午的课” → ④ 选 3。干扰项 0 him 误代成课堂；1 主被动颠倒，汤姆把笔记借给老师；2 笔记被借出且他借了老师，指代全乱。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47i04",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：The two dictionaries on the shelf are both useful; this one covers everyday words, and that one focuses on technical terms.",
          "options": [
            "架子上两本词典都有用：这本收录日常词汇，那本侧重专业术语。",
            "架子上两本词典都有用，这个覆盖日常词，那个集中技术条款。",
            "词典被放在架子上，它们有用，这本是技术词。",
            "日常词汇被这本词典收录，技术术语被那本覆盖，两本有用。"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① this one / that one 分别回读两本词典，近指“这本”、远指“那本” → ② covers 译为“收录”，focuses on 译为“侧重”；everyday words 译为“日常词汇” → ③ technical terms 译为“专业术语”，不直译“技术条款” → ④ 选 1。干扰项 0 that one 误作“那个”、terms 误作条款；1 被动堆砌；2 后半句被动腔且术语被覆盖。",
          "syllabusId": "en-18"
        }
      ],
      "challenge": [
        {
          "id": "en47c01",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：When the new trainees arrived, the supervisor handed each of them a timetable; it showed both the morning classes and the evening practice rooms.",
          "options": [
            "新学员到达后，主管每人发了一张时间表，上面列着上午课程和晚间练习室。",
            "新学员到达时，主管递给他们一张时间表，它展示早上班级和晚上练习房间。",
            "时间表被主管发给学员，他们展示课程和练习室，在早上晚上。",
            "主管到达新学员，每人一张表，它被学员展示课程。"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① them 指代 new trainees，it 回读 a timetable → ② handed each of them 译为“每人发了一张”；it showed 转译为“上面列着”，不直译“它展示” → ③ morning classes 译为“上午课程”，evening practice rooms 译为“晚间练习室” → ④ 选 0。干扰项 1 it 照译、show 直译；2 被动堆砌且 they 指代错位；3 主宾颠倒，主管到达学员。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47c02",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：The garden behind the office looks neat because volunteers take care of it; they water the flowers and pull the weeds every weekend.",
          "options": [
            "办公室后面的花园很整洁，是志愿者在打理：他们每个周末浇水、拔草。",
            "办公室后花园被志愿者照顾，它整齐；他们浇花拔草每个周末。",
            "志愿者被花园照顾，花被他们浇水，周末拔草的是办公室。",
            "花园在办公室后面，它被浇水拔草，志愿者周末打理它。"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① it 回读 the garden，they 指代 volunteers → ② take care of 译为“打理”，water the flowers 译为“浇水”，pull the weeds 译为“拔草” → ③ every weekend 译为“每个周末”，behind the office 译为“办公室后面” → ④ 选 3。干扰项 0 被动腔重；1 主被动颠倒，志愿者被花园照顾；2 it 误作花园被浇水拔草，语序被动堆砌。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47c03",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：The agreement between the two sides was signed last Monday; it means that the workshop will open next spring.",
          "options": [
            "双方上周一签署了协议，这意味着工作坊将于明年春天开张。",
            "协议被双方上周一签署，它意味着工作坊将打开明年春天。",
            "双方被协议签署，工作坊明年春天被打开，它意味着协议。",
            "上周一协议签署，工作坊被双方打开，这意味着春天。"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① it 回读 the agreement，指“协议”这件事，译为“这” → ② was signed 转主动“签署了”；means 译为“意味着” → ③ open 此处指工作坊开张，next spring 译为“明年春天” → ④ 选 2。干扰项 0 被动腔重且 open 直译“打开”；1 主被动颠倒，双方被协议签署；2 信息残缺，协议被春天取代。",
          "syllabusId": "en-18"
        },
        {
          "id": "en47c04",
          "topic": "英译汉⑤：代词指代与省略补充",
          "q": "下列译文最恰当的一项是（ ）：Lily borrowed a novel from the community library last week. She found it so engaging that she recommended it to her deskmate, who promised to return it by the end of the month.",
          "options": [
            "莉莉上周从社区图书馆借了一本小说，她觉得很精彩，就推荐给了同桌，同桌答应月底前归还。",
            "莉莉从图书馆借了小说，她发现它迷人，推荐它给同桌，他承诺月底还它。",
            "小说被莉莉借出，同桌被推荐，它被承诺月底归还。",
            "社区图书馆借给莉莉小说，同桌归还了它，月底承诺推荐。"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 三个 it 都回读 a novel，who 指代 her deskmate → ② found it engaging 译为“觉得很精彩”，recommended it to 译为“推荐给”；return it 译为“归还” → ③ by the end of the month 译为“月底前”，community library 译为“社区图书馆” → ④ 选 1。干扰项 0 代词照译“它”且性别指代混淆；2 被动堆砌，同桌被推荐；3 主宾颠倒，图书馆借给莉莉、同桌归还小说。",
          "syllabusId": "en-18"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 48,
    "no": "48",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-28",
    "syllabusName": "汉译英句子翻译",
    "title": "汉译英①：四步成句",
    "sub": "定主干→定时态语态→补修饰搭配→查清单逐项核对",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-28 汉译英句子翻译与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>先定主谓宾主干，再定时态语态，然后补定语状语和冠词介词，最后按清单查主谓一致、单复数与拼写。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> “这批旧教材下周将在阅览室免费发放。” → These used textbooks will be handed out for free in the reading room next week.</li><li><b>反例 ❌</b> These old textbook will hand out free in reading room next week. 漏了被动，教材不能自己发放；单复数、冠词、介词也都缺。</li></ul><h3>判据（做完自问三句）</h3><ol><li>主干“谁做什么”是否清楚，句型是否完整？</li><li>时间线索对应的时态、主被动是否正确？</li><li>冠词、介词、单复数、拼写是否逐项查过？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 拿到中文逐词对译，先写修饰词再凑主干；② 漏判被动，主语变成动作发出者。</div><details><summary>想一想</summary><p>“邮件已经由秘书发给全体同事了。”第一步先做什么？提示：先找主干，判断邮件是发出还是被发出。</p></details><h3>下一步</h3><p>接着学第 49 个节点「汉译英②：流水句合并与连词显化」，处理一串中文短句的合并。</p>",
    "tip": "先搭主干再定时态语态，补冠词介词后按清单查一致、单复数与拼写。",
    "mini": {
      "id": "en48m",
      "topic": "汉译英①：四步成句",
      "q": "下列英文翻译最恰当的一项是（ ）：这本手册由教研组编写，供新入职的教师使用。",
      "options": [
        "This handbook was written by the teaching group for new teachers.",
        "This handbook wrote by teaching group, use for new teacher.",
        "New teachers write this handbook for teaching group.",
        "This handbook is writing by teaching group to new teachers."
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 定主干：手册（主语）＋编写（谓语）＋教研组（施动者），手册是被编写，用被动 → ② “供……使用”用 for new teachers；“新入职的”译为 new → ③ 核对被动助动词 was written、名词复数 teachers 与介词 for → ④ 选 0。干扰项 1 缺被动助动词、结构残缺；2 主被动颠倒，教师编写手册；3 被动分词形式错、介词 to 误用。",
      "syllabusId": "en-28"
    },
    "levels": {
      "basic": [
        {
          "id": "en48b01",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：会议将在下周三下午三点召开。",
          "options": [
            "The meeting will be held at three p.m. next Wednesday.",
            "The meeting will hold at three p.m. next Wednesday.",
            "Next Wednesday three p.m. hold the meeting.",
            "The meeting will be hold on three p.m. next Wednesday."
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定主干：会议被召开，用被动 be held；时间“下周三下午三点”提示一般将来时 → ② 时刻前用介词 at，next Wednesday 译为 next Wednesday → ③ 核对被动结构 will be held、冠词与介词 → ④ 选 0。干扰项 1 缺被动，会议不能自己召开；2 语序颠倒且缺被动；3 过去分词应为 held、介词 on 误用。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48b02",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：学生们正在阅览室里整理上周收集的练习册。",
          "options": [
            "The students are sorting the exercise books collected last week in the reading room.",
            "The students sort exercise book collect last week in reading room.",
            "Exercise books are sorted by students, collect last week in reading room.",
            "The reading room sorts exercise books for students last week."
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定主干：学生们（主语）＋整理（谓语）＋练习册（宾语），“正在”提示现在进行时 → ② “上周收集的”用过去分词 collected last week 作后置定语；exercise books 用复数 → ③ 地点 in the reading room，核对冠词与单复数 → ④ 选 1。干扰项 0 时态、单复数、冠词全缺；2 被动与原意偏且结构残缺；3 主宾颠倒，阅览室整理练习册。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48b03",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：这家书店每天早上八点开门，周末顾客更多。",
          "options": [
            "The bookstore opens at eight every morning, and it has more customers on weekends.",
            "The bookstore open at eight every morning, it have more customer on weekend.",
            "Every morning eight opens the bookstore, customers more in weekend.",
            "Bookstore is opened at eight daily, more customers on weekend."
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定主干：书店（主语）＋开门（谓语），“每天”提示一般现在时，第三人称单数 opens → ② 两句用 and 连接，it 指代书店；customers 用复数，on weekends 为固定介词搭配 → ③ 核对主谓一致、单复数与冠词 → ④ 选 2。干扰项 0 主谓不一致、逗号粘连、customer 未复数；1 语序颠倒且缺冠词；3 误用被动 daily，书店主动开门。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48b04",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：报告已经发给负责人了，他们明天会反馈意见。",
          "options": [
            "The report has been sent to the person in charge, who will give feedback tomorrow.",
            "The report has sent to responsible person, they will feedback tomorrow.",
            "The person in charge has sent the report, feedback will be given tomorrow.",
            "Report already sent to charge, they feedback tomorrow."
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定主干：报告被发出，用现在完成被动 has been sent → ② “负责人” the person in charge；后半句用 who 引导从句，give feedback 译为“反馈意见” → ③ 核对被动助动词、冠词与 tomorrow 对应将来时 → ④ 选 3。干扰项 0 缺被动、主谓一致错；1 主被动颠倒，负责人发报告；2 缺被动助动词、charge 用词错、结构残缺。",
          "syllabusId": "en-28"
        }
      ],
      "improve": [
        {
          "id": "en48i01",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：随着练习量增加，这位学生的听写准确率稳步提高。",
          "options": [
            "As the amount of practice grows, the student's accuracy in dictation has improved steadily.",
            "Along with practice increase, this student dictation accuracy steady improve.",
            "The practice amount grows, student's dictation accuracy improved steady, as.",
            "As practice increasing, the accuracy of this student dictate improve steady."
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定主干：准确率（主语）＋提高（谓语）；“随着……增加”用 As 引导从句 → ② “听写准确率” accuracy in dictation，“稳步” steadily 修饰 improved；练习量 the amount of practice → ③ 核对词性、所有格与时态 → ④ 选 0。干扰项 1 词性与结构全错，steady 误作副词；2 as 位置错、语序割裂；3 increasing 缺谓语、dictate 词性错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48i02",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：这套旧设备虽然外观陈旧，但仍可用于课堂演示。",
          "options": [
            "Although this old equipment looks worn, it can still be used for classroom demonstrations.",
            "Although this old equipment looks old, but it still can use for class show.",
            "This old equipment looks worn, however it can still use for demonstrate in class.",
            "Although old equipment looks old, still it use for classroom demonstration."
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定主干：设备（主语）＋可用于（谓语），设备是被使用，用被动 be used for → ② “虽然”用 Although，不与 but 叠用；“课堂演示” classroom demonstrations 用复数 → ③ 核对被动结构、冠词与连词 → ④ 选 2。干扰项 0 Although 与 but 叠用且缺被动；1 however 结构错、缺被动；2 缺冠词、主谓一致错、被动缺失。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48i03",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：通知贴在公告栏上之后，报名人数在一周内增加了一倍。",
          "options": [
            "After the notice was posted on the bulletin board, the number of sign-ups doubled within a week.",
            "After notice posted on bulletin board, sign-up number increase double in one week.",
            "The bulletin board posted notice, number of students doubled after a week.",
            "After the notice posting on board, sign-ups doubled in a week time."
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定主干：通知被张贴，用被动 was posted；“报名人数” the number of sign-ups → ② “增加了一倍” doubled；“一周内” within a week，after 引导时间从句 → ③ 核对被动助动词、冠词与时态 → ④ 选 3。干扰项 0 缺被动助动词、时态与单复数错；1 主被动颠倒，公告栏贴通知；2 分词结构错、week 形式错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48i04",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：教练建议队员在比赛前保证睡眠，不要连续加练。",
          "options": [
            "The coach advises the players to get enough sleep before the match and not to keep training on end.",
            "The coach suggest players sleep enough before match, don't train extra.",
            "The coach advises players enough sleep before match, not training continuously.",
            "The coach recommends players get sleep, don't keep train before match."
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定主干：教练（主语）＋建议（谓语）＋队员（宾语）；advise sb. to do sth. 为固定搭配 → ② 否定并列用 and not to do；“比赛前” before the match，“连续加练” keep training on end → ③ 核对主谓一致、不定式结构与冠词 → ④ 选 1。干扰项 0 主谓一致错、结构残缺；2 advise 后缺不定式、搭配错；3 recommend 不接 sb. to do、train 形式错。",
          "syllabusId": "en-28"
        }
      ],
      "challenge": [
        {
          "id": "en48c01",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：新培训中心位于教学楼三层，每周一到周五晚上开放，目前只面向本校学员。",
          "options": [
            "The new training center is on the third floor of the teaching building. It opens on weekday evenings and is currently open only to students of this school.",
            "New training center locates on third floor teaching building, open Monday to Friday night, now only face our school student.",
            "The teaching building's third floor has new center, it open every weekday evening, only to school students now.",
            "Training center is on three floor of teaching building, opens evening Monday to Friday, currently face only our students."
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定主干：中心位于（is on）＋开放（opens）＋面向（is open to），拆成两句各自完整 → ② “三层” the third floor；“周一到周五晚上” on weekday evenings；“本校学员” students of this school → ③ 核对冠词、序数词、主谓一致与介词 → ④ 选 0。干扰项 1 缺冠词、谓语结构错、student 未复数；2 主谓不一致、缺被动；3 序数词错、face 搭配与主谓错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48c02",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：这些练习题按基础、提升、挑战三档编排，每档四题，学员答对三题即可进入下一档。",
          "options": [
            "These exercises are arranged in three levels — basic, improvement, and challenge — with four questions in each; learners may move to the next level after answering three correctly.",
            "These exercise arrange basic, improve, challenge three level, each four question, learner answer three can enter next.",
            "Three levels arrange these exercises, each has four questions, students answer three right can next level.",
            "Exercises are arranged three kinds: basic, improve, challenge, four per level, answer three then learner pass next."
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定主干：练习题被编排，用被动 are arranged；“三档” three levels → ② “每档四题” with four questions in each；“进入下一档” move to the next level，after answering three correctly 作状语 → ③ 核对被动、单复数与平行结构 → ④ 选 2。干扰项 0 缺被动、单复数与结构全错；1 主被动颠倒、结构残缺；2 连词缺失、平行结构错、answer 形式错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48c03",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：由于上周暴雨，体育馆的屋顶被损坏，维修队预计下周完成修缮。",
          "options": [
            "The gym roof was damaged by last week's heavy rain, and the repair team expects to finish the repairs next week.",
            "Last week heavy rain damaged gym roof, repair team will finish repair next week expected.",
            "The gym roof damaged by rainstorm last week, repair team will complete it next week, expected.",
            "Heavy rain last week was damaged roof, repair team expect finish repair next week."
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定主干：屋顶被损坏，用被动 was damaged；维修队（主语）＋预计完成（谓语） → ② “上周暴雨” last week's heavy rain；“完成修缮” finish the repairs；next week 提示将来 → ③ 核对被动助动词、所有格与主谓一致 → ④ 选 3。干扰项 0 缺冠词、语序与 expected 位置错；1 缺被动助动词、结构残缺；2 主被动颠倒，雨被屋顶损坏、expect 结构错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en48c04",
          "topic": "汉译英①：四步成句",
          "q": "下列英文翻译最恰当的一项是（ ）：图书馆规定：读者每次最多借五本书，借期两周；逾期未还的，需要按规定缴纳罚款。",
          "options": [
            "The library rule says: each reader may borrow at most five books for two weeks; those who keep them overdue must pay a fine according to the rules.",
            "Library rule: reader borrow five books most, two weeks, overdue need pay fine by rule.",
            "The library allows five books each reader borrow, two weeks keep; overdue readers pay fine rule.",
            "Reader can borrow at most five book, keep two week, late return must fine according rules."
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 定主干：读者（主语）＋借（borrow）；逾期者（those who...）＋缴纳（pay a fine） → ② “最多” at most；“借期两周” for two weeks；“按规定” according to the rules → ③ 核对单复数、定语从句与情态动词结构 → ④ 选 1。干扰项 0 缺结构、单复数与介词；1 搭配与结构错；2 book/week 未复数、fine 用作动词搭配错。",
          "syllabusId": "en-28"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 49,
    "no": "49",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-28",
    "syllabusName": "汉译英句子翻译",
    "title": "汉译英②：流水句合并与连词显化",
    "sub": "一串短句只留一个主句谓语，次要信息转从句分词并补连词",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-28 汉译英句子翻译与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>中文一串短句并排时，只留一个主句谓语，其余信息用 and/which/while/分词短语连接，逻辑关系用连词显化，杜绝逗号粘连。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> “社区旁新开了一家便利店，方便居民就近购物。” → A new convenience store has opened near the community, making it easy for residents to shop nearby.</li><li><b>反例 ❌</b> The community opened a store, it helps residents buy things nearby. 双谓语加逗号粘连，主次不分，store 与社区关系也写错。</li></ul><h3>判据（做完自问三句）</h3><ol><li>一句是否只有一个限定谓语？</li><li>次要信息是否转成从句、分词或短语？</li><li>句间逻辑（并列、对比、伴随、结果）有没有连词显化？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 中文短句逐句搬，一句堆两个谓语；② 两句之间只用逗号相连，造成粘连。</div><details><summary>想一想</summary><p>“他把旧自行车修好，送给了楼下的邻居。”两个动作怎么合并？提示：判断主次，次要动作可用分词或 and 连接。</p></details><h3>下一步</h3><p>接着学第 50 个节点「汉译英③：避免中式英语」，排查逐字直译与生造搭配。</p>",
    "tip": "只留一个主句谓语，次要信息转分词从句，并列对比伴随结果都补连词。",
    "mini": {
      "id": "en49m",
      "topic": "汉译英②：流水句合并与连词显化",
      "q": "下列英文翻译最恰当的一项是（ ）：他把旧自行车修好了，然后送给了楼下的邻居。",
      "options": [
        "He repaired the old bike and gave it to the neighbor downstairs.",
        "He repaired the old bike, he gave it to downstairs neighbor.",
        "Repairing the old bike, he gave neighbor downstairs it.",
        "The old bike repaired, downstairs neighbor received him."
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 两个动作“修好”“送给”并列，用 and 连接，共用主语 he → ② “楼下的邻居” the neighbor downstairs；it 指代 bike，作 gave 宾语 → ③ 核对一句一谓语、并列结构与冠词 → ④ 选 0。干扰项 1 逗号粘连、双谓语；2 分词错位、宾语语序错；3 主被动颠倒，邻居收到他。",
      "syllabusId": "en-28"
    },
    "levels": {
      "basic": [
        {
          "id": "en49b01",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：雨下得很大，我们只好取消了户外训练。",
          "options": [
            "It was raining heavily, so we had to cancel the outdoor training.",
            "It rained heavily, we had to cancel outdoor training.",
            "Rain heavy, we cancelled training outdoor, had to.",
            "It raining heavily, so cancel we outdoor training."
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 前句是原因，后句是结果，用 so 显化因果 → ② “雨下得大” it was raining heavily；“只好取消” had to cancel；“户外训练” outdoor training → ③ 核对两句各有谓语、连词与冠词 → ④ 选 0。干扰项 1 逗号粘连，两句只用逗号；2 结构残缺、语序乱；3 分词缺谓语、so 后语序错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49b02",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：她把笔记整理成清单，方便大家复习时查阅。",
          "options": [
            "She put the notes into a checklist so that everyone can refer to them while reviewing.",
            "She organized notes list, everyone review can check them.",
            "Putting notes into checklist, it is convenient everyone review consult.",
            "The notes were organized list, everyone convenient to review them."
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句“她整理笔记”，目的“方便查阅”用 so that 引导 → ② “清单” checklist；“复习时” while reviewing；“查阅” refer to them → ③ 核对目的连词、代词指代与冠词 → ④ 选 1。干扰项 0 逗号粘连、缺连词；2 分词悬垂、结构残缺；3 主被动颠倒、convenient 结构错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49b03",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：老校区建于二十年前，新校区是去年投入使用的。",
          "options": [
            "The old campus was built twenty years ago, while the new one was put into use last year.",
            "Old campus built twenty years ago, new campus used last year.",
            "Twenty years ago built old campus, last year new campus opened it.",
            "The old campus building twenty years ago, new campus using last year."
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 两句形成对比，用 while 显化对照；两个校区均为被建造/被投入使用，用被动 → ② “二十年前” twenty years ago；“投入使用” put into use；last year 对应过去时 → ③ 核对被动结构、冠词与对比连词 → ④ 选 2。干扰项 0 缺被动、逗号粘连；1 语序颠倒、宾语多余；2 非谓语形式错，building/using 不能作谓语。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49b04",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：这条路线绕过市中心，沿途可以看到几座老厂房。",
          "options": [
            "This route goes around the city center, where several old factory buildings can be seen along the way.",
            "This route bypasses city center, along it see several old factories.",
            "The city center is bypassed by route, old factories can along it see.",
            "Going around center, several old factory buildings are seen by route."
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 主句“路线绕过市中心”，后句修饰沿途，用 where 引导定语从句 → ② “市中心” the city center；“老厂房” old factory buildings；“沿途” along the way → ③ 核对关系副词、被动与冠词 → ④ 选 3。干扰项 0 逗号粘连、缺从句连词；1 被动腔重、语序乱；2 分词悬垂，厂房不能主动绕路。",
          "syllabusId": "en-28"
        }
      ],
      "improve": [
        {
          "id": "en49i01",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：会议推迟了半小时，因为投影设备还在调试。",
          "options": [
            "The meeting was put off for half an hour, because the projector was still being adjusted.",
            "Meeting delayed half hour, projector still调试ing, because.",
            "The meeting postponed half an hour, projector was being调试, so.",
            "Half an hour delayed the meeting, projector adjusting still, because."
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前句结果，后句原因，用 because 显化；会议被推迟，用被动 was put off → ② “半小时” half an hour；“还在调试” was still being adjusted，现在进行被动 → ③ 核对被动结构、连词与冠词 → ④ 选 0。干扰项 1 缺被动、结构残缺；2 连词错用 so、被动形式错；3 主被动颠倒，半小时推迟会议。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49i02",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：这位作家不仅出版了三部小说，还长期为教育杂志撰写专栏。",
          "options": [
            "The writer has not only published three novels but also written a long-running column for an education magazine.",
            "This writer not only publish three novels, but also write column long for magazine.",
            "The writer published three novels, and he long writes education magazine column.",
            "Not only three novels the writer published, but also column he writes for magazine."
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 两个并列成果用 not only...but also... 连接，前后形式一致 → ② “三部小说” three novels；“长期撰写专栏” written a long-running column；“教育杂志” education magazine → ③ 核对并列结构、主谓一致与冠词 → ④ 选 2。干扰项 0 主谓不一致、结构错；1 逗号粘连、搭配直译；2 倒装结构错位、并列形式不一致。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49i03",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：他把讲义提前发到班级群里，这样缺课的同学也能跟上进度。",
          "options": [
            "He shared the handout in the class group ahead of time, so that absent students could keep up with the progress.",
            "He sent handout to class group early, absent students can keep progress, this way.",
            "The handout was sent early in group, missing students follow progress by this.",
            "Sending handout ahead, class group, absent students keep up progress."
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主句“他发讲义”，目的“跟上进度”用 so that 显化 → ② “提前” ahead of time；“班级群” the class group；“缺课的同学” absent students；“跟上进度” keep up with the progress → ③ 核对目的连词、被动与冠词 → ④ 选 3。干扰项 0 逗号粘连、缺连词；1 被动结构错、by this 搭配生硬；2 分词悬垂、结构残缺。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49i04",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：前半段讲语法规则，后半段做配套练习，两者穿插进行。",
          "options": [
            "The first half covers grammar rules, while the second half offers related exercises, and the two parts run alternately.",
            "First half talk grammar, second half do exercise, two parts alternate them.",
            "Grammar rules in first half, exercises in second, both go alternate.",
            "The first half covering rules, the second half practices, they alternate."
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 前后两段对比用 while 连接，末句总结用 and → ② “语法规则” grammar rules；“配套练习” related exercises；“穿插进行” run alternately → ③ 核对对比连词、主谓一致与单复数 → ④ 选 1。干扰项 0 逗号粘连、talk/do 主谓错；1 缺谓语、alternate 形式错；2 非谓语 covering 不能作谓语、逗号粘连。",
          "syllabusId": "en-28"
        }
      ],
      "challenge": [
        {
          "id": "en49c01",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：社区图书馆每周三下午开放阅览室，志愿者整理书架并登记新书，读者可以在里面安静自习。",
          "options": [
            "The community library opens its reading room every Wednesday afternoon. Volunteers sort the shelves and register new books, and readers can study quietly there.",
            "Community library open reading room Wednesday afternoon, volunteers tidy shelves, register new books, readers study quiet inside.",
            "Every Wednesday afternoon reading room opens, volunteers sort books, new books registered, readers study quietly.",
            "Opening reading room Wednesday afternoon, volunteers tidy shelves, readers can study new books."
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 三句分别成句：图书馆开放、志愿者整理登记、读者自习；并列动作由 and 连接 → ② “每周三下午” every Wednesday afternoon；“整理书架” sort the shelves；“登记新书” register new books；“安静自习” study quietly → ③ 核对一句一谓语、冠词与代词 there → ④ 选 0。干扰项 1 多谓语粘连、缺冠词；2 缺被动助动词、逗号粘连；3 分词悬垂、自习与新书关系错位。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49c02",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：这套教材针对基础薄弱的学员编写，先讲核心概念，再配例句和练习，确保每一步都能落地。",
          "options": [
            "Designed for learners with a weak foundation, the textbook first explains key concepts and then provides examples and exercises, ensuring that each step is practical.",
            "This textbook aims weak foundation students, first explain concepts, then give examples exercises, ensure each step land.",
            "Learners with weak foundation, textbook explains concepts, examples and exercises follow, each step ensuring.",
            "The textbook targeting weak students, first concept teaching, then exercise matching, ensure step practical."
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 句首用过去分词 Designed for... 作状语，主句只留一个谓语 explains...provides... → ② “基础薄弱的学员” learners with a weak foundation；“核心概念” key concepts；“确保” ensuring that... 现在分词作结果状语 → ③ 核对分词逻辑主语、并列结构与从句 → ④ 选 2。干扰项 0 结构错、并列谓语残缺；1 悬垂、语序割裂；2 非谓语 targeting 缺谓语、名词短语并列错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49c03",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：雨停之后，队员们收拾好器材离开场地，教练把第二天的训练安排发到了群里。",
          "options": [
            "After the rain stopped, the team packed up the equipment and left the field, and the coach posted the next day's training plan in the group.",
            "Rain stopped, team packed equipment left field, coach send training plan group next day.",
            "After rain stopping, team packed up, left field, coach posted plan to group next day.",
            "The rain was stopped, equipment packed by team, field left, coach posted group arrangement."
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① After 引导时间从句；主句两个并列动作 packed up and left，后句由 and 连接 → ② “器材” the equipment；“场地” the field；“第二天的训练安排” the next day's training plan → ③ 核对并列谓语、时态与所有格 → ④ 选 3。干扰项 0 逗号粘连、时态错；1 分词结构错、缺冠词；2 被动堆砌、语义残缺。",
          "syllabusId": "en-28"
        },
        {
          "id": "en49c04",
          "topic": "汉译英②：流水句合并与连词显化",
          "q": "下列英文翻译最恰当的一项是（ ）：讲座原定在大礼堂举行，后来因设备故障改到了教学楼二层，主讲人提前十分钟到场调试投影。",
          "options": [
            "The lecture was originally planned for the main hall, but it was later moved to the second floor of the teaching building because of an equipment failure; the speaker arrived ten minutes early to adjust the projector.",
            "Lecture planned in hall, later changed teaching building two floor, equipment broken, speaker arrived ten minute early调试 projector.",
            "The main hall held lecture, then moved to second floor, equipment failure, speaker arrived early adjust projection.",
            "Originally lecture in hall, later changed to teaching building, equipment broke, speaker early arrived ten minutes调试 projector."
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 前后转折用 but 显化，原因用 because of；两句以分号隔开，各有谓语 → ② “大礼堂” the main hall；“设备故障” an equipment failure；“二层” the second floor；“调试投影” adjust the projector → ③ 核对被动、连词与不定式目的状语 → ④ 选 1。干扰项 0 粘连、缺被动与结构；1 主被动颠倒、不定式残缺；2 缺谓语、粘连、副词位置错。",
          "syllabusId": "en-28"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 50,
    "no": "50",
    "moduleId": 6,
    "moduleNo": "06",
    "moduleTitle": "翻译：英译汉与汉译英",
    "syllabusId": "en-29",
    "syllabusName": "汉译英表达准确性",
    "title": "汉译英③：避免中式英语",
    "sub": "不逐字直译，套用固定搭配，拿不准就换简单正确说法",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-29 汉译英表达准确性与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>不按汉字逐字直译，优先套用英语固定搭配；拿不准就换成更简单正确的说法，不用生造搭配。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> “获取知识” acquire knowledge（✓）；“提高水平” improve one's skills，搭配自然成立。</li><li><b>反例 ❌</b> He learns knowledge from books every day. learn knowledge 是逐字直译，英语里不这样搭配。</li></ul><h3>判据（做完自问三句）</h3><ol><li>动宾、形名搭配在英语里是否成立，还是逐字对应？</li><li>用词是否简单正确，胜过硬凑复杂表达？</li><li>有没有中式语序、多余范畴词或直译痕迹？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 每个汉字找对应英语词硬拼；② 套用汉语搭配直译，如 learn knowledge、open a meeting。</div><details><summary>想一想</summary><p>“我们应该提高英语水平。”除了 improve our English，还能怎样简单表达？提示：用上位概念绕过去。</p></details><h3>下一步</h3><p>接着学第 51 个节点「审题三圈法」，把句子翻译能力扩展到整篇短文的审题与结构。</p>",
    "tip": "先查搭配是否地道，不用逐字对译；不稳就换简单正确的词，不生造短语。",
    "mini": {
      "id": "en50m",
      "topic": "汉译英③：避免中式英语",
      "q": "下列英文翻译最恰当的一项是（ ）：我们应该在实践中获取知识，而不是死记硬背。",
      "options": [
        "We should acquire knowledge through practice rather than memorize it by rote.",
        "We should learn knowledge from practice, not remember it in dead memory.",
        "We should get knowledge in practice, instead of reciting dead.",
        "Knowledge should be learned by us in practice, not by rote memory."
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① “获取知识”固定搭配 acquire knowledge，不说 learn/get knowledge → ② “在实践中” through practice；“死记硬背” memorize it by rote，不用 dead memory 直译 → ③ 核对 rather than 平行结构与搭配 → ④ 选 0。干扰项 1 learn knowledge 是中式搭配；2 reciting dead 搭配生硬；3 被动腔重且 learn 搭配不成立。",
      "syllabusId": "en-29"
    },
    "levels": {
      "basic": [
        {
          "id": "en50b01",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：孩子们对这个实验表现出浓厚的兴趣。",
          "options": [
            "The children showed great interest in this experiment.",
            "The children expressed thick interest to this experiment.",
            "The children gave deep interest on this experiment.",
            "This experiment pulled children's strong interest."
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① “表现出兴趣”固定搭配 show interest in，不用 thick/deep 逐字形容 → ② “浓厚的” great；“实验” this experiment，介词用 in → ③ 核对动宾搭配与介词 → ④ 选 0。干扰项 1 thick interest 是中式形容、介词 to 错；2 give interest 搭配不成立；3 pull interest 为生造搭配。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50b02",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：老师鼓励学生大胆提问，不要害怕犯错。",
          "options": [
            "The teacher encourages students to ask questions bravely and not to fear making mistakes.",
            "Teacher encourages students dare ask questions, don't be afraid make wrong mistakes.",
            "The teacher pushes students bold ask, no fear to make fault.",
            "Students are encouraged bold question, afraid not of wrong."
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① “鼓励某人做某事” encourage sb. to do sth.；“提问” ask questions → ② “犯错” make mistakes，不用 wrong mistake 叠译；“大胆” bravely 修饰 ask → ③ 核对不定式结构与平行否定 → ④ 选 1。干扰项 0 缺不定式、dare 搭配错；1 push sb. 搭配与 bold 词性错；2 被动结构残缺、wrong 用词错。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50b03",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：这家快餐店的价格实惠，吸引了附近不少上班族。",
          "options": [
            "This fast-food restaurant offers affordable prices, attracting many office workers nearby.",
            "This fast-food shop price practical, attracts many near working people.",
            "The cheap price of snack shop draws nearby go-to-work people.",
            "Fast food shop's price is benefit, attracts office people near."
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① “价格实惠” affordable prices，不用 practical/benefit 直译；“吸引” attracting 现在分词作结果状语 → ② “上班族” office workers，不译 go-to-work people；“附近” nearby → ③ 核对搭配、分词结构与单复数 → ④ 选 2。干扰项 0 谓语残缺、working people 中式；1 go-to-work 逐字直译；2 benefit 误用、语序中式。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50b04",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：会议开始时，经理首先汇报了上季度的销售情况。",
          "options": [
            "At the start of the meeting, the manager first reported the sales of the last quarter.",
            "At meeting beginning, manager opened a meeting, first reported last season sell situation.",
            "The meeting began, manager first talked last quarter sale condition.",
            "When the meeting was open, manager firstly reported last quarter's sale situation."
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① “会议开始时” at the start of the meeting，不说 open a meeting（那是“主持开会”） → ② “销售情况” the sales，不用 sell situation 直译；“上季度” the last quarter → ③ 核对搭配、冠词与时态 → ④ 选 3。干扰项 0 open a meeting 误用、sell situation 中式；1 sale condition 直译、结构残缺；2 open 误用、sale situation 直译且 firstly 冗余。",
          "syllabusId": "en-29"
        }
      ],
      "improve": [
        {
          "id": "en50i01",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：多读多写，英语水平自然会慢慢提高。",
          "options": [
            "Read and write more, and your English will improve gradually.",
            "Read more write more, English level naturally will slowly raise.",
            "More reading and writing, English water level will improve slowly.",
            "You should read more, write more, English will be enhanced slow by itself."
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① “英语水平”直接说 your English，不译 English level/water level → ② “提高” improve，不用 raise 逐字搬；“慢慢” gradually 修饰 improve → ③ 核对祈使句加 and 加将来时结构 → ④ 选 0。干扰项 1 逗号粘连、level 直译、raise 搭配错；2 water level 中式直译；3 enhance 生硬、slow 词性错、by itself 多余。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50i02",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：这部纪录片反映了山区儿童的学习现状。",
          "options": [
            "This documentary reflects the current learning situation of children in mountain areas.",
            "This documentary mirrors mountain children's study present state, reflect.",
            "The documentary shows out mountain area kids study current condition.",
            "Mountain children's learning now is reflected by this documentary film."
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① “反映” reflect，不用 mirror 直译“照镜子” → ② “学习现状” current learning situation；“山区儿童” children in mountain areas → ③ 核对搭配、所有格与名词形式 → ④ 选 2。干扰项 0 mirror 误用、state 生硬；1 show out 搭配错、condition 中式；2 被动腔重、film 冗余、now 词性错。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50i03",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：他花了很长时间才适应新学校的节奏。",
          "options": [
            "It took him a long time to get used to the pace of the new school.",
            "He spent long time to adapt the new school's rhythm.",
            "He took a long time to fit in new school rhythm pace.",
            "Long time passed, he accustomed to new school step."
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① “适应” get used to，adapt 后需加 to；“节奏” pace，不直译 rhythm/step → ② “花了很长时间” It took him a long time to... 固定句式 → ③ 核对搭配、介词与形式主语 → ④ 选 3。干扰项 0 adapt 缺介词、rhythm 直译；1 fit in 搭配错、pace 重复；2 accustomed 形式错、step 直译。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50i04",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：请大家在表格上留下联系方式，方便我们后续通知。",
          "options": [
            "Please leave your contact information on the form so that we can notify you later.",
            "Please leave connection method on table, convenient us later notice.",
            "You may leave contact way on the form, easy for us follow-up inform.",
            "Please write your touch information in form, we will tell you later."
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① “联系方式” contact information，不译 connection method / touch information → ② “表格” the form，不是 table；“通知” notify you later → ③ 核对目的连词、搭配与介词 → ④ 选 1。干扰项 0 connection method 直译、table 误用；2 contact way 生硬、follow-up inform 搭配错；3 touch information 直译、in form 缺冠词。",
          "syllabusId": "en-29"
        }
      ],
      "challenge": [
        {
          "id": "en50c01",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：线上课程打破了地域限制，让住在偏远地区的学员也能听到名校老师的讲解。",
          "options": [
            "Online courses break geographical barriers, enabling learners in remote areas to listen to lectures by well-known school teachers.",
            "Online class breaks area limit, let far place students also hear famous school teacher explain.",
            "Internet courses open region restriction, remote learners can listen famous teacher's speak.",
            "Long-distance courses break land limit, make far-area students hear famous teachers' lecture."
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① “打破限制” break barriers，不用 open restriction / land limit 直译；“偏远地区” remote areas → ② “讲解” lectures，不用 explain/speak 直译；enabling...to 作结果状语 → ③ 核对搭配、分词结构与单复数 → ④ 选 0。干扰项 1 let 搭配、explain 直译；2 open restriction 搭配错、speak 词性错；3 land limit 直译、make 结构错。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50c02",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：学习语言不能只靠背单词，还要在真实交流中反复使用。",
          "options": [
            "Learning a language is not just memorizing words; you also need to use them repeatedly in real communication.",
            "Learn language not only depends on recite words, also must use in real talk again.",
            "Language study can't only back words, but use them in true communication many times.",
            "You can't learn a language by word memory alone, need repeated use in real conversations."
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① “背单词” memorize words，不用 back words / word memory 直译 → ② “真实交流” real communication；“反复” repeatedly 修饰 use → ③ 核对动名词主语、平行结构与代词 → ④ 选 2。干扰项 0 动词开头作主语错、recite 形式错；1 back words 直译；2 结构残缺、repeated use 名词化搭配生硬。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50c03",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：这家培训机构根据学员的基础分班，每个班都配有一位主讲老师和一名助教。",
          "options": [
            "The training institution divides learners into classes by their foundation, and each class has one lead teacher and one teaching assistant.",
            "This training class divides students according foundation, each class match a main speaker and a helper.",
            "The training institution splits trainees by base, every class prepares one main teacher and assistant.",
            "Students are divided into levels by foundation, each class equipped a chief teacher and helper."
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① “助教” teaching assistant，不译 helper；“主讲老师” lead teacher，不译 main speaker → ② “根据基础” by their foundation；“分班” divides learners into classes → ③ 核对搭配、被动与并列结构 → ④ 选 3。干扰项 0 缺介词、match 搭配、helper 直译；1 base 误用、prepare 搭配错；2 被动结构残缺、helper 直译。",
          "syllabusId": "en-29"
        },
        {
          "id": "en50c04",
          "topic": "汉译英③：避免中式英语",
          "q": "下列英文翻译最恰当的一项是（ ）：掌握一门技能没有捷径可走；每天坚持练习，遇到难点及时请教，水平才会稳步上升。",
          "options": [
            "There is no shortcut to mastering a skill: keep practicing every day, ask for help in time when you meet difficulties, and your ability will improve steadily.",
            "Master a skill has no shortcut; persist practice daily, ask when hard points, level will rise steady.",
            "To grasp a skill, no easy road; keep on practicing, consult when difficulties, ability goes up step by step.",
            "A skill master has no shortcut, stick to daily practice, ask questions timely, English level rise steady."
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① “捷径” shortcut，不用 easy road 直译；“掌握” mastering a skill，介词用 to → ② “坚持练习” keep practicing；“及时请教” ask for help in time；“稳步上升” improve steadily → ③ 核对固定句式、祈使句并列与副词 → ④ 选 1。干扰项 0 动词短语作主语错、level/steady 直译；1 easy road 直译、结构残缺；2 stick to 搭配错、level 直译、steady 词性错。",
          "syllabusId": "en-29"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 51,
    "no": "51",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-19",
    "syllabusName": "短文写作结构",
    "title": "审题三圈法",
    "sub": "动笔前圈话题、圈任务、圈要点，不漏题目要求",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-19 短文写作结构与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>拿到题目先花三分钟圈三圈：圈话题对象、圈文体任务、圈必写要点，再动笔。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 题目「大学生是否应做兼职并说明理由」：圈出 part-time job、whether、my opinion，两条要点（表态、给理由）都列入提纲。</li><li><b>反例 ❌</b> 只圈出话题「兼职」，漏掉「谈看法、给原因」，通篇罗列现象却不表态，属于跑题。</li></ul><h3>判据（做完自问三句）</h3><ol><li>讨论对象是什么？</li><li>要写成表态、析利弊、建议还是书信？</li><li>题目列出的两三条要点是否都进了提纲？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 只看话题词就开写，忽略任务指令，导致文体或立场失分；② 题目附的提纲要点漏写一两条，内容回应不完整。</div><details><summary>想一想</summary><p>题目要求「给辅导员写一封建议信并说明理由」，三圈分别该圈出什么？提示：注意收信对象与文体。</p></details><h3>下一步</h3><p>接着学第 52 个节点「三段式提纲」，把审出的要点落成开头、主体、结尾三行提纲。</p>",
    "tip": "动笔前三圈：圈话题、圈任务、圈要点，提纲里不漏题目列出的任何一条要求。",
    "mini": {
      "id": "en51m",
      "topic": "审题三圈法",
      "q": "拿到写作题、动笔之前，最先完成的动作是哪一项？",
      "options": [
        "按三圈法圈出话题、文体任务和必写要点",
        "直接从开头段逐句往后续写",
        "先背诵一组高级句型备用",
        "先把整卷其他部分全部做完"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 审题是写作第一步，应在动笔前完成；② 三圈法依次圈话题对象、文体任务、必写要点；③ 边写边想容易跑题，背句型和先做其他题都不能替代审题；④ 选 A。",
      "syllabusId": "en-19"
    },
    "levels": {
      "basic": [
        {
          "id": "en51b01",
          "topic": "审题三圈法",
          "q": "审题第一圈「圈话题」主要是确定哪一项？",
          "options": [
            "整篇讨论的对象是什么",
            "该用哪些高级句型",
            "书信落款怎么写",
            "考试还剩多少分钟"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 第一圈锁定话题关键词；② 话题圈确定整篇讨论对象；③ 句型储备、落款格式、时间安排都不属于圈话题的任务；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51b02",
          "topic": "审题三圈法",
          "q": "题目为「给辅导员写一封建议信」，圈任务时最该同时圈出哪两项？",
          "options": [
            "话题词和常用衔接词",
            "文体是书信、收信对象是辅导员",
            "开头问候语和结尾敬语",
            "理由的具体例证和数字"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 第二圈圈任务指令，判断文体与对象；② 建议信属于书信，收信人是辅导员；③ 问候敬语是格式细节，例证数字是内容素材，都不是任务圈要确认的信息；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51b03",
          "topic": "审题三圈法",
          "q": "题目提纲列出两条要点，写到正文时正确的做法是哪一项？",
          "options": [
            "只写自己最熟悉的那条即可",
            "两条合并成一句带过",
            "两条要点都在正文相应段落落实",
            "哪条词少就先写哪条"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 第三圈圈必写要点，逐条核对；② 题目列出的两三条要点都必须覆盖，不能取舍；③ 漏写要点会被判定内容回应不完整，合并带过也属于覆盖不足；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51b04",
          "topic": "审题三圈法",
          "q": "下列动作中，哪一项属于「圈要点」这一步？",
          "options": [
            "把话题名词在题目上划线",
            "判断题目要求表态还是析利弊",
            "把提纲要求交代的两三条信息逐条勾出",
            "确定正文用第几人称叙述"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 三圈分工：话题、任务、要点；② 圈要点就是把题目提纲里必须交代的信息逐条勾出；③ 划线话题词属第一圈，判断文体任务属第二圈，人称确定依附于任务圈；④ 选 D。",
          "syllabusId": "en-19"
        }
      ],
      "improve": [
        {
          "id": "en51i01",
          "topic": "审题三圈法",
          "q": "题目「谈谈线上课程的利弊并给出你的看法」，下列哪组审题笔记三圈最完整？",
          "options": [
            "话题：天气；任务：写通知；要点：报名流程",
            "话题：线上课程；任务：罗列现象；要点：只写优点",
            "话题：线上课程；任务：析利弊并表态；要点：利、弊、个人看法",
            "话题：同学；任务：写推荐信；要点：获奖经历"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 依次核对三圈：话题对象、文体任务、必写要点；② C 话题为线上课程，任务含利弊分析与表态，要点覆盖利、弊、看法；③ A 话题文体全错，B 漏掉弊端与表态，D 完全换成另一道推荐信题；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51i02",
          "topic": "审题三圈法",
          "q": "一篇习作通篇描述兼职现象，却始终没有给出态度，审题时最可能漏圈了哪一项？",
          "options": [
            "任务指令中的「谈看法、给立场」",
            "话题关键词「兼职」",
            "提纲里的第二条生活细节",
            "书信收信对象的称呼"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 习作有话题无立场，对照三圈定位；② 漏圈任务指令里的表态要求，就会只罗列现象；③ 话题词已写到说明话题圈没漏，生活细节和称呼不属于议论文表态任务；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51i03",
          "topic": "审题三圈法",
          "q": "题目要求写给社团负责人，正文的人称与语气应当如何把握？",
          "options": [
            "用第一人称抱怨社团安排",
            "用口语俚语随意交流",
            "用第二人称命令对方整改",
            "以礼貌正式的语气提出建议或请求"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 任务圈确定收信对象后再定语气；② 给负责人提建议应礼貌正式，多用 I would appreciate 一类表达；③ 抱怨、俚语、命令口吻都不符合书信语体，A、B、C 语气越界；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51i04",
          "topic": "审题三圈法",
          "q": "下列哪一种审题判断错误，会直接导致文体失分？",
          "options": [
            "把题目中的利弊关系看反了",
            "把建议信当成议论短文来写",
            "把例子中的人物写成了昵称",
            "把结尾段的句子写得偏长"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 文体判断属第二圈任务；② 应写信却写成议论文，格式与语气全错，属文体失分；③ 利弊看反是内容方向错误，人物昵称和句子长度不影响文体判断；④ 选 B。",
          "syllabusId": "en-19"
        }
      ],
      "challenge": [
        {
          "id": "en51c01",
          "topic": "审题三圈法",
          "q": "题目「宿舍是否应限制外卖进入，请说明理由」，下列哪份审题笔记三圈齐全？",
          "options": [
            "只记话题：外卖；没写任务与要点",
            "话题：宿舍外卖；任务：表态并给理由；要点：立场、理由一、理由二",
            "话题：食堂；任务：写通知；要点：时间地点",
            "话题：外卖；任务：描述菜品；要点：价格口味"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 按三圈逐项比对笔记；② B 话题、表态任务、两条理由要点齐全；③ A 漏任务与要点，C 换成食堂通知题，D 把议论写成菜品描述；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51c02",
          "topic": "审题三圈法",
          "q": "提纲式题目给出两条中文要点，下列哪一种情况属于要点覆盖不合格？",
          "options": [
            "两条要点分别落在两个主体段",
            "每条要点后补了具体例证",
            "第一条要点写透，第二条只在结尾提了一句",
            "提纲边把两条要点都标注了对应段落"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 第三圈要求两三条要点全部落实；② C 第二条基本未展开，属要点覆盖不足；③ 分段落落实、配例证、提纲标注对应关系都是正确做法；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51c03",
          "topic": "审题三圈法",
          "q": "题目「是否同意学生每天带手机进校园」，下列哪组三圈标注最准确？",
          "options": [
            "话题：学生带手机进校园；任务：表态同意与否并给理由；要点：立场、理由",
            "话题：手机品牌；任务：推荐机型；要点：价格参数",
            "话题：校园门禁；任务：写通知；要点：开放时间",
            "话题：同学友谊；任务：讲故事；要点：经历经过"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 回题目核对话题、任务、要点；② A 话题为带手机进校园，任务是表态并给理由，要点含立场与理由；③ B、C、D 分别换成推荐机型、门禁通知、友谊故事，与原题不符；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en51c04",
          "topic": "审题三圈法",
          "q": "习作只描述图书馆早晨排队占位的现象，未给立场也未提建议，对照三圈最缺哪两圈？",
          "options": [
            "话题圈与要点圈",
            "任务圈与衔接圈",
            "任务圈与要点圈",
            "话题圈与格式圈"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 习作出现图书馆排队，说明话题圈已完成；② 缺表态说明漏了任务圈，未提题目要求的建议说明漏了要点圈；③ 衔接词、书信格式不属于本题三圈，A、B、D 搭配有误；④ 选 C。",
          "syllabusId": "en-19"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 52,
    "no": "52",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-19",
    "syllabusName": "短文写作结构",
    "title": "三段式提纲",
    "sub": "开头亮立场，主体分论点，结尾重申，三行提纲先写好",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-19 短文写作结构与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>动笔前先写三行提纲：开头一句亮立场，主体一到两段各立一个分论点，结尾重申立场。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 话题「兼职」：开头写 University students benefit from part-time work；主体两段分别讲实践技能与经济独立；结尾重申建议。</li><li><b>反例 ❌</b> 论点只写短语 Part-time jobs（无立场）；两条理由挤在同一段，层次不清，结尾不再回应观点。</li></ul><h3>判据（做完自问三句）</h3><ol><li>中心论点是不是可表态的完整陈述句？</li><li>每段是否只对应一个分论点？</li><li>结尾是否重申了开头立场？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 提纲写成话题短语，没有明确立场；② 多条理由挤一段，主体段层次混乱，阅卷时看不出分点。</div><details><summary>想一想</summary><p>「Online learning saves time.」和「Online learning.」哪句更适合做开头论点？提示：看是否含明确态度。</p></details><h3>下一步</h3><p>接着学第 53 个节点「段落五步法」，把主体段按主题句到回扣的顺序展开。</p>",
    "tip": "开头一句亮立场，主体一段一个分论点，结尾重申立场；提纲先写再成文。",
    "mini": {
      "id": "en52m",
      "topic": "三段式提纲",
      "q": "动笔前列三段式提纲，开头段的核心任务是哪一项？",
      "options": [
        "点出话题并用一句完整陈述句亮明立场",
        "把全部理由和例子逐条列完",
        "先讲一段背景故事，临近结尾才点题",
        "直接给出结尾建议与展望"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 定位开头段在三段式中的职责；② 引言段两三句完成点题与亮立场；③ 罗列理由例子属于主体段，铺垫太久、结尾建议属于收尾段；④ 选 A。",
      "syllabusId": "en-19"
    },
    "levels": {
      "basic": [
        {
          "id": "en52b01",
          "topic": "三段式提纲",
          "q": "三段式中，主体段的分工最准确的是哪一项？",
          "options": [
            "只重复开头的立场句",
            "一到两段，每段对应一个分论点",
            "集中交代书信落款与日期",
            "把所有要点压成一段长句"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 三段式分为开头、主体、结尾；② 主体一到两段，每段一个分论点展开；③ 重复立场属开头段职责，落款是书信格式，压成一段层次不清；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52b02",
          "topic": "三段式提纲",
          "q": "结尾段在三段式中的主要任务是哪一项？",
          "options": [
            "引入一个全新话题",
            "补充两个新的分论点",
            "重申开头亮明的立场",
            "介绍题目背景出处"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位结尾段职责；② 结尾回应开头立场，可补一句总结或建议；③ 新话题、新分论点应放主体段，背景出处属引言段；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52b03",
          "topic": "三段式提纲",
          "q": "三段式提纲在考场上应在什么时机写好？",
          "options": [
            "成文之后再补写",
            "自查阶段回头补",
            "写结尾时顺便列",
            "动笔成文之前先列三行"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 提纲先行，避免边写边想；② 动笔前先写三行提纲，再逐段展开；③ 事后补提纲无法指导成文，结尾并列提纲会打乱段落安排；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52b04",
          "topic": "三段式提纲",
          "q": "下列哪一句最适合作为开头段的中心论点？",
          "options": [
            "University students benefit from doing part-time work.",
            "Part-time jobs.",
            "Today is Monday.",
            "The library opens at eight."
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 中心论点须是可表态的完整陈述句；② A 明确主张兼职有益，含立场；③ B 只是话题短语无态度，C、D 与话题无关；④ 选 A。",
          "syllabusId": "en-19"
        }
      ],
      "improve": [
        {
          "id": "en52i01",
          "topic": "三段式提纲",
          "q": "提纲中两条理由挤在同一段，最主要的问题是哪一项？",
          "options": [
            "段落用词过于简单",
            "开头段缺少背景句",
            "结尾立场不够鲜明",
            "理由层次不清、分点不明确"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 按三段式主体段分工检查；② 一条理由一段，两条挤一段会层次混乱、分点不明确；③ 用词简单、背景句、结尾立场都与分段问题无关；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52i02",
          "topic": "三段式提纲",
          "q": "话题为晨读，下列哪份三段提纲与题目要点对应最准确？",
          "options": [
            "引言：晨读有益；主体：改善发音、积累词汇；结尾：建议坚持晨读",
            "引言：介绍学校历史；主体：食堂菜品；结尾：天气",
            "引言：亮明立场；主体：只列三个短语；结尾：空白",
            "引言：写两条理由；主体：亮立场；结尾：问候语"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 提纲每段须对应题目一条要点；② A 引言点题亮立场，主体两条分论点，结尾重申建议；③ B 话题全偏，C 主体不成段、结尾空缺，D 段落职责颠倒；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52i03",
          "topic": "三段式提纲",
          "q": "中心论点写成「Online learning.」这一短语，主要问题是哪一项？",
          "options": [
            "句子太长需要拆分",
            "缺少明确立场，不是可表态的陈述句",
            "用词过于高级",
            "属于结尾段不该出现的句子"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 检查论点形式：话题短语还是陈述句；② 短语只给话题，看不出赞成还是反对，不能作中心论点；③ 句子长度、用词高级与否不影响论点成立，论点属开头段而非结尾段；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52i04",
          "topic": "三段式提纲",
          "q": "下列提纲中，哪一组结尾段真正做到了重申立场？",
          "options": [
            "结尾介绍学校社团名称",
            "结尾抱怨学习任务繁重",
            "结尾回到开头观点，说明坚持晨读值得",
            "结尾列出当天课程表"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 结尾段须回应开头立场；② C 明确回到晨读值得这一观点；③ 介绍社团、抱怨任务、列课程表都与重申立场无关；④ 选 C。",
          "syllabusId": "en-19"
        }
      ],
      "challenge": [
        {
          "id": "en52c01",
          "topic": "三段式提纲",
          "q": "话题「宿舍是否应限制外卖」，下列哪组三段提纲最完整？",
          "options": [
            "引言点题；主体只列三条理由不加例证；结尾简单收尾",
            "引言不点题直接讲理由；主体两段合成一段；结尾不写观点",
            "引言：说明外卖争议；主体：两条理由加例证（卫生、作息）；结尾：重申建议并呼吁配合",
            "引言提建议；主体说明为什么重要；结尾只写一句问候"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 按三段式逐条核对：引言点题、主体理由配例证、结尾重申；② C 三段职责完整、例证扣题；③ A 缺例证，B 开头不点题、理由混段且结尾落空，D 结尾未重申观点；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52c02",
          "topic": "三段式提纲",
          "q": "习作三句：「Reading is good. I read books every day. Some books are interesting.」对照三段式，最主要的问题是哪一项？",
          "options": [
            "结构完整，只需检查拼写",
            "缺少明确论点与支撑例证，只有零散短句",
            "缺少书信称呼与落款",
            "缺少考试时间分配说明"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 对照提纲要求检查开头与主体；② 三句只是零散陈述，没有可表态的中心论点和支撑例证；③ 本题为议论短文，不需要书信格式，时间分配也不写进作文；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52c03",
          "topic": "三段式提纲",
          "q": "一篇短文约 120 词，下列篇幅与段落分配最合理的是哪一项？",
          "options": [
            "引言与结尾各写 50 词，主体只有一句",
            "主体分三段，但每段只列理由、没有例证",
            "引言写五六句铺背景，主体只列两个短语，结尾空缺",
            "引言一句、主体两段各带例证、结尾一句，合计约 120 词"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 按三段式篇幅：引言两三句、主体承担展开、结尾一两句；② D 头小身大尾短，主体配理由与例证；③ 首尾过重、主体一句带过，或分段却无例证、结尾空缺，都不符合要求；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en52c04",
          "topic": "三段式提纲",
          "q": "下列哪份提纲把分论点与主体段落对应得最清楚？",
          "options": [
            "主体段一：实践技能；主体段二：经济独立；引言与结尾各对应立场",
            "主体两段合并写收入、学习、健康",
            "主体段只重复开头句子",
            "主体段按时间顺序写当天流水账"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 检查主体段是否一段一分论点；② A 两段各对应一个分论点，首尾呼应立场；③ 多话题混段、重复开头句、流水账都没有完成分论点分工；④ 选 A。",
          "syllabusId": "en-19"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 53,
    "no": "53",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-19",
    "syllabusName": "短文写作结构",
    "title": "段落五步法",
    "sub": "主题句、解释、例证、回扣依次展开，一段一个中心",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-19 短文写作结构与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>主体段按五步走：段首主题句 → 解释理由 → 给具体例证 → 解释例证 → 回扣中心，一段只讲一个中心。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 主题句 Part-time work builds communication skills. → 解释 It forces students to deal with different people. → 例证 A student in a café meets customers daily. → 解释 Such practice improves listening and speaking.</li><li><b>反例 ❌</b> 主题句后堆三个不相关例子、不加阐释；一段内同时讲收入、学习和健康三个话题，中心发散。</li></ul><h3>判据（做完自问三句）</h3><ol><li>段首是否有一句本段中心的主题句？</li><li>每句是否都服务主题句，无关句子是否删去？</li><li>例子后面有没有一句解释它如何支持主题句？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 一段塞多个话题，段落中心不唯一；② 只摆例子不解释，例证与论点脱节。</div><details><summary>想一想</summary><p>主题句是 Morning exercise keeps us fit. 段内一句「Our class held a math quiz last Friday.」该不该留？提示：对照本段中心。</p></details><h3>下一步</h3><p>接着学第 54 个节点「议论文论证链」，把观点、理由、例证和让步串成完整论证。</p>",
    "tip": "段首主题句先行，解释、例证、解释回扣依次展开，一段只留一个中心。",
    "mini": {
      "id": "en53m",
      "topic": "段落五步法",
      "q": "主体段展开时，段首最该先落实的是哪一项？",
      "options": [
        "围绕本段中心写好主题句，再补解释与例子",
        "把题干标题完整抄写一遍",
        "先写书信称呼与落款",
        "安排整卷各板块答题顺序"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 定位主体段任务：把一个理由讲透；② 按五步法，段首先写主题句；③ 再用解释、例子和解释回扣支撑主题句；④ 选 A。抄写标题不展开，书信称呼和答题顺序都不属于主体段动作。",
      "syllabusId": "en-19"
    },
    "levels": {
      "basic": [
        {
          "id": "en53b01",
          "topic": "段落五步法",
          "q": "按段落五步法，主体段内部的正确展开顺序是哪一项？",
          "options": [
            "举例 → 主题句 → 解释例证 → 阐释",
            "阐释 → 例子 → 主题句 → 收束",
            "主题句 → 解释 → 例证 → 解释并回扣",
            "例子 → 解释 → 主题句 → 阐释"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 回顾五步法：主题句、解释、例证、解释回扣；② C 顺序与方法一致；③ 其余排列把例子或主题句提前，段内层次颠倒；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53b02",
          "topic": "段落五步法",
          "q": "段落五步法中，主题句通常放在什么位置？",
          "options": [
            "段尾收束句",
            "段中夹在两个例子之间",
            "段首之前的题目标题里",
            "段首位置"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 定位主题句在段内的位置；② 主题句放段首，先亮本段中心；③ 段尾是收束句，段中夹例子属于展开句，标题不是段内句子；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53b03",
          "topic": "段落五步法",
          "q": "「一段一个中心」的判据最准确的是哪一项？",
          "options": [
            "段内每句都服务同一个主题句，无关句删去",
            "一段里尽量多放不同话题",
            "句子越长越好，中心自然出现",
            "主题句放在段尾才显中心"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 一段一中心要求段内句子围绕同一主题句；② 与主题句无关的句子应删去；③ 多话题堆砌、长句凑数、主题句后置都不符合要求；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53b04",
          "topic": "段落五步法",
          "q": "主题句之后的展开句主要承担什么作用？",
          "options": [
            "引入与本段无关的新话题",
            "支撑主题句，把理由说具体",
            "代替主题句反复抄写标题",
            "提出与本段完全相反的观点"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 回顾五步法中解释与例证的职责；② 展开句围绕主题句补充理由、细节与例子；③ 另起话题、反着说或重复标题都属段落跑偏；④ 选 B。",
          "syllabusId": "en-19"
        }
      ],
      "improve": [
        {
          "id": "en53i01",
          "topic": "段落五步法",
          "q": "主题句为「慢跑能改善情绪」，下列哪一句是最贴切的支撑句？",
          "options": [
            "二十分钟快走后，身心放松，心情明显舒缓",
            "有些同学喜欢早起",
            "在结论里说慢跑很流行",
            "写信向老师说明情况"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 主题句中心是改善情绪；② A 用身体感受说明情绪如何被改善，直接支撑；③ B 转向个人习惯，C 是结尾句，D 是书信动作，都未支撑主题句；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53i02",
          "topic": "段落五步法",
          "q": "主题句为「晨练让人保持健康」，段内哪一句与中心无关、应删去？",
          "options": [
            "规律锻炼能逐步增强体质",
            "一次二十分钟散步改善心率与呼吸",
            "上周五我们班搞了一场数学测验",
            "晨练还有助于夜里睡得更好"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 逐句对照主题句中心；② C 讲数学测验，与锻炼无关，应删；③ A、D 补充健康收益，B 给具体场景，均支撑主题句；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53i03",
          "topic": "段落五步法",
          "q": "例子之后缺少一句解释，最主要的问题是哪一项？",
          "options": [
            "段落用词过于简单",
            "主题句位置放错",
            "段落缺少结尾敬语",
            "例证与论点脱节，看不出例子如何支持观点"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 五步法要求例证后补一句解释；② 缺解释则例子只是堆砌，与论点断开；③ 用词、主题句位置、敬语都与例证解释环节无关；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53i04",
          "topic": "段落五步法",
          "q": "段末收束句的主要作用是哪一项？",
          "options": [
            "引出下一个全新话题",
            "回扣本段中心与开头论点",
            "重复抄写题目标题",
            "提出一个与主题句相反的结论"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 定位收束句职责；② 收束句把本段例子与理由拉回中心论点；③ 新话题应另起段，抄标题和反着说都不是收束；④ 选 B。",
          "syllabusId": "en-19"
        }
      ],
      "challenge": [
        {
          "id": "en53c01",
          "topic": "段落五步法",
          "q": "下列四句话按五步法排序，正确的是哪一组？① 一名学生在咖啡馆每天接待顾客。② 兼职锻炼沟通能力。③ 这样的往来练习提高了听说水平。④ 这迫使他与不同的人打交道。",
          "options": [
            "① → ② → ③ → ④",
            "② → ① → ③ → ④",
            "④ → ② → ① → ③",
            "② → ④ → ① → ③"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 五步法：主题句 → 解释 → 例证 → 解释例证；② ② 是主题句，④ 解释理由，① 给具体例子，③ 解释例子作用；③ 其余排列把例子或解释提前，层次颠倒；④ 选 D。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53c02",
          "topic": "段落五步法",
          "q": "一段中堆了三个互不相关的例子、也没有阐释，对照五步法最主要的问题是哪一项？",
          "options": [
            "主题句过于简短",
            "例子堆砌且无解释，中心发散",
            "段落缺少日期和落款",
            "衔接词使用过多"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 对照五步法逐环节检查；② 例子必须扣住主题句并配解释，堆砌无关例子会让中心发散；③ 主题句长短、落款格式、衔接词数量都不是本段问题；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53c03",
          "topic": "段落五步法",
          "q": "下列哪一段完整包含主题句、解释、例证与解释回扣？",
          "options": [
            "阅读拓展词汇量。反复接触生词能加深记忆。比如读一篇短文时遇到反复出现的词，很快就能记住。这正说明阅读在自然积累语言。",
            "阅读很重要。天气不错。食堂菜很好吃。",
            "运动、饮食、睡眠都要注意。",
            "同学昨天买了一本书，价格很便宜。"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 按四环节逐句核对；② A 主题句、解释、例子、解释回扣齐全；③ B 混入无关句，C 并列三个话题，D 只是单一细节，都不构成完整段落；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en53c04",
          "topic": "段落五步法",
          "q": "一段同时讲收入和学习两个话题，最主要的结构问题是哪一项？",
          "options": [
            "句子之间缺标点",
            "一段两中心，违反一段一个中心",
            "主题句写得过于具体",
            "缺少举例衔接词"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 检查段落中心是否唯一；② 一段只能服务一个主题句，两话题混写中心发散；③ 标点、主题句具体度、举例衔接都不是本段核心问题；④ 选 C。",
          "syllabusId": "en-19"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 54,
    "no": "54",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-20",
    "syllabusName": "议论文写作",
    "title": "议论文论证链",
    "sub": "观点、理由、例证解释、小结让步成链，不编数字人名",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-20 议论文写作与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>议论文按链条推进：亮观点 → 给理由 → 举例证并解释 → 小结或让步；不编造统计数字与人名。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 观点：线上课后学习方便。理由：错过的课程可随时回看。例证：一节没赶上的录音可重听补笔记。让步：但需要自律，否则容易拖延。</li><li><b>反例 ❌</b> 通篇口号式断言，没有理由和例子；或写「某研究称九成学生受益」这类无出处的统计与人名。</li></ul><h3>判据（做完自问三句）</h3><ol><li>观点是否在前两句明确出现？</li><li>每个理由后是否有例证和一句解释？</li><li>例证是否真实可感、没有编造数字或人名？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 论证空泛，只有态度没有支撑；② 为增强说服力编造精确比例、研究机构或名人案例，反而失分。</div><details><summary>想一想</summary><p>「Although some may say part-time jobs take study time, they teach skills books cannot.」这句在论证链里承担什么角色？提示：先承认对方再转回。</p></details><h3>下一步</h3><p>接着学第 55 个节点「衔接词与指代连贯」，用归类的衔接词把论证句与句连顺。</p>",
    "tip": "观点—理由—例证解释—小结让步成链；例证真实可感，不编数字人名。",
    "mini": {
      "id": "en54m",
      "topic": "议论文论证链",
      "q": "议论文主体段展开时，下列哪一项属于完整论证链？",
      "options": [
        "观点 → 理由 → 例证并解释 → 小结或让步",
        "只罗列三个口号式判断",
        "先写例子再补立场",
        "通篇引用无出处的统计数字"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 完整论证链以观点开场；② 依次给理由、举例并解释，最后小结或让步；③ 口号判断无支撑，先例子后立场顺序颠倒，编造统计数字不允许；④ 选 A。",
      "syllabusId": "en-20"
    },
    "levels": {
      "basic": [
        {
          "id": "en54b01",
          "topic": "议论文论证链",
          "q": "按议论文论证链，下列排列正确的是哪一项？",
          "options": [
            "例证 → 观点 → 让步 → 理由",
            "理由 → 小结 → 观点 → 例证",
            "让步 → 例证 → 理由 → 观点",
            "观点 → 理由 → 例证并解释 → 小结或让步"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 论证链先亮观点；② 再给理由、举例并解释，最后小结或让步；③ 其余排列把例证或让步提前，链条颠倒；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54b02",
          "topic": "议论文论证链",
          "q": "给出一个例子之后，论证链还必须补哪一步？",
          "options": [
            "一句解释这个例子如何支持观点",
            "再换一个完全无关的话题",
            "重复抄写题目标题",
            "补上书信落款敬语"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 五步法与论证链都要求例证后解释；② 解释例子与论点的关联，例证才算有效支撑；③ 换话题、抄标题、落款都不是论证环节；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54b03",
          "topic": "议论文论证链",
          "q": "论证链中「让步」的作用最准确的是哪一项？",
          "options": [
            "先否定自己全部观点",
            "先承认对方一点合理性，再转回自己的立场",
            "把所有理由混为一谈",
            "省略例证直接下结论"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 识别让步反驳结构；② 让步先承认对方说得有道理之处，再用理由转回立场；③ 全盘否定自己、混同理由、省略例证都不是让步；④ 选 B。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54b04",
          "topic": "议论文论证链",
          "q": "写作论证中，下列哪一类内容不允许编造？",
          "options": [
            "自己的日常感受",
            "一个身边可感的场景",
            "无出处的统计数字、人名或研究机构",
            "赞成或反对的基本态度"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 论证链要求例证真实可感；② 编造精确比例、人名、机构会被视为虚假论据；③ 个人感受、身边场景、基本态度都可以作为写作内容；④ 选 C。",
          "syllabusId": "en-20"
        }
      ],
      "improve": [
        {
          "id": "en54i01",
          "topic": "议论文论证链",
          "q": "观点为「课外阅读应被鼓励」，下列哪组理由与例证搭配最贴切？",
          "options": [
            "理由：课外活动很多；例证：昨天天气晴朗",
            "理由：阅读能拓宽眼界；例证：读人物故事了解不同经历，解释其补充了课堂之外的认知",
            "理由：读书方便携带；例证：书包重量适中",
            "理由：图书馆距离不远；例证：路上花二十分钟"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 理由须与观点直接相关，例证解释须扣题；② B 理由讲拓宽眼界，人物故事例证并解释了课外认知补充；③ A 话题无关，C、D 理由偏细节且未支撑「鼓励阅读」；④ 选 B。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54i02",
          "topic": "议论文论证链",
          "q": "下列哪组要点构成完整论证（观点 + 理由 + 例证 + 让步）？",
          "options": [
            "只写学习软件下载很方便",
            "先抱怨网络卡顿，再聊当天天气",
            "立场：反对一切学习软件，未说明原因",
            "观点：课后线上学习方便；理由：可随时回看；例证：错过的课程可重听；让步：但需要自律"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 完整论证链四项缺一不可；② D 立场、理由、例证、让步齐全且方向一致；③ 只谈方便、抱怨天气、无理由一概反对，都不构成完整论证；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54i03",
          "topic": "议论文论证链",
          "q": "下列哪一句属于恰当的让步表达？",
          "options": [
            "Although some may say part-time jobs take study time, they teach skills books cannot.",
            "First of all, part-time jobs are boring.",
            "For example, I have a pet dog.",
            "Yours sincerely,"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 识别让步句：先承认对方观点再反驳；② Although 从句承认兼职占用时间，主句转回其技能价值；③ B 是单一负面理由，C 是不相关例子，D 是落款敬语；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54i04",
          "topic": "议论文论证链",
          "q": "一段通篇口号式断言、没有理由和例子，最主要的问题是哪一项？",
          "options": [
            "缺少书信格式",
            "衔接词用得太多",
            "论证空泛，观点缺乏支撑",
            "人称使用不一致"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 对照论证链检查支撑环节；② 只有态度没有理由例证，属论证空泛；③ 本题为议论短文不涉书信格式，衔接词数量、人称不影响论证完整性；④ 选 C。",
          "syllabusId": "en-20"
        }
      ],
      "challenge": [
        {
          "id": "en54c01",
          "topic": "议论文论证链",
          "q": "话题「课外阅读是否应被强制要求」，下列哪组论证链最完整？",
          "options": [
            "只写课外阅读报名流程简单",
            "先抱怨阅读活动组织混乱，再讲当天天气",
            "观点：课外阅读值得提倡；理由：积累词汇与眼界；例证：读短文遇到反复出现的生词逐渐记住；让步：但书目应留给学生一定选择空间",
            "观点：反对一切阅读要求，未给理由"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 按观点、理由、例证、让步逐项核对；② C 四环节齐全，例证解释扣题，让步转回立场；③ A 谈流程，B 话题无关，D 无理由一概反对；④ 选 C。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54c02",
          "topic": "议论文论证链",
          "q": "习作写「某研究称九成学生靠兼职提高了能力」，对照论证规范最主要的问题是哪一项？",
          "options": [
            "编造无出处的统计数字与研究来源",
            "例证过于贴近日常",
            "理由表述过于简单",
            "结尾缺少敬语"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 检查论据是否真实可核；② 无出处的比例数字和研究来源属于编造，论证链不允许；③ 贴近日常场景是允许的，理由简单可补充，敬语不属于议论文；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54c03",
          "topic": "议论文论证链",
          "q": "例子讲的是咖啡馆打工，主题句却是线上学习省时间，对照论证链这属于哪一类问题？",
          "options": [
            "让步使用不当",
            "衔接词归类错误",
            "结尾没有重申立场",
            "例证与论点脱节，不支撑主题句"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 核对例证与主题句是否同指；② 打工例子与线上学习话题无关，例证脱节；③ 让步、衔接词、结尾重申都不是本例问题；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en54c04",
          "topic": "议论文论证链",
          "q": "下列四个论证环节按链条排列，正确的是哪一组？",
          "options": [
            "例证解释 → 理由 → 观点 → 小结",
            "观点 → 理由 → 例证并解释 → 小结",
            "理由 → 例证 → 小结 → 观点",
            "让步 → 观点 → 例证 → 理由"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 论证链以观点开场；② 随后给理由，举例并解释，最后小结或让步；③ 其余排列把例证或小结前置，链条顺序错误；④ 选 B。",
          "syllabusId": "en-20"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 55,
    "no": "55",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-20",
    "syllabusName": "议论文写作",
    "title": "衔接词与指代连贯",
    "sub": "因果、转折、举例衔接归类使用，指代有明确所指",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-20 议论文写作与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>按句间逻辑选衔接词：因果用 therefore、as a result；转折用 however、on the other hand；举例用 for example；一处只用一个，不堆砌。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 讲完优点转风险：However, online study also requires self-discipline. 引出结果：As a result, students can review lessons anytime. 引出例证：For example, a missed class can be replayed.</li><li><b>反例 ❌</b> 转折处误用 Besides；句句 Firstly、Secondly 机械罗列；一句里 however 出现两次；it、they 找不到明确所指。</li></ul><h3>判据（做完自问三句）</h3><ol><li>两句之间是因果、转折还是举例？衔接词是否对得上？</li><li>一个连接词是否只领起一处、没有重复堆砌？</li><li>句中 it、they、this 是否能找到明确所指对象？</li></ol><div class=\"note-box\"><b>常见错因：</b>① 衔接词与逻辑不符，把转折写成递进；② 指代悬空，代词所指不清，读者要回看猜测。</div><details><summary>想一想</summary><p>前句说刷题会挤占休息，后句说刷题能巩固知识点，中间该用哪类衔接？提示：由风险转向另一面。</p></details><h3>下一步</h3><p>接着学第 56 个节点「书信格式与语气」，把议论方法过渡到应用文书信的格式要求。</p>",
    "tip": "因果用 therefore，转折用 however，举例用 for example；一处一词，指代有明确先行词。",
    "mini": {
      "id": "en55m",
      "topic": "衔接词与指代连贯",
      "q": "两句之间存在因果关系，下列哪组衔接词最恰当？",
      "options": [
        "therefore / as a result",
        "however / on the other hand",
        "for example / for instance",
        "firstly / secondly"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 先判断句间逻辑为因果；② therefore、as a result 引出结果，与因果关系匹配；③ however、on the other hand 表转折，for example 表举例，firstly、secondly 表顺序，均不符；④ 选 A。",
      "syllabusId": "en-20"
    },
    "levels": {
      "basic": [
        {
          "id": "en55b01",
          "topic": "衔接词与指代连贯",
          "q": "前句说明原因，后句引出结果，最恰当的衔接是哪一项？",
          "options": [
            "However",
            "On the other hand",
            "Therefore",
            "For example"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先判断两句之间是前因后果关系；② Therefore、As a result 用于引出结果，符合因果结论逻辑；③ However、On the other hand 表转折，For example 表举例，都与因果关系不符；④ 选 C。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55b02",
          "topic": "衔接词与指代连贯",
          "q": "讲完一个做法的好处，接着提示潜在风险，最合适的衔接是哪一项？",
          "options": [
            "However",
            "Besides",
            "Therefore",
            "For instance"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 识别关系：由正面转向风险，属转折对比；② However 引出转折，符合逻辑；③ Besides 表递进，Therefore 表结果，For instance 表举例；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55b03",
          "topic": "衔接词与指代连贯",
          "q": "理由之后要引出一个具体例子，最自然的衔接是哪一项？",
          "options": [
            "On the other hand",
            "In conclusion",
            "Therefore",
            "For instance"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先确认句间功能是引出具体例子；② For instance、For example 用于引出具体例证，最自然；③ On the other hand 表转折，In conclusion 表总结，Therefore 表结果，都不承担举例功能；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55b04",
          "topic": "衔接词与指代连贯",
          "q": "句中的 it、they、this 在指代上必须满足哪一项？",
          "options": [
            "每个代词都换一种说法避免重复",
            "都能在前文找到明确所指对象",
            "一律省略不写",
            "只出现在结尾段"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 检查指代连贯；② 代词必须有明确先行词，读者不必回看猜测；③ 回避重复、省略、限段出现都不解决指代清晰问题；④ 选 B。",
          "syllabusId": "en-20"
        }
      ],
      "improve": [
        {
          "id": "en55i01",
          "topic": "衔接词与指代连贯",
          "q": "前句说刷题会挤占休息时间，后句说刷题能巩固知识点，两句间用哪个衔接最恰当？",
          "options": [
            "Therefore",
            "On the other hand",
            "For example",
            "Finally"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 识别关系：由风险转向另一面，属转折对比；② On the other hand 引出对比的另一面；③ Therefore 表结果，For example 表举例，Finally 表顺序收尾；④ 选 B。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55i02",
          "topic": "衔接词与指代连贯",
          "q": "前句讲计划被坏天气打乱，后句得出「因此要提前备一份室内方案」的结论，最合适的衔接是哪一项？",
          "options": [
            "Besides",
            "For instance",
            "However",
            "As a result"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 识别关系：前因后果；② As a result、Therefore 引出结果，符合结论逻辑；③ Besides 表递进，For instance 表举例，However 表转折；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55i03",
          "topic": "衔接词与指代连贯",
          "q": "前句讲定期复习能减少遗忘，后句给出一名学生每晚回顾错题的具体情形，衔接最恰当的是哪一项？",
          "options": [
            "For example",
            "However",
            "Otherwise",
            "On the contrary"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 识别功能：由道理转入具体例证；② For example 引出学生错题回顾的场景；③ However 表转折，Otherwise 表否则，On the contrary 表相反；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55i04",
          "topic": "衔接词与指代连贯",
          "q": "句句都用 Firstly、Secondly，一句里 however 出现两次，这种写法的主要问题是哪一项？",
          "options": [
            "衔接词归类错误",
            "代词指代不清",
            "衔接词机械堆砌，不按逻辑使用",
            "段落缺少主题句"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 检查衔接使用是否克制；② 一处领起只用一个连接词，机械罗列和重复都属堆砌；③ 归类错误是用词方向问题，指代与主题句与本例无关；④ 选 C。",
          "syllabusId": "en-20"
        }
      ],
      "challenge": [
        {
          "id": "en55c01",
          "topic": "衔接词与指代连贯",
          "q": "语段：「线上课程便于回看。______，遇到没听懂的部分可以重听。不过，自律不足的同学容易拖延。」第一处空格最恰当的衔接是哪一项？",
          "options": [
            "For example",
            "However",
            "Therefore",
            "On the other hand"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 看空格前后：前句讲道理，后句给重听的具体情形；② 空格处是举例衔接，For example 最自然；③ However、On the other hand 表转折，Therefore 表结果，都与举例关系不符；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55c02",
          "topic": "衔接词与指代连贯",
          "q": "句子「Tom 把报告交给了班长，他说他下周再补充修改」中，指代最主要的问题是哪一项？",
          "options": [
            "衔接词缺失",
            "句子过长需要拆分",
            "他所指对象不明确，可能是 Tom 也可能是班长",
            "缺少举例说明"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 检查代词先行词；② 句中两个人物，「他」指代悬空，读者无法确定；③ 衔接词、句子长度、举例都不是本句核心问题；④ 选 C。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55c03",
          "topic": "衔接词与指代连贯",
          "q": "转折处却用了 Besides 引出下一句，这种衔接最准确的判断是哪一项？",
          "options": [
            "指代清晰无误",
            "衔接词与句间逻辑不符，把转折写成递进",
            "例证与论点脱节",
            "结尾没有重申立场"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 核对衔接词归类与逻辑关系；② Besides 表递进，用于转折语境属于归类错误；③ 指代、例证、结尾重申都与衔接词误用无关；④ 选 B。",
          "syllabusId": "en-20"
        },
        {
          "id": "en55c04",
          "topic": "衔接词与指代连贯",
          "q": "下列哪一段衔接与指代最连贯？",
          "options": [
            "阅读有趣。它很难。他们都不喜欢。",
            "锻炼很好。此外，风险很大。因此，坚持跑步。",
            "For example, 词汇量增加。However, 阅读材料。Therefore, 价格。",
            "复习巩固记忆。For example, 每晚回顾错题。As a result, 遗忘明显减少。However, 只看不练仍会遗忘。"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 逐段核对因果、转折、举例归类与指代；② D 举例、结果、让步衔接各就各位，句子所指明确；③ A 指代混乱，B 递进转折误用，C 各句缺逻辑、衔接悬空；④ 选 D。",
          "syllabusId": "en-20"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 56,
    "no": "56",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-21",
    "syllabusName": "应用文写作",
    "title": "书信格式与语气",
    "sub": "书信五段排，称呼语气随对象",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-21 应用文写作与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到书信题，按「称呼 → 目的句 → 正文请求或建议 → 礼貌收尾 → 落款」五段排，称呼与措辞随对象正式程度调整。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> Dear Ms. Chen, I am writing to ask whether the reading room opens on Sunday. Could you tell me the opening hours? I look forward to your reply. Yours sincerely, Lily → 目的句开门见山，请求具体，收尾礼貌。</li><li><b>反例 ❌</b> Dear, I write you tell you I lost something, give me back my thing! Tom → 称呼不完整，目的含糊，语气生硬，缺少礼貌收尾。</li></ul><h3>判据（做完自问三句）</h3><ol><li>称呼是否按对象写全，目的句是否用 I am writing to… 点明来意？</li><li>正文请求是否具体、语气是否与对象匹配？</li><li>礼貌收尾与落款 Yours sincerely, 加姓名是否齐全？</li></ol><div class=\"note-box\"><b>常见错因：</b>把中文书信习惯直译，开头先讲一大段背景；正式信里用命令式或过于随便的语气；漏掉落款或客套收尾。</div><details><summary>想一想</summary><p>写给陌生学校申请奖学金，与写给同班同学借笔记，称呼和收尾句可以分别怎么调？提示：前者用 Dear 加职务，措辞更正式。</p></details><h3>下一步</h3><p>接着学第 57 个节点「通知与告示 5W 骨架」，把另一种应用文格式拆开练。</p>",
    "tip": "记住这一句：称呼目的句先行，礼貌收尾落款齐全。",
    "mini": {
      "id": "en56m",
      "topic": "书信格式与语气",
      "q": "给外教写申请信，正文开头最得体的目的句是哪一句？",
      "options": [
        "I am writing to apply for the summer course you advertised.",
        "I want to ask you something about the course.",
        "This letter tells you my application.",
        "I really hope you can accept me, thank you very much."
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 书信首段目的句须用 I am writing to… 点明来意；② 随后再补请求或理由与细节；③ 第二项含糊不明来意，第三项中式直译，第四项过早哀求且缺目的框架；④ 选 A。",
      "syllabusId": "en-21"
    },
    "levels": {
      "basic": [
        {
          "id": "en56b01",
          "topic": "书信格式与语气",
          "q": "写给不熟悉的招生老师，称呼最得体的是哪一项？",
          "options": [
            "Dear Admissions Officer,",
            "Hi there,",
            "Dear Sir,",
            "To whom it may concern"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 正式书信称呼要写明对方身份；② 给招生办公室用 Dear 加职务最稳妥；③ 第二项过于随便，第三项 Dear Sir 性别指向偏旧，第四项缺少逗号且偏套话；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56b02",
          "topic": "书信格式与语气",
          "q": "写给陌生教务老师咨询课程，礼貌收尾句最得体的是哪一句？",
          "options": [
            "I hope you reply soon.",
            "I look forward to your reply.",
            "Write back to me soon.",
            "Waiting for your answer."
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 收尾句要礼貌且结构完整；② I look forward to 后接名词性成分，是标准礼貌收尾；③ 第一项催促感偏强，第三项口语化，第四项分词悬垂结构不规范；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56b03",
          "topic": "书信格式与语气",
          "q": "正式英文书信的落款顺序，描述正确的是哪一项？",
          "options": [
            "称呼在左上方，落款处直接写名字",
            "落款先写日期，再在日期下方写名字",
            "客套落款 Yours sincerely, 另起一行署上姓名",
            "落款与称呼写在同一行即可"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 正文结束后先写客套收尾；② 另起一行在下方署名，日期一般在信头或落款上方；③ 第一项漏掉客套收尾，第二项日期位置与署名顺序错位，第四项把称呼与落款合并到一行；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56b04",
          "topic": "书信格式与语气",
          "q": "写给学校宿管老师请求调换宿舍，最恰当的语气是哪一项？",
          "options": [
            "命令对方立刻把房间调换过来",
            "反复抱怨室友吵闹并指责宿管",
            "礼貌陈述困难并请求协助解决",
            "直接索要新房间的备用钥匙"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 求助信应对平级或上级保持礼貌；② 先说明困难，再用 Could you 之类措辞请求协助；③ 第一项命令式不妥，第二项指责情绪过重，第四项跳过协商直接要钥匙越界；④ 选 D。",
          "syllabusId": "en-21"
        }
      ],
      "improve": [
        {
          "id": "en56i01",
          "topic": "书信格式与语气",
          "q": "给图书馆写借书延期申请，开头最得体的一句是哪一项？",
          "options": [
            "I am writing to ask whether I may keep the borrowed book for three more days.",
            "I need the book longer, give it back later.",
            "The book is very useful to me, so I keep it.",
            "Please let me extend my book, thank you thanks."
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 目的句先交代来意，再说明具体请求；② 用 I am writing to 加礼貌情态动词最稳妥；③ 第二项语气生硬且句子零散，第三项只讲理由没提请求，第四项重复感谢且搭配含糊；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56i02",
          "topic": "书信格式与语气",
          "q": "一封英文书信的正确排列顺序是哪一项？",
          "options": [
            "称呼 → 目的句 → 请求与理由 → 礼貌收尾 → 署名",
            "目的句 → 称呼 → 署名 → 收尾 → 正文",
            "收尾 → 称呼 → 正文 → 目的句 → 署名",
            "署名 → 正文 → 称呼 → 目的句 → 收尾"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先看五段顺序：称呼打头，目的句接在其后；② 正文讲请求与理由，再礼貌收尾，最后署名；③ 其余三项把称呼、署名或收尾放到了错误位置；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56i03",
          "topic": "书信格式与语气",
          "q": "哪一句语气过于随便，不宜出现在正式申请信中？",
          "options": [
            "I would be grateful if you could consider my request.",
            "Could you please tell me whether the course starts in September?",
            "Give me the form and I will fill it in right away.",
            "I would appreciate a reply at your earliest convenience."
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 正式申请信用请求式礼貌措辞；② 第三项以祈使句直接索要表格，像命令，与正式语气不符；③ 其余三项分别用 be grateful、could you please、appreciate 保持礼貌；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56i04",
          "topic": "书信格式与语气",
          "q": "给同学写信与给陌生行政人员写信，语气差别主要体现在哪？",
          "options": [
            "两者都要用最正式的公文句式",
            "给同学可省略称呼，给官员用 I am writing to… 并礼貌措辞",
            "给官员可以直接提要求，给同学要客套",
            "两者都不需要礼貌收尾句"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 语气按对象调整：熟人可随意，陌生公务对象要正式礼貌；② 公务信用目的句加礼貌请求，熟人信可省略部分客套；③ 第一项两端都过度正式，第二项关系与礼貌对应错位，第四项漏掉收尾句；④ 选 D。",
          "syllabusId": "en-21"
        }
      ],
      "challenge": [
        {
          "id": "en56c01",
          "topic": "书信格式与语气",
          "q": "信中第①句最恰当的修正方式是哪一项？",
          "passage": "Dear Mr. Carter, ①I am writing you to ask about the lost wallet. ②I was reading in the campus café yesterday afternoon and left a brown wallet on the table. ③Could you help me look for it? ④Thank you, I look forward to hear from you. Tom",
          "passageLabel": "Letter snippet · 节点 56",
          "options": [
            "I am writing to ask about the lost wallet.",
            "I am write asking about lost wallet.",
            "This letter ask about my wallet lost.",
            "Writing you to ask wallet lost."
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 目的句用 I am writing to do 结构；② 不定式符号 to 后接动词原形 ask，宾语 the lost wallet 写全；③ 第二项谓语与分词混用，第三项主谓不一致且语序乱，第四项缺谓语且成分残缺；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56c02",
          "topic": "书信格式与语气",
          "q": "信中第④句的语法与礼貌修正，最恰当的是哪一项？",
          "passage": "Dear Mr. Carter, ①I am writing you to ask about the lost wallet. ②I was reading in the campus café yesterday afternoon and left a brown wallet on the table. ③Could you help me look for it? ④Thank you, I look forward to hear from you. Tom",
          "passageLabel": "Letter snippet · 节点 56",
          "options": [
            "Thank you, and I look forward to hearing from you.",
            "Thank you, wait your reply soon.",
            "Thank you, hope you can find it, thanks thanks.",
            "Thanks a lot, write me back."
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① look forward to 中的 to 是介词，后接动名词 hearing；② 两个分句用 and 连接，礼貌收尾结构完整；③ 第二项动词搭配缺介词，第三项重复感谢且语气啰嗦，第四项口语化祈使收尾；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56c03",
          "topic": "书信格式与语气",
          "q": "这封求助信最缺的格式环节是哪一项？",
          "passage": "Dear Mr. Carter, ①I am writing you to ask about the lost wallet. ②I was reading in the campus café yesterday afternoon and left a brown wallet on the table. ③Could you help me look for it? ④Thank you, I look forward to hear from you. Tom",
          "passageLabel": "Letter snippet · 节点 56",
          "options": [
            "正式公文所需的客套落款与署名规范",
            "称呼前再加一个公文标题",
            "开头补一段较长的背景故事",
            "结尾再次重复钱包颜色"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 按书信五段核对：称呼、目的句、正文、收尾、落款；② 该信收尾处缺 Yours sincerely 一类客套落款，署名也不规范；③ 第二项公文标题不是书信必备，第三项背景故事开头不宜长，第四项重复颜色属于冗余；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en56c04",
          "topic": "书信格式与语气",
          "q": "若这是给学生会办公室的正式求助信，第②句应怎样调整？",
          "passage": "Dear Mr. Carter, ①I am writing you to ask about the lost wallet. ②I was reading in the campus café yesterday afternoon and left a brown wallet on the table. ③Could you help me look for it? ④Thank you, I look forward to hear from you. Tom",
          "passageLabel": "Letter snippet · 节点 56",
          "options": [
            "保持原来的口语化叙述即可",
            "补充时间地点并以礼貌语气说明物品特征",
            "删掉时间，只说自己丢了钱包",
            "直接要求办公室赔偿钱包"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 正式求助信要把丢失时间、地点、物品特征交代清楚；② 措辞礼貌，便于对方核实查找；③ 第一项口语化未调整，第二项删掉时间地点无法定位，第四项直接要求赔偿越界；④ 选 D。",
          "syllabusId": "en-21"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 57,
    "no": "57",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-21",
    "syllabusName": "应用文写作",
    "title": "通知与告示 5W 骨架",
    "sub": "通知 NOTICE 加 5W 配齐骨架",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-21 应用文写作与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>看到通知告示题，先写 NOTICE 标题与日期、发文单位，正文按 Who / What / When / Where / Why 五项配齐，末尾署名单位。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> NOTICE, June 10. A reading club will open to all freshmen in Room 203 on Friday afternoon, to share summer books. Students' Union → 对象、活动、时间、地点、原因齐全。</li><li><b>反例 ❌</b> NOTICE: 有个活动大家都来参加，时间地点以后再说。→ 缺时间地点与主办信息，对象和原因也没写清。</li></ul><h3>判据（做完自问三句）</h3><ol><li>标题、发布日期和发文单位是否写在开头与末尾？</li><li>Who、What、When、Where、Why 五项是否逐一可找？</li><li>句子是否简明直白，不用口语抱怨或个人心情？</li></ol><div class=\"note-box\"><b>常见错因：</b>只写活动名称，漏掉时间地点；把通知写成个人邀请，缺少主办单位；时间地点用模糊词交代，考生无法落实。</div><details><summary>想一想</summary><p>一份讲座通知里，Why 通常一句话说明什么？提示：办这场活动的目的，如帮助新生了解专业。</p></details><h3>下一步</h3><p>接着学第 58 个节点「写作时间账」，把作文这一段在考场里的时间分配算清楚。</p>",
    "tip": "记住这一句：标题日期单位，5W 一项不漏。",
    "mini": {
      "id": "en57m",
      "topic": "通知与告示 5W 骨架",
      "q": "一份英文通知的标题通常写成哪一项？",
      "options": [
        "NOTICE",
        "Dear Students,",
        "Yours,",
        "To Whom It May Concern"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 通知属于告示文体，标题居中写 NOTICE；② 其余三项属于书信称呼或落款；③ 第二项是书信称呼，第三项是书信客套收尾，第四项是书信套话称呼；④ 选 A。",
      "syllabusId": "en-21"
    },
    "levels": {
      "basic": [
        {
          "id": "en57b01",
          "topic": "通知与告示 5W 骨架",
          "q": "通知开头最先应交代清楚的信息是哪一项？",
          "options": [
            "活动名称与基本安排",
            "作者个人的心情",
            "本次课程的分数",
            "对活动场地的抱怨"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 通知正文先写 What，即活动名称；② 再依次补时间、地点、对象与目的；③ 第二项个人心情、第三项课程分数、第四项场地抱怨都不是通知正文要素；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57b02",
          "topic": "通知与告示 5W 骨架",
          "q": "5W 中的 When 指的是哪一项？",
          "options": [
            "活动时间",
            "参与对象",
            "活动地点",
            "举办原因"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① When 对应时间，包括日期与钟点；② 参与对象对应 Who，地点对应 Where，原因对应 Why；③ 其余三项把 5W 要素对应错位；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57b03",
          "topic": "通知与告示 5W 骨架",
          "q": "通知末尾署名通常写的是哪一项？",
          "options": [
            "发文单位名称",
            "学生个人的签名草稿",
            "负责人的昵称",
            "本次报名人数"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 通知末尾署主办或发文单位；② 单位名称写在标题下方日期之外的收尾处；③ 第二项个人签名草稿不是告示署名，第三项昵称不正式，第四项报名人数属于正文信息；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57b04",
          "topic": "通知与告示 5W 骨架",
          "q": "Where 一项最应写清的是哪一项？",
          "options": [
            "具体教室或活动场地",
            "大概方向",
            "附近地标的简称",
            "无需特别说明"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① Where 要落到可找到的具体场地；② 教室号或场馆名称写明确，对象才能到场；③ 第二项方向模糊，第三项简称指代不清，第四项省略地点导致 5W 缺项；④ 选 D。",
          "syllabusId": "en-21"
        }
      ],
      "improve": [
        {
          "id": "en57i01",
          "topic": "通知与告示 5W 骨架",
          "q": "讲座通知正文最简明清楚的一句是哪一项？",
          "options": [
            "The English lecture will be held in Room 301 at 2 p.m. on Friday, open to all students.",
            "There is a lecture about English, you can come if free.",
            "A lecture will be held somewhere, everyone welcome.",
            "English lecture at 2, room unknown, bring notebook."
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 一句话内交代活动、地点、时间与对象；② 地点 Room 301、时间 2 p.m. Friday、对象 all students 均可落实；③ 第二项时间地点含糊，第三项 somewhere 无具体场地，第四项 room unknown 缺地点；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57i02",
          "topic": "通知与告示 5W 骨架",
          "q": "5W 中属于 Why 的是哪一项？",
          "options": [
            "为筹备读书节而举办读书会",
            "图书馆三楼报告厅",
            "本周五下午三点",
            "全体大一新生"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① Why 说明举办目的或缘由；② 第一项为读书节服务，属于活动原因；③ 第二项是 Where 地点，第三项是 When 时间，第四项是 Who 对象；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57i03",
          "topic": "通知与告示 5W 骨架",
          "q": "Who 在通知中最应写清的是哪一项？",
          "options": [
            "哪些人参加或主办单位是谁",
            "发言人的年龄",
            "教室桌椅数量",
            "通知张贴日期"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① Who 指参与对象或发文主办单位；② 通知须写明面向哪些学生、由谁主办；③ 第二项发言人年龄与对象无关，第三项桌椅数量是场地细节，第四项张贴日期属于时间信息；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57i04",
          "topic": "通知与告示 5W 骨架",
          "q": "通知中发布日期的规范位置是哪一项？",
          "options": [
            "标题下方注明发布日期，文末署发文单位",
            "日期写在正文段落中间",
            "用日期代替署名单位",
            "落款之后再加日期即可"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 通知标题下写发布日期，末尾署发文单位；② 日期与署名分别承担时间和发文主体信息；③ 第二项日期插在正文中位置不当，第三项日期不能替代署名，第四项日期压在落款之后次序颠倒；④ 选 D。",
          "syllabusId": "en-21"
        }
      ],
      "challenge": [
        {
          "id": "en57c01",
          "topic": "通知与告示 5W 骨架",
          "q": "这份通知最缺的 5W 信息是哪一项？",
          "passage": "NOTICE A welcome party for the new students will be held on the playground. All freshmen are welcome to take part. Please wear sports shoes. Students' Union",
          "passageLabel": "Notice snippet · 节点 57",
          "options": [
            "具体日期与开始时间",
            "主办单位",
            "参与对象",
            "场地名称"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 逐项核对 5W：对象 all freshmen 已写，场地 playground 已写，主办单位 Students' Union 已署；② 唯独 When 只有活动没有日期钟点；③ 其余三项信息在短文中均可找到；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57c02",
          "topic": "通知与告示 5W 骨架",
          "q": "短文中 on the playground 对应 5W 的哪一项？",
          "passage": "NOTICE A welcome party for the new students will be held on the playground. All freshmen are welcome to take part. Please wear sports shoes. Students' Union",
          "passageLabel": "Notice snippet · 节点 57",
          "options": [
            "Where",
            "When",
            "Who",
            "Why"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 介词短语 on the playground 交代场地；② 场地属于 Where 要素；③ When 找日期钟点，Who 找参与对象，Why 找活动目的，均与该短语不符；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57c03",
          "topic": "通知与告示 5W 骨架",
          "q": "末行 Students' Union 在通知中的作用是哪一项？",
          "passage": "NOTICE A welcome party for the new students will be held on the playground. All freshmen are welcome to take part. Please wear sports shoes. Students' Union",
          "passageLabel": "Notice snippet · 节点 57",
          "options": [
            "署名发文单位",
            "活动标题",
            "参与人员",
            "活动时间"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 通知收尾处写主办单位名称；② Students' Union 位于短文末尾，承担署名发文单位作用；③ 活动标题是 NOTICE，参与人员是 freshmen，活动时间尚未出现；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en57c04",
          "topic": "通知与告示 5W 骨架",
          "q": "若要为这份通知补上 Why，最恰当的一句是哪一项？",
          "passage": "NOTICE A welcome party for the new students will be held on the playground. All freshmen are welcome to take part. Please wear sports shoes. Students' Union",
          "passageLabel": "Notice snippet · 节点 57",
          "options": [
            "The party is held to help freshmen get to know each other.",
            "The party is on the playground.",
            "The party lasts two hours.",
            "Freshmen should arrive on time."
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① Why 用一句话说明办活动的目的；② 第一项说明帮助新生相互认识，属于目的；③ 第二项重复场地，第三项补充时长，第四项提出到场要求，均不是缘由；④ 选 D。",
          "syllabusId": "en-21"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 58,
    "no": "58",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-25",
    "syllabusName": "考试时间分配",
    "title": "写作时间账",
    "sub": "写作四段分段算好时间账",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-25 考试时间分配与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>写作留 25—30 分钟，按审题 3 分钟、提纲 3 分钟、成文 17 分钟、自查 4 分钟分段推进，不在选词上反复纠结。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 先花 3 分钟圈话题与必写要点，3 分钟列三段提纲，17 分钟成篇，最后 4 分钟查时态、单复数与格式 → 每段有固定任务，要点不漏。</li><li><b>反例 ❌</b> 提笔就写，一句一回头改用词，写完直接交卷，没有自查时间 → 开头仓促，要点可能遗漏，语法错漏没机会改。</li></ul><h3>判据（做完自问三句）</h3><ol><li>是否先审题列提纲，再动笔成文，顺序没有颠倒？</li><li>成文时间是否整块使用，没有被反复打磨单句挤占？</li><li>是否留出 4 分钟专门自查要点、时态、单复数与格式？</li></ol><div class=\"note-box\"><b>常见错因：</b>把时间全花在成文上，自查环节被挤掉；审题过快漏掉题目列出的要点；提纲阶段追求写完整句子，拖慢成篇。</div><details><summary>想一想</summary><p>如果考试剩余时间偏紧，22 分钟的写作窗口该怎么按比例压缩？提示：四段任务同步缩短，自查仍要留 3—4 分钟。</p></details><h3>下一步</h3><p>接着学第 59 个节点「整卷时间分配与取舍」，把写作时间账放进 120 分钟整卷里安排。</p>",
    "tip": "记住这一句：审题提纲成文自查，四段各有计时。",
    "mini": {
      "id": "en58m",
      "topic": "写作时间账",
      "q": "学位英语短文写作在考场中建议留多长时间？",
      "options": [
        "25—30 分钟",
        "5 分钟",
        "60 分钟",
        "10 分钟"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 写作需要整块时间完成审题、提纲、成文与自查；② 25—30 分钟既能成篇，又留得出改错余量；③ 第二项和第四项时间太短无法成篇，第三项过长会挤占客观题；④ 选 A。",
      "syllabusId": "en-25"
    },
    "levels": {
      "basic": [
        {
          "id": "en58b01",
          "topic": "写作时间账",
          "q": "审题环节大约占用几分钟？",
          "options": [
            "3 分钟",
            "10 分钟",
            "1 分钟",
            "15 分钟"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 审题任务是圈话题、文体对象与必写要点；② 3 分钟足够完成三圈，不拖延；③ 第二项和第四项占用过多时间，第三分钟太短看不全要点；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58b02",
          "topic": "写作时间账",
          "q": "提纲阶段主要完成的是哪一项？",
          "options": [
            "列三段式框架与分论点",
            "逐句打磨用词",
            "检查拼写与单复数",
            "涂写答题卡"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 提纲阶段只搭骨架：开头立场、主体分论点、结尾重申；② 框架固定后再成文；③ 第二项打磨用词属于成文环节，第三项自查属于收尾阶段，第四项涂卡是整卷操作；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58b03",
          "topic": "写作时间账",
          "q": "成文阶段大约占用多少分钟？",
          "options": [
            "17 分钟",
            "3 分钟",
            "30 分钟",
            "5 分钟"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 成文按提纲把三段写成完整篇章；② 约 17 分钟与审题、提纲、自查共同组成 25—30 分钟窗口；③ 第二项和第四项过短无法成篇，第三项吞掉了自查时间；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58b04",
          "topic": "写作时间账",
          "q": "自查的 4 分钟重点检查哪一项？",
          "options": [
            "时态、单复数、格式与要点遗漏",
            "把每句改成最复杂的句式",
            "补充一段背景故事",
            "调换题目顺序"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 自查对照题目要点与语法清单逐项核对；② 时态、单复数、称呼落款格式是固定检查项；③ 第二项追求复杂句式属于成文打磨，第三项背景故事会挤占篇幅，第四项题目顺序不能调换；④ 选 D。",
          "syllabusId": "en-25"
        }
      ],
      "improve": [
        {
          "id": "en58i01",
          "topic": "写作时间账",
          "q": "哪一组写作时间安排最合理？",
          "options": [
            "审题 3′、提纲 3′、成文 17′、自查 4′",
            "审题 10′、提纲 1′、成文 5′、自查 0′",
            "成文 25′，其余环节全部跳过",
            "提纲 15′、成文 5′、自查 5′"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 四段任务都要有时间，审题提纲打头；② 成文占比最大，自查保留 4 分钟；③ 第二项审题过久且无自查，第三项跳过提纲与自查，第四项提纲过长挤压成文；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58i02",
          "topic": "写作时间账",
          "q": "动笔后发现提纲漏了一个要点，最妥当的做法是哪一项？",
          "options": [
            "回到提纲补回要点再继续写",
            "整篇推翻重写",
            "忽略该要点直接结尾",
            "写到一半临场加一大段"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 发现缺项先回到提纲补齐框架；② 再按补充后的提纲继续成文，避免整段返工；③ 第二项整篇推翻代价过大，第三项漏掉要点失分，第四项临场加段容易跑题；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58i03",
          "topic": "写作时间账",
          "q": "成文阶段最容易被挤占的环节是哪一项？",
          "options": [
            "选词造句反复犹豫",
            "审题",
            "自查",
            "列提纲"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 成文时在个别词上反复斟酌最耗时；② 犹豫会吃掉自查余量，导致最后没时间改错；③ 审题与提纲在成文之前，不属于成文阶段挤占对象；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58i04",
          "topic": "写作时间账",
          "q": "自查阶段不应该做的事是哪一项？",
          "options": [
            "大段重写主体观点",
            "核对时态与单复数",
            "检查称呼落款格式",
            "补漏掉的要点句"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 自查只做局部核对与小补；② 大段重写观点耗时且打乱已成篇章；③ 第二项时态单复数、第三项格式、第四项补要点都属于自查范围内动作；④ 选 D。",
          "syllabusId": "en-25"
        }
      ],
      "challenge": [
        {
          "id": "en58c01",
          "topic": "写作时间账",
          "q": "距收卷还有 22 分钟开始写作，时间分配最合理的是哪一项？",
          "options": [
            "审题 2′、提纲 2′、成文 14′、自查 4′",
            "审题 8′，其余 14′ 全部成文",
            "直接成文 22′，不再自查",
            "提纲 10′、成文 10′、自查 2′"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 时间偏紧时四段按比例同步压缩；② 成文仍是主体，自查仍保留约 4 分钟；③ 第二项审题过久、第三项无自查、第四项提纲过长且自查不足；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58c02",
          "topic": "写作时间账",
          "q": "成文写到中途卡住，最该先做的是哪一项？",
          "options": [
            "按提纲换一个简单表达继续写",
            "停笔重读题干",
            "反复删改上一句",
            "直接留白跳过"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 卡住时先保篇章连贯，换简单表达沿提纲继续；② 表达不确定就先用基础词，留到自查再润色；③ 第二项重读题干拖慢节奏，第三项反复删改挤占成文，第四项留白直接丢分；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58c03",
          "topic": "写作时间账",
          "q": "自查 4 分钟里，第一件通常先做的事是哪一项？",
          "options": [
            "核对题目列出的要点是否都写到",
            "给作文加华丽结尾",
            "换掉更难的词汇",
            "检查卷面字迹"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 自查先核对任务要点，缺项比用词更致命；② 要点齐全后再看语法与格式；③ 第二项加结尾属于成文动作，第三项换难词容易出错，第四项字迹不是时间账首要项；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en58c04",
          "topic": "写作时间账",
          "q": "安排写作时间账的主要目的是哪一项？",
          "options": [
            "保证要点齐全并留出改错余量",
            "把作文写得越长越好",
            "先写完就不用再检查",
            "留出时间完成主观题"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 分段计时让每步任务落实，要点不漏；② 末尾预留自查，把语法格式错漏拦住；③ 第二项篇幅长短不是目标，第三项放弃自查与时间账相悖，第四项主观题不属于写作窗口；④ 选 D。",
          "syllabusId": "en-25"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 59,
    "no": "59",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-25",
    "syllabusName": "考试时间分配",
    "title": "整卷时间分配与取舍",
    "sub": "先易后难，写作留足整块时间",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-25 考试时间分配与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>120 分钟整卷先易后难：各客观部分设时间上限，卡住的题标记跳过，写作固定留足 25—30 分钟整块窗口。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 词汇语法、完形、阅读依次限时推进，某题超时先标记，回头再核对；最后整块时间写作文并自查 → 稳拿会做的题，不被难题拖垮。</li><li><b>反例 ❌</b> 盯着一篇最难的阅读死磕半小时，写作只剩几分钟赶写 → 前面会做的题来不及做，作文也没留自查余量。</li></ul><h3>判据（做完自问三句）</h3><ol><li>每个客观部分是否有明确时间上限，超时即标记跳过？</li><li>写作是否固定整块窗口，没被前面的题挤占？</li><li>遇到卡点是先绕开还是回头处理，而不是在原地纠缠？</li></ol><div class=\"note-box\"><b>常见错因：</b>按题号顺序死磕难题；先把阅读做完再想起写作，作文仓促；把缓冲时间浪费在反复改动已答的小题上。</div><details><summary>想一想</summary><p>离交卷还有 20 分钟而作文未动笔，最优先做什么？提示：先保证三段式成篇，再留几分钟自查。</p></details><h3>下一步</h3><p>接着学第 60 个节点「交卷前检查清单」，列出交卷前最后几分钟逐项核对的项目。</p>",
    "tip": "记住这一句：先易后难，卡住标记，写作留整块。",
    "mini": {
      "id": "en59m",
      "topic": "整卷时间分配与取舍",
      "q": "120 分钟整卷答题的基本策略是哪一项？",
      "options": [
        "先易后难，卡住标记跳过",
        "按题号死磕难题",
        "先写作文再做客观题",
        "最后把空题留着"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 整卷先拿稳会做的题，难题标记后回攻；② 写作另留整块窗口，不在开头仓促动笔；③ 第二项死磕难题会拖垮整卷，第三项打乱客观题节奏，第四项留白直接丢分；④ 选 A。",
      "syllabusId": "en-25"
    },
    "levels": {
      "basic": [
        {
          "id": "en59b01",
          "topic": "整卷时间分配与取舍",
          "q": "写作在整卷中应留足多长时间？",
          "options": [
            "25—30 分钟",
            "5 分钟",
            "1 小时",
            "不专门留时间"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 写作需要审题、提纲、成文、自查四步；② 25—30 分钟整块窗口固定预留，不被客观题挤占；③ 第二项和第四项时间不足，第三项过长影响客观题；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59b02",
          "topic": "整卷时间分配与取舍",
          "q": "客观题某一题卡住超过时限，应怎样处理？",
          "options": [
            "标记后先跳过",
            "立刻放弃整场",
            "翻到最后一题",
            "反复猜同一选项"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 单题超时先做标记，保证后续板块按时推进；② 剩余时间再回头核对标记题；③ 第二项放弃整场过激，第三项跳题打乱节奏，第四项乱猜没有依据；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59b03",
          "topic": "整卷时间分配与取舍",
          "q": "给各客观部分设时间上限的主要目的是哪一项？",
          "options": [
            "避免被单题拖垮整卷",
            "比谁做得更快",
            "跳过不会的题不交",
            "先保证随意涂卡"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 上限把单题消耗锁在范围内；② 超时即跳，保证整卷进度可控；③ 第二项比拼速度不是目的，第三项跳过不交与考试要求不符，第四项随意涂卡没有取舍依据；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59b04",
          "topic": "整卷时间分配与取舍",
          "q": "整卷推荐的答题顺序是哪一项？",
          "options": [
            "熟题先行，写作固定留足",
            "从最后一题倒着做",
            "先集中攻克最难阅读",
            "先把作文写到最后一句"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 先做有把握的熟题稳住分数；② 写作按固定窗口安排，不在开头或最后仓促赶；③ 第二项倒序容易漏题，第三项先攻最难阅读挤占时间，第四项作文压到最后来不及自查；④ 选 D。",
          "syllabusId": "en-25"
        }
      ],
      "improve": [
        {
          "id": "en59i01",
          "topic": "整卷时间分配与取舍",
          "q": "一篇阅读做了 15 分钟仍没把握，最妥当的做法是哪一项？",
          "options": [
            "标记该题，先做下一部分，回头再核对",
            "继续死磕直到全部猜出",
            "整段阅读全部跳过不看",
            "把选项随便涂满"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 阅读超时先标记，保住后续部分进度；② 缓冲时间再回来看标记题；③ 第二项死磕挤占其他板块，第三项整段放弃损失过大，第四项乱涂没有依据；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59i02",
          "topic": "整卷时间分配与取舍",
          "q": "距考试结束还有 20 分钟，写作尚未动笔，优先做什么？",
          "options": [
            "立刻按三段式快速成文并留 3 分钟自查",
            "先把剩余阅读全做完再说",
            "继续检查前面客观题",
            "等监考提醒再写"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 时间紧张时写作优先成篇；② 三段式快速搭起来，末尾留几分钟自查；③ 第二项继续做阅读会挤掉作文，第三项反复检查前面小题收益低，第四项等待提醒会错过窗口；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59i03",
          "topic": "整卷时间分配与取舍",
          "q": "写作排在整卷最后的固定窗口，原因是哪一项？",
          "options": [
            "写作需要整块时间且不能被打断",
            "写作最简单可放最后",
            "写作分值最低",
            "先做完阅读作文自然变短"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 写作要连续审题、提纲、成文、自查，适合整块安排；② 固定窗口避免被客观题切碎；③ 第二项写作难度不低，第三项分值并非最低，第四项作文篇幅不会因阅读做完而变短；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59i04",
          "topic": "整卷时间分配与取舍",
          "q": "客观题取舍时，可以先跳过的是哪一类题？",
          "options": [
            "耗时过长、定位困难的题",
            "一眼能判的语法题",
            "词汇搭配熟题",
            "阅读理解细节题"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 先跳过时间成本高、一时找不到依据的题；② 把会做的熟题先拿稳，再回攻卡点；③ 第二项、第三项属于可快速得分的熟题，第四项细节题有定位线索，不宜先跳；④ 选 D。",
          "syllabusId": "en-25"
        }
      ],
      "challenge": [
        {
          "id": "en59c01",
          "topic": "整卷时间分配与取舍",
          "q": "按该时间表，写作 30 分钟在整卷中的位置应是哪一项？",
          "passage": "Tom has 120 minutes for the paper: vocabulary and grammar 25 min, cloze 20 min, reading 35 min, translation 15 min, writing 30 min, plus 5 min buffer.",
          "passageLabel": "Test timetable · 节点 59",
          "options": [
            "固定整块窗口，不被客观题挤占",
            "插在词汇题中间",
            "做完阅读立刻写，不留自查",
            "最后 5 分钟赶写"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 时间表中 writing 单独列 30 min；② 整块连续使用，供审题、提纲、成文、自查；③ 第二项插在词汇中间会被切碎，第三项不留自查，第四项压到最后几分钟无法成篇；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59c02",
          "topic": "整卷时间分配与取舍",
          "q": "词汇语法部分用了 30 分钟仍未完，应怎样处理？",
          "passage": "Tom has 120 minutes for the paper: vocabulary and grammar 25 min, cloze 20 min, reading 35 min, translation 15 min, writing 30 min, plus 5 min buffer.",
          "passageLabel": "Test timetable · 节点 59",
          "options": [
            "标记尾题，先保后续板块",
            "继续做到词汇部分全清",
            "跳过整场阅读",
            "先写作文"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 部分超时先标记剩余题，保后续板块时限；② 用 5 分钟缓冲再回补；③ 第二项继续死磕会拖垮整卷，第三项跳过阅读损失过大，第四项打乱写作固定窗口；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59c03",
          "topic": "整卷时间分配与取舍",
          "q": "时间表里的 5 分钟缓冲最适合用于哪一项？",
          "passage": "Tom has 120 minutes for the paper: vocabulary and grammar 25 min, cloze 20 min, reading 35 min, translation 15 min, writing 30 min, plus 5 min buffer.",
          "passageLabel": "Test timetable · 节点 59",
          "options": [
            "回填卡住的标记题与涂卡核对",
            "重写作文主体",
            "检查是否漏页",
            "反复修改一道选择题"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 缓冲用于回收标记卡点与整卷核对；② 把超时跳过的题补回，同时核对涂卡；③ 第二项重写主体耗时过长，第四项反复改动一道小题收益低；检查漏页属于最后清单动作，不是缓冲主用途；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en59c04",
          "topic": "整卷时间分配与取舍",
          "q": "整卷先易后难的主要好处是哪一项？",
          "passage": "Tom has 120 minutes for the paper: vocabulary and grammar 25 min, cloze 20 min, reading 35 min, translation 15 min, writing 30 min, plus 5 min buffer.",
          "passageLabel": "Test timetable · 节点 59",
          "options": [
            "先拿稳可得分，再回攻难题，避免难题耗光时间",
            "保证每道题都猜同一个答案",
            "让写作放到最前面",
            "跳过所有阅读"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 熟题先做稳住基础分；② 难题留到缓冲时间再回攻，避免一开始耗光时限；③ 第二项统一乱猜无依据，第三项写作应固定在整块窗口，第四项跳过阅读与取舍原则不符；④ 选 D。",
          "syllabusId": "en-25"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  },
  {
    "id": 60,
    "no": "60",
    "moduleId": 7,
    "moduleNo": "07",
    "moduleTitle": "短文写作与考场策略",
    "syllabusId": "en-25",
    "syllabusName": "考试时间分配",
    "title": "交卷前检查清单",
    "sub": "交卷前逐项核对涂卡与作文",
    "minutes": "4 分钟",
    "source": "依据学位英语考纲 en-25 考试时间分配与公开学习方法整理；例句与题目全部自编（自编，非官方真题）",
    "content": "<h3>一句话方法</h3><p>交卷前按清单逐项核：涂卡题号与选项对应、写作三查（时态、单复数、格式）、不留白，可疑题先排除再选。</p><h3>正例 vs 反例</h3><ul><li><b>正例 ✅</b> 先核对答题卡题号是否错位，再读作文查时态、单复数和书信通知格式，最后把空白题按排除法补上 → 错漏在交卷前拦住。</li><li><b>反例 ❌</b> 做完就停笔，不核对涂卡，作文落款缺失也没发现，两道选择题留空 → 可能出现错位涂卡，格式失分，空白题白白丢分。</li></ul><h3>判据（做完自问三句）</h3><ol><li>答题卡题号与选项位置是否一一对应，有无错位或漏涂？</li><li>作文时态、单复数、称呼落款等格式是否逐项查过？</li><li>是否还有空白题，可疑题是否先排除明显错项再选？</li></ol><div class=\"note-box\"><b>常见错因：</b>只检查作文不核对涂卡；三查只看用词，漏掉时态和主谓一致；空白题直接放弃，作文缺要点也不补。</div><details><summary>想一想</summary><p>书信作文忘了写日期或署名，归到三查里的哪一项？提示：格式检查，不属于时态或单复数。</p></details><h3>下一步</h3><p>进入整卷限时模考 / 复盘：把本节点清单用到真实限时套卷里，考完按错漏项复盘。</p>",
    "tip": "记住这一句：涂卡对题号，作文查时态单复数格式。",
    "mini": {
      "id": "en60m",
      "topic": "交卷前检查清单",
      "q": "交卷前涂卡首先要核对的是哪一项？",
      "options": [
        "题号与涂卡位置对应",
        "选项是否最长",
        "字迹是否漂亮",
        "题目难度"
      ],
      "answer": 0,
      "source": "本节点·读后小练（自编，非官方真题）",
      "explain": "① 涂卡先看题号与选项格是否对齐；② 防止错位连环涂错，再处理其他问题；③ 第二项看选项长短没有依据，第三项字迹不影响答案判分，第四项难度不属于交卷核对项；④ 选 A。",
      "syllabusId": "en-25"
    },
    "levels": {
      "basic": [
        {
          "id": "en60b01",
          "topic": "交卷前检查清单",
          "q": "写作三查不包括哪一项？",
          "options": [
            "查听力",
            "查时态",
            "查单复数",
            "查格式"
          ],
          "answer": 0,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 写作三查固定为时态、单复数、格式；② 逐项在作文内核对谓语动词、主谓一致与称呼落款；③ 第二项、第三项、第四项都在三查范围内，听力不属于写作检查；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60b02",
          "topic": "交卷前检查清单",
          "q": "发现一道客观题完全没答，应怎样处理？",
          "options": [
            "先据题干排除再选，不留空白",
            "空着等收卷",
            "随便换一题",
            "撕掉答题卡"
          ],
          "answer": 1,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 空白题先读题干排除明显错项；② 在剩余选项里选一个，避免完全丢分；③ 第二项留白直接放弃得分，第三项换题不能解决本题，第四项撕卡属于违规行为；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60b03",
          "topic": "交卷前检查清单",
          "q": "写作格式检查重点看哪一项？",
          "options": [
            "称呼、目的句、收尾与落款",
            "每句单词长度",
            "例子数量",
            "标题是否改写"
          ],
          "answer": 2,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 格式核对应用文的框架环节；② 书信称呼、目的句、礼貌收尾与落款逐项在位；③ 第二项单词长度与格式无关，第三项例子数量属于内容安排，第四项标题改写不是格式项；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60b04",
          "topic": "交卷前检查清单",
          "q": "自查时态时主要核对哪一项？",
          "options": [
            "谓语动词与时间状语一致",
            "名词字母大小写",
            "段落首行缩进",
            "标点是否都是逗号"
          ],
          "answer": 3,
          "source": "本节点·基础小练（自编，非官方真题）",
          "explain": "① 时态核对谓语形式与时间线索匹配；② 现在、过去、将来与时间状语逐一对应；③ 第二项大小写、第三项缩进属于书写格式，第四项标点种类不是时态核对；④ 选 D。",
          "syllabusId": "en-25"
        }
      ],
      "improve": [
        {
          "id": "en60i01",
          "topic": "交卷前检查清单",
          "q": "交卷前最后 5 分钟，最优先做什么？",
          "options": [
            "核对涂卡题号与漏填项",
            "把作文重写一遍",
            "改前几题的选项",
            "检查草稿纸"
          ],
          "answer": 0,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 最后几分钟先保涂卡无误；② 核对题号对应与漏填题，再看作文格式；③ 第二项重写作文耗时过长，第三项反复改前面小题收益低，第四项草稿纸不是答卷核对项；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60i02",
          "topic": "交卷前检查清单",
          "q": "作文里第三人称单数漏了 -s，属于三查中的哪一项？",
          "options": [
            "单复数与主谓一致",
            "时态",
            "格式",
            "字数"
          ],
          "answer": 1,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 第三人称单数谓语漏 -s 是主谓一致问题；② 归入单复数与一致检查项；③ 第二项时态看动词时间形式，第三项格式看称呼落款，第四项字数不在三查内；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60i03",
          "topic": "交卷前检查清单",
          "q": "书信作文缺了落款，应归入哪一项检查？",
          "options": [
            "格式检查",
            "时态检查",
            "单复数检查",
            "词汇检查"
          ],
          "answer": 2,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 落款属于应用文框架环节；② 缺落款归入格式检查，与语法一致无关；③ 第二项时态看谓语，第三项单复数看主谓，第四项词汇看用词选择，均不对应；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60i04",
          "topic": "交卷前检查清单",
          "q": "不留白的稳妥做法是哪一项？",
          "options": [
            "拿不准的题先排除明显错项再选，作文要点补全",
            "全部涂同一选项",
            "空白题保留到最后",
            "作文只写提纲"
          ],
          "answer": 3,
          "source": "本节点·提升小练（自编，非官方真题）",
          "explain": "① 可疑题先排除明显错项，在剩余项中选填；② 作文要点逐项补齐，不在框架处留白；③ 第二项统一涂同一选项没有依据，第三项保留空白直接失分，第四项只写提纲不成篇；④ 选 D。",
          "syllabusId": "en-25"
        }
      ],
      "challenge": [
        {
          "id": "en60c01",
          "topic": "交卷前检查清单",
          "q": "第一轮核对对应清单中的哪一项？",
          "passage": "Before handing in, Lily goes through three rounds: she checks the answer sheet against question numbers, reads the essay for tense and subject-verb agreement, and confirms the salutation, closing and signature are in place.",
          "passageLabel": "Checklist snippet · 节点 60",
          "options": [
            "涂卡核对题号",
            "写作时态",
            "单复数",
            "格式落款"
          ],
          "answer": 0,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 第一轮 checks the answer sheet against question numbers；② 核对答题卡与题号对应，属于涂卡核对；③ 第二项时态、第三项单复数、第四项落款都在第二、第三轮核对范围内；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60c02",
          "topic": "交卷前检查清单",
          "q": "第二轮读作文检查时态与主谓一致，属于哪一项？",
          "passage": "Before handing in, Lily goes through three rounds: she checks the answer sheet against question numbers, reads the essay for tense and subject-verb agreement, and confirms the salutation, closing and signature are in place.",
          "passageLabel": "Checklist snippet · 节点 60",
          "options": [
            "写作三查之时态与单复数",
            "涂卡核对",
            "通知 5W",
            "时间账"
          ],
          "answer": 1,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 第二轮 reads the essay for tense and agreement；② 时态与主谓一致归入写作三查；③ 第二项涂卡是第一轮，第三项 5W 是通知骨架，第四项时间账是分段计时安排，均不对应；④ 选 B。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60c03",
          "topic": "交卷前检查清单",
          "q": "第三轮确认称呼、收尾与签名，属于哪一项检查？",
          "passage": "Before handing in, Lily goes through three rounds: she checks the answer sheet against question numbers, reads the essay for tense and subject-verb agreement, and confirms the salutation, closing and signature are in place.",
          "passageLabel": "Checklist snippet · 节点 60",
          "options": [
            "格式检查",
            "听力检查",
            "阅读定位",
            "搭配检查"
          ],
          "answer": 2,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① salutation、closing、signature 都是书信框架环节；② 缺项属于格式检查问题；③ 第二项听力与写作无关，第三项阅读定位是答题动作，第四项搭配检查属于词汇语法核对；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en60c04",
          "topic": "交卷前检查清单",
          "q": "若此时发现两道选择题未填，最妥当的做法是哪一项？",
          "passage": "Before handing in, Lily goes through three rounds: she checks the answer sheet against question numbers, reads the essay for tense and subject-verb agreement, and confirms the salutation, closing and signature are in place.",
          "passageLabel": "Checklist snippet · 节点 60",
          "options": [
            "先排除明显错项后选填，不留空白",
            "留空等待收卷",
            "两题都涂同一已选答案",
            "擦掉已答选项"
          ],
          "answer": 3,
          "source": "本节点·挑战小练（自编，非官方真题）",
          "explain": "① 未填题先读题干排除明显错项；② 在剩余选项中选填，保证不留白；③ 第二项留空直接丢分，第三项统一涂同一答案无依据，第四项擦掉已答选项会打乱涂卡；④ 选 D。",
          "syllabusId": "en-25"
        }
      ]
    },
    "preview": "basic",
    "gatePrev": true
  }
];

export const EN_NODES: EnglishNode[] = RAW_NODES;
/** 兼容别名：EN_MODULES 与 EN_NODES 指向同一 60 个单点节点数组 */
export const EN_MODULES: EnglishNode[] = EN_NODES;

export const EN_ALL_QUESTIONS: Record<string, Question> = {};
for (const node of EN_NODES) {
  for (const tier of ['basic', 'improve', 'challenge'] as const) {
    for (const q of node.levels[tier]) EN_ALL_QUESTIONS[q.id] = q;
  }
  EN_ALL_QUESTIONS[node.mini.id] = node.mini;
}

export const EN_NODE_COUNT = EN_NODES.length;
export const EN_TIER_QUESTION_COUNT = EN_NODES.reduce((n, m) => n + m.levels.basic.length + m.levels.improve.length + m.levels.challenge.length, 0);
