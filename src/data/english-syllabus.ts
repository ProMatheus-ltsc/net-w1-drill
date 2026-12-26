/**
 * 学位英语考纲考点（来源：skills/edu-cs-degree/references/knowledge-base/english.json 的 28 个考点 en-02…en-29）。
 * 按最近发展区（ZPD）并入 7 个知识点模块（moduleId 1—7）：
 * 01 词汇辨析与词组搭配 → 02 语法基石：时态、语态与非谓语 → 03 从句与特殊句式 → 04 完形填空：语境与搭配
 * → 05 阅读理解：定位、主旨、推断与词义 → 06 翻译：英译汉与汉译英 → 07 短文写作与考场策略。
 * 只作为知识点页「本模块考纲知识点」与题库回归测试的引用数据，不单独设页面。
 */

export type EnglishSyllabusPoint = {
  id: string;
  name: string;
  chapter: string;
  priority: 'P0' | 'P1';
  moduleId: number;
  card: string;
};

export const ENGLISH_SYLLABUS: EnglishSyllabusPoint[] = [
  { id: 'en-06', name: '词汇辨析', chapter: '第一部分', priority: 'P0', moduleId: 1, card: '<b>词汇辨析：先判词性再比搭配</b>：选项释义接近时，按义项、搭配对象、情感色彩、程度轻重、语域五个维度逐项对比；代入整句复读，搭配对象或程度任一冲突即排除。例：The plan proved effective. 与 He is efficient at data entry. 一个看结果、一个看效率。' },
  { id: 'en-07', name: '词组搭配', chapter: '第一部分', priority: 'P0', moduleId: 1, card: '<b>词组搭配按词块整体记</b>：把节点词与伙伴词（介词、宾语）记成一张卡，如 keen on、entitled to、consult the tutor、take notes；做题时先调取卡片核对介词与宾语，再看短语动词小品词方向（off 脱离、apart 拆开）。' },
  { id: 'en-23', name: '词汇 4400 领会', chapter: '词汇表', priority: 'P0', moduleId: 1, card: '<b>4400 领会词：见到能认即可</b>：词义题回到原句语境，先看句子给出的线索（时间、对象、情绪），再匹配核心义；遇到长词先拆前缀词根后缀，警惕 in- 类反例词；不靠孤立词表硬背，靠阅读和题面复现滚动巩固。' },
  { id: 'en-24', name: '词汇 2000 运用', chapter: '词汇表', priority: 'P0', moduleId: 1, card: '<b>2000 运用词：选得准、用得出</b>：选词前先判空格所需词性与时态形式，剔除词性不符项；再核对动宾、形容词加介词等搭配是否完整，只选自己能拼对、搭配合乎习惯的词。' },
  { id: 'en-08', name: '时态', chapter: '第一部分', priority: 'P0', moduleId: 2, card: '<b>时态选择</b>：先圈时间标志词定基准时间（现在/过去/将来），再看动作状态（习惯/进行/完成/将完成）匹配结构；明确过去时间点用一般过去时，结果延续到现在用现在完成时，参照点在过去用过去完成时。例：He has served here for five years.' },
  { id: 'en-09', name: '语态', chapter: '第一部分', priority: 'P0', moduleId: 2, card: '<b>被动语态</b>：先问主语是发出者还是承受者；承受者用被动，结构为 be（按时态变形）+ 过去分词，时态由 be 承载；be 与过去分词缺一不可，happen/arrive/occur 等不及物动词无被动。例：The report will be finished tonight.' },
  { id: 'en-10', name: '非谓语动词', chapter: '第一部分', priority: 'P0', moduleId: 2, card: '<b>非谓语动词</b>：句中已有谓语且无并列连词时，空格动词转非谓语；先找逻辑主语判施受（主动 doing/to do，被动 done/being done/to be done），再按同时/完成/将来定形式；句首分词的逻辑主语必须等于主句主语。例：Encouraged by the tutor, she joined the contest.' },
  { id: 'en-22', name: '常见语法错误', chapter: '第一部分', priority: 'P1', moduleId: 2, card: '<b>常见语法错误改错</b>：按「主谓一致 → 时态一致 → 被动完整 → 情态后原形 → 动词搭配 → 非谓语一致」逐条扫；because/so、although/but 不连用，简单句只留一个谓语，情态动词后接原形。例：She decided to apply for the scholarship.' },
  { id: 'en-11', name: '定语从句', chapter: '第一部分', priority: 'P0', moduleId: 3, card: '<b>定语从句：还原—补缺—看成分</b>：先找关系词前最近的先行词，把它放回从句内部；从句缺主语或宾语用关系代词 who/which/that，缺“谁的”用 whose，主谓宾完整、先行词作状语用 when/where/why；介词后只能用 which/whom，非限制性从句不用 that。' },
  { id: 'en-12', name: '名词性从句', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>名词性从句：四看定位</b>：一看位置定主语/宾语/表语/同位语从句；二看从句成分，缺主/宾/表用 what/who 等连接代词，缺状语用连接副词；三看词义，陈述事实用 that，“是否”用 whether；四看语序，从句一律陈述语序；介词后、句首、与 or not 连用只用 whether。' },
  { id: 'en-13', name: '状语从句', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>状语从句：拆主从—判逻辑—选连词—查时态</b>：先找出两个谓语拆开主从句，译成中文判断时间、条件、原因、让步、目的、结果等逻辑，再按逻辑匹配连词；时间、条件从句主将从现；although 不与 but 同现，because 不与 so 同现，unless 等于 if not。' },
  { id: 'en-14', name: '虚拟语气', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>虚拟语气：定时—套式—查含蓄</b>：先判断与现在、过去还是将来事实相反；现在从句 did/were、主句 would do；过去从句 had done、主句 would have done；将来从句 did/were to/should do、主句 would do；without/but for/otherwise 为含蓄条件；suggest/order/demand/insist 后从句用 (should) 动词原形。' },
  { id: 'en-15', name: '倒装与强调', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>倒装与强调：触发排查＋去框架还原</b>：句首否定词、only+状语、so/such…that、so/neither/nor 触发部分倒装，把助动词/情态动词/be 提至主语前；only 修饰主语不倒装。强调句用 It is/was…that/who，去掉框架后剩余部分必须还原成完整句；强调时间/地点状语后仍用 that，不用 when/where。' },
  { id: 'en-16', name: '主谓一致', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>主谓一致：划插入—定原则—看齐</b>：先划掉 with/as well as/together with/but/except 等插入短语，找出真正主语；就远谓语随前面主语，就近（or/either…or/neither…nor/not only…but also/there be）随紧邻主语；动名词、不定式、从句作主语用单数；a number of 接复数谓语，the number of 接单数谓语。' },
  { id: 'en-26', name: '完形填空语境理解', chapter: '第三部分', priority: 'P1', moduleId: 4, card: '<b>完形语境理解：</b>先读首句定主题与褒贬基调；圈出 but / however / because / so / then 等连接词，判定转折、因果、时序或并列；由近及远检索原词、同义、反义、上下义复现；选项须与话题、方向和线索一致，方向相反的优先排除。' },
  { id: 'en-27', name: '完形填空词汇与搭配', chapter: '第三部分', priority: 'P1', moduleId: 4, card: '<b>完形词汇与搭配：</b>先判空格词性与句子成分，再核对动词、名词、形容词与介词、副词的固定搭配及短语动词框架；搭配成立后再代入语义；近义选项按搭配对象和介词差异排除，框架不成立的一律不选。' },
  { id: 'en-02', name: '阅读理解主旨题', chapter: '第二部分', priority: 'P0', moduleId: 5, card: '<b>主旨题：</b>看到 main idea、mainly about、best title 先略读首段、末段和各段首句，给每段一句话笔记，圈反复出现的高频核心词；选项能覆盖全篇主干才保留，只讲某段细节（以偏概全）或大到超出文章范围（过度宽泛）都排除。' },
  { id: 'en-03', name: '阅读理解细节题', chapter: '第二部分', priority: 'P0', moduleId: 5, card: '<b>细节题：</b>先扫题干不读选项，圈专名、数字、年份、大写词等稳定定位词，按题文同序回原文定位；把精读限定在定位句前后一两句的三行窗口，概括“主角+动作+条件”，比对同义替换与 some/most、often/always 等范围程度词，对象、范围、因果与依据一致才选。' },
  { id: 'en-04', name: '阅读理解推断题', chapter: '第二部分', priority: 'P0', moduleId: 5, card: '<b>推断与态度题：</b>先在原文找到证据句，圈出事实、观点与倾向，只做一步合乎逻辑的延伸，排除需要额外假设、跨多步和与原文相反的选项；态度题看 but/however 之后的褒贬形容词、副词，区分作者立场与文中他人观点，有明确褒贬时不选 indifferent、neutral。' },
  { id: 'en-05', name: '阅读速度与长难句', chapter: '第二部分', priority: 'P1', moduleId: 5, card: '<b>词义猜测与长难句：</b>猜词先看词性与前后搭配，再借解释、对比、因果线索判断，把候选词代回原句验证通顺与褒贬；长难句先圈谓语动词，找主语和宾语主干，把插入语、定语从句、状语从句、分词短语当修饰成分剥离，主干清楚后再回看细节，遇生词不停下逐字翻译。' },
  { id: 'en-17', name: '英译汉词义选择', chapter: '第五部分', priority: 'P0', moduleId: 6, card: '<b>英译汉词义选择</b>：先定词性 → 看前后搭配（动宾/介词短语/复合名词）→ 结合话题与感情色彩选词或引申 → 回读检查搭配是否成立、逻辑是否一致。例：make a good impression 译“留下好印象”，不译“制造”。' },
  { id: 'en-18', name: '英译汉句法转换', chapter: '第五部分', priority: 'P0', moduleId: 6, card: '<b>英译汉句法转换</b>：通读后按连词、关系词、介词、分词切分 → 标出主句主谓宾、判断从句功能与修饰对象 → 被动转主动、长定语后置拆分 → 按汉语语序重组，做到信息无遗漏、译文通顺。' },
  { id: 'en-28', name: '汉译英句子翻译', chapter: '第四部分', priority: 'P0', moduleId: 6, card: '<b>汉译英句子翻译</b>：先定主谓宾主干 → 按时间线索定时态、按“被/受/由”判被动 → 补定语状语、主语、冠词、介词与地道搭配 → 查主谓一致、单复数、拼写与标点，保证一句一谓语。' },
  { id: 'en-29', name: '汉译英表达准确性', chapter: '第四部分', priority: 'P0', moduleId: 6, card: '<b>汉译英表达准确性</b>：区分主干与次要信息 → 次要信息转从句/分词/短语，补 and/which/while 等连接词显化逻辑 → 排查多谓语、缺主语、搭配直译与逗号粘连 → 没把握就拆成两句，宁可简单正确。' },
  { id: 'en-19', name: '短文写作结构', chapter: '第六部分', priority: 'P0', moduleId: 7, card: '<b>三段式结构</b>：审题三圈（话题/任务/要点）→ 开头点题亮立场（完整陈述句）→ 主体 1—2 段各配主题句、理由与例证 → 结尾重申立场；动笔前列三行提纲，每段一个中心，提纲要点不漏。' },
  { id: 'en-20', name: '议论文写作', chapter: '第六部分', priority: 'P0', moduleId: 7, card: '<b>议论文论证链</b>：亮观点 → 给理由 → 举例并解释 → 小结或让步；衔接词按因果、转折、举例归类使用，不机械堆砌；每个理由至少展开一句，例子扣题，不编造统计数字与人名。' },
  { id: 'en-21', name: '应用文写作', chapter: '第六部分', priority: 'P1', moduleId: 7, card: '<b>应用文格式</b>：书信按称呼 → 目的句（I am writing to…）→ 背景与建议/请求 → 礼貌收尾 → 匹配落款；通知按发文单位 → NOTICE → 日期 → 事由 → 5W 正文 → 署名；语气正式礼貌，题目要点全覆盖。' },
  { id: 'en-25', name: '考试时间分配', chapter: '考试说明', priority: 'P1', moduleId: 7, card: '<b>时间账</b>：整卷 120 分钟先易后难，卡住标记跳过；写作预留 25—30 分钟，内部分审题 3′、提纲 3′、成文 17′、自查 4′；各板块不超上限，最后核对涂卡，写作不留白、格式不缺项。' },
];

export function englishModuleSyllabus(moduleId: number): EnglishSyllabusPoint[] {
  return ENGLISH_SYLLABUS.filter((p) => p.moduleId === moduleId);
}