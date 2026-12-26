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
  { id: 'en-06', name: '词汇辨析', chapter: '第一部分', priority: 'P0', moduleId: 1, card: '近义/形近词看<b>词义侧重、搭配对象和词性</b>：disappointed 失望（结果不如预期）、effective 有效（proved effective）、efficient 效率高，solve the problem 而不说 answer the problem。先判词性，再比搭配，最后看语境褒贬。' },
  { id: 'en-07', name: '词组搭配', chapter: '第一部分', priority: 'P0', moduleId: 1, card: '固定搭配整体记：<b>devote…to…</b> 把……献给、<b>observe the rules</b> 遵守规则、<b>keep a balance</b> 保持平衡、<b>touch sb</b> 感动某人、<b>put off</b> 推迟（put out 扑灭 / put up 张贴 / put on 穿上）。动词短语先记介词，再记意思。' },
  { id: 'en-23', name: '词汇 4400 领会', chapter: '词汇表', priority: 'P0', moduleId: 1, card: '领会式词汇指<b>看到能认、读文章能懂</b>（大纲约 4400 词）：靠阅读与练习题面高频复现滚动积累，重点记“词根词缀 + 常见搭配 + 同义替换”，不要求一次背完。' },
  { id: 'en-24', name: '词汇 2000 运用', chapter: '词汇表', priority: 'P0', moduleId: 1, card: '复用式词汇指<b>能写对、能用准</b>（大纲约 2000 词）：重点练词性判断与固定搭配（do sports、get enough sleep、too much soda），写作和汉译英只使用自己能拼对、搭配正确的词。' },
  { id: 'en-08', name: '时态', chapter: '第一部分', priority: 'P0', moduleId: 2, card: '先找时间标志：<b>at the moment</b> 现在进行、<b>since/for</b> 现在完成、<b>by the time</b> 过去完成、时刻表与按计划安排用一般现在时表将来、主将从现（if/when + 一般现在时，主句将来时）。' },
  { id: 'en-09', name: '语态', chapter: '第一部分', priority: 'P0', moduleId: 2, card: '先看主语是不是动作承受者：be + 过去分词；各时态被动：<b>is being built</b>（正在进行）、<b>was delayed</b>（过去被延误）、<b>has been done</b>、<b>will be held</b>；情态动词后 be done。' },
  { id: 'en-10', name: '非谓语动词', chapter: '第一部分', priority: 'P0', moduleId: 2, card: '一句只有一个谓语，其余动词变非谓语：<b>doing</b> 主动/进行（Hearing the news…）、<b>done</b> 被动/完成（Heard…）、<b>to do</b> 目的/将来、<b>doing</b> 作主语宾语（动名词）。判断逻辑主语与动词是主动还是被动。' },
  { id: 'en-22', name: '常见语法错误', chapter: '第一部分', priority: 'P1', moduleId: 2, card: '高频错法：because 与 so 不连用、although 与 but 不连用、一句不能两个谓语（is delay→was delayed）、词性误用（success/successful/succeed）、单复数与主谓一致、句首大写与标点。写完用清单自查。' },
  { id: 'en-11', name: '定语从句', chapter: '第一部分', priority: 'P0', moduleId: 3, card: '先行词指物用 <b>which/that</b>，指人用 <b>who/that</b>，所属用 <b>whose</b>，地点/时间用 where/when；介词提前时只能用 which/whom（in which）；非限制性从句用逗号隔开，不用 that。' },
  { id: 'en-12', name: '名词性从句', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '宾语从句用<b>陈述语序</b>（where he lives，不是 where does he live）；主语/表语从句不缺成分用 that，缺成分用 what，表“是否”用 whether；it 可作形式主语。' },
  { id: 'en-13', name: '状语从句', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '连词看逻辑：<b>unless = if…not</b>（除非）、although/though（虽然，不与 but 连用）、because（原因，不与 so 连用）、so that（目的/结果）、as soon as（一……就）、while（当……时/然而）。' },
  { id: 'en-14', name: '虚拟语气', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>wish</b> 后与现在事实相反用 were / 过去式，与过去相反用 had done；<b>if</b> 虚拟：现在 were/过去式，过去 had done（主句 would have done）；suggest/insist/order 后从句用 (should) + 动词原形。' },
  { id: 'en-15', name: '倒装与强调', chapter: '第一部分', priority: 'P1', moduleId: 3, card: '<b>Only + 状语</b>置句首，主句部分倒装（Only in this way can we solve…）；<b>Not only…but also…</b> 连接主语时谓语就近；否定词 never/seldom 置句首也倒装；强调句 <b>It is/was … that …</b>。' },
  { id: 'en-16', name: '主谓一致', chapter: '第一部分', priority: 'P1', moduleId: 3, card: 'not only…but also / neither…nor / either…or 连接主语时谓语<b>就近原则</b>；each、everyone、the number of 作主语用单数；a number of 用复数；不可数名词作主语用单数。' },
  { id: 'en-26', name: '完形填空语境理解', chapter: '第三部分', priority: 'P1', moduleId: 4, card: '先通读首句抓主题，再看空格所在句与上下句的<b>逻辑关系</b>（转折 however、instead；因果 therefore；递进 besides）与<b>复现线索</b>（原词/同义复现），不凭第一感觉选。' },
  { id: 'en-27', name: '完形填空词汇与搭配', chapter: '第三部分', priority: 'P1', moduleId: 4, card: '选项是词义与搭配辨析：副词看语气（quietly 小声地）、介词短语看搭配（with the help of 在……帮助下）、名词/分词看上下句复现（enemy、sitting alone）；代入原句通读是否通顺。' },
  { id: 'en-02', name: '阅读理解主旨题', chapter: '第二部分', priority: 'P0', moduleId: 5, card: '看<b>首尾段 + 各段首句 + 高频词</b>，概括全文而非某一段细节；选项过窄（只讲一处细节）、过宽（超出文章）都不选。' },
  { id: 'en-03', name: '阅读理解细节题', chapter: '第二部分', priority: 'P0', moduleId: 5, card: '先读题干找关键词，<b>回原文划定位句</b>，再与选项做同义替换比对；警惕偷换时间、范围、因果和人物。' },
  { id: 'en-04', name: '阅读理解推断题', chapter: '第二部分', priority: 'P0', moduleId: 5, card: '推断题<b>有原文依据</b>但不能照抄原句：不选原文原句，不选过度推断（原文没说），也不选与原文相反的选项；态度题看作者的用词与末句。' },
  { id: 'en-05', name: '阅读速度与长难句', chapter: '第二部分', priority: 'P1', moduleId: 5, card: '长难句先找<b>主谓宾</b>，去掉插入语和从句修饰，按意群断句；词义猜测看上下文对比（exceptional ↔ regular）、转折与并列提示；做题先题干后定位，控制单篇用时。' },
  { id: 'en-17', name: '英译汉词义选择', chapter: '第五部分', priority: 'P0', moduleId: 6, card: '词义由上下文与搭配决定：<b>give back to society</b> 回馈社会、<b>make a difference</b> 带来改变/产生影响、take…for granted 视为理所当然、in the long run 从长远看；避免按字面硬译。' },
  { id: 'en-18', name: '英译汉句法转换', chapter: '第五部分', priority: 'P0', moduleId: 6, card: '英文习惯长句与被动，中文习惯短句与主动：定语从句后置拆分、被动转主动、<b>while</b> 对比要译出“而/然而”、it 形式主语、not…but…、先断句找主干再译修饰。' },
  { id: 'en-28', name: '汉译英句子翻译', chapter: '第四部分', priority: 'P0', moduleId: 6, card: '汉译英四步法：<b>定主干 → 定时态语态 → 补修饰与搭配 → 查清单</b>（主谓一致、单复数、连词、拼写）；常用句型 It is said that…、Whatever…, don\'t…、Only if…can…；用简单正确的句子代替空题。' },
  { id: 'en-29', name: '汉译英表达准确性', chapter: '第四部分', priority: 'P0', moduleId: 6, card: '一句只用一个连词（because 与 so 不连用）；被动别写成主动（was delayed）；“分公司”是 branch；“养成好习惯”用 develop/form a good habit of；信、达优先于逐词对译。' },
  { id: 'en-19', name: '短文写作结构', chapter: '第六部分', priority: 'P0', moduleId: 7, card: '三段式：<b>引言</b>点题（1—2 句）→ <b>主体</b>两三个理由，每条先主题句再展开句/例证 → <b>结尾</b>重申观点或给建议；120 词左右、三要点齐全后再检查语言。' },
  { id: 'en-20', name: '议论文写作', chapter: '第六部分', priority: 'P0', moduleId: 7, card: '议论文=观点 + 理由 + 例证 + 小结；衔接词 first of all / what\'s more / for example / in conclusion；每个理由至少展开一句（说明原因或举例），避免只罗列观点。' },
  { id: 'en-21', name: '应用文写作', chapter: '第六部分', priority: 'P1', moduleId: 7, card: '书信/建议信/通知要格式齐全：<b>称呼</b>（Dear…,）→ <b>正文</b>写明目的（I am writing to…）→ <b>结尾</b>（I would appreciate it if… / Looking forward to your reply.）→ <b>落款</b>（Yours sincerely, / Li Hua）；通知要写标题、时间、地点与对象。' },
  { id: 'en-25', name: '考试时间分配', chapter: '考试说明', priority: 'P1', moduleId: 7, card: '整卷 120 分钟按板块设上限：Part I 词汇与语法 18′、Part II 阅读 33′、Part III 完形 13′、Part IV 汉译英 14′、Part V 英译汉 20′、Part VI 写作 20′、复查 2′；到点就往后走，空题不留白（先写主干拿部分分）。' },
];

export function englishModuleSyllabus(moduleId: number): EnglishSyllabusPoint[] {
  return ENGLISH_SYLLABUS.filter((p) => p.moduleId === moduleId);
}