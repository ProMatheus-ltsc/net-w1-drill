// 本文件由 scripts/build-english-modules.mjs 根据 src/data/english-bank/m1.json…m7.json 生成（只读数据文件，勿手改；改源稿后重跑脚本）。
// 学位英语知识点模块（按最近发展区 ZPD 编排，7 个模块 × 3 档 × 10 题 + 每模块 1 道小练 = 217 题）：
// 01 词汇辨析与词组搭配 → 02 语法基石：时态、语态与非谓语 → 03 从句与特殊句式 → 04 完形填空：语境与搭配
// → 05 阅读理解：定位、主旨、推断与词义 → 06 翻译：英译汉与汉译英 → 07 短文写作与考场策略。
// 28 个考纲考点（en-02…en-29）全部并入模块；题目均为自编模拟题（非官方真题），每题以 syllabusId 标注考点、以 source 如实标注来源。
import type { Module } from './course';
import type { Question, TierId } from './types';

type RawEnglishModule = Omit<Module, 'levels'> & { levels: Record<TierId, Question[]> };

const RAW_MODULES: RawEnglishModule[] = [
  {
    "id": 1,
    "no": "01",
    "title": "词汇辨析与词组搭配",
    "sub": "近义辨析、固定搭配与高频词的语境应用",
    "minutes": "6 分钟",
    "preview": "full",
    "source": "学位英语考纲 第一部分·选择题（词汇）与词汇表；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>本模块是选择题词汇部分的起点，只假设你认识最基础的高频词，不预设完整语法体系。你在模考中已经碰到过一批四个选项都“像对的”词汇题；本模块把这类题拆成三条可执行的线：<b>先判词性、再辨近义、最后套搭配</b>。词选准之后，再进入模块 02《语法基石：时态、语态与非谓语》处理词形变化。</p><h3>方法总览：看到什么题，用什么招</h3><table><thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead><tbody><tr><td>近义词辨析</td><td>四选项中文释义接近</td><td>按义项、搭配对象、色彩、程度、语域五维对比</td><td>搭配对象与程度均吻合，代入复读通顺</td></tr><tr><td>形近词辨析</td><td>选项拼写或读音相近</td><td>先辨拼写差异，再按词性与句意区分</td><td>所选义项放入句中结构完整</td></tr><tr><td>短语动词</td><td>同动词加不同小品词，或同小品词加不同动词</td><td>拆动词本义与小品词方向，验证后接成分</td><td>短语义贴合动作方向，to do / doing 正确</td></tr><tr><td>固定搭配</td><td>空格后是介词或宾语，选项考伙伴词</td><td>调取搭配卡片，核对介词与宾语</td><td>介词、宾语与登记词块一致</td></tr><tr><td>语境词义推断</td><td>句中含 but / so / while / 冒号等线索</td><td>划逻辑词 → 定方向 → 推义项 → 匹配选项</td><td>推断方向与逻辑线索一致，前后不矛盾</td></tr><tr><td>派生词预判</td><td>长词、派生词，后缀可判词性</td><td>拆前缀 + 词根 + 后缀，回句中确认</td><td>词性相符、大意通顺，且非常见反例词</td></tr></tbody></table><h3>方法 1｜词性先行排除法</h3><p><b>什么时候用：</b>空格前后出现冠词 a/an/the、介词、系动词 be、副词 very/too，或四个选项可按词性分组。</p><ol><li>读全句，标出空格前后的结构标志词。</li><li>判定空格需要的词性与形式：名词可数/单复数、动词时态/语态、形容词或副词位置。</li><li>先剔除词性或形式不符的选项。</li><li>剩余选项再比较词义与搭配。</li></ol><p><b>判据：</b>代入后结构完整——a/an 后接可数名词单数，介词后接名词或动名词，be 后接过去分词表被动，副词修饰形容词或动词。</p><p><b>模板：</b>空格前是 ___（冠词/介词/系动词/副词），需要一个 ___（名词/动词/形容词/副词），先排除词性不符的 ___。</p><table><thead><tr><th>正例</th><th>反例与错因</th></tr></thead><tbody><tr><td>The audience applauded warmly.（applauded 动词过去式作谓语）</td><td>误选 applause（名词）：只看中文“鼓掌”，忽略句子缺谓语。</td></tr></tbody></table><h3>方法 2｜近义词五维对比法</h3><p><b>什么时候用：</b>四个选项中文释义接近，单靠释义分不出高下。</p><ol><li>定本句所需义项：动作还是结果，对象是人还是物。</li><li>看搭配对象：主语/宾语抽象还是具体、是人还是物。</li><li>看情感色彩：褒义、贬义还是中性。</li><li>看程度轻重：是否与句中 slightly / very / completely 一类状语匹配。</li><li>候选词代入整句复读一遍；任一维度冲突即排除。</li></ol><p><b>判据：</b>搭配对象与程度两项必须同时吻合，不保留“勉强可以”的项。</p><table><thead><tr><th>对比维度</th><th>本句线索</th><th>示例区别</th></tr></thead><tbody><tr><td>搭配对象</td><td>宾语是 risk / plan / person 哪一类</td><td>effective 看结果，efficient 看效率</td></tr><tr><td>程度轻重</td><td>句中有无 very / slightly 等程度词</td><td>distinct 截然不同，similar 只是相近</td></tr><tr><td>情感色彩</td><td>评价是褒是贬还是中立</td><td>neutral 中立，critical 批评，favorable 赞许</td></tr></tbody></table><p><b>正例：</b>The two methods differ in approach, yet both lead to the same conclusion.（differ in 表“在……方面不同”，后接方式。）<b>反例：</b>见词典都译“不同/分开”就互换，不看宾语与转折方向。</p><h3>方法 3｜短语动词拆分推导法</h3><p><b>什么时候用：</b>选项是同一动词加不同介词/副词，或同一小品词加不同动词。</p><ol><li>判断题型：同动词异小品词，还是同小品词异动词。</li><li>回忆小品词方向：about 着手、off 脱离、up 完成、apart 拆开、out 出来。</li><li>用动词本义加小品词义组合出短语大意。</li><li>代入句中因果或顺承关系验证。</li><li>核对小品词后接成分：to do 还是 doing，接名词还是动名词。</li></ol><p><b>判据：</b>短语整体义贴合句中动作方向，且后续语法成分成立。</p><p><b>模板：</b>动词是 ___，小品词 ___ 表 ___，合起来是 ___；句中需要“___”义。</p><p><b>正例：</b>They set about looking for cheap furniture.（set about doing = 着手做，about 后接 -ing。）<b>反例：</b>只背动词原形中文，把 set out（to do）与 set about（doing）的后接形式混用。</p><h3>方法 4｜固定搭配登记法（词块卡片）</h3><p><b>什么时候用：</b>考名词+介词、动词+介词、形容词+介词或动宾短语，如 keen on、entitled to、take notes。</p><ol><li>遇到搭配即按“节点词 + 伙伴词”登记一张卡，不记孤立单词。</li><li>卡片分三栏：节点词、伙伴词（介词/宾语）、自己造的句子。</li><li>标注强弱搭配与例外，错一个介词即重做。</li><li>考前遮中栏回忆：能脱口说出完整短语才算过关。</li></ol><p><b>判据：</b>看着节点词能说出完整短语及后接成分，介词与宾语和卡片一致。</p><p><b>模板：</b>___（v./n./adj.）+ ___（prep./obj.）= ___；例句：___。</p><p><b>正例：</b>rely on、keen on、consult the tutor、take notes。<b>反例：</b>单词本只写单词加中文，不记介词与宾语，考试拼出 rely in、interested of 一类错配。</p><h3>方法 5｜上下文线索与构词预判法</h3><p><b>什么时候用：</b>句子为并列或复合句，含转折、因果、对比线索；或选项出现长词、派生词。</p><ol><li>先读全句不看选项，划出逻辑连接词。</li><li>判断空格方向：正向承接、反向转折还是因果结果。</li><li>从前后释义推出空格应含的义项，再到选项匹配。</li><li>长词先拆前缀、词根、后缀：前缀定向、后缀定词性。</li><li>回句中确认义项；警惕 inflammable、invaluable 一类前缀并非简单否定的反例词。</li></ol><p><b>判据：</b>推断义项与逻辑方向一致；拆解所得词性与句子结构需要相符。</p><h3>模板与自查清单（交卷前照着做）</h3><ul><li>读全句再看选项，先划冠词、介词、系动词、副词等结构标志。</li><li>先判空格词性与时态形式，剔除词性不符项。</li><li>近义词按搭配对象、色彩、程度逐项比较，不凭中文释义勾选。</li><li>短语动词先拆小品词方向，再核对后接 to do / doing。</li><li>固定搭配核对介词与宾语，不凭语感拼伙伴词。</li><li>有 but / so / while / 冒号时，先确认空格方向同向还是反向。</li><li>选中后把整句复读一遍，确认结构、方向、搭配都成立。</li></ul><h3>考场动作（时间与顺序）</h3><p>词汇选择题单题目标 30—45 秒，整组不在单题上长停。动作顺序：约 10 秒读全句、划结构标志与逻辑词；约 10 秒判定所需词性与形式，先剔不符项；约 10—15 秒按五维对比、短语拆分或搭配卡片逐项比较；约 5 秒代入复读。超过 45 秒仍纠结，先标记最可能项，做完其他题再回看。改答案必须有新的结构或搭配证据，不凭第一印象反复改；空着等于放弃，纠结时选搭配证据最充分的一项。</p><div class=\"note-box\">常见错因：① 只记中文释义，不看词性与可数性，选入语法不符的词；② 近义词只认共同释义，不比搭配对象、色彩与程度，被近义干扰项带偏；③ 固定搭配记不全伙伴词，介词或宾语凭语感拼出错配。纠正动作：每选一个词前，先说出它的词性和伙伴词。</div><details class=\"think\"><summary>想一想：The new policy proved ______ in reducing classroom noise, but the room stayed a little slow to quiet down. 这里选 effective 还是 efficient？</summary><p>前半句讲政策本身有效果，用 effective（看结果）；若讲流程省时、执行效率高，才用 efficient。两者比较对象不同，不能互换。</p></details><h3>下一步</h3><p>本模块解决“选哪个词”；进入模块 02《语法基石：时态、语态与非谓语》后，再看这些词在句子里以什么形式出现——谓语时态、被动还是非谓语。</p>",
    "tip": "先看句子线索再比对选项；短语整体记、不逐字猜；选空前先判断空格所需词性；近义比较搭配对象与程度，固定搭配记全介词和宾语。",
    "mini": {
      "id": "en1m",
      "topic": "词汇辨析与词组搭配",
      "q": "Learners should take ______ of the free writing clinic offered by the language center.",
      "options": [
        "advantage",
        "care",
        "notice",
        "charge"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "syllabusId": "en-07",
      "explain": "① 看空格后 of 与句意“利用免费资源” → ② 调取搭配卡片 take advantage of（利用） → ③ take care of 是照顾、take notice of 是注意到、take charge of 是负责，都与“利用资源”不符 → ④ 选 advantage。"
    },
    "levels": {
      "basic": [
        {
          "id": "en1b01",
          "topic": "词汇辨析与词组搭配",
          "q": "The sudden change in schedule did not ______ her preparation for the degree exam.",
          "options": [
            "affect",
            "effect",
            "effort",
            "afford"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 句中需要一个谓语动词，宾语是 her preparation → ② affect 是动词“影响”，结构与句意都成立 → ③ effect 是名词“效果”、effort 是名词“努力”，词性不符；afford 意为“负担得起”，语义不通 → ④ 选 affect。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1b02",
          "topic": "词汇辨析与词组搭配",
          "q": "After renting the flat near campus, they ______ looking for cheap furniture and second-hand books.",
          "options": [
            "set out",
            "set off",
            "set about",
            "set up"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 选项是同动词 set 加不同小品词，按短语动词拆分法处理 → ② about 表着手做，set about doing 意为“着手做某事”，后接 looking → ③ set out 后接 to do、set off 是出发、set up 是搭建，后接成分或句意均不合 → ④ 选 set about。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1b03",
          "topic": "词汇辨析与词组搭配",
          "q": "The word \"reluctant\" most nearly means ______.",
          "options": [
            "ready and happy",
            "unwilling to do something",
            "quick to forget",
            "easily excited"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 这是领会式词义题，只需辨认词的核心义 → ② reluctant 指勉强、不愿做某事 → ③ ready and happy 是乐意的反义，quick to forget 善忘、easily excited 易激动，都不是该词义 → ④ 选 unwilling to do something。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1b04",
          "topic": "词汇辨析与词组搭配",
          "q": "When the speaker paused for breath, the audience ______ warmly for several minutes.",
          "options": [
            "applaud",
            "applause",
            "applauding",
            "applauded"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 句子缺谓语，主语 audience 与动作是主动关系，故事用过去时动词 → ② applauded 是动词过去式“鼓掌”，可作谓语 → ③ applaud 是原形与时态不符，applause 是名词、applauding 是分词，都不能独立作谓语 → ④ 选 applauded。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1b05",
          "topic": "词汇辨析与词组搭配",
          "q": "The lecture was rather ______: only a few students stayed awake through it.",
          "options": [
            "vivid",
            "dull",
            "neat",
            "bright"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 冒号后“没几个人听得清醒”提示词义偏无聊、沉闷 → ② dull 意为枯燥沉闷，与线索一致 → ③ vivid 生动、bright 明亮明快、neat 整洁，都与“昏昏欲睡”的语境相反 → ④ 选 dull。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1b06",
          "topic": "词汇辨析与词组搭配",
          "q": "She has been keen ______ classical music since she joined the campus choir last year.",
          "options": [
            "in",
            "at",
            "on",
            "with"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空格在形容词 keen 之后，考形容词加介词的固定搭配 → ② 调取卡片：be keen on 意为“喜爱、热衷于” → ③ in、at、with 都不与 keen 搭配表示这一含义 → ④ 选 on。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1b07",
          "topic": "词汇辨析与词组搭配",
          "q": "Which word best describes a person who keeps his promises and can be trusted?",
          "options": [
            "generous",
            "curious",
            "reliable",
            "modest"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 题干给出释义“守承诺、可托付”，要求匹配同义形容词 → ② reliable 意为可靠的、可信赖的，正好对应 → ③ generous 慷慨、curious 好奇、modest 谦虚，都不表示“值得信赖” → ④ 选 reliable。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1b08",
          "topic": "词汇辨析与词组搭配",
          "q": "The two methods ______ in their approach, yet both lead to the same conclusion.",
          "options": [
            "differ",
            "separate",
            "divide",
            "change"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 后句“结论相同”转折，说明前句讲方法有差异 → ② differ in 意为“在……方面不同”，后接 in their approach 成立 → ③ separate 是分开、divide 是划分、change 是改变，都不与 in 搭配表示“存在差异” → ④ 选 differ。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1b09",
          "topic": "词汇辨析与词组搭配",
          "q": "It is hard to tell the ______ between the two Chinese versions of the textbook.",
          "options": [
            "reference",
            "preference",
            "conference",
            "difference"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空格前 the、后 between，需要一个表示“两者间差别”的名词 → ② difference between … 是固定说法，句意“两版教材差别难辨” → ③ reference 参考、preference 偏好、conference 会议，拼写相近但词义与 between 都不搭 → ④ 选 difference。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1b10",
          "topic": "词汇辨析与词组搭配",
          "q": "Students should make good ______ of every practice set before the final review.",
          "options": [
            "trouble",
            "fun",
            "sense",
            "use"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空格在 make good … of 结构中，考动宾搭配 → ② make use of 意为“利用”，句意“好好利用每套练习” → ③ make trouble 惹麻烦、make fun of 嘲笑、make sense 有道理，均与“利用练习”不符 → ④ 选 use。",
          "syllabusId": "en-07"
        }
      ],
      "improve": [
        {
          "id": "en1i01",
          "topic": "词汇辨析与词组搭配",
          "q": "After several rounds of negotiation, both sides finally reached a ______ agreement that held for more than ten years.",
          "options": [
            "temporary",
            "lasting",
            "private",
            "secret"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 定语从句“维持了十多年”提示协议是长期有效的 → ② lasting 意为持久的，与时间线索吻合 → ③ temporary 临时的与“十多年”矛盾，private 私人的、secret 秘密的，语境都未涉及 → ④ 选 lasting。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1i02",
          "topic": "词汇辨析与词组搭配",
          "q": "The notice asked visitors to ______ the grass while the seeds were still young.",
          "options": [
            "keep off",
            "get off",
            "take off",
            "set off"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 同小品词 off 加不同动词，按短语动词拆分法比较动词本义 → ② keep off 意为“不靠近、不踏上”，接 the grass 符合告示语境 → ③ get off 下车、take off 起飞或脱下、set off 出发，都不表示“避开草地” → ④ 选 keep off。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1i03",
          "topic": "词汇辨析与词组搭配",
          "q": "In the sentence \"She gave a brief account of her research plan,\" the word \"brief\" most probably means ______.",
          "options": [
            "formal and detailed",
            "short and clear",
            "angry and rude",
            "cheerful and lively"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 词义题回到原句语境：她对研究计划做了一段……说明 → ② brief 此处指简短扼要，short and clear 对应 → ③ formal and detailed 是详尽正式，与 brief 相反；angry、cheerful 是情绪方向，句中无线索 → ④ 选 short and clear。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1i04",
          "topic": "词汇辨析与词组搭配",
          "q": "The tutor ______ the recent drop in scores to poor sleep rather than to laziness.",
          "options": [
            "contributed",
            "devoted",
            "referred",
            "attributed"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 句中结构为“把 A 归因于 B”，后接 to poor sleep → ② attribute A to B 意为“把 A 归因于 B”，主语是人，搭配成立 → ③ contribute to 是促成、devote … to 是奉献、refer to 是提及，均不表示归因 → ④ 选 attributed。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1i05",
          "topic": "词汇辨析与词组搭配",
          "q": "The two twins look alike, but their personalities are quite ______.",
          "options": [
            "similar",
            "ordinary",
            "distinct",
            "gentle"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① but 提示转折：长相像，性格却不同 → ② distinct 意为截然不同的，方向与 alike 相对 → ③ similar 相似与转折相反，ordinary 普通、gentle 温和，都不构成对比 → ④ 选 distinct。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1i06",
          "topic": "词汇辨析与词组搭配",
          "q": "As a freshman, you are entitled ______ all resources available in the campus library.",
          "options": [
            "with",
            "for",
            "to",
            "of"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 空格在过去分词 entitled 之后，考形容词化搭配 be entitled to → ② 该搭配意为“有权享用……”，后接名词资源 → ③ with、for、of 都不与 entitled 搭配表示这一含义 → ④ 选 to。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1i07",
          "topic": "词汇辨析与词组搭配",
          "q": "A feasible plan is one that ______.",
          "options": [
            "costs a lot of money",
            "can be carried out easily",
            "has never been tried",
            "sounds exciting but false"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 题干用释义反推词义，需要匹配 feasible 的核心义 → ② feasible 指可行的、容易实施，can be carried out easily 对应 → ③ 花钱多少、是否试过、听起来是否虚假，都不是 feasible 的判别维度 → ④ 选 can be carried out easily。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1i08",
          "topic": "词汇辨析与词组搭配",
          "q": "The handbook ______ the students not to copy answers from any source, even if the deadline is near.",
          "options": [
            "reminds",
            "urges",
            "excuses",
            "warns"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 句中结构是“动词加 sb 加 not to do”，对象是抄答案这类违规行为 → ② warn sb not to do 意为“警告某人不要做”，语气与违规事项匹配 → ③ remind 是提醒、urge 是敦促做、excuse 是原谅，语气与搭配方向都不合 → ④ 选 warns。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1i09",
          "topic": "词汇辨析与词组搭配",
          "q": "The review was ______ of the project: it listed its strengths and its weaknesses side by side.",
          "options": [
            "critical",
            "biased",
            "favorable",
            "neutral"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 冒号后“优缺点并列”提示评价不偏不倚 → ② neutral 意为中立的、不偏向的，与线索一致 → ③ critical 批评的、favorable 赞许的都只取一端，biased 有偏见与“并列”相反 → ④ 选 neutral。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1i10",
          "topic": "词汇辨析与词组搭配",
          "q": "It took the repair team two hours to ______ the faulty machine before the workshop opened to visitors.",
          "options": [
            "take up",
            "take on",
            "take in",
            "take apart"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 同动词 take 加不同小品词，先拆小品词方向 → ② apart 表分开、拆开，take apart 意为“拆开（检修）”，接 faulty machine 成立 → ③ take up 占据、take on 承担、take in 吸收，都不表示拆修机器 → ④ 选 take apart。",
          "syllabusId": "en-07"
        }
      ],
      "challenge": [
        {
          "id": "en1c01",
          "topic": "词汇辨析与词组搭配",
          "q": "Although the data looked convincing, the reviewer refused to ______ the conclusion until every figure had been rechecked.",
          "options": [
            "reject",
            "ignore",
            "adopt",
            "review"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 让步从句“数据看似有说服力”，主句说未复核前不接受结论 → ② adopt 此处意为“采纳、接受（结论）”，与 recheck 语境呼应 → ③ reject 拒绝与“未复核”不构成对应，ignore 忽视、review 复查，都不表示“采纳” → ④ 选 adopt。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1c02",
          "topic": "词汇辨析与词组搭配",
          "q": "The club had to ______ the annual picnic because half the members were away for the winter holiday.",
          "options": [
            "call up",
            "call off",
            "call on",
            "call for"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 原因状语“半数成员缺席”说明活动取消 → ② call off 意为“取消（活动）”，接 picnic 成立 → ③ call up 打电话、call on 拜访、call for 需要，都不表示取消活动 → ④ 选 call off。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1c03",
          "topic": "词汇辨析与词组搭配",
          "q": "In the passage, the word \"skim\" most probably means ______.",
          "options": [
            "read every line aloud",
            "read carefully with a dictionary",
            "read quickly for the main idea",
            "read backwards"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 词义题回到语境：开学第一天发厚读本、下次课前完成，时间有限 → ② skim 在此指快速浏览抓大意，read quickly for the main idea 对应 → ③ 逐行朗读、逐词查词典是精读，与“下次课前”的时间安排不符；倒读毫无依据 → ④ 选 read quickly for the main idea。",
          "syllabusId": "en-23",
          "passage": "On the first day of the degree course, Mrs. Wang handed out a thick reader and asked us to skim it before the next session. She warned that the course was not designed to entertain, but to train independent study. Each unit ends with a short self-test, and students who miss three tests must consult the tutor before the final review.",
          "passageLabel": "Passage 1"
        },
        {
          "id": "en1c04",
          "topic": "词汇辨析与词组搭配",
          "q": "Students who miss three tests must ______ the tutor before the final review.",
          "options": [
            "instruct",
            "consult",
            "remind",
            "dismiss"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 语境是缺测三次的学生在总复习前找老师处理 → ② consult sb 意为“请教、咨询某人”，与 the tutor 搭配自然 → ③ instruct 是指导、remind 是提醒、dismiss 是解散，主语都应是老师而非学生 → ④ 选 consult。",
          "syllabusId": "en-24",
          "passage": "On the first day of the degree course, Mrs. Wang handed out a thick reader and asked us to skim it before the next session. She warned that the course was not designed to entertain, but to train independent study. Each unit ends with a short self-test, and students who miss three tests must consult the tutor before the final review.",
          "passageLabel": "Passage 1"
        },
        {
          "id": "en1c05",
          "topic": "词汇辨析与词组搭配",
          "q": "The course was not designed to ______ students, but to train them to study on their own.",
          "options": [
            "challenge",
            "frighten",
            "encourage",
            "entertain"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① but 连接对比：课程目的不是……，而是训练独立学习 → ② entertain 意为“逗乐、消遣”，与“训练自学”构成目的对比 → ③ challenge 挑战、encourage 鼓励都与自学不冲突，frighten 恐吓程度过重且无线索 → ④ 选 entertain。",
          "syllabusId": "en-06",
          "passage": "On the first day of the degree course, Mrs. Wang handed out a thick reader and asked us to skim it before the next session. She warned that the course was not designed to entertain, but to train independent study. Each unit ends with a short self-test, and students who miss three tests must consult the tutor before the final review.",
          "passageLabel": "Passage 1"
        },
        {
          "id": "en1c06",
          "topic": "词汇辨析与词组搭配",
          "q": "The renovated lecture hall is ______ easy access to students with mobility problems.",
          "options": [
            "taken for",
            "relied on",
            "provided with",
            "resulted in"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 句中结构为“场地为……提供便利条件”，考动词加介词搭配 → ② provide sth with sth 意为“为……配备/提供……”，主语 hall 成立 → ③ take for 误认为、rely on 依赖、result in 导致，语义与结构都不合 → ④ 选 provided with。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1c07",
          "topic": "词汇辨析与词组搭配",
          "q": "A curriculum that covers ten subjects in one semester is best described as ______.",
          "options": [
            "demanding",
            "relaxing",
            "informal",
            "familiar"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 题干释义“一学期覆盖十门课”提示负担重、要求高 → ② demanding 意为要求高的、费力的，与线索吻合 → ③ relaxing 轻松、informal 非正式、familiar 熟悉，都不体现课程强度 → ④ 选 demanding。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1c08",
          "topic": "词汇辨析与词组搭配",
          "q": "The tutor ______ that steady weekly practice, not overnight cramming, would raise the listening score.",
          "options": [
            "persisted",
            "resisted",
            "insisted",
            "assisted"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 句中宾语从句是老师明确主张的观点，主句动词表“坚持认为” → ② insist that … 意为“坚持认为……”，可接 that 从句 → ③ persist 后接 in doing、resist 抵抗、assist 协助，均不接 that 从句表达主张 → ④ 选 insisted。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1c09",
          "topic": "词汇辨析与词组搭配",
          "q": "The first draft was full of good ideas, but its grammar was so ______ that the tutor marked nearly every paragraph.",
          "options": [
            "fluent",
            "precise",
            "brief",
            "messy"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① but 转折：想法好，语法却差；后句“段段被批注”印证混乱 → ② messy 意为杂乱无章的，与线索一致 → ③ fluent 流利、precise 精确都是正面评价，brief 简短，都解释不了段段批注 → ④ 选 messy。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1c10",
          "topic": "词汇辨析与词组搭配",
          "q": "New students are advised to ______ notes on every lecture rather than rely on memory after class.",
          "options": [
            "take",
            "keep",
            "make",
            "write"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 空格在动词与 notes 之间，考动宾搭配 → ② take notes 是固定说法“记笔记”，接 every lecture 成立 → ③ keep 保存、make 制造、write 写，都不与 notes 构成这一搭配 → ④ 选 take。",
          "syllabusId": "en-07"
        }
      ]
    }
  },
  {
    "id": 2,
    "no": "02",
    "title": "语法基石：时态、语态与非谓语",
    "sub": "时态判定、被动语态、非谓语动词与常见语法错误",
    "minutes": "8 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第一部分·选择题（语法）；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>模块 01 你已经能辨认词义、词性和固定搭配；本模块往前一步，解决「句子里的动词形态对不对」：现在还是过去、主动还是被动、该用谓语还是非谓语。选择题语法部分的时态、语态、非谓语高频考点，加上挑错改错，都在这一模块打通。</p><h3>方法总览：看到什么题，用什么招</h3><table><thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead><tbody><tr><td>时态选择</td><td>every day/yesterday/ago/now/since/for/tomorrow</td><td>圈标志词→定基准时间→判动作状态→匹配结构</td><td>明确过去点用一般过去；延续到现在用现在完成；参照在过去用过去完成</td></tr><tr><td>主将从现</td><td>when/if/as soon as/until 引导从句</td><td>分主从句→主句谈将来→从句用一般现在时→核一致</td><td>从句指将来也不加 will，will 只在主句</td></tr><tr><td>完成时判断</td><td>already/yet/ever/since/for/by the time</td><td>找参照时间→排动作先后→受事主语改被动完成式</td><td>参照在现在 have/has(been)done；参照在过去 had(been)done</td></tr><tr><td>被动语态</td><td>主语像承受者；主动被动混合选项</td><td>判施受→查 be/get+过去分词→由 be 定时态→确认及物</td><td>两成分同时出现才是被动；时态由 be 承载；不及物无被动</td></tr><tr><td>非谓语选择</td><td>已有谓语且无并列连词</td><td>判是否非谓语→找逻辑主语→判施受→判同时/完成/将来</td><td>主动 doing/to do；被动 done/being done/to be done</td></tr><tr><td>悬垂检查</td><td>句首分词/不定式短语</td><td>找短语发出者→对照主句主语→不一致则换主语或改从句</td><td>非谓语逻辑主语必须等于主句主语</td></tr><tr><td>改错校对</td><td>挑错题、成稿自检</td><td>主谓一致→时态一致→被动完整→情态原形→搭配→非谓语一致</td><td>任一不成立即定位错处，改后还原整句通读</td></tr></tbody></table><h3>方法 1｜标志词定时轴（时态）</h3><p><b>什么时候用：</b>空格处填谓语动词，句中能读出时间状语或动作先后。</p><ol><li>圈出时间标志词：习惯类、过去点类、此刻类、将来类。</li><li>以标志词定基准时间：现在、过去、将来，或以过去某点为参照。</li><li>看动作状态：习惯事实、正在进行、已完成、将完成。</li><li>用「基准时间+状态」匹配结构，先排除时间轴不符的选项。</li></ol><p><b>判据：</b>有 yesterday、last week、ago 等明确过去时间点，必须用一般过去时；动作结果延续到现在用现在完成时；时刻表等既定安排用一般现在时表将来。</p><table><thead><tr><th>时间标志</th><th>选用时态</th><th>例句（自编）</th></tr></thead><tbody><tr><td>every morning, usually, often</td><td>一般现在时</td><td>He walks to the office every morning.</td></tr><tr><td>now, right now, at the moment</td><td>现在进行时</td><td>She is giving a lecture right now.</td></tr><tr><td>yesterday, last month, … ago</td><td>一般过去时</td><td>The old press was donated last month.</td></tr><tr><td>for / since，结果延续到现在</td><td>现在完成时</td><td>He has served here for five years.</td></tr></tbody></table><p><b>正反例：</b>正例 The train leaves at 8:20 tomorrow morning. 反例 She has left yesterday（yesterday 是明确过去时间，应改为 She left yesterday）。</p><h3>方法 2｜完成时定位与先后排序（时态）</h3><p><b>什么时候用：</b>出现 already/yet/ever/since/for/by the time/before，要在现在完成、过去完成间选择。</p><ol><li>找参照时间：现在为参照用 have/has+done；过去某点为参照用 had+done。</li><li>排先后：先发生的用完成式，后发生的用相应一般时态。</li><li>主语是承受者时，完成式改被动：have/has/had+been+done。</li></ol><p><b>判据：</b>by the end of last year、by the time he arrived 等过去参照 → 过去完成时；since 过去起点、for 时长且结果延续到现在 → 现在完成时。</p><p><b>模板：</b>参照在现在 → <code>have/has (been) + done</code>；参照在过去 → <code>had (been) + done</code>。</p><p><b>正反例：</b>正例 By the time we arrived, the train had left. 反例 When I got to the station, the train has left（应用 had left）。</p><h3>方法 3｜被动语态识别与变形（语态）</h3><p><b>什么时候用：</b>主语发出还是承受动作不明确，选项主动被动混合。</p><ol><li>问一句：主语是发出者还是承受者？承受者用被动。</li><li>查两个必备成分：be（或 get）某形式 + 过去分词，缺其一即不是被动。</li><li>由 be 定时态：is/are 一般现在，was/were 一般过去，will be 一般将来，has been 现在完成。</li><li>确认及物：happen/arrive/die/disappear/occur/exist 等不及物动词无被动式。</li></ol><p><b>判据：</b><code>be/get+过去分词</code> 同时出现才算被动；时态由 be 承载；by 短语可省略；不及物动词不能变被动。</p><p><b>模板：</b>承受者 + be（按时态变形）+ 过去分词（+ by 施事者）。</p><p><b>正反例：</b>正例 The problem will be solved before the deadline. 反例 The accident was happened yesterday（happen 不及物，改为 happened）；The letter was writing（被动须用过去分词 written）。</p><h3>方法 4｜非谓语三步判形式（非谓语）</h3><p><b>什么时候用：</b>句中已有谓语，空格填 to do/doing/done/being done/to be done。</p><ol><li>判是否非谓语：已有谓语且无并列连词连接第二个谓语 → 转非谓语。</li><li>找逻辑主语判施受：定语看被修饰名词，状语看句子主语，补语看句子宾语；发出动作主动式，承受动作被动式。</li><li>判时间：同时进行 → doing/being done；完成被动 → done；目的/将来 → to do/to be done。</li></ol><p><b>判据：</b>先施受、后时间；主动 doing/to do，被动 done/being done/to be done；定语中被修饰名词是动作对象时用被动式。</p><table><thead><tr><th>形式</th><th>施受与时间</th><th>例句（自编）</th></tr></thead><tbody><tr><td>doing</td><td>主动、同时进行</td><td>Hearing the news, she jumped with joy.</td></tr><tr><td>done</td><td>被动、已完成</td><td>The book borrowed from the library is due today.</td></tr><tr><td>to do</td><td>目的、将来</td><td>She came here to study Chinese culture.</td></tr><tr><td>to be done</td><td>被动、将来</td><td>The topic to be discussed tomorrow is posted online.</td></tr></tbody></table><p><b>正反例：</b>正例 The proposal rejected by the committee will be revised. 反例 The road widening now is closed（road 是承受者且正在进行，应为 being widened）。</p><h3>方法 5｜悬垂结构与逻辑主语核对（非谓语）</h3><p><b>什么时候用：</b>非谓语短语放句首作状语，或写作、汉译英成句后自检。</p><ol><li>找句首非谓语短语的动作发出者。</li><li>与主句主语对照：主句主语是否就是该动作的发出者或承受者。</li><li>不一致即为悬垂：换主句主语使一致，或把短语改写成从句。</li></ol><p><b>判据：</b>句首状语分词的逻辑主语必须等于主句主语。</p><p><b>正反例：</b>正例 Walking down the street, I noticed the leaves turning yellow. 反例 Walking down the street, the trees turned yellow（trees 不能 walk，悬垂）。</p><h3>方法 6｜改错清单逐条复读（常见语法错误）</h3><p><b>什么时候用：</b>挑错题，以及作文、汉译英成稿后的最后检查。</p><ol><li>主谓一致：圈真主语，排除插入短语干扰，核对单复数。</li><li>时态一致：对照标志词与同序列动词，无无理由时态切换。</li><li>被动完整：be + 过去分词齐全，be 的时态正确。</li><li>情态动词后接原形：can/could/must/should/will/would 后直接接原形，不加 to。</li><li>动词搭配：enjoy/finish/avoid/mind/practice/suggest 后接 -ing；want/decide/hope/refuse/plan 后接 to do。</li><li>非谓语施受与一致性：逻辑主语匹配，无悬垂。</li></ol><p><b>判据：</b>六项任一不成立即定位错处，改完还原整句再读一遍。另注意 because/so、although/but 不同句连用，简单句只留一个谓语。</p><h3>模板与自查清单（交卷前照着做）</h3><ul><li>每个谓语先问：时间标志是什么？基准时间在现在还是过去？</li><li>被动句核对 be 形式 + 过去分词是否都在，动词是否及物。</li><li>非谓语先确认已有谓语，再按「逻辑主语→施受→时间」选形式。</li><li>句首分词短语回头检查：主句主语能否执行或承受该动作。</li><li>情态动词后是否误加 to；高频搭配 -ing/to do 是否记反。</li><li>because/so、although/but 不连用；简单句不得有两个无连词谓语。</li><li>答案代回整句通读，时态、语态、主谓一致都成立再勾选。</li></ul><h3>考场动作（时间与顺序）</h3><p>语法选择题建议每题 30—40 秒。先读完整句，找空格前后的标志词和连词，判断考时态、语态还是非谓语；再按对应方法走：时态走标志词定时轴，被动走「be+过去分词」两步核验，非谓语走「是否已有谓语→施受→时间」三步。先排除时间轴不符、施受相反的选项，再在剩余两项核对搭配与主谓一致。挑错题按「一致→时态→被动→情态原形→搭配→非谓语」逐条扫。犹豫超 1 分钟先标记跳过，先拿标志词明确的题；交卷前把改过的句子还原整句再读一遍。</p><div class='note-box'>常见错因：① 一般过去时与现在完成时混用：看到 already/recently 就用完成时，忽略已有 yesterday/last week/ago 等明确过去时间，此时必须用一般过去时。② 被动形式不完整：漏写 be 动词，或把过去分词写成现在分词；分词本身不载时态，be 的形式才定时态。③ 非谓语逻辑主语错位：作状语时发出者与主句主语不一致形成悬垂；作定语时施受关系搞反。纠正动作：选错后回到对应步骤重圈标志词、重判施受，不靠语感改选项。</div><details class='think'><summary>想一想：下面这句话错在哪里？Giving more time, we can finish the report before the deadline.</summary><p>提示：句首 Giving 的逻辑主语应是句子主语 we。按句意我们是「被给予」更多时间，应用过去分词 Given more time；用 Giving 会变成「我们主动给出时间」，施受颠倒。若保留 Giving，可把主句主语改为时间的发出者，如 Giving the team more time, the manager agreed to extend the deadline.</p></details><h3>下一步</h3><p>学完本模块，你已经能判断句子里的动词形态。模块 03《从句与特殊句式》将在此基础上处理定语从句、宾语从句、倒装和强调等更长结构；本模块的时态一致、非谓语逻辑主语检查，到从句题和写作自检里仍会反复用到。</p>",
    "tip": "做题先定语态（主语发出还是承受动作），再定时态（时间标志与动作先后），最后看已有谓语、用非谓语补位；because/so、although/but 不连用，一句只留一个谓语。",
    "mini": {
      "id": "en2m",
      "topic": "语法基石：时态、语态与非谓语",
      "q": "The evening lecture ______ at 7:40, so we should leave the dormitory before 7:10.",
      "options": [
        "begins",
        "began",
        "has begun",
        "was beginning"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "① 看空后 so 分句与 leave 时间，讲座尚未开始；② 题干给出的是既定安排（evening lecture 的开场时刻），按时刻表用一般现在时表将来，begins 符合；③ began 是一般过去时，has begun 表示已经开始，was beginning 是过去进行时，均与尚未开始的既定安排不符。",
      "syllabusId": "en-08"
    },
    "levels": {
      "basic": [
        {
          "id": "en2b01",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The last train to Guangzhou ______ at 23:05 tonight, according to the schedule.",
          "options": [
            "leaves",
            "left",
            "has left",
            "is leaving"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 题干说 according to the schedule，是既定时刻表安排；② 按规则时刻表用一般现在时表将来，leaves 符合；③ left 是一般过去时，has left 表示已经离开，is leaving 是现在进行时，都不表示既定班次安排。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2b02",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Please keep quiet; the lecturer ______ his opening remarks right now.",
          "options": [
            "gives",
            "is giving",
            "gave",
            "has given"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① right now 是现在进行时标志；② 此刻正在进行的动作用 be + 现在分词，is giving 符合；③ gives 是一般现在时表习惯，gave 是一般过去时，has given 是现在完成时，均与此刻正在讲话的语境不符。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2b03",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "My cousin ______ in the software company for nearly five years.",
          "options": [
            "works",
            "is working",
            "has worked",
            "worked"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① for nearly five years 表示动作从过去持续到现在；② 持续到现在用现在完成时 have/has + done，has worked 符合；③ works 是一般现在时，is working 是现在进行时，worked 是一般过去时，都无法表示延续到现在的状态。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2b04",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The old printing press ______ to the city museum last month.",
          "options": [
            "donated",
            "is donated",
            "has donated",
            "was donated"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 主语 press 是 donate 的承受者，用被动；② last month 是明确过去时间，被动用一般过去时 was donated；③ donated 是主动过去式，is donated 是现在被动，has donated 是主动完成时，时态或语态不对。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2b05",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "A covered walkway ______ between the two dormitory blocks now.",
          "options": [
            "builds",
            "is being built",
            "has built",
            "is building"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① now 提示动作正在进行；② walkway 与 build 是被动关系，现在进行被动为 is being built；③ builds 是主动一般现在时，has built 是主动完成时，is building 是主动进行时，三项都用了主动语态。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2b06",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ his umbrella, the boy ran quickly across the wet playground.",
          "options": [
            "Holding",
            "Held",
            "To hold",
            "Hold"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 句中已有谓语 ran，空格动词转非谓语；② 逻辑主语 the boy 与 hold 是主动伴随关系，用现在分词 Holding；③ Held 表被动完成，To hold 表目的，Hold 是动词原形不能直接作句首状语。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2b07",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ in fresh water, these fish are often served at local restaurants.",
          "options": [
            "Raising",
            "Raised",
            "To raise",
            "Raise"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 已有谓语 are served，空格为非谓语；② 逻辑主语 these fish 是 raise 的承受者，表被动完成用过去分词 Raised；③ Raising 是主动进行，To raise 表目的将来，Raise 是动词原形，均不表示被动状态。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2b08",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The exchange students came to China ______ Chinese culture and improve their language.",
          "options": [
            "studying",
            "studied",
            "to study",
            "study"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 已有谓语 came，空格动词非谓语；② 来华的目的是学习文化，表目的用不定式 to study；③ studying 是现在分词表伴随，studied 是过去分词表被动完成，study 是动词原形，都不能在句中作目的状语。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2b09",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence is grammatically correct?",
          "options": [
            "Because the rain kept falling, so the match was canceled.",
            "Although the room was small, but it felt warm and comfortable.",
            "Since the deadline was near, the team worked overtime every night.",
            "Although he tried his best, but he missed the record by one second."
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① because/so 与 although/but 都不能在同一句连用；② C 只保留 since 引导原因状语，主句独立陈述，语法正确；③ A 重复 because 与 so，B、D 重复 although 与 but，属连词叠加，需删去后者之一。",
          "syllabusId": "en-22"
        },
        {
          "id": "en2b10",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence contains a double-predicate error?",
          "options": [
            "The customers waited in line to pay for their meals.",
            "She enjoys practicing spoken English every morning.",
            "The committee reviewed the report before the meeting ended.",
            "The tourists climbed up the hill took hundreds of photos."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 简单句只能有一个谓语动词；② D 中 climbed 与 took 两个谓语并列却缺连词，应改为 climbed... and took...，属于双谓语错误；③ A 的 to pay 是不定式目的，B 的 practicing 是动名词宾语，C 只有一个谓语，结构规范。",
          "syllabusId": "en-22"
        }
      ],
      "improve": [
        {
          "id": "en2i01",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "By the time the security guard opened the gate, all the visitors ______ outside the entrance.",
          "options": [
            "waited",
            "have waited",
            "had waited",
            "wait"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① by the time 加过去动作 opened，排队发生在开门之前；② 先于过去动作的完成用过去完成时 had waited；③ waited 是一般过去时，have waited 是现在完成时，wait 是一般现在时，均未体现「过去的过去」。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2i02",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "As soon as the rain ______, the farmers will go back to the fields.",
          "options": [
            "stops",
            "will stop",
            "stopped",
            "has stopped"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① as soon as 引导时间状语从句，主句 will go 谈将来；② 主将从现：从句指将来也用一般现在时 stops；③ will stop 把将来时塞进从句，stopped 是过去时，has stopped 是完成时，都不符合主将从现规则。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2i03",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Mr. Carter ______ as a guest lecturer at this university since he retired from overseas.",
          "options": [
            "joined",
            "has joined",
            "serves",
            "has served"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① since 加过去起点 retired，主句状态延续到现在；② join 是短暂动词，不能与时间段直接连用，需用延续表达 has served；③ joined 是一般过去时，has joined 含短暂动词，serves 是一般现在时，都不能表示持续到现在的任职状态。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2i04",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The results of the survey ______ on the bulletin board yet; we have to wait till Friday.",
          "options": [
            "have not posted",
            "did not post",
            "are not posting",
            "haven't been posted"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① yet 是现在完成时标志；② results 是 post 的承受者，用现在完成被动 haven't been posted；③ have not posted、did not post 是主动语态，are not posting 是主动进行时，均未体现被动。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2i05",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The registration forms must ______ before the interview begins.",
          "options": [
            "be submitted",
            "submit",
            "be submitting",
            "submitted"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 情态动词的被动结构为 情态动词 + be + 过去分词；② forms 是提交的承受者，用 be submitted；③ submit 是主动原形，be submitting 是主动进行式，submitted 缺 be 动词，结构都不完整。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2i06",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The coach encouraged the young players ______ their mistakes calmly after the match.",
          "options": [
            "accepting",
            "accepted",
            "to accept",
            "accept"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 已有谓语 encouraged，空格为宾语补足语；② 搭配 encourage sb to do sth，不定式 to accept 作宾补；③ accepting 是现在分词，accepted 是过去分词，accept 是动词原形，都不能用在该搭配的宾补位置。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2i07",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ the timetable twice, the student still took the wrong bus.",
          "options": [
            "Not having checked",
            "Not checked",
            "Having not checked",
            "Not checking"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 非谓语否定词 not 要放在分词短语最前面；② 核对时刻表先于坐错车发生，用现在分词完成式 Having checked，合为 Not having checked；③ Having not 否定位置错误，Not checked 表被动，Not checking 缺完成含义，形式或时序不符。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2i08",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The problem ______ at tomorrow's workshop will be posted on the website tonight.",
          "options": [
            "discussed",
            "discussing",
            "to be discussed",
            "discuss"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 已有谓语 will be posted，空格作 problem 的定语；② problem 与 discuss 是被动关系，且发生在明天，表被动将来用 to be discussed；③ discussed 表被动已完成，discussing 是主动进行，discuss 是动词原形，时间或施受不符。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2i09",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Although the company has reduced its prices, ______.",
          "options": [
            "but many customers still hesitated to buy",
            "and many customers still hesitated to buy",
            "many customers still hesitated to buy",
            "so many customers still hesitated to buy"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① although 引导让步状语从句后，主句不能再用 but；② 选 C 直接陈述主句即可；③ A 重复 but，B 用 and 衔接并列不当，D 用 so 表结果，与 although 引导的让步逻辑冲突。",
          "syllabusId": "en-22"
        },
        {
          "id": "en2i10",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence uses the correct part of speech?",
          "options": [
            "The students answered the question confident.",
            "The students answered the question confidently.",
            "The students answered confident the question.",
            "The students answered the question confidence."
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 修饰动词 answered 必须用副词；② confidently 是副词，程度词置于其前，B 正确；③ confident 是形容词不能修饰动词，A 词性误用；C 语序不通；confidence 是名词，D 词性与结构都错。",
          "syllabusId": "en-22"
        }
      ],
      "challenge": [
        {
          "id": "en2c01",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "By the time the ranking was announced, the judges ______ all the entries twice.",
          "options": [
            "reviewed",
            "have reviewed",
            "review",
            "had reviewed"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① by the time 加过去动作 announced，审阅先于宣布；② 先于过去完成的动作用过去完成时 had reviewed；③ reviewed 是一般过去时，have reviewed 是现在完成时，review 是一般现在时，均未体现先后关系。",
          "syllabusId": "en-08",
          "passage": "Last autumn, the writing club on campus held a three-day short-story contest. Students submitted their drafts to the club mailbox, and a panel of three teachers read every entry carefully before the final ranking. Several works about campus life attracted warm applause from the audience. The club plans to invite a published writer to give a public lecture next spring, and the winning stories will be printed in the yearly student magazine.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c02",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The winning stories ______ in the yearly student magazine next spring.",
          "options": [
            "will print",
            "will be printed",
            "are printing",
            "has been printed"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① next spring 提示一般将来时；② stories 是 print 的承受者，将来被动为 will be printed；③ will print 是主动将来时，are printing 是主动进行时，has been printed 是现在完成被动，语态或时间不匹配。",
          "syllabusId": "en-09",
          "passage": "Last autumn, the writing club on campus held a three-day short-story contest. Students submitted their drafts to the club mailbox, and a panel of three teachers read every entry carefully before the final ranking. Several works about campus life attracted warm applause from the audience. The club plans to invite a published writer to give a public lecture next spring, and the winning stories will be printed in the yearly student magazine.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c03",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ by the audience's warm applause, the finalists stood on the stage and bowed.",
          "options": [
            "Encouraged",
            "Encouraging",
            "To encourage",
            "Encourage"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 已有谓语 stood，空格作句首状语；② 逻辑主语 the finalists 是 encourage 的承受者，表被动用过去分词 Encouraged；③ Encouraging 是主动进行，To encourage 表目的，Encourage 是动词原形，施受关系不符。",
          "syllabusId": "en-10",
          "passage": "Last autumn, the writing club on campus held a three-day short-story contest. Students submitted their drafts to the club mailbox, and a panel of three teachers read every entry carefully before the final ranking. Several works about campus life attracted warm applause from the audience. The club plans to invite a published writer to give a public lecture next spring, and the winning stories will be printed in the yearly student magazine.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c04",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "A published writer will be invited to the campus ______ a public lecture on short-story writing.",
          "options": [
            "giving",
            "given",
            "to give",
            "give"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 已有谓语 will be invited，空格表邀请的目的；② 表目的或将来动作用不定式 to give；③ giving 是现在分词表伴随，given 是过去分词表被动完成，give 是动词原形，都不能作目的状语。",
          "syllabusId": "en-10",
          "passage": "Last autumn, the writing club on campus held a three-day short-story contest. Students submitted their drafts to the club mailbox, and a panel of three teachers read every entry carefully before the final ranking. Several works about campus life attracted warm applause from the audience. The club plans to invite a published writer to give a public lecture next spring, and the winning stories will be printed in the yearly student magazine.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c05",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence about the contest is correct?",
          "options": [
            "Because the entries were varied, so the judges had a hard choice.",
            "Although the contest lasted three days, but the organizers felt satisfied.",
            "The entries were varied, so the judges had a hard choice.",
            "Although the stories were short, but they touched many readers."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 先通读四个选项，检查连词是否叠加；② because/so、although/but 都不在同一句连用；③ C 只用 so 连接结果分句，主句独立陈述，语法正确；④ A 重复 because 与 so，B、D 重复 although 与 but，属连词叠加错误，需删去后者，故选 C。",
          "syllabusId": "en-22",
          "passage": "Last autumn, the writing club on campus held a three-day short-story contest. Students submitted their drafts to the club mailbox, and a panel of three teachers read every entry carefully before the final ranking. Several works about campus life attracted warm applause from the audience. The club plans to invite a published writer to give a public lecture next spring, and the winning stories will be printed in the yearly student magazine.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c06",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The librarian ______ three reading activities in the community since last winter.",
          "options": [
            "held",
            "has held",
            "had held",
            "holds"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① since last winter 是从过去起点延续到现在的标志；② 延续到现在的动作用现在完成时 has held；③ held 是一般过去时，had held 是过去完成时（需过去参照），holds 是一般现在时，均与 since 语境不符。",
          "syllabusId": "en-08",
          "passage": "Last winter, a group of volunteers turned an empty shop near the old park into a small community library. Books were collected from local residents, and wooden shelves were built by hand over two weekends. The library opens every evening except Mondays. Readers may borrow up to three books at a time, and the books should be returned within two weeks. The librarian has held three reading activities in the community since last winter.",
          "passageLabel": "Text 2"
        },
        {
          "id": "en2c07",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The volunteers ______ the empty shop into a library before the winter holiday began.",
          "options": [
            "converted",
            "have converted",
            "convert",
            "had converted"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① before the holiday began 是过去时间参照，改造先于假期开始；② 先于过去动作完成用过去完成时 had converted；③ converted 是一般过去时，have converted 是现在完成时，convert 是一般现在时，未体现先后。",
          "syllabusId": "en-08",
          "passage": "Last winter, a group of volunteers turned an empty shop near the old park into a small community library. Books were collected from local residents, and wooden shelves were built by hand over two weekends. The library opens every evening except Mondays. Readers may borrow up to three books at a time, and the books should be returned within two weeks. The librarian has held three reading activities in the community since last winter.",
          "passageLabel": "Text 2"
        },
        {
          "id": "en2c08",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Wooden shelves ______ by hand over two weekends.",
          "options": [
            "built",
            "were built",
            "have built",
            "are built"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① shelves 是 build 的承受者，用被动；② 短文叙述过去的事，被动用一般过去时 were built；③ built 是主动过去式，have built 是主动完成时，are built 是现在被动，语态或时态不符。",
          "syllabusId": "en-09",
          "passage": "Last winter, a group of volunteers turned an empty shop near the old park into a small community library. Books were collected from local residents, and wooden shelves were built by hand over two weekends. The library opens every evening except Mondays. Readers may borrow up to three books at a time, and the books should be returned within two weeks. The librarian has held three reading activities in the community since last winter.",
          "passageLabel": "Text 2"
        },
        {
          "id": "en2c09",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ from local residents, the books filled the shelves of the small library.",
          "options": [
            "Collected",
            "Collecting",
            "To collect",
            "Collect"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 已有谓语 filled，空格作句首状语；② 逻辑主语 the books 是 collect 的承受者，表被动完成用过去分词 Collected；③ Collecting 是主动进行，To collect 表目的，Collect 是动词原形，施受关系不符。",
          "syllabusId": "en-10",
          "passage": "Last winter, a group of volunteers turned an empty shop near the old park into a small community library. Books were collected from local residents, and wooden shelves were built by hand over two weekends. The library opens every evening except Mondays. Readers may borrow up to three books at a time, and the books should be returned within two weeks. The librarian has held three reading activities in the community since last winter.",
          "passageLabel": "Text 2"
        },
        {
          "id": "en2c10",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence about the library has a double-predicate problem?",
          "options": [
            "The volunteers opened the shop and painted the walls white.",
            "Readers choose a book and sit quietly by the window.",
            "The librarian entered the room placed a stack of new books on the desk.",
            "The children joined the activity held in the community hall."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 简单句只能有一个谓语；② C 中 entered 与 placed 两个谓语并列却缺连词，应改为 entered... and placed...，属双谓语错误；③ A、B 由 and 连接并列谓语，D 的 held 是过去分词作定语，结构规范。",
          "syllabusId": "en-22",
          "passage": "Last winter, a group of volunteers turned an empty shop near the old park into a small community library. Books were collected from local residents, and wooden shelves were built by hand over two weekends. The library opens every evening except Mondays. Readers may borrow up to three books at a time, and the books should be returned within two weeks. The librarian has held three reading activities in the community since last winter.",
          "passageLabel": "Text 2"
        }
      ]
    }
  },
  {
    "id": 3,
    "no": "03",
    "title": "从句与特殊句式",
    "sub": "从句定位、虚拟语气、倒装强调与主谓一致的分步判据",
    "minutes": "8 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第一部分·选择题（语法）；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n      <p>模块 02 你已能先认出时态、被动语态和非谓语动词的句子主干。本模块再进一步：处理各类从句，以及倒装、强调、主谓一致这些特殊句式。做题先划主干，判断从句在主干里的角色，再按规则选形式。</p>\n      <h3>方法总览：看到什么题，用什么招</h3>\n      <table>\n        <thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n        <tbody>\n          <tr><td>定语从句</td><td>先行词（人/物/时间/地点名词）后接从句，选项为关系词</td><td>找先行词 → 放回从句还原 → 补缺并看成分</td><td>缺主/宾用代词，缺所属用 whose，缺状语用副词；及物动词后缺宾语不能用 where/when</td></tr>\n          <tr><td>名词性从句</td><td>空格在主/宾/表/同位语位置，选项 that/what/whether/连接词</td><td>看位置定性 → 看从句成分 → 看词义 → 看语序时态</td><td>成分齐全用 that；缺主/宾/表用 what/who；“是否”用 whether；从句用陈述语序</td></tr>\n          <tr><td>状语从句</td><td>两个分句间挖空，选项为从属连词</td><td>拆主从 → 译主从句判逻辑 → 选连词 → 查时态</td><td>先定逻辑再选词；时间/条件主将从现；although 不搭 but，because 不搭 so</td></tr>\n          <tr><td>虚拟语气</td><td>含 would/should/could/might；if 条件句；wish/suggest/order 等</td><td>定相反时间 → 套三时公式 → 查含蓄条件与建议命令类</td><td>现在 did/were→would do；过去 had done→would have done；建议命令类用 (should) do</td></tr>\n          <tr><td>倒装与强调</td><td>句首否定词/only+状语；It is/was…that/who…</td><td>标触发词 → 助动词/be 提前；强调句去框架还原</td><td>去框架后句子完整才是强调句；指人可用 who，其余用 that；only 修饰主语不倒装</td></tr>\n          <tr><td>主谓一致</td><td>谓语单复数挖空；主语后带插入短语；并列连词；there be</td><td>划掉插入短语找真主语 → 定语法/意义/就近原则 → 看齐对应主语</td><td>就远随前面主语，就近随紧邻主语；动名词/不定式/从句作主语用单数</td></tr>\n        </tbody>\n      </table>\n      <h3>方法 1｜定语从句：还原—补缺—看成分</h3>\n      <p><b>什么时候用：</b>空格前有指人、指物、时间或地点的名词，选项为关系代词、whose 或关系副词。</p>\n      <ol>\n        <li>找先行词：关系词前面最近的那个名词；指代整个主句时，先行词就是整句话。</li>\n        <li>还原：把先行词放回从句内部，看看从句缺什么成分。</li>\n        <li>补缺：缺主语或宾语填关系代词；缺“谁的”填 whose；主谓宾已经完整、只缺状语填关系副词。</li>\n        <li>分流：指人用 who/whom，指物用 which/that；介词后面只能用 which（物）或 whom（人），非限制性从句（逗号后）不用 that。</li>\n      </ol>\n      <p><b>判据：</b>先行词放回从句后，及物动词后仍无宾语就必须用代词，不能用 where/when；从句主谓宾完整、先行词只作状语才用 where/when。</p>\n      <table>\n        <thead><tr><th>先行词</th><th>作主/宾语</th><th>作所属定语</th><th>作状语</th></tr></thead>\n        <tbody>\n          <tr><td>人</td><td>who / whom / that</td><td>whose</td><td>—</td></tr>\n          <tr><td>物</td><td>which / that</td><td>whose</td><td>—</td></tr>\n          <tr><td>时间/地点</td><td>—</td><td>—</td><td>when / where（= 介词 + which）</td></tr>\n        </tbody>\n      </table>\n      <p><b>正例：</b>The engineer <b>who</b> designed the system once taught at our college.（先行词作从句主语）；The town <b>where</b> I grew up has changed a lot.（where 作地点状语）。</p>\n      <p><b>反例：</b>The factory <b>where</b> we visited yesterday is large. 错在 visited 缺宾语，应改 that/which；见地点名词就填 where 是常见误判。</p>\n      <h3>方法 2｜名词性从句：四看定位</h3>\n      <p><b>什么时候用：</b>空格在主/宾/表/同位语位置，选项为 that/what/whether/who/when 等引导词。</p>\n      <ol>\n        <li>看位置：先判定是主语从句、宾语从句、表语从句还是同位语从句。</li>\n        <li>看成分：从句缺主语、宾语或表语，用连接代词；缺状语用连接副词；成分齐全才可能填 that。</li>\n        <li>看词义：陈述事实用 that；“……的东西/事情”用 what；“是否”用 whether/if。</li>\n        <li>看语序时态：从句一律陈述语序；主句过去时，从句用相应过去时态。</li>\n      </ol>\n      <p><b>判据：</b>从句单独抄出，主谓宾齐全才可能填 that；缺主/宾/表用 what/who 等；介词后、句首、与 or not 连用、后接 to do 只用 whether。</p>\n      <p><b>正例：</b><b>What</b> he said at the meeting surprised everyone.（what 作 said 的宾语）；<b>Whether</b> we go depends on the weather.（句首用 whether）。</p>\n      <p><b>反例：</b><b>That</b> he needs is a new laptop. 错在 needs 缺宾语，应改为 what；I don't know where <b>is he</b>. 错在疑问语序，应为 where he is。</p>\n      <h3>方法 3｜状语从句：拆主从—判逻辑—选连词—查时态</h3>\n      <p><b>什么时候用：</b>两分句间挖空，选项为时间、条件、原因、让步、目的等从属连词。</p>\n      <ol>\n        <li>拆主从：找出两个谓语，确定从句从哪里到哪里。</li>\n        <li>判逻辑：主从句分别译成中文，归入时间、条件、原因、让步、目的、结果、地点等关系。</li>\n        <li>选连词：按逻辑关系匹配从属连词，不看空前后一词就填。</li>\n        <li>查时态：时间、条件从句主将从现；since 搭配完成时；主从句主语一致含 be 时可省略。</li>\n      </ol>\n      <p><b>判据：</b>先定逻辑再选词；although 不搭 but，because 不搭 so；unless = if not；句中已有否定不再叠用 unless。</p>\n      <p><b>正例：</b>You will miss the train <b>unless</b> you hurry up.；<b>Although</b> he was tired, he kept working.</p>\n      <p><b>反例：</b><b>Although</b> it was raining, <b>but</b> we went out. 错在二者同现；<b>If</b> it will rain tomorrow, we stay home. 错在条件从句误用将来时。</p>\n      <h3>方法 4｜虚拟语气：定时—套式—查含蓄</h3>\n      <p><b>什么时候用：</b>含 would/should/could/might；出现 if 条件句、wish，或 suggest/order/demand/insist 等建议命令要求动词。</p>\n      <ol>\n        <li>定时：判断与现在、过去还是将来事实相反。</li>\n        <li>套公式：按下表选主从句形式；主从句时间不一致（错综虚拟）时，各自按所指时间选形式。</li>\n        <li>查含蓄：without/but for/otherwise 暗示虚拟；省略 if 时把 were/had/should 提到主语前。</li>\n        <li>建议命令类：从句用 (should) + 动词原形，should 可省略。</li>\n      </ol>\n      <table>\n        <thead><tr><th>相反时间</th><th>if 从句形式</th><th>主句形式</th></tr></thead>\n        <tbody>\n          <tr><td>现在</td><td>did（be 用 were）</td><td>would/could/might do</td></tr>\n          <tr><td>过去</td><td>had done</td><td>would/could/might have done</td></tr>\n          <tr><td>将来</td><td>did / were to do / should do</td><td>would/could/might do</td></tr>\n        </tbody>\n      </table>\n      <p><b>正例：</b>If I <b>had studied</b> harder, I <b>would have passed</b> the test.；The teacher suggested that the meeting <b>(should) be put</b> off.</p>\n      <p><b>反例：</b>If I <b>were</b> you, I <b>will</b> accept the offer. 错在现在虚拟主句应为 would do；He suggested that we <b>went</b> early. 错在应用 (should) go。</p>\n      <h3>方法 5｜倒装与强调：触发词排查＋去框架还原</h3>\n      <p><b>什么时候用：</b>句首有否定词、only+状语、so/such…that、so/neither/nor；或句子以 It is/was…that/who… 开头。</p>\n      <ol>\n        <li>标触发词：句首是否有否定词、only+状语等倒装触发信号。</li>\n        <li>部分倒装：把助动词、情态动词或 be 提至主语前，实义动词留在主语后面；再核对主谓一致与时态。</li>\n        <li>记边界：not only…but also 只倒前半句；only 修饰主语时不倒装；方位短语句首、谓语为 be/lie/stand/sit 时用完全倒装。</li>\n        <li>强调句判别：标出 It is/was 与 that/who 框架，去掉框架把剩余部分按原序排列。</li>\n      </ol>\n      <p><b>判据：</b>去框架后能组成完整句子才是强调句；被强调部分指人可用 who，其余一律 that；强调时间、地点状语后仍用 that，不用 when/where。</p>\n      <p><b>正例：</b><b>Never have I</b> read such an interesting book.；<b>It was</b> in 2019 <b>that</b> he graduated.（还原 He graduated in 2019.）</p>\n      <p><b>反例：</b><b>Never I have</b> seen such a film. 错在未倒装；It was yesterday <b>where</b> I met her. 错在强调时间状语后应用 that。</p>\n      <h3>方法 6｜主谓一致：划插入—定原则—看齐</h3>\n      <p><b>什么时候用：</b>谓语单复数挖空；主语后带 with/as well as/together with 等插入短语；出现并列连词、there be 或分数百分数加 of。</p>\n      <ol>\n        <li>划掉 with/together with/as well as/but/except 等插入短语（不参与定数），找出真正主语。</li>\n        <li>定原则：语法一致（单数、不可数、动名词、不定式、从句作主语用单数）；意义一致（集体名词、the+adj、people/police/cattle）；就近一致（or/either…or/neither…nor/not only…but also/there be）。</li>\n        <li>看齐对应主语后定时态，写出谓语形式。</li>\n      </ol>\n      <p><b>判据：</b>就远随前面主语，就近随紧邻主语；a number of 接复数谓语，the number of 接单数谓语；分数百分数按 of 后名词定单复。</p>\n      <p><b>正例：</b>The teacher, together with her students, <b>is</b> visiting the museum.；Neither the students nor the teacher <b>knows</b> the answer.</p>\n      <p><b>反例：</b>The teacher with his students <b>are</b> coming. 错在就远应用 is；Neither he nor his friends <b>is</b> invited. 错在就近应用 are。</p>\n      <h3>模板与自查清单（交卷前照着做）</h3>\n      <ul>\n        <li>定从先把先行词放回从句，缺主/宾才用代词，别见时间地点就填 when/where。</li>\n        <li>名从从句单独抄出查成分，缺主/宾/表才用 what/who，从句用陈述语序。</li>\n        <li>状从先译主从句定逻辑再选词；although 不搭 but，because 不搭 so。</li>\n        <li>虚拟先标相反时间，过去虚拟主句别漏 have done；建议命令类用 (should) 原形。</li>\n        <li>强调句先去框架还原，句子完整才选 that/who；only+状语句首才部分倒装。</li>\n        <li>主谓一致先划掉插入短语，再分就远就近；回代通读单复数与时态。</li>\n      </ul>\n      <h3>考场动作（时间与顺序）</h3>\n      <p>本板块建议用时 5—7 分钟，单题 30—45 秒：定从、名从各约 40 秒，状从约 30 秒，虚拟约 45 秒，强调、倒装、一致各约 30 秒。动作顺序：先读全句判定考点归属 → 按对应方法分步操作 → 选项回代通读 → 拿不准的题做标记，做完集中复查，单题不纠缠。交卷前重点回看：关系词成分是否判反、名从语序是否写成疑问式、虚拟时间是否倒退正确、倒装助动词是否提前、谓语单复数是否被插入短语带偏。</p>\n      <div class=\"note-box\">常见错因：① 见地点/时间名词就填 where/when，没先查从句是否缺宾语；先还原从句再补缺。② that 与 what 混淆：that 只连接不作成分，what 必须作主/宾/表。③ 虚拟时态倒退记混：过去虚拟主句漏 have done，现在虚拟误用 will do；建议命令类漏用 (should) 原形。④ 主谓一致被插入短语带偏，分不清就近还是就远。</div>\n      <details class=\"think\"><summary>想一想：“This is the courtyard where I grew up.” 里 where 能换成 which 吗？</summary><p>不能直接换。where 在从句中作地点状语（= in which）；若改用 which，需要补上介词，写成 the courtyard in which I grew up。判断关键仍是从句成分：I grew up 主谓完整，不缺宾语，所以用副词 where。</p></details>\n      <h3>下一步</h3>\n      <p>掌握从句与特殊句式后，进入模块 04《完形填空：语境与搭配》——在完整语篇里同时看上下文逻辑、搭配与句式结构；本模块的成分分析与连词判断，是完形选连接词和句子结构的基础。</p>",
    "tip": "先找主干再定从句角色：定从还原—补缺—看成分；名从四看定位、陈述语序；状从先判逻辑再选词；虚拟先标相反时间套公式；强调句去框架还原、only+状语句首部分倒装；主谓一致先划插入短语再分就远就近。",
    "mini": {
      "id": "en3m",
      "topic": "从句与特殊句式",
      "q": "The café ______ we visited after the concert has been open since last spring.",
      "options": [
        "where",
        "which",
        "who",
        "whose"
      ],
      "answer": 1,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "① 找先行词 café 指物；② 还原从句：we visited the café，visited 缺宾语；③ 缺宾语用关系代词 which，where 只能作状语；④ 选 which。干扰项 who 指人，whose 表所属，where 作地点状语，从句这里并不缺状语。",
      "syllabusId": "en-11"
    },
    "levels": {
      "basic": [
        {
          "id": "en3b01",
          "topic": "从句与特殊句式",
          "q": "The engineer ______ designed this network system used to teach at our college.",
          "options": [
            "which",
            "who",
            "whom",
            "whose"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 找先行词 engineer 指人；② 还原从句：the engineer designed the system，从句缺主语；③ 指人作主语用主格 who；④ 选 who。干扰项 which 指物，whom 作宾语，whose 表所属，都不能在从句中作主语。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3b02",
          "topic": "从句与特殊句式",
          "q": "The evenings ______ we spent reviewing the class notes turned out to be very useful.",
          "options": [
            "which",
            "when",
            "where",
            "whose"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 先行词 evenings 指时间；② 还原：we spent the evenings reviewing notes，spent 缺宾语；③ 缺宾语用关系代词 which，不能用 when；④ 选 which。干扰项 when 作时间状语，where 作地点状语，whose 表所属，从句这里并不缺状语。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3b03",
          "topic": "从句与特殊句式",
          "q": "______ surprised the audience was the speed with which the result appeared on screen.",
          "options": [
            "That",
            "What",
            "Whether",
            "Which"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空格在主语从句位置，was 是主句谓语；② 从句 surprised 缺主语；③ 缺主语用 What 并引导主语从句；④ 选 What。干扰项 that 只连接不作成分，whether 表是否，which 表选择，都不能充当 surprised 的主语。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3b04",
          "topic": "从句与特殊句式",
          "q": "The guide explained to visitors ______ the castle had been built nearly six hundred years ago.",
          "options": [
            "what",
            "which",
            "that",
            "whether"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空格在宾语从句位置；② 从句 the castle had been built 主谓齐全，不缺主/宾/表；③ 陈述事实用 that 连接；④ 选 that。干扰项 what、which 需在从句中作主/宾语，whether 表是否，句意上是陈述事实，故不符。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3b05",
          "topic": "从句与特殊句式",
          "q": "______ the rain stopped, the children ran out to play in the garden.",
          "options": [
            "Unless",
            "Although",
            "Because",
            "As soon as"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 拆出两个谓语 stopped 和 ran；② 译成中文是“雨一停，孩子们就跑出去玩”，时间紧接关系；③ 用 As soon as 引导时间状语从句；④ 选 As soon as。干扰项 unless 表条件，although 表让步，because 表原因，都不表示时间上的紧接。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3b06",
          "topic": "从句与特殊句式",
          "q": "The two teams practiced together every day ______ they could cooperate smoothly in the final match.",
          "options": [
            "so that",
            "unless",
            "although",
            "because"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 拆出 practiced 和 could cooperate；② 后半句是目的“以便决赛配合顺畅”；③ so that 引导目的状语从句；④ 选 so that。干扰项 unless 表条件，although 表让步，because 表原因，均不表达目的。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3b07",
          "topic": "从句与特殊句式",
          "q": "If she ______ more careful in the lab, she would not have broken the glass tube.",
          "options": [
            "was",
            "had been",
            "is",
            "were"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 主句 would not have broken 是过去虚拟形式；② 从句与过去事实相反，用 had done；③ be 动词形式为 had been；④ 选 had been。干扰项 was/were 用于现在虚拟，is 是陈述语气，都不匹配过去虚拟的公式。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3b08",
          "topic": "从句与特殊句式",
          "q": "It was the student's own draft outline ______ helped him finish the essay on time.",
          "options": [
            "where",
            "which",
            "that",
            "who"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 标出 It was… 框架；② 去框架还原：The student's own draft outline helped him finish the essay on time，句子完整；③ 被强调部分指物，用 that；④ 选 that。干扰项 where、which 引导定语从句，who 指人，本句是强调句结构，不用这些连接词。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3b09",
          "topic": "从句与特殊句式",
          "q": "Seldom ______ such a clearly written instruction manual before we bought this device.",
          "options": [
            "we had seen",
            "we saw",
            "did we see",
            "had we seen"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① Seldom 是否定副词置句首，触发部分倒装；② 时间状语 before we bought 指过去之前，用过去完成时；③ 助动词 had 提前到主语前，即 had we seen；④ 选 had we seen。干扰项 we had seen 未倒装，we saw 时态与语序都错，did we see 是一般过去时倒装，不匹配完成时。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3b10",
          "topic": "从句与特殊句式",
          "q": "The package, together with the two brochures, ______ on the desk this morning.",
          "options": [
            "are",
            "were",
            "was",
            "have been"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 划掉插入短语 together with the two brochures，真主语是 the package（单数）；② 就远原则谓语随前面的单数主语；③ 今天早上发生的事用过去式 was；④ 选 was。干扰项 are、were、have been 都是复数形式，与就远原则不符。",
          "syllabusId": "en-16"
        }
      ],
      "improve": [
        {
          "id": "en3i01",
          "topic": "从句与特殊句式",
          "q": "This is the small courtyard in ______ the retired professor has kept his potted orchids for two decades.",
          "options": [
            "which",
            "that",
            "where",
            "whom"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 先行词 courtyard 指物；② 介词 in 前置，介词后只能用 which；③ in which = in the courtyard，作地点状语；④ 选 which。干扰项 that 不能紧跟介词，where 是副词前面不加介词，whom 指人，均不符。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3i02",
          "topic": "从句与特殊句式",
          "q": "The young nurses, most of ______ had joined the hospital the year before, accepted the night shift.",
          "options": [
            "who",
            "whom",
            "which",
            "whose"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 先行词 nurses 指人；② 介词 most of 后需用宾格；③ 指人作介词宾语用 whom；④ 选 whom。干扰项 who 是主格不能作介词宾语，which 指物，whose 表所属，都不能与 most of 搭配指代护士。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3i03",
          "topic": "从句与特殊句式",
          "q": "The practical question is ______ we can collect enough reference material before the paper is due.",
          "options": [
            "that",
            "what",
            "whether",
            "which"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 空格在表语从句位置；② 从句成分齐全，句意是“能否在截稿前凑齐资料”，表是否；③ 用 whether；④ 选 whether。干扰项 that 引导陈述事实，what、which 需在从句中作主/宾语，本句不缺主宾，故不符。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3i04",
          "topic": "从句与特殊句式",
          "q": "The coach told the newcomers ______ made the training schedule for the whole season.",
          "options": [
            "that what",
            "that",
            "what",
            "who"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 空格在宾语从句位置；② 从句 made 缺主语；③ 缺主语用 what 引导并充当主语；④ 选 what。干扰项 that 不作成分，that what 连接词重复，who 表“谁”、句意不通，均不能作 made 的主语。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3i05",
          "topic": "从句与特殊句式",
          "q": "Please reply to the invitation ______ you receive the confirmation email.",
          "options": [
            "as soon as",
            "unless",
            "although",
            "so that"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 拆出 reply 和 receive；② 句意是“一收到确认邮件就回复”，时间紧接；③ as soon as 引导时间状语从句；④ 选 as soon as。干扰项 unless 表条件，although 表让步，so that 表目的，都不表示时间紧接。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3i06",
          "topic": "从句与特殊句式",
          "q": "______ the experiment had failed several times, the researcher kept adjusting the method.",
          "options": [
            "Because",
            "Unless",
            "Although",
            "So that"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 拆出 had failed 和 kept adjusting；② 前后是让步关系“尽管失败多次，仍继续调整”；③ Although 引导让步状语从句；④ 选 Although。干扰项 because 表原因，unless 表条件，so that 表目的，均不表达让步。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3i07",
          "topic": "从句与特殊句式",
          "q": "I wish I ______ the full essay draft before the holiday began, but I had no spare time then.",
          "options": [
            "wrote",
            "have written",
            "write",
            "had written"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① wish 后宾语从句，before the holiday began 表明指过去；② 对过去事实的虚拟用 had done；③ 即 had written；④ 选 had written。干扰项 wrote 是过去式，have written 是现在完成时，write 是原形，都不表示与过去事实相反的虚拟。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3i08",
          "topic": "从句与特殊句式",
          "q": "The committee demanded that every proposal ______ in written form before Friday.",
          "options": [
            "submits",
            "submit",
            "submitting",
            "has submitted"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① demanded 是要求类动词；② 其后宾语从句用 (should) + 动词原形，should 可省；③ 原形为 submit；④ 选 submit。干扰项 submits 是第三人称单数，submitting 是非谓语，has submitted 是完成时，均不符合建议命令类虚拟的形式要求。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3i09",
          "topic": "从句与特殊句式",
          "q": "Rarely ______ a grammar rule be mastered without several rounds of review.",
          "options": [
            "a learner does",
            "does a learner",
            "a learner",
            "can a learner"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① Rarely 否定副词置句首，触发部分倒装；② 情态动词 can 提前到主语 a learner 之前；③ 即 can a learner；④ 选 can a learner。干扰项 a learner does 未倒装，does a learner 助动词 does 与情态含义不符，a learner 缺助动词，语序都不成立。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3i10",
          "topic": "从句与特殊句式",
          "q": "Either the textbook or these online recordings ______ students prepare for the unit test.",
          "options": [
            "helps",
            "help",
            "is helping",
            "has helped"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① either…or 连接主语，遵循就近原则；② 紧邻谓语的是 these online recordings（复数）；③ 谓语用复数 help；④ 选 help。干扰项 helps、is helping、has helped 都是单数形式，与就近原则不符。",
          "syllabusId": "en-16"
        }
      ],
      "challenge": [
        {
          "id": "en3c01",
          "topic": "从句与特殊句式",
          "q": "The members of the reading circle, half of ______ are working staff, gather every other weekend.",
          "options": [
            "who",
            "whom",
            "which",
            "whose"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 先行词 members 指人；② 介词 half of 后用宾格；③ 指人作介词宾语用 whom；④ 选 whom。干扰项 who 主格不能作介词宾语，which 指物，whose 表所属，均不能与 half of 搭配。",
          "passage": "Mr. Zhao, who has lived on this block for fifteen years, started a small reading circle in his spare time. The members gather every other weekend in a community hall, and most of the members are working staff who read during their breaks. The building once served as a small bookshop twenty years ago.",
          "passageLabel": "Passage 1",
          "syllabusId": "en-11"
        },
        {
          "id": "en3c02",
          "topic": "从句与特殊句式",
          "q": "The community hall in ______ the circle meets once stood as a small bookshop twenty years ago.",
          "options": [
            "which",
            "that",
            "where",
            "who"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 先行词 hall 指物；② 介词 in 前置，后只能用 which；③ in which = in the hall，作地点状语；④ 选 which。干扰项 that 不能紧跟介词，where 是副词前面不加介词，who 指人，均不符。",
          "passage": "Mr. Zhao, who has lived on this block for fifteen years, started a small reading circle in his spare time. The members gather every other weekend in a community hall, and most of the members are working staff who read during their breaks. The building once served as a small bookshop twenty years ago.",
          "passageLabel": "Passage 1",
          "syllabusId": "en-11"
        },
        {
          "id": "en3c03",
          "topic": "从句与特殊句式",
          "q": "______ the research team reported last week has reshaped how readers understand that old theory.",
          "options": [
            "That",
            "Whether",
            "What",
            "Which"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 主语从句位置，has reshaped 是主句谓语；② reported 缺宾语；③ 缺宾语用 What 并引导从句；④ 选 What。干扰项 that 只连接不作成分，whether 表是否，which 表选择，都不能作 reported 的宾语。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3c04",
          "topic": "从句与特殊句式",
          "q": "You cannot pass the listening section ______ you practice the recordings step by step first.",
          "options": [
            "so that",
            "although",
            "because",
            "unless"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 拆出 cannot pass 和 practice；② 句意“除非先逐步练习听力材料，否则过不了听力部分”，条件关系；③ unless = if not；④ 选 unless。干扰项 so that 表目的，although 表让步，because 表原因，均不构成该条件关系。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3c05",
          "topic": "从句与特殊句式",
          "q": "The speaker slowed down on purpose ______ every member of the audience could follow the argument.",
          "options": [
            "so that",
            "unless",
            "although",
            "because"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 拆出 slowed 和 could follow；② 后半句是目的“以便每位听众跟上论证”；③ so that 引导目的状语从句；④ 选 so that。干扰项 unless 表条件，although 表让步，because 表原因，均不表达目的。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3c06",
          "topic": "从句与特殊句式",
          "q": "Without the tutor's patient explanation, I ______ the tricky rule behind the formula.",
          "options": [
            "would not grasp",
            "would not have grasped",
            "will not grasp",
            "did not grasp"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① Without 短语暗示含蓄虚拟；② 句意指过去：要不是老师讲解，当时就理解不了，与过去事实相反；③ 主句用 would have done，即 would not have grasped；④ 选 would not have grasped。干扰项 would not grasp 对应现在虚拟，will not grasp 是陈述将来时，did not grasp 是陈述过去时，都不匹配含蓄过去虚拟。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3c07",
          "topic": "从句与特殊句式",
          "q": "The head teacher suggested that every student ______ one short reading note before the next class.",
          "options": [
            "writes",
            "writing",
            "write",
            "has written"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① suggested 是建议类动词；② 其后宾语从句用 (should) + 动词原形；③ 原形为 write；④ 选 write。干扰项 writes 是第三人称单数，writing 是非谓语，has written 是完成时，均不符合建议类虚拟的形式要求。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3c08",
          "topic": "从句与特殊句式",
          "q": "It was not until the sample data was verified ______ the conclusion be written into the report.",
          "options": [
            "when",
            "that",
            "which",
            "who"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 标出 It was not until…that 强调框架；② 去框架还原：The conclusion was written into the report after the sample data was verified，句子完整；③ not until 强调句后仍用 that；④ 选 that。干扰项 when 引导时间从句，which 指物定从，who 指人，都不用于强调结构。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3c09",
          "topic": "从句与特殊句式",
          "q": "Only after the reference list was checked twice ______ the draft be sent to the supervisor.",
          "options": [
            "we could",
            "could we",
            "we can",
            "can we"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① Only + 状语从句置于句首，主句部分倒装；② 动作发生在过去，情态动词用 could；③ could 提前到主语 we 前，即 could we；④ 选 could we。干扰项 we could 未倒装，we can 未倒装且时态错，can we 是现在时倒装，不匹配过去语境。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3c10",
          "topic": "从句与特殊句式",
          "q": "Not only the printed handout but also these recorded lectures ______ useful to first-year students.",
          "options": [
            "is",
            "was",
            "are",
            "has been"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① not only…but also 连接主语，遵循就近原则；② 紧邻谓语的是 these recorded lectures（复数）；③ 谓语用复数 are；④ 选 are。干扰项 is、was、has been 均为单数形式，与就近原则不符。",
          "syllabusId": "en-16"
        }
      ]
    }
  },
  {
    "id": 4,
    "no": "04",
    "title": "完形填空：语境与搭配",
    "sub": "通读抓基调，按逻辑、复现、搭配三类线索锁定每空",
    "minutes": "6 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第三部分·完形填空；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 01 你积累了高频词与词组搭配，模块 02、03 你能在单句里判断时态、语态、非谓语和从句。本模块把单句判断放进<b>完整短文</b>：完形答案常藏在前一句、后一句或段尾结论里。你要练的是先读懂整篇走向，再按线索和搭配锁定每个空。</p>\n<h3>方法总览：看到什么题，用什么招</h3>\n<table>\n<thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n<tbody>\n<tr><td>主旨基调题</td><td>首句完整无空；选项褒贬不一</td><td>读首句与段首句，圈主题词和情感词，记下方向</td><td>选项与话题、褒贬方向一致；方向相反优先排除</td></tr>\n<tr><td>逻辑关系题</td><td>句间有 but / however / because / so / then 等连接词</td><td>圈连接词，判转折/因果/时序/并列，再读前后语义方向</td><td>前后方向与连接词标示的关系匹配，冲突即排除</td></tr>\n<tr><td>复现线索题</td><td>前后出现同词、同根、近义、反义或上下义词</td><td>由近及远检索句内→句间→段落，圈出复现概念</td><td>选项与线索指同一概念场；形似同根但概念不符不算线索</td></tr>\n<tr><td>搭配短语题</td><td>动词+介词/副词，或名词、形容词+介词框架</td><td>先判词性与成分，再核搭配对象、介词副词与句型</td><td>搭配是硬约束须先成立；语义不矛盾，冲突时搭配优先</td></tr>\n<tr><td>词义辨析题</td><td>四选项词性相同、词义相近，单句都通顺</td><td>先预测词性与语义，再按词性、搭配、语境三关逐项排除</td><td>保留同时通过三关的一项，任一关不满足即排除</td></tr>\n<tr><td>复核回填题</td><td>第一遍跳过的难题、段尾结论空、含代词的句子</td><td>带答案通读，查通顺、连贯、搭配、指代，借后文反推</td><td>代入后通顺连贯、指代明确、搭配正确、首尾照应</td></tr>\n</tbody>\n</table>\n<h3>方法 1｜首句定主题，通读抓基调</h3>\n<p><b>什么时候用：</b>刚拿到题、还没看选项；首句完整不设空。</p>\n<ol>\n<li>只读文章不读选项：精读首句，划出主角、场景、核心事件。</li>\n<li>扫读段首句与段尾句，跳过空格，判断话题、情感正负和段落间关系。</li>\n<li>记下主题词与情感方向，作为后续选向的终裁基准。</li>\n</ol>\n<p><b>判据：</b>答案与记下的话题、褒贬方向一致；方向相反的选项先排除。<b>模板：</b>首句讲 ______，主角是 ______，情感偏 ______。<b>正例：</b>冷风中坚持刷墙的志愿者，基调正面，选 cheerful；<b>反例：</b>不读首句被生词带偏，选出与基调相反的 nervous。</p>\n<h3>方法 2｜逻辑关系词判定</h3>\n<p><b>什么时候用：</b>句中或相邻句出现 and / but / however / because / so / although / then / instead / therefore 等连接词。</p>\n<ol>\n<li>圈出连接词，判定并列、转折、因果、时序、对比或解释。</li>\n<li>读前后语义方向：转折对比要求相反，因果要求前因后果，并列顺承要求同向。</li>\n<li>按关系方向选词：转折句答案常与前文情感相反，因果句承接结果或原因。</li>\n</ol>\n<p><b>判据：</b>代入后前后方向与连接词标示的关系一致；冲突即排除。<b>模板：</b>连接词是 ______，表 ______ 关系，前句说 ______，后句应同向或反向。<b>正例：</b>起初害怕、练后放松，由 but 转折；<b>反例：</b>忽略 but 要求相反，选成同向的因果词。</p>\n<h3>方法 3｜复现与同义反义线索检索</h3>\n<p><b>什么时候用：</b>前后出现与选项同形、同根、近义、反义或上下义的概念词，主题词反复出现。</p>\n<ol>\n<li>由近及远检索：先句内，再前后一两句，仍不行再看段落主题与首尾照应。</li>\n<li>圈出线索概念：原词、同根词、同义词、近义词、反义词、上下义词。</li>\n<li>确认选项与线索指同一概念（或对立概念）再落笔；线索冲突时以主旨为准。</li>\n</ol>\n<p><b>判据：</b>选项与复现线索属同一概念场；形似同根但概念不符不算线索。<b>模板：</b>第 ____ 句出现 ____（线索词），构成复现/同义/反义/上下义，故选 ____。<b>正例：</b>花园果树复现，选 fruits；<b>反例：</b>抓到同根词就选，没核对概念是否一致。</p>\n<h3>方法 4｜固定搭配与短语动词锁定</h3>\n<p><b>什么时候用：</b>空格是“动词+介词/副词”的短语动词，或处于“名词/形容词+介词”框架中；四选项近义但搭配对象不同。</p>\n<ol>\n<li>先拆结构：判断所需词性、及物与否、后接成分。</li>\n<li>核对搭配对象：动词后接哪个介词/副词，名词、形容词习惯接什么介词，句型是否成立。</li>\n<li>搭配成立后再代入语义；语义矛盾时，短语再常见也不选。</li>\n</ol>\n<p><b>判据：</b>搭配为硬约束，必须先成立；三层冲突时以语法搭配优先。</p>\n<table>\n<thead><tr><th>框架</th><th>不可替换部分</th><th>例句</th></tr></thead>\n<tbody>\n<tr><td>pay attention to</td><td>介词 to、名词 attention</td><td>Pay attention to the notes at the bottom.</td></tr>\n<tr><td>depend on</td><td>介词 on</td><td>Success depends on careful preparation.</td></tr>\n<tr><td>stop sb. from doing</td><td>介词 from</td><td>Worry should not stop you from trying.</td></tr>\n<tr><td>bring sth. back to life</td><td>动词 bring、副词 back</td><td>Care can bring a dead space back to life.</td></tr>\n</tbody>\n</table>\n<h3>方法 5｜先预测再对选项，逐项排除</h3>\n<p><b>什么时候用：</b>四选项词性相同、词义相近，单句内都可能通顺。</p>\n<ol>\n<li>不看选项，先读空的前后成分，预测所需词性与大致语义。</li>\n<li>形成自己的候选词或方向后，再对照四个选项。</li>\n<li>逐项排除：词性不符先剔，搭配不成立再剔，方向矛盾最后剔，保留三关都过的一项。</li>\n</ol>\n<p><b>判据：</b>保留项同时通过词性、搭配、语境三关；任一关不满足即排除，不靠“读着顺”定案。</p>\n<h3>方法 6｜代入通读复核，查连贯与指代</h3>\n<p><b>什么时候用：</b>所有空初步填完；跳过的难题待回填；段尾结论句、含代词的句子需核对。</p>\n<ol>\n<li>带已选答案通读，不再改看选项：查通顺、衔接连贯、逻辑转承是否符合。</li>\n<li>核对语法搭配：时态、单复数、介词、句型是否正确。</li>\n<li>核对指代：it / they / this / these 的先行词是否明确，单复数、有生命性是否一致。</li>\n<li>回头解标记难题：借后文或段际结论反推，检查首尾照应。</li>\n</ol>\n<p><b>判据：</b>代入后通顺、连贯、指代无歧义、搭配正确、与首尾照应；发现矛盾立即回改。</p>\n<h3>模板与自查清单（交卷前照着做）</h3>\n<ul>\n<li>首句圈出主题词与情感方向，写下一句话基调。</li>\n<li>每个空先预测词性和语义，再对照选项。</li>\n<li>逻辑连接词先圈出，判断转折/因果/时序/并列方向。</li>\n<li>复现线索由近及远划线，确认概念一致再落笔。</li>\n<li>搭配题先核介词、副词与句型框架，再看词义。</li>\n<li>难题做标记跳过，不卡在一个空上纠结。</li>\n<li>填完带答案通读，核对指代单复数与时态。</li>\n<li>首尾照应检查一遍，与基调相反的选项回改。</li>\n</ul>\n<h3>考场动作（时间与顺序）</h3>\n<p>本板块建议约 8 分钟，按三遍分配：第一遍约 2 分钟通读，不看选项，抓主题与基调；第二遍约 5 分钟先易后难逐空作答，单空犹豫超过 1 分钟先跳过；第三遍约 1 分钟带答案复核、回填标记空。拿不准的空先往下读，借后文复现词和结论句回头解；到时间上限即停手，把时间留给后续大题。</p>\n<div class=\"note-box\">常见错因：① 拿题就逐空看选项，未读语篇先被选项带节奏；纠正：先花 2 分钟通读首句和段首句再动笔。② 只盯空格所在句，不向前向后找线索；纠正：每空至少回读前后各一句。③ 凭语感勾选、说不出证据，忽略介词、副词、时态与搭配；纠正：说出排除另外三项的搭配或线索理由。</div>\n<details class=\"think\"><summary>想一想：四个实词放进单句都通顺，这一空先走哪一步？</summary><p>先走方法 5：不看选项预测词性与语义，再按词性、搭配、语境三关逐项排除；仍有两项接近时，回到方法 3 检索复现线索，最后用方法 6 代入通读核对，而不是凭第一感觉勾选。</p></details>\n<h3>下一步</h3>\n<p>模块 05《阅读理解：定位、主旨、推断与词义》会把阅读从“填一个词”扩展到“读懂整段并答题”，本模块练的通读抓基调、复现检索和句间逻辑判断，正是阅读定位与推断的基础。</p>",
    "tip": "先通读首句定主题与基调，再按“逻辑 → 复现 → 搭配 → 通读”四步填空；拿不准先跳过，借后文线索回填，交卷前带答案复核指代与连贯。",
    "mini": {
      "id": "en4m",
      "topic": "完形填空：语境与搭配",
      "q": "The draft looked rough at first, ______ after several revisions the whole class approved it.",
      "options": [
        "but",
        "so",
        "because",
        "therefore"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "① 看空前：初稿粗糙，空后：全班认可，语义方向相反；② 判定为转折关系；③ so、therefore 表因果结果，because 表原因，均不能连接前后相反；④ 选 but（然而）。",
      "syllabusId": "en-26"
    },
    "levels": {
      "basic": [
        {
          "id": "en4b01",
          "topic": "完形填空：语境与搭配",
          "q": "The morning practice felt long and tiring, ______ by the end of the week everyone looked forward to it.",
          "options": [
            "but",
            "so",
            "or",
            "because"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空前说练习又长又累，空后说大家开始期待，前后方向相反；② 判定为转折关系；③ so 表因果结果，or 表选择，because 表原因，都不能连接相反方向；④ 选 but。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b02",
          "topic": "完形填空：语境与搭配",
          "q": "Every weekend, Grandma prepares a jar of jam from the ______ growing in her garden.",
          "options": [
            "papers",
            "fruits",
            "keys",
            "books"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 由末句 garden 与 jam 检索复现线索；② 果酱由园中果实制成，属于同一概念场；③ papers 纸张、keys 钥匙、books 书籍都不能做果酱，与花园场景不符；④ 选 fruits。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b03",
          "topic": "完形填空：语境与搭配",
          "q": "The path was covered in fallen leaves; ______ the children kept slipping and laughing as they walked.",
          "options": [
            "however",
            "instead",
            "therefore",
            "still"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 前句落叶铺路，后句孩子不断打滑，前因后果；② 判定为因果关系，空后是结果；③ however 然而、instead 相反、still 仍然，均不承接结果；④ 选 therefore（因此）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b04",
          "topic": "完形填空：语境与搭配",
          "q": "The problem looked simple on the surface, yet it turned out to be far more ______ than the team had thought.",
          "options": [
            "gentle",
            "complex",
            "cheap",
            "quiet"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 由 yet 判定前后反义对比；② simple 的对立面应是“复杂”，符合“起初以为简单、实际更难”的对照；③ gentle 温和、cheap 便宜、quiet 安静，都不能与 simple 构成对照；④ 选 complex。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b05",
          "topic": "完形填空：语境与搭配",
          "q": "Despite the cold wind, the volunteers remained ______ and finished painting the wall before noon.",
          "options": [
            "nervous",
            "doubtful",
            "cheerful",
            "silent"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① Despite 提示语境为正面坚持；② 通读基调是积极完成任务；③ nervous 紧张、doubtful 怀疑、silent 沉默均为消极或中性，与基调相反；④ 选 cheerful（欢快的）。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b06",
          "topic": "完形填空：语境与搭配",
          "q": "Readers are advised to pay ______ to the author's notes at the bottom of each chapter.",
          "options": [
            "care",
            "notice",
            "focus",
            "attention"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 先拆结构：pay + 名词 + to 是固定框架；② pay attention to 为固定搭配“注意”，介词与名词均不可替换；③ care 与 focus 不接 to 构成此框架，notice 习惯搭配为 take notice of；④ 选 attention。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b07",
          "topic": "完形填空：语境与搭配",
          "q": "Success in this task depends largely ______ careful preparation rather than luck.",
          "options": [
            "in",
            "at",
            "on",
            "for"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 空格在 depend 之后，考查动词与介词搭配；② depend on 是固定搭配“依靠、取决于”；③ in、at、for 都不能与 depend 搭配，介词替换后框架不成立；④ 选 on。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b08",
          "topic": "完形填空：语境与搭配",
          "q": "It took him two afternoons to ______ the old radio he found in the basement.",
          "options": [
            "fix up",
            "put up",
            "give up",
            "take off"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 宾语是旧收音机，动作应为修理；② 短语动词 fix up 表示“修理、修整”；③ put up 张贴/搭建，give up 放弃，take off 起飞/脱下，语义与收音机不符；④ 选 fix up。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b09",
          "topic": "完形填空：语境与搭配",
          "q": "The campers set ______ a tent by the lake before the rain started.",
          "options": [
            "out",
            "up",
            "off",
            "down"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 宾语是帐篷，考查 set 短语动词；② set up 表示“搭起、支起”，与帐篷搭配成立；③ set out 出发，set off 动身，set down 放下，均不接帐篷作宾语；④ 选 up。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b10",
          "topic": "完形填空：语境与搭配",
          "q": "I noticed a stranger ______ at the door, reading the notice carefully.",
          "options": [
            "stands",
            "stood",
            "standing",
            "to stand"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 句中已有谓语 noticed，空格需作宾语补足语；② notice sb. doing sth. 表示注意到某人正在做，用现在分词；③ stands 三单谓语、stood 过去式谓语、to stand 不定式均不符合宾补结构；④ 选 standing。",
          "syllabusId": "en-27"
        }
      ],
      "improve": [
        {
          "id": "en4i01",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze A.",
          "options": [
            "quit",
            "sing",
            "wait",
            "arrive"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 首段讲第一节课手颤、泥团总滑下转盘，处境受挫；② 基调是“差点想放弃”；③ sing 唱歌、wait 等待、arrive 到达都不带受挫退出之意；④ 选 quit（放弃）。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze A",
          "passage": "Last spring, I signed up for a weekly pottery class, mostly to fill my weekends. The first lesson was harder than I expected. My hands trembled, and the clay kept slipping off the wheel. I almost decided to ____1____ after that first messy attempt.\n\nOur teacher did not push us to be perfect; she walked around each table and watched our hands work, saying, \"Feel the clay; it tells you what it wants.\" In the second month, my first small bowl finally came out smooth. I ____2____ it carefully all the way home.\n\nSome classmates dropped out saying the work was too slow and ____3____. Yet I look forward to Saturday evenings. The class has taught me to stay calm when things go wrong. A good potter does not ____4____ the wheel after one cracked bowl; she starts again with fresh clay. If you are thinking about joining a class, choose one that fits your own speed, ____5____ one that sounds impressive."
        },
        {
          "id": "en4i02",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze A.",
          "options": [
            "drove",
            "carried",
            "threw",
            "dropped"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 宾语是亲手做好的小碗，状语 carefully all the way home；② 动作应是小心捧带回家；③ drove 驾车、threw 扔、dropped 掉落都与珍惜成果的语境不符；④ 选 carried。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze A",
          "passage": "Last spring, I signed up for a weekly pottery class, mostly to fill my weekends. The first lesson was harder than I expected. My hands trembled, and the clay kept slipping off the wheel. I almost decided to ____1____ after that first messy attempt.\n\nOur teacher did not push us to be perfect; she walked around each table and watched our hands work, saying, \"Feel the clay; it tells you what it wants.\" In the second month, my first small bowl finally came out smooth. I ____2____ it carefully all the way home.\n\nSome classmates dropped out saying the work was too slow and ____3____. Yet I look forward to Saturday evenings. The class has taught me to stay calm when things go wrong. A good potter does not ____4____ the wheel after one cracked bowl; she starts again with fresh clay. If you are thinking about joining a class, choose one that fits your own speed, ____5____ one that sounds impressive."
        },
        {
          "id": "en4i03",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze A.",
          "options": [
            "exciting",
            "famous",
            "boring",
            "lucky"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 与 slow 并列，描述退课同学眼中的缺点，应是贬义；② 与作者每周期待形成对比；③ exciting 令人兴奋、famous 著名、lucky 幸运均为褒义，方向相反；④ 选 boring（枯燥的）。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze A",
          "passage": "Last spring, I signed up for a weekly pottery class, mostly to fill my weekends. The first lesson was harder than I expected. My hands trembled, and the clay kept slipping off the wheel. I almost decided to ____1____ after that first messy attempt.\n\nOur teacher did not push us to be perfect; she walked around each table and watched our hands work, saying, \"Feel the clay; it tells you what it wants.\" In the second month, my first small bowl finally came out smooth. I ____2____ it carefully all the way home.\n\nSome classmates dropped out saying the work was too slow and ____3____. Yet I look forward to Saturday evenings. The class has taught me to stay calm when things go wrong. A good potter does not ____4____ the wheel after one cracked bowl; she starts again with fresh clay. If you are thinking about joining a class, choose one that fits your own speed, ____5____ one that sounds impressive."
        },
        {
          "id": "en4i04",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze A.",
          "options": [
            "clean",
            "repair",
            "blame",
            "feed"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 句意为一只碗开裂后，好陶工不责怪转盘，而是换泥重来；② 空后 the wheel 是动作对象，含推诿责任之意；③ clean 清理、repair 修理、feed 喂养都不接转盘作责怪对象；④ 选 blame（责怪）。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze A",
          "passage": "Last spring, I signed up for a weekly pottery class, mostly to fill my weekends. The first lesson was harder than I expected. My hands trembled, and the clay kept slipping off the wheel. I almost decided to ____1____ after that first messy attempt.\n\nOur teacher did not push us to be perfect; she walked around each table and watched our hands work, saying, \"Feel the clay; it tells you what it wants.\" In the second month, my first small bowl finally came out smooth. I ____2____ it carefully all the way home.\n\nSome classmates dropped out saying the work was too slow and ____3____. Yet I look forward to Saturday evenings. The class has taught me to stay calm when things go wrong. A good potter does not ____4____ the wheel after one cracked bowl; she starts again with fresh clay. If you are thinking about joining a class, choose one that fits your own speed, ____5____ one that sounds impressive."
        },
        {
          "id": "en4i05",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze A.",
          "options": [
            "because of",
            "along with",
            "according to",
            "rather than"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 比较两类选择：适合自己节奏的班，____ 听起来光鲜的班；② 前后是取舍并列，需引出被舍弃的一项；③ because of 因为、along with 连同、according to 根据，均不表取舍；④ 选 rather than（而不是）。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze A",
          "passage": "Last spring, I signed up for a weekly pottery class, mostly to fill my weekends. The first lesson was harder than I expected. My hands trembled, and the clay kept slipping off the wheel. I almost decided to ____1____ after that first messy attempt.\n\nOur teacher did not push us to be perfect; she walked around each table and watched our hands work, saying, \"Feel the clay; it tells you what it wants.\" In the second month, my first small bowl finally came out smooth. I ____2____ it carefully all the way home.\n\nSome classmates dropped out saying the work was too slow and ____3____. Yet I look forward to Saturday evenings. The class has taught me to stay calm when things go wrong. A good potter does not ____4____ the wheel after one cracked bowl; she starts again with fresh clay. If you are thinking about joining a class, choose one that fits your own speed, ____5____ one that sounds impressive."
        },
        {
          "id": "en4i06",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze B.",
          "options": [
            "follow",
            "return",
            "shine",
            "disappear"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 火车出站后，窗外房屋依次向后退去；② 动作应是从视野中消失；③ follow 跟随、return 返回、shine 发亮，都不符合车窗外的视角；④ 选 disappear。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze B",
          "passage": "Last summer, I took the train to visit my grandmother in the countryside, my first long journey without my parents. The station was crowded, and I double-checked my ticket three times before boarding. When the train pulled out, I pressed my face to the window and watched the houses ____1____.\n\nAn elderly lady sitting next to me noticed I was nervous. She offered me a candy and asked whom I was visiting. When I told her, she smiled and said her own granddaughter lived in the same town. We talked for most of the trip, and she ____2____ me how to read the signs along the railway.\n\nI arrived before dark, and Grandma was waiting at the exit with a warm coat. That trip taught me that a first attempt always looks ____3____ than it really is. You may feel frightened before you start, ____4____ once you begin, the fear usually fades quickly. Next time, I will not let worry ____5____ me from trying something new."
        },
        {
          "id": "en4i07",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze B.",
          "options": [
            "taught",
            "paid",
            "sold",
            "asked"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 结构为 teach sb. how to do，意为“教某人如何做”；② 邻座老人讲解如何辨认沿线路标；③ paid 支付、sold 出售、asked 询问都不接 how to read 作说明内容；④ 选 taught。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze B",
          "passage": "Last summer, I took the train to visit my grandmother in the countryside, my first long journey without my parents. The station was crowded, and I double-checked my ticket three times before boarding. When the train pulled out, I pressed my face to the window and watched the houses ____1____.\n\nAn elderly lady sitting next to me noticed I was nervous. She offered me a candy and asked whom I was visiting. When I told her, she smiled and said her own granddaughter lived in the same town. We talked for most of the trip, and she ____2____ me how to read the signs along the railway.\n\nI arrived before dark, and Grandma was waiting at the exit with a warm coat. That trip taught me that a first attempt always looks ____3____ than it really is. You may feel frightened before you start, ____4____ once you begin, the fear usually fades quickly. Next time, I will not let worry ____5____ me from trying something new."
        },
        {
          "id": "en4i08",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze B.",
          "options": [
            "worse",
            "cheaper",
            "safer",
            "clearer"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 后文说开始后恐惧很快消退，可见首次尝试事前看着比实际更糟；② than 提示比较级，语义偏负面；③ cheaper 更便宜、safer 更安全、clearer 更清楚，方向与语境不符；④ 选 worse。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze B",
          "passage": "Last summer, I took the train to visit my grandmother in the countryside, my first long journey without my parents. The station was crowded, and I double-checked my ticket three times before boarding. When the train pulled out, I pressed my face to the window and watched the houses ____1____.\n\nAn elderly lady sitting next to me noticed I was nervous. She offered me a candy and asked whom I was visiting. When I told her, she smiled and said her own granddaughter lived in the same town. We talked for most of the trip, and she ____2____ me how to read the signs along the railway.\n\nI arrived before dark, and Grandma was waiting at the exit with a warm coat. That trip taught me that a first attempt always looks ____3____ than it really is. You may feel frightened before you start, ____4____ once you begin, the fear usually fades quickly. Next time, I will not let worry ____5____ me from trying something new."
        },
        {
          "id": "en4i09",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze B.",
          "options": [
            "so",
            "because",
            "but",
            "and"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 前句出发前害怕，后句一开始恐惧就消退，前后语义相反；② 判定为转折关系；③ so 因此、because 因为、and 并列，都不能连接相反方向；④ 选 but。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze B",
          "passage": "Last summer, I took the train to visit my grandmother in the countryside, my first long journey without my parents. The station was crowded, and I double-checked my ticket three times before boarding. When the train pulled out, I pressed my face to the window and watched the houses ____1____.\n\nAn elderly lady sitting next to me noticed I was nervous. She offered me a candy and asked whom I was visiting. When I told her, she smiled and said her own granddaughter lived in the same town. We talked for most of the trip, and she ____2____ me how to read the signs along the railway.\n\nI arrived before dark, and Grandma was waiting at the exit with a warm coat. That trip taught me that a first attempt always looks ____3____ than it really is. You may feel frightened before you start, ____4____ once you begin, the fear usually fades quickly. Next time, I will not let worry ____5____ me from trying something new."
        },
        {
          "id": "en4i10",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze B.",
          "options": [
            "invite",
            "save",
            "praise",
            "stop"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 框架为 stop sb. from doing sth.，表示“阻止某人做某事”；② 句意为不让担忧阻止自己尝试新事物；③ invite 邀请、save 挽救、praise 表扬均不与 from doing 搭配；④ 选 stop。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze B",
          "passage": "Last summer, I took the train to visit my grandmother in the countryside, my first long journey without my parents. The station was crowded, and I double-checked my ticket three times before boarding. When the train pulled out, I pressed my face to the window and watched the houses ____1____.\n\nAn elderly lady sitting next to me noticed I was nervous. She offered me a candy and asked whom I was visiting. When I told her, she smiled and said her own granddaughter lived in the same town. We talked for most of the trip, and she ____2____ me how to read the signs along the railway.\n\nI arrived before dark, and Grandma was waiting at the exit with a warm coat. That trip taught me that a first attempt always looks ____3____ than it really is. You may feel frightened before you start, ____4____ once you begin, the fear usually fades quickly. Next time, I will not let worry ____5____ me from trying something new."
        }
      ],
      "challenge": [
        {
          "id": "en4c01",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze C.",
          "options": [
            "in",
            "with",
            "at",
            "for"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 结构为 call sb. with a question，介词 with 表示“带着（问题）”；② 母亲每晚带着一个问题打来电话；③ in、at、for 都不能在该结构中表示携带问题；④ 选 with。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze C",
          "passage": "When a free smartphone class opened at the community center last winter, my mother signed up at once. At sixty-two, she had used a basic phone for years, but friends kept sending voice messages and videos she could not open.\n\nThe class met twice a week. Most learners were over sixty and wrote every step in a small notebook. The teacher moved slowly, repeating each step twice. At first, my mother called me nearly every evening ____1____ a question: how to save a photo, how to add a contact. I tried to explain over the phone, but some steps were hard to show without a screen.\n\nAfter a month, she called less often. One Saturday morning, she ____2____ me a video of her garden, filmed and edited on her own. She had also learned to read the news and call old classmates. Her confidence grew with each skill.\n\nSome people say older learners cannot keep up with new technology. ____3____, the class showed that patience and regular practice work at any age. My mother still asks me things from time to time, ____4____ now she can solve most small problems by herself. The class has not only taught her a few phone skills; it has ____5____ opened a door to a busier social life."
        },
        {
          "id": "en4c02",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze C.",
          "options": [
            "sent",
            "borrowed",
            "sold",
            "returned"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 时间是周六早晨，母亲独立拍完剪辑了自家花园视频；② 动作是把视频发给我；③ borrowed 借入、sold 出售、returned 归还，都与分享学习成果的语境不符；④ 选 sent。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze C",
          "passage": "When a free smartphone class opened at the community center last winter, my mother signed up at once. At sixty-two, she had used a basic phone for years, but friends kept sending voice messages and videos she could not open.\n\nThe class met twice a week. Most learners were over sixty and wrote every step in a small notebook. The teacher moved slowly, repeating each step twice. At first, my mother called me nearly every evening ____1____ a question: how to save a photo, how to add a contact. I tried to explain over the phone, but some steps were hard to show without a screen.\n\nAfter a month, she called less often. One Saturday morning, she ____2____ me a video of her garden, filmed and edited on her own. She had also learned to read the news and call old classmates. Her confidence grew with each skill.\n\nSome people say older learners cannot keep up with new technology. ____3____, the class showed that patience and regular practice work at any age. My mother still asks me things from time to time, ____4____ now she can solve most small problems by herself. The class has not only taught her a few phone skills; it has ____5____ opened a door to a busier social life."
        },
        {
          "id": "en4c03",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze C.",
          "options": [
            "Therefore",
            "Besides",
            "However",
            "Otherwise"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 前句说有人认为年长者跟不上新技术，后句说课堂证明耐心练习任何年龄都行；② 前后观点相反，判定转折；③ Therefore 因此、Besides 而且、Otherwise 否则，逻辑方向不符；④ 选 However。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze C",
          "passage": "When a free smartphone class opened at the community center last winter, my mother signed up at once. At sixty-two, she had used a basic phone for years, but friends kept sending voice messages and videos she could not open.\n\nThe class met twice a week. Most learners were over sixty and wrote every step in a small notebook. The teacher moved slowly, repeating each step twice. At first, my mother called me nearly every evening ____1____ a question: how to save a photo, how to add a contact. I tried to explain over the phone, but some steps were hard to show without a screen.\n\nAfter a month, she called less often. One Saturday morning, she ____2____ me a video of her garden, filmed and edited on her own. She had also learned to read the news and call old classmates. Her confidence grew with each skill.\n\nSome people say older learners cannot keep up with new technology. ____3____, the class showed that patience and regular practice work at any age. My mother still asks me things from time to time, ____4____ now she can solve most small problems by herself. The class has not only taught her a few phone skills; it has ____5____ opened a door to a busier social life."
        },
        {
          "id": "en4c04",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze C.",
          "options": [
            "so",
            "unless",
            "but",
            "because"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 前句母亲仍偶尔问我问题，后句说现在多数小问题能自己解决；② 前后让步转折，语义相对；③ so 因此、unless 除非、because 因为，均不表转折；④ 选 but。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze C",
          "passage": "When a free smartphone class opened at the community center last winter, my mother signed up at once. At sixty-two, she had used a basic phone for years, but friends kept sending voice messages and videos she could not open.\n\nThe class met twice a week. Most learners were over sixty and wrote every step in a small notebook. The teacher moved slowly, repeating each step twice. At first, my mother called me nearly every evening ____1____ a question: how to save a photo, how to add a contact. I tried to explain over the phone, but some steps were hard to show without a screen.\n\nAfter a month, she called less often. One Saturday morning, she ____2____ me a video of her garden, filmed and edited on her own. She had also learned to read the news and call old classmates. Her confidence grew with each skill.\n\nSome people say older learners cannot keep up with new technology. ____3____, the class showed that patience and regular practice work at any age. My mother still asks me things from time to time, ____4____ now she can solve most small problems by herself. The class has not only taught her a few phone skills; it has ____5____ opened a door to a busier social life."
        },
        {
          "id": "en4c05",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze C.",
          "options": [
            "never",
            "hardly",
            "also",
            "only"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 前半句 not only taught skills，后半句并列递进打开社交之门；② not only...but also 框架中需用 also 呼应；③ never 从不、hardly 几乎不、only 只，都不表递进；④ 选 also。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze C",
          "passage": "When a free smartphone class opened at the community center last winter, my mother signed up at once. At sixty-two, she had used a basic phone for years, but friends kept sending voice messages and videos she could not open.\n\nThe class met twice a week. Most learners were over sixty and wrote every step in a small notebook. The teacher moved slowly, repeating each step twice. At first, my mother called me nearly every evening ____1____ a question: how to save a photo, how to add a contact. I tried to explain over the phone, but some steps were hard to show without a screen.\n\nAfter a month, she called less often. One Saturday morning, she ____2____ me a video of her garden, filmed and edited on her own. She had also learned to read the news and call old classmates. Her confidence grew with each skill.\n\nSome people say older learners cannot keep up with new technology. ____3____, the class showed that patience and regular practice work at any age. My mother still asks me things from time to time, ____4____ now she can solve most small problems by herself. The class has not only taught her a few phone skills; it has ____5____ opened a door to a busier social life."
        },
        {
          "id": "en4c06",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze D.",
          "options": [
            "delayed",
            "canceled",
            "ignored",
            "approved"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 后文工人整个夏天修缮钟楼，说明计划最终通过；② 几次公听会后计划被批准；③ delayed 推迟、canceled 取消、ignored 忽视，都与后文动工矛盾；④ 选 approved。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze D",
          "passage": "For thirty years, the old clock tower at the square stood silent: its hands had stopped at a quarter past nine, its paint peeling, birds nesting under the roof. Most residents walked past without a look, though older people still remembered its chimes.\n\nLast spring, citizens proposed restoring the tower. At first, the council hesitated over the cost. Supporters argued the tower was part of the town's memory, not merely stone and wood. After several public meetings, the plan was ____1____.\n\nWorkers spent the summer cleaning the stone, replacing the clock face and repairing the bell. Schoolchildren drew pictures of the tower and hung them along the fence. When the bell rang again on an autumn morning, crowds gathered to listen. The ____2____ sound brought back memories for the elderly, while young children counted each strike with wide eyes.\n\nThe project has changed more than a building. Neighbors who once only nodded now stop to talk there. A small book-exchange shelf stood beside it, and musicians play there now and then. Critics warned that the money was wasted; ____3____, few visitors today leave without a photo. Preserving an old landmark does not hold a town back; it gives people a place to ____4____. A little care can ____5____ a dead space back to life."
        },
        {
          "id": "en4c07",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze D.",
          "options": [
            "strange",
            "familiar",
            "loudest",
            "silent"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 末句老年人重新想起当年钟声，复现前文 remembered the chimes；② 钟声对老人是熟悉的；③ strange 陌生、silent 寂静与钟声响起矛盾，loudest 最响在文中无比较依据；④ 选 familiar。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze D",
          "passage": "For thirty years, the old clock tower at the square stood silent: its hands had stopped at a quarter past nine, its paint peeling, birds nesting under the roof. Most residents walked past without a look, though older people still remembered its chimes.\n\nLast spring, citizens proposed restoring the tower. At first, the council hesitated over the cost. Supporters argued the tower was part of the town's memory, not merely stone and wood. After several public meetings, the plan was ____1____.\n\nWorkers spent the summer cleaning the stone, replacing the clock face and repairing the bell. Schoolchildren drew pictures of the tower and hung them along the fence. When the bell rang again on an autumn morning, crowds gathered to listen. The ____2____ sound brought back memories for the elderly, while young children counted each strike with wide eyes.\n\nThe project has changed more than a building. Neighbors who once only nodded now stop to talk there. A small book-exchange shelf stood beside it, and musicians play there now and then. Critics warned that the money was wasted; ____3____, few visitors today leave without a photo. Preserving an old landmark does not hold a town back; it gives people a place to ____4____. A little care can ____5____ a dead space back to life."
        },
        {
          "id": "en4c08",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze D.",
          "options": [
            "therefore",
            "besides",
            "instead",
            "otherwise"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 前句批评者说钱白花，后句说如今游客都拍照留念，前后评价相反；② 需引出与批评相反的实际情况；③ therefore 因此、besides 而且、otherwise 否则，均不表相反替代；④ 选 instead（相反）。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze D",
          "passage": "For thirty years, the old clock tower at the square stood silent: its hands had stopped at a quarter past nine, its paint peeling, birds nesting under the roof. Most residents walked past without a look, though older people still remembered its chimes.\n\nLast spring, citizens proposed restoring the tower. At first, the council hesitated over the cost. Supporters argued the tower was part of the town's memory, not merely stone and wood. After several public meetings, the plan was ____1____.\n\nWorkers spent the summer cleaning the stone, replacing the clock face and repairing the bell. Schoolchildren drew pictures of the tower and hung them along the fence. When the bell rang again on an autumn morning, crowds gathered to listen. The ____2____ sound brought back memories for the elderly, while young children counted each strike with wide eyes.\n\nThe project has changed more than a building. Neighbors who once only nodded now stop to talk there. A small book-exchange shelf stood beside it, and musicians play there now and then. Critics warned that the money was wasted; ____3____, few visitors today leave without a photo. Preserving an old landmark does not hold a town back; it gives people a place to ____4____. A little care can ____5____ a dead space back to life."
        },
        {
          "id": "en4c09",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze D.",
          "options": [
            "hide",
            "sleep",
            "work",
            "meet"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 前文邻居如今在塔下驻足交谈，场所功能是邻里相聚；② 空处填“聚会、碰面”之义；③ hide 躲藏、sleep 睡觉、work 工作，都不符合邻里往来的场景；④ 选 meet。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze D",
          "passage": "For thirty years, the old clock tower at the square stood silent: its hands had stopped at a quarter past nine, its paint peeling, birds nesting under the roof. Most residents walked past without a look, though older people still remembered its chimes.\n\nLast spring, citizens proposed restoring the tower. At first, the council hesitated over the cost. Supporters argued the tower was part of the town's memory, not merely stone and wood. After several public meetings, the plan was ____1____.\n\nWorkers spent the summer cleaning the stone, replacing the clock face and repairing the bell. Schoolchildren drew pictures of the tower and hung them along the fence. When the bell rang again on an autumn morning, crowds gathered to listen. The ____2____ sound brought back memories for the elderly, while young children counted each strike with wide eyes.\n\nThe project has changed more than a building. Neighbors who once only nodded now stop to talk there. A small book-exchange shelf stood beside it, and musicians play there now and then. Critics warned that the money was wasted; ____3____, few visitors today leave without a photo. Preserving an old landmark does not hold a town back; it gives people a place to ____4____. A little care can ____5____ a dead space back to life."
        },
        {
          "id": "en4c10",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze D.",
          "options": [
            "bring",
            "carry",
            "push",
            "keep"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 框架为 bring sth. back to life，表示“使……恢复生机”；② 句意为一点用心让冷清角落重获生机；③ carry 搬运、push 推、keep 保持，均不与 back to life 构成该搭配；④ 选 bring。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze D",
          "passage": "For thirty years, the old clock tower at the square stood silent: its hands had stopped at a quarter past nine, its paint peeling, birds nesting under the roof. Most residents walked past without a look, though older people still remembered its chimes.\n\nLast spring, citizens proposed restoring the tower. At first, the council hesitated over the cost. Supporters argued the tower was part of the town's memory, not merely stone and wood. After several public meetings, the plan was ____1____.\n\nWorkers spent the summer cleaning the stone, replacing the clock face and repairing the bell. Schoolchildren drew pictures of the tower and hung them along the fence. When the bell rang again on an autumn morning, crowds gathered to listen. The ____2____ sound brought back memories for the elderly, while young children counted each strike with wide eyes.\n\nThe project has changed more than a building. Neighbors who once only nodded now stop to talk there. A small book-exchange shelf stood beside it, and musicians play there now and then. Critics warned that the money was wasted; ____3____, few visitors today leave without a photo. Preserving an old landmark does not hold a town back; it gives people a place to ____4____. A little care can ____5____ a dead space back to life."
        }
      ]
    }
  },
  {
    "id": 5,
    "no": "05",
    "title": "阅读理解：定位、主旨、推断与词义",
    "sub": "先题后文圈定位，三行窗口比对；主旨抓首尾与高频词，推断只推一步",
    "minutes": "7 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第二部分·阅读理解；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 01 练过词汇辨析，模块 04 在完形语境体会过搭配。本模块从“看懂单词”推进一步：<b>检索信息、概括主旨、合理推断、猜出生词</b>，看清题目要什么，回原文找句，选出有支撑的一项。</p>\n<h3>方法总览：看到什么题，用什么招</h3>\n<table>\n<thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n<tbody>\n<tr><td>细节题 en-03</td><td>who/what/why/how many；人名、数字、专名</td><td>圈定位词 → 题文同序扫读 → 停在三行窗口 → 概括定位句 → 比对同义替换与限定词</td><td>意思一致、对象范围一致；无窗口外新增信息</td></tr>\n<tr><td>主旨题 en-02</td><td>main idea / mainly about / best title / purpose</td><td>略读首尾段与段首句 → 逐段一句话笔记 → 圈高频词 → 代入排除片面细节与过宽表述</td><td>覆盖全篇主干，不以偏概全、不过宽</td></tr>\n<tr><td>推断题 en-04</td><td>imply / suggest / infer / can be concluded</td><td>找证据句圈事实与倾向 → 只推一步 → 排除跨多步、需额外假设的选项 → 回填验证</td><td>有线索支撑，是证据最可能走向</td></tr>\n<tr><td>态度题 en-04 变体</td><td>author's attitude / tone；选项为褒贬立场词</td><td>定位评价段，看 but/however 后立场 → 圈褒贬词 → 区分作者与他人观点</td><td>由褒贬词与立场推出；有褒贬不选中立冷漠</td></tr>\n<tr><td>词义猜测 en-05</td><td>word/phrase “X” probably means；生僻词或熟词僻义</td><td>看词性 → 看前后搭配 → 看解释/对比/因果线索 → 同义词代回验证</td><td>语境自洽、褒贬一致；不靠词根硬猜</td></tr>\n<tr><td>长难句 en-05</td><td>定位句多从句、插入语、并列结构；做题偏慢</td><td>找谓语与主谓宾主干 → 剥离修饰成分 → 略读抓主旨、扫读找定位</td><td>说清谁做了什么；只在定位句附近减速</td></tr>\n</tbody>\n</table>\n<h3>方法 1｜先题后文，圈定位词（细节题）</h3>\n<p><b>什么时候用：</b>题干是细节题，含人名、地名、机构名、数字、年份、大写词或长复合词。</p>\n<ol>\n<li>先扫题干不读选项，圈出 1—2 个最稳定的定位词。</li>\n<li>优先选专名、数字、年份、大写词、长复合词；高频主题词不作锚点。</li>\n<li>按题文同序扫读，第一题在前两段附近，其后题目依次向后，不每题从头找。</li>\n<li>找到定位词或其同根词、同义词所在句即停下，进入窗口精读。</li>\n</ol>\n<p><b>判据：</b>定位词在原文有明确对应，前后一两句覆盖题干；找不到就按题目顺序在相邻段落找。</p>\n<p><b>模板：</b>定位词 ______ 出现在第 ____ 段；下一题答案在该位置之后，不用从头扫。</p>\n<p><b>正反例：</b>正例：问 2024 年志愿者活动，圈 2024 与 volunteers 锁定该句。反例：先通读全文再做题，或拿高频主题词当定位词，导致每段都像答案。</p>\n<h3>方法 2｜三行窗口比对，同义替换确认（细节题）</h3>\n<p><b>什么时候用：</b>已找到定位句，选项措辞与原文不完全相同。</p>\n<ol>\n<li>精读范围限定在定位句、前一句、后一句，窗口外先不管。</li>\n<li>用自己的话概括定位句核心（主角+动作+条件），再逐项对照。</li>\n<li>识别同义替换：近义词汇、词性转换、主被动互换、上下义概括、正话反说。</li>\n<li>核对程度与范围词：some/most/all、often/always/never 逐一比对，发出者与承受者一致。</li>\n</ol>\n<p><b>判据：</b>意思一致、说法不同即成立；有偏差或含新信息即排除；原词堆砌、语义偏转不算正确项。</p>\n<table>\n<thead><tr><th>替换类型</th><th>原文</th><th>选项</th></tr></thead>\n<tbody>\n<tr><td>近义词汇</td><td>important</td><td>significant</td></tr>\n<tr><td>主被动互换</td><td>the team designed the app</td><td>the app was designed by the team</td></tr>\n<tr><td>正话反说</td><td>few visitors came</td><td>not many visitors came</td></tr>\n</tbody>\n</table>\n<p><b>正反例：</b>正例：原文 important，选项 significant，语义一致即选。反例：只挑原词最多的选项，忽略限定条件被删、因果被颠倒。</p>\n<h3>方法 3｜主旨题：首尾段、段首句与高频词</h3>\n<p><b>什么时候用：</b>题干出现 main idea、mainly about、best title、purpose，问整篇或某段中心。</p>\n<ol>\n<li>略读首段（首句与末句）、末段（末句）和各段第一句，跳过细节与生词。</li>\n<li>给每段一句话笔记（问题、方法、批评、结论），串起主线。</li>\n<li>圈反复出现的核心概念与高频词。</li>\n<li>选项代入：覆盖全篇主干的保留，只讲一段细节或宽泛过头的排除。</li>\n</ol>\n<p><b>判据：</b>既不以偏概全，也不过宽；与首尾段、高频词指向一致。</p>\n<p><b>模板：</b>首段讲 ______，末段收束 ______，段首句围绕 ______；主旨应为 ______；某项只是局部细节，某项范围过大。</p>\n<p><b>正反例：</b>正例：文章讲远程办公的效率、沟通、成本与反馈，主旨概括为“远程办公的多方面影响”。反例：被某段例子带走，或选大而空、文章只谈一个侧面的主题。</p>\n<h3>方法 4｜推断题：立足原文，只推一步（含态度题）</h3>\n<p><b>什么时候用：</b>题干出现 imply、suggest、infer、can be concluded，答案无法直接抄到；或问作者态度、语气。</p>\n<ol>\n<li>找到证据句，圈出明写的事实、观点与倾向。</li>\n<li>线索结合常识只跨一步，推出最直接、最可能的一项。</li>\n<li>排除跨多步、需额外假设、与原文倾向相反的选项。</li>\n<li>态度题看 but/however 后的褒贬词，区分作者态度与文中他人观点。</li>\n</ol>\n<p><b>判据：</b>推断有线索作底，是证据最可能的走向；可能成立但无证据不选；明写的细节不算推断。</p>\n<p><b>模板：</b>原文线索是 ______，由此直接推出 ______；某项需要额外假设 ______，推得太远，排除。</p>\n<p><b>正反例：</b>正例：扩车道三年、事故率未升反降，可推出“扩道未带来更多事故”，不是“唯一原因”。反例：把关联当因果、把可能当必然，用自己经历补原文没说的环节。</p>\n<h3>方法 5｜词义猜测四步与长难句拆主干</h3>\n<p><b>什么时候用：</b>问某词/短语在语境中的含义，画线词为生僻词或熟词僻义；或定位句含多个从句、插入语、并列结构。</p>\n<ol>\n<li>猜词：看形态词性，再看前后搭配（动宾、形名修饰）。</li>\n<li>看前后句是解释、举例、对比、因果还是转折；并列对比常给同义反义提示。</li>\n<li>候选词义代回原句，通顺、逻辑一致、褒贬相同才成立。</li>\n<li>长难句：先圈谓语动词找主谓宾，划出插入语、定语从句、状语从句、分词短语，主干读完再回看修饰。</li>\n</ol>\n<p><b>判据：</b>词义在语境自洽，不靠词根硬猜，熟词按上下文取僻义；说清长句谁做了什么。</p>\n<p><b>模板：</b>X 是 ______（词性），与 ______ 搭配，前后句是 ______ 关系，意为 ______；长句主干：主语 ______ + 谓语 ______ + 宾语 ______。</p>\n<p><b>正反例：</b>正例：reluctant 与 finally agreed 对照，推出“不情愿的”，unwilling 替换成立。反例：只按词根和熟义项选；逐词翻译遇生词就停。</p>\n<h3>模板与自查清单（交卷前照着做）</h3>\n<ul>\n<li>细节题先写定位词再回原文找句，不凭印象选。</li>\n<li>圈出 some/most/all、often/always 等范围程度词，逐一核对。</li>\n<li>主旨题代入首尾段与高频词，排除局部细节和大而空的项。</li>\n<li>推断题自问：是否证据直接推出？需要额外假设就排除。</li>\n<li>词义题把候选词代回原句读一遍，通顺、褒贬一致才选。</li>\n<li>长难句先说出主谓宾，再核对选项没偷换修饰。</li>\n<li>交卷前查漏选、答其所问、不拿窗口外信息当依据。</li>\n</ul>\n<h3>考场动作（时间与顺序）</h3>\n<p>整卷 120 分钟，阅读四篇建议约 33 分钟，单篇 9—10 分钟：略读建地图 1 分钟，读题圈词半分钟，作答比对 6—7 分钟，复核回填 1 分钟。单题 1.5—2 分钟，超时就标记跳过、最后回填，不留空。顺序：略读首尾段与段首句 → 圈定位词 → 题文同序定位 → 三行窗口比对 → 按套路排除；时间紧张先做定位明确的细节题。</p>\n<div class=\"note-box\">常见错因：① 先通读全文再做题，时间耗尽还漏了定位区间，应先题后文、按题检索。② 只认原词复现，把原词堆砌当正确信号，正确项多为同义改写，须核对限定条件。③ 拿常识当原文依据，选窗口内无支撑的内容。④ 过度推断，把关联说成因果、把可能说成必然，应只推一步。⑤ 被例子带偏选成主旨，或以偏概全、选得过大。</div>\n<details class=\"think\"><summary>想一想：一篇短文里出现三句例子，主旨题能不能选其中一句的内容？</summary><p>不能。例子是支撑主旨的局部材料，主旨题要选覆盖全篇的概括；只描述某一句、某一段的选项是以偏概全。反过来，选项大到超出文章实际讨论范围，也不能选。</p></details>\n<h3>下一步</h3>\n<p>模块 06 翻译会把本模块练出的“读懂长难句、抓住句意、按上下文猜词义”直接用到英译汉与汉译英；定位与比对方法也会在整卷模考的阅读篇目中继续使用。</p>",
    "tip": "先题干后定位：圈定位词→回原文划句→三行窗口比对同义替换与限定词；主旨看首尾段、段首句与高频词，不选局部细节；推断立足证据只推一步，态度题抓转折后褒贬词；词义按词性、搭配与对比线索猜，长难句先拆主谓宾主干。",
    "mini": {
      "id": "en5m",
      "topic": "阅读理解：定位、主旨、推断与词义",
      "q": "On the first Saturday of each month, a children's chess corner meets in the community room. Children aged seven to twelve play short matches in pairs, and an older volunteer explains the rules between rounds. The corner now welcomes about fifteen members each week. What is this passage mainly about?",
      "options": [
        "How chess pieces are made in factories",
        "A monthly children's chess corner in the community room",
        "Why children dislike board games at home",
        "The long history of chess in Europe"
      ],
      "answer": 1,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "① 题干信号 mainly about，按主旨题方法略读全段；② 首句给出话题“children's chess corner”，后两句讲参与年龄、活动形式与人数；③ 选项 A 讲棋子制造、C 讲讨厌桌游、D 讲欧洲棋史，均无原文支撑；④ 选 B。",
      "syllabusId": "en-02"
    },
    "levels": {
      "basic": [
        {
          "id": "en5b01",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Micro 1 mainly about?",
          "options": [
            "How farmers grow vegetables in nearby villages",
            "A weekly farmers' market held in the town square",
            "Why customers leave the square before noon",
            "The history of the old town hall"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 题干 mainly about 走主旨题流程；② 首句“farmers' market opens in the square behind the town hall”即话题，后两句讲货源与客流；③ A 讲种植过程、C 讲提前离场的原因、D 讲市政厅历史，都是局部或未提及内容；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Every Saturday morning, a small farmers' market opens in the square behind the town hall. Farmers from nearby villages bring fresh vegetables, fruit and homemade honey, and set out their goods on wooden tables. Most customers come before ten o'clock, and by noon most stalls have sold out.",
          "passageLabel": "Micro 1"
        },
        {
          "id": "en5b02",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Micro 1, what do farmers bring to the market?",
          "options": [
            "Handmade clothes and woolen shoes",
            "Fresh fish and homemade bread",
            "Fresh vegetables, fruit and honey",
            "Garden tools and seeds"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 题干定位词 farmers、bring；② 回原文定位第二句“bring fresh vegetables, fruit and homemade honey”；③ A 的衣物鞋履、B 的鱼和面包、D 的工具种子在窗口内均无依据，属于把货品换掉；④ 选 C。",
          "syllabusId": "en-03",
          "passage": "Every Saturday morning, a small farmers' market opens in the square behind the town hall. Farmers from nearby villages bring fresh vegetables, fruit and homemade honey, and set out their goods on wooden tables. Most customers come before ten o'clock, and by noon most stalls have sold out.",
          "passageLabel": "Micro 1"
        },
        {
          "id": "en5b03",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The express bus between the town and the railway station leaves every twenty minutes during the morning rush hour. According to the sentence, how often does the bus run during the morning rush hour?",
          "options": [
            "Every twenty minutes",
            "Every ten minutes",
            "Every half hour",
            "Every hour"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 定位词 how often、morning rush hour；② 句子状语 every twenty minutes 直接给出发车间隔；③ B 把二十分钟改成十分钟、C 改成半小时、D 改成一小时，均为时间被偷换；④ 选 A。",
          "syllabusId": "en-03"
        },
        {
          "id": "en5b04",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What can we infer from the owner's remark in Micro 2?",
          "options": [
            "The café will soon hire more part-time workers",
            "The owner dislikes working on weekends",
            "Regular customers dislike Lin's service",
            "Lin's part-time work was valuable to the café"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 题干 infer 走推断题流程；② 证据句“the café could hardly manage without him”意为缺了他很难运转；③ 由此一步推出 Lin 的工作对店里很有价值；A 招更多人、B 店主讨厌周末、C 顾客不满在原文均无依据；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "On weekends, Lin works as a part-time assistant at a neighborhood café. He serves drinks, wipes the tables and helps the regular customers find their usual seats. After the Sunday rush, the owner said the café could hardly manage without him.",
          "passageLabel": "Micro 2"
        },
        {
          "id": "en5b05",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What does the owner's remark in Micro 2 suggest?",
          "options": [
            "Lin still needed more practice in serving",
            "The work greatly reduced the owner's burden",
            "The owner doubted Lin's cooking ability",
            "The café was short of weekend customers"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 题干 suggest 找证据句；② “could hardly manage without him”说明他分担了大量经营事务，即减轻了店主负担；③ A 说需要更多练习、C 怀疑能力、D 缺顾客，均与店主正面评价相反或无依据；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "On weekends, Lin works as a part-time assistant at a neighborhood café. He serves drinks, wipes the tables and helps the regular customers find their usual seats. After the Sunday rush, the owner said the café could hardly manage without him.",
          "passageLabel": "Micro 2"
        },
        {
          "id": "en5b06",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Although the old wooden bridge looked fragile, it had carried heavy trucks safely for forty years. The word \"fragile\" in this sentence probably means ______.",
          "options": [
            "wide and solid",
            "brightly painted",
            "weak and easily broken",
            "heavily crowded"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 词义题先看词性：fragile 是形容词修饰 bridge；② although 提示让步转折，后半句说它安全通行重卡四十年，前半句应指外观脆弱；③ 代回 weak and easily broken 通顺；A 宽而结实与转折方向相反，B 油漆鲜艳、D 拥挤与句意无关；④ 选 C。",
          "syllabusId": "en-05"
        },
        {
          "id": "en5b07",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Her first draft was vague and full of gaps; the second, by contrast, was concrete and easy to follow. The word \"vague\" in this sentence probably means ______.",
          "options": [
            "unclear and not specific",
            "clear and detailed",
            "short but complete",
            "carefully checked"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① by contrast 是对比线索；② 与后半句 concrete（具体的）、easy to follow 相对，vague 意为含糊、不具体；③ 代回 unclear and not specific 通顺；B 是对比方向的反义项，C 短而完整、D 仔细核对都与线索不符；④ 选 A。",
          "syllabusId": "en-05"
        },
        {
          "id": "en5b08",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The survey, carried out among 300 first-year students last autumn, suggests that short daily reading aloud builds confidence more steadily than long evening practice. What does this sentence mainly tell us?",
          "options": [
            "The survey was completed by old farmers",
            "Evening reading is the most reliable method",
            "Students dislike reading aloud in class",
            "Short daily practice builds confidence more steadily"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 长难句先找主干：The survey suggests that...；② 逗号之间 carried out... 是插入定语，补充调查对象与时间；③ 宾语从句核心是 short daily reading aloud builds confidence more steadily；A 调查者、B 晚上最可靠、C 不喜欢朗读均被修饰或语义偷换；④ 选 D。",
          "syllabusId": "en-05"
        },
        {
          "id": "en5b09",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Micro 3, when do the new lamps turn on?",
          "options": [
            "At noon every day",
            "Before sunrise only",
            "After dark, automatically",
            "When the wind rises"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 定位词 new lamps、turn on；② 原文第二句“turn on automatically after dark”直接给出点亮时间；③ A 正午、B 只在日出前、D 风起时在窗口内都无依据，属于把触发条件换掉；④ 选 C。",
          "syllabusId": "en-03",
          "passage": "Last spring, the town replaced the old lamps along the riverside path with solar-powered lights. The new lamps charge during the day and turn on automatically after dark. Local walkers say the path now feels safer in winter, when sunset comes early.",
          "passageLabel": "Micro 3"
        },
        {
          "id": "en5b10",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Micro 3 mainly about?",
          "options": [
            "Old lamps caused several road accidents",
            "Solar lights have brightened the riverside path",
            "Why winter sunsets come early in the town",
            "How local walkers repair the old lamps"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 主旨题串三句主线：旧灯被换成太阳能灯、白天充电天黑自动亮、行人觉得更安全；② 高频概念是 solar-powered lights；③ A 旧灯事故、C 日落早的原因、D 行人修灯均为未提及或局部内容；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Last spring, the town replaced the old lamps along the riverside path with solar-powered lights. The new lamps charge during the day and turn on automatically after dark. Local walkers say the path now feels safer in winter, when sunset comes early.",
          "passageLabel": "Micro 3"
        }
      ],
      "improve": [
        {
          "id": "en5i01",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 1 mainly about?",
          "options": [
            "How to run a movie theater in the town",
            "Weekend open-air film nights in the town park",
            "Why older films are no longer shown indoors",
            "The history of the oak trees in the park"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 主旨题先略读首段与各段首句：首段讲公园露天电影，第二段讲片单与现场，第三段讲组织者定位与本年客流；② 高频词 open-air cinema、screenings 指向户外观影；③ A 讲经营影院、C 讲室内不再放老片、D 讲橡树历史，均为局部或无关；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Every summer, the small town of Millbrook sets up an open-air cinema in the main park. On Friday and Saturday evenings, long wooden benches are placed under the trees, and a large white screen is fixed between two oak trees. Residents bring blankets and small tables, and many arrive early for a spot near the screen.\n\nThe list mixes recent comedies and older films parents remember from youth. Volunteers run the projector and sell cold drinks and fruit slices from a corner table. Most screenings last about two hours, and the audience usually keeps quiet except for laughter during funny scenes.\n\nOrganizers say the cinema is not meant to replace movie theaters. It gives neighbors a free evening outdoors and a chance to talk before the film starts. This year, more families brought their own chairs, and the crowd near the front grew noticeably larger. Officials plan to keep the weekend schedule and add one film for older children.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i02",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Reading 1, what do many residents bring to the screenings?",
          "options": [
            "Large radios and cameras",
            "Pet dogs and children's bikes",
            "Blankets and small tables",
            "Home-baked cakes and bread"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 定位词取 residents、bring；② 按题文同序回原文找到第一段末句“Residents bring blankets and small tables”；③ A 的收音机相机、B 的狗和童车、D 的糕点在三行窗口内均无依据，属于把携带物品换掉；④ 选 C。",
          "syllabusId": "en-03",
          "passage": "Every summer, the small town of Millbrook sets up an open-air cinema in the main park. On Friday and Saturday evenings, long wooden benches are placed under the trees, and a large white screen is fixed between two oak trees. Residents bring blankets and small tables, and many arrive early for a spot near the screen.\n\nThe list mixes recent comedies and older films parents remember from youth. Volunteers run the projector and sell cold drinks and fruit slices from a corner table. Most screenings last about two hours, and the audience usually keeps quiet except for laughter during funny scenes.\n\nOrganizers say the cinema is not meant to replace movie theaters. It gives neighbors a free evening outdoors and a chance to talk before the film starts. This year, more families brought their own chairs, and the crowd near the front grew noticeably larger. Officials plan to keep the weekend schedule and add one film for older children.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i03",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The sentence \"The cinema is not meant to replace movie theaters\" in Reading 1 most likely means that ______.",
          "options": [
            "Open-air films are more beautiful than theater films",
            "All movie theaters will be closed soon",
            "People should stop visiting indoor theaters",
            "The outdoor events serve a different, complementary purpose"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 句子理解题先拆主干：cinema 不是 meant to replace theaters；② 下句补充它提供免费户外晚间与开场前交流，可见二者用途不同、互为补充；③ A 比较美感、B 影院将全部关闭、C 不要再进室内影院，都把“不取代”说成了取代；④ 选 D。",
          "syllabusId": "en-05",
          "passage": "Every summer, the small town of Millbrook sets up an open-air cinema in the main park. On Friday and Saturday evenings, long wooden benches are placed under the trees, and a large white screen is fixed between two oak trees. Residents bring blankets and small tables, and many arrive early for a spot near the screen.\n\nThe list mixes recent comedies and older films parents remember from youth. Volunteers run the projector and sell cold drinks and fruit slices from a corner table. Most screenings last about two hours, and the audience usually keeps quiet except for laughter during funny scenes.\n\nOrganizers say the cinema is not meant to replace movie theaters. It gives neighbors a free evening outdoors and a chance to talk before the film starts. This year, more families brought their own chairs, and the crowd near the front grew noticeably larger. Officials plan to keep the weekend schedule and add one film for older children.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i04",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What can be inferred from this year's crowd near the front in Reading 1?",
          "options": [
            "The open-air cinema has grown more popular",
            "The screen has been moved to the front row",
            "Families prefer sitting in the back rows",
            "Volunteers are selling chairs near the screen"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 推断题证据句为“the crowd near the front grew noticeably larger”；② 前排人群明显变大，一步推出露天观影更受欢迎；③ B 屏幕挪到前排、C 家庭偏好后排、D 志愿者卖椅子在原文均无依据；④ 选 A。",
          "syllabusId": "en-04",
          "passage": "Every summer, the small town of Millbrook sets up an open-air cinema in the main park. On Friday and Saturday evenings, long wooden benches are placed under the trees, and a large white screen is fixed between two oak trees. Residents bring blankets and small tables, and many arrive early for a spot near the screen.\n\nThe list mixes recent comedies and older films parents remember from youth. Volunteers run the projector and sell cold drinks and fruit slices from a corner table. Most screenings last about two hours, and the audience usually keeps quiet except for laughter during funny scenes.\n\nOrganizers say the cinema is not meant to replace movie theaters. It gives neighbors a free evening outdoors and a chance to talk before the film starts. This year, more families brought their own chairs, and the crowd near the front grew noticeably larger. Officials plan to keep the weekend schedule and add one film for older children.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i05",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word \"audience\" in paragraph 2 of Reading 1 probably means ______.",
          "options": [
            "Volunteers who run the projector",
            "Sellers at the corner table",
            "The people watching the film",
            "Benches placed under the trees"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① audience 是名词，在句中作 keeps quiet 的主语；② 搭配线索：观影时保持安静、被笑声带动，指的是观看电影的人群；③ 代回 The people watching the film 通顺；A 放映志愿者、B 摊贩、D 长椅都不是被笑声带动的对象；④ 选 C。",
          "syllabusId": "en-05",
          "passage": "Every summer, the small town of Millbrook sets up an open-air cinema in the main park. On Friday and Saturday evenings, long wooden benches are placed under the trees, and a large white screen is fixed between two oak trees. Residents bring blankets and small tables, and many arrive early for a spot near the screen.\n\nThe list mixes recent comedies and older films parents remember from youth. Volunteers run the projector and sell cold drinks and fruit slices from a corner table. Most screenings last about two hours, and the audience usually keeps quiet except for laughter during funny scenes.\n\nOrganizers say the cinema is not meant to replace movie theaters. It gives neighbors a free evening outdoors and a chance to talk before the film starts. This year, more families brought their own chairs, and the crowd near the front grew noticeably larger. Officials plan to keep the weekend schedule and add one film for older children.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i06",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 2 mainly about?",
          "options": [
            "A weekly program where volunteers help older residents use smartphones",
            "Why elderly people refuse to use digital services",
            "How high schools train new volunteer teachers",
            "The history of smartphone apps in the town"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 主旨题串三段：老人每周学智能手机、志愿者分步教学、两学期后的进步与目标；② 高频概念 elderly residents、smartphones、volunteers 指向帮扶课程；③ B 拒绝数字服务、C 培训志愿者、D 应用史均为局部或无关；④ 选 A。",
          "syllabusId": "en-02",
          "passage": "Once a week, twenty elderly residents gather in the community room to learn how to use their smartphones. High-school volunteers sit beside them and go through each operation slowly. Most learners already know how to make phone calls, but they want to send photos, read messages and pay for bus tickets online.\n\nClasses start with a review: opening an app, typing a message, saving a contact. Volunteers avoid technical words and show each step twice before the learner tries it alone. Many feel lost when the screen changes without warning, and worry about a mistake that cannot be undone.\n\nThe program has run for two terms. The teacher in charge says she has seen real progress: most learners can now read and reply to messages, and some even send short voice notes to their children. She does not expect anyone to master every feature, but hopes the classes reduce the gap between daily life and the digital world.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i07",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Who teaches the weekly classes according to Reading 2?",
          "options": [
            "Paid teachers from a nearby college",
            "High-school volunteers",
            "Relatives of the elderly residents",
            "Staff of the community room"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 定位词取 teaches 和 weekly classes；② 回原文第一段，High-school volunteers 坐在老人身旁分步操作，明确授课者是高中生志愿者；③ A 大学付费教师、C 亲属、D 社区室工作人员在窗口内均无依据；④ 选 B。",
          "syllabusId": "en-03",
          "passage": "Once a week, twenty elderly residents gather in the community room to learn how to use their smartphones. High-school volunteers sit beside them and go through each operation slowly. Most learners already know how to make phone calls, but they want to send photos, read messages and pay for bus tickets online.\n\nClasses start with a review: opening an app, typing a message, saving a contact. Volunteers avoid technical words and show each step twice before the learner tries it alone. Many feel lost when the screen changes without warning, and worry about a mistake that cannot be undone.\n\nThe program has run for two terms. The teacher in charge says she has seen real progress: most learners can now read and reply to messages, and some even send short voice notes to their children. She does not expect anyone to master every feature, but hopes the classes reduce the gap between daily life and the digital world.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i08",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What do most learners want to be able to do after the classes, according to Reading 2?",
          "options": [
            "Repair broken smartphone screens",
            "Write computer programs",
            "Sell goods through online shops",
            "Send photos, read messages and buy bus tickets online"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 定位词取 learners 和 want to；② 回原文第一段末句，send photos、read messages、pay for bus tickets online 列出他们想学会的技能；③ A 修手机屏幕、B 写计算机程序、C 开网店卖货在原文均未出现，属于拔高需求；④ 选 D。",
          "syllabusId": "en-03",
          "passage": "Once a week, twenty elderly residents gather in the community room to learn how to use their smartphones. High-school volunteers sit beside them and go through each operation slowly. Most learners already know how to make phone calls, but they want to send photos, read messages and pay for bus tickets online.\n\nClasses start with a review: opening an app, typing a message, saving a contact. Volunteers avoid technical words and show each step twice before the learner tries it alone. Many feel lost when the screen changes without warning, and worry about a mistake that cannot be undone.\n\nThe program has run for two terms. The teacher in charge says she has seen real progress: most learners can now read and reply to messages, and some even send short voice notes to their children. She does not expect anyone to master every feature, but hopes the classes reduce the gap between daily life and the digital world.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i09",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What does the teacher in charge believe according to Reading 2?",
          "options": [
            "Every learner must master every app feature",
            "The classes can narrow the digital gap in daily life",
            "Older residents should stop using smartphones",
            "Voice notes are the most useful function"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 定位词 teacher in charge、believes；② 末句“reduce the gap between daily life and the digital world”即她的信念；③ A 掌握全部功能与“不期望任何人掌握每个功能”相反，C 停用手机、D 语音消息最有用在原文无依据；④ 选 B。",
          "syllabusId": "en-04",
          "passage": "Once a week, twenty elderly residents gather in the community room to learn how to use their smartphones. High-school volunteers sit beside them and go through each operation slowly. Most learners already know how to make phone calls, but they want to send photos, read messages and pay for bus tickets online.\n\nClasses start with a review: opening an app, typing a message, saving a contact. Volunteers avoid technical words and show each step twice before the learner tries it alone. Many feel lost when the screen changes without warning, and worry about a mistake that cannot be undone.\n\nThe program has run for two terms. The teacher in charge says she has seen real progress: most learners can now read and reply to messages, and some even send short voice notes to their children. She does not expect anyone to master every feature, but hopes the classes reduce the gap between daily life and the digital world.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i10",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word \"undone\" in paragraph 2 of Reading 2 probably means ______.",
          "options": [
            "loudly repeated",
            "quickly written",
            "canceled or taken back",
            "fully recorded"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① undone 是过去分词，搭配 mistake that cannot be undone；② 语境是老人担心操作失误后无法挽回，即错误不能撤销；③ 代回 canceled or taken back 通顺；A 重复、B 写下、D 记录都与“失误补救”语境不符；④ 选 C。",
          "syllabusId": "en-05",
          "passage": "Once a week, twenty elderly residents gather in the community room to learn how to use their smartphones. High-school volunteers sit beside them and go through each operation slowly. Most learners already know how to make phone calls, but they want to send photos, read messages and pay for bus tickets online.\n\nClasses start with a review: opening an app, typing a message, saving a contact. Volunteers avoid technical words and show each step twice before the learner tries it alone. Many feel lost when the screen changes without warning, and worry about a mistake that cannot be undone.\n\nThe program has run for two terms. The teacher in charge says she has seen real progress: most learners can now read and reply to messages, and some even send short voice notes to their children. She does not expect anyone to master every feature, but hopes the classes reduce the gap between daily life and the digital world.",
          "passageLabel": "Reading 2"
        }
      ],
      "challenge": [
        {
          "id": "en5c01",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 3 mainly about?",
          "options": [
            "Why large cities attract most college graduates",
            "Graduates returning to county towns: reasons, limits and views",
            "How county towns build new hospitals and networks",
            "The history of online businesses in rural areas"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 主旨题串四段：返乡现象、街道变化与政府支持、研究者看法与现实限制、调查结论；② 高频概念 returnees、county towns 覆盖全篇；③ A 讲大城市吸引力、C 讲医院网络建设、D 讲网店史，均为局部或无关；④ 选 B。",
          "syllabusId": "en-02",
          "passage": "Over five years, more college graduates have chosen to return to their home county towns rather than seek jobs in large cities. Many grew up there, know the local roads and shops, and keep close ties with relatives who still live nearby. A smaller rent bill and a quieter daily life are often mentioned as reasons for the choice.\n\nThe trend has changed the appearance of some county streets. Small cafés, bookshops and coaching centers have opened in former clothing stores, and several young founders run online businesses from spare rooms. Local governments have offered small loans and free training to support these new businesses, though the number of full-time jobs on offer remains limited.\n\nResearchers point out that the move is not a simple return to laziness. Returnees bring back skills from the city: design, writing and customer service. At the same time, they face real limits: hospitals are fewer, professional networks are thinner, and partners with similar interests can be hard to find.\n\nA survey of 300 returnees found that most were satisfied with their slower pace of life, but nearly a third worried that their careers would stop growing. The choice, researchers conclude, depends less on fashion than on each person's family situation, skills and willingness to adapt to a smaller local market.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c02",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Reading 3, what is often mentioned as a reason for returning home?",
          "options": [
            "Higher salaries in county towns",
            "Better hospitals and theaters nearby",
            "A smaller rent bill and a quieter life",
            "Free training in large cities"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 定位词 reason、mentioned；② 第一段末句“A smaller rent bill and a quieter daily life are often mentioned as reasons”；③ A 县城薪水更高、B 医院剧院更好、D 大城市免费培训与原文限制表述相反或无依据；④ 选 C。",
          "syllabusId": "en-03",
          "passage": "Over five years, more college graduates have chosen to return to their home county towns rather than seek jobs in large cities. Many grew up there, know the local roads and shops, and keep close ties with relatives who still live nearby. A smaller rent bill and a quieter daily life are often mentioned as reasons for the choice.\n\nThe trend has changed the appearance of some county streets. Small cafés, bookshops and coaching centers have opened in former clothing stores, and several young founders run online businesses from spare rooms. Local governments have offered small loans and free training to support these new businesses, though the number of full-time jobs on offer remains limited.\n\nResearchers point out that the move is not a simple return to laziness. Returnees bring back skills from the city: design, writing and customer service. At the same time, they face real limits: hospitals are fewer, professional networks are thinner, and partners with similar interests can be hard to find.\n\nA survey of 300 returnees found that most were satisfied with their slower pace of life, but nearly a third worried that their careers would stop growing. The choice, researchers conclude, depends less on fashion than on each person's family situation, skills and willingness to adapt to a smaller local market.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c03",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What support have local governments offered according to Reading 3?",
          "options": [
            "Small loans and free training for new businesses",
            "Guaranteed full-time jobs for every returnee",
            "Free housing in former clothing stores",
            "Interest-free tickets to large cities"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 定位词取 local governments 和 support；② 回原文第二段，地方政府提供 small loans 和 free training 扶持新创业，直接对应；③ B 保证全职岗位与“full-time jobs remains limited”相反，C 免费住房、D 进城车票在原文无依据；④ 选 A。",
          "syllabusId": "en-03",
          "passage": "Over five years, more college graduates have chosen to return to their home county towns rather than seek jobs in large cities. Many grew up there, know the local roads and shops, and keep close ties with relatives who still live nearby. A smaller rent bill and a quieter daily life are often mentioned as reasons for the choice.\n\nThe trend has changed the appearance of some county streets. Small cafés, bookshops and coaching centers have opened in former clothing stores, and several young founders run online businesses from spare rooms. Local governments have offered small loans and free training to support these new businesses, though the number of full-time jobs on offer remains limited.\n\nResearchers point out that the move is not a simple return to laziness. Returnees bring back skills from the city: design, writing and customer service. At the same time, they face real limits: hospitals are fewer, professional networks are thinner, and partners with similar interests can be hard to find.\n\nA survey of 300 returnees found that most were satisfied with their slower pace of life, but nearly a third worried that their careers would stop growing. The choice, researchers conclude, depends less on fashion than on each person's family situation, skills and willingness to adapt to a smaller local market.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c04",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What can be inferred from the survey result in the last paragraph of Reading 3?",
          "options": [
            "Most returnees were unhappy with their life pace",
            "A third of returnees planned to return to the city immediately",
            "Career growth is the only thing returnees worry about",
            "Satisfaction with life pace does not remove career concerns"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 证据句：多数满意慢节奏，但近三分之一担心职业停滞；② 一步推出生活节奏上的满意并不能消除职业顾虑；③ A 与“satisfied”相反，B 立即回城、C 职业是唯一担忧在原文均无依据；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "Over five years, more college graduates have chosen to return to their home county towns rather than seek jobs in large cities. Many grew up there, know the local roads and shops, and keep close ties with relatives who still live nearby. A smaller rent bill and a quieter daily life are often mentioned as reasons for the choice.\n\nThe trend has changed the appearance of some county streets. Small cafés, bookshops and coaching centers have opened in former clothing stores, and several young founders run online businesses from spare rooms. Local governments have offered small loans and free training to support these new businesses, though the number of full-time jobs on offer remains limited.\n\nResearchers point out that the move is not a simple return to laziness. Returnees bring back skills from the city: design, writing and customer service. At the same time, they face real limits: hospitals are fewer, professional networks are thinner, and partners with similar interests can be hard to find.\n\nA survey of 300 returnees found that most were satisfied with their slower pace of life, but nearly a third worried that their careers would stop growing. The choice, researchers conclude, depends less on fashion than on each person's family situation, skills and willingness to adapt to a smaller local market.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c05",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word \"trend\" in paragraph 2 of Reading 3 probably means ______.",
          "options": [
            "a sudden single event",
            "an old-fashioned habit",
            "a general direction of change",
            "a strict local rule"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① trend 是名词，承接第一段毕业生返乡这一持续多年的现象；② 上下文为五年来越来越多毕业生选择返乡，指总体变化方向；③ 代回 a general direction of change 通顺；A 单次事件、B 旧习惯、D 严格规定与语境不符；④ 选 C。",
          "syllabusId": "en-05",
          "passage": "Over five years, more college graduates have chosen to return to their home county towns rather than seek jobs in large cities. Many grew up there, know the local roads and shops, and keep close ties with relatives who still live nearby. A smaller rent bill and a quieter daily life are often mentioned as reasons for the choice.\n\nThe trend has changed the appearance of some county streets. Small cafés, bookshops and coaching centers have opened in former clothing stores, and several young founders run online businesses from spare rooms. Local governments have offered small loans and free training to support these new businesses, though the number of full-time jobs on offer remains limited.\n\nResearchers point out that the move is not a simple return to laziness. Returnees bring back skills from the city: design, writing and customer service. At the same time, they face real limits: hospitals are fewer, professional networks are thinner, and partners with similar interests can be hard to find.\n\nA survey of 300 returnees found that most were satisfied with their slower pace of life, but nearly a third worried that their careers would stop growing. The choice, researchers conclude, depends less on fashion than on each person's family situation, skills and willingness to adapt to a smaller local market.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c06",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 4 mainly about?",
          "options": [
            "Why children should be forced to learn instruments",
            "The best way to join a local band or choir",
            "Adults learning musical instruments: reasons, advantages and practice habits",
            "How music theory is taught in primary schools"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 主旨题串四段：成人学乐器的原因、成人学习者的优劣、社交价值、练习节奏；② 高频概念 adult learners、instruments 覆盖全篇；③ A 强迫孩子、B 加入乐队的方法、D 小学乐理教学均为局部或无关；④ 选 C。",
          "syllabusId": "en-02",
          "passage": "Most children who take piano or violin lessons drop them before adolescence, but more adults are picking up instruments for the first time in their thirties or later. They come to lessons for different reasons: some remember a childhood wish that was never fulfilled, others want a hobby that has nothing to do with office work, and a few hope to join a local band or choir.\n\nAdults learn more slowly than children in some ways. Their fingers are less flexible, and music theory often takes repeated explanation. Yet teachers say adult learners have clear advantages. They can sit still for longer, understand why a certain technique matters, and choose pieces that match their own taste. Practice at home is usually planned around a busy week rather than arranged by a parent.\n\nResearch on lifelong learning suggests that playing an instrument can improve concentration and memory, and the social side of music matters too. Adult learners often meet others at monthly recitals, and several local groups welcome players who only want to read simple parts.\n\nTeachers do not promise quick results. The goal is rarely a public performance; more often, it is a private skill that brings steady pleasure. Learners who keep short daily practice sessions, rather than long weekend efforts, usually make the steadiest progress over the first year.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c07",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Reading 4, what advantage do adult learners have?",
          "options": [
            "They can sit still longer and understand why a technique matters",
            "Their fingers are more flexible than children's",
            "They learn music theory without any explanation",
            "Their practice is arranged by a parent"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 定位词 advantage、adult learners；② 第二段“They can sit still for longer, understand why a certain technique matters”即优势；③ B 手指更灵活与“less flexible”相反，C 无需讲解、D 家长安排练习与原文表述不符；④ 选 A。",
          "syllabusId": "en-03",
          "passage": "Most children who take piano or violin lessons drop them before adolescence, but more adults are picking up instruments for the first time in their thirties or later. They come to lessons for different reasons: some remember a childhood wish that was never fulfilled, others want a hobby that has nothing to do with office work, and a few hope to join a local band or choir.\n\nAdults learn more slowly than children in some ways. Their fingers are less flexible, and music theory often takes repeated explanation. Yet teachers say adult learners have clear advantages. They can sit still for longer, understand why a certain technique matters, and choose pieces that match their own taste. Practice at home is usually planned around a busy week rather than arranged by a parent.\n\nResearch on lifelong learning suggests that playing an instrument can improve concentration and memory, and the social side of music matters too. Adult learners often meet others at monthly recitals, and several local groups welcome players who only want to read simple parts.\n\nTeachers do not promise quick results. The goal is rarely a public performance; more often, it is a private skill that brings steady pleasure. Learners who keep short daily practice sessions, rather than long weekend efforts, usually make the steadiest progress over the first year.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c08",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What does the writer imply about progress in the first year, according to Reading 4?",
          "options": [
            "Long weekend practice works best for beginners",
            "Public performance is the main goal of most learners",
            "Teachers promise quick results after a few lessons",
            "Short, steady daily practice brings the steadiest progress"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 推断题证据句为末句：short daily practice sessions 比 long weekend efforts 进步最稳；② 一步推出短时规律日常练习最利于第一年进步；③ A 长周末练习最优与原文相反，B 公开演出是主要目标、C 老师承诺速成在原文均无依据；④ 选 D。",
          "syllabusId": "en-04",
          "passage": "Most children who take piano or violin lessons drop them before adolescence, but more adults are picking up instruments for the first time in their thirties or later. They come to lessons for different reasons: some remember a childhood wish that was never fulfilled, others want a hobby that has nothing to do with office work, and a few hope to join a local band or choir.\n\nAdults learn more slowly than children in some ways. Their fingers are less flexible, and music theory often takes repeated explanation. Yet teachers say adult learners have clear advantages. They can sit still for longer, understand why a certain technique matters, and choose pieces that match their own taste. Practice at home is usually planned around a busy week rather than arranged by a parent.\n\nResearch on lifelong learning suggests that playing an instrument can improve concentration and memory, and the social side of music matters too. Adult learners often meet others at monthly recitals, and several local groups welcome players who only want to read simple parts.\n\nTeachers do not promise quick results. The goal is rarely a public performance; more often, it is a private skill that brings steady pleasure. Learners who keep short daily practice sessions, rather than long weekend efforts, usually make the steadiest progress over the first year.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c09",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word \"flexible\" in paragraph 2 of Reading 4 probably means ______.",
          "options": [
            "bendable and supple",
            "stiff and hard",
            "weak and tired",
            "long and thin"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① flexible 是形容词，修饰成人手指；② 语境说成人手指不如孩子灵活，与 less 搭配，指易弯曲、柔软；③ 代回 bendable and supple 通顺；stiff and hard 是反义项，weak and tired、long and thin 与线索不符；④ 选 A。",
          "syllabusId": "en-05",
          "passage": "Most children who take piano or violin lessons drop them before adolescence, but more adults are picking up instruments for the first time in their thirties or later. They come to lessons for different reasons: some remember a childhood wish that was never fulfilled, others want a hobby that has nothing to do with office work, and a few hope to join a local band or choir.\n\nAdults learn more slowly than children in some ways. Their fingers are less flexible, and music theory often takes repeated explanation. Yet teachers say adult learners have clear advantages. They can sit still for longer, understand why a certain technique matters, and choose pieces that match their own taste. Practice at home is usually planned around a busy week rather than arranged by a parent.\n\nResearch on lifelong learning suggests that playing an instrument can improve concentration and memory, and the social side of music matters too. Adult learners often meet others at monthly recitals, and several local groups welcome players who only want to read simple parts.\n\nTeachers do not promise quick results. The goal is rarely a public performance; more often, it is a private skill that brings steady pleasure. Learners who keep short daily practice sessions, rather than long weekend efforts, usually make the steadiest progress over the first year.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c10",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word \"adolescence\" in paragraph 1 of Reading 4 probably means ______.",
          "options": [
            "early childhood",
            "old age after retirement",
            "the working years after graduation",
            "the teenage period"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① adolescence 是名词，与 children 相对，指孩子长大之后的阶段；② 后文对比成年人三十多岁才起步，语境为年龄阶段；③ 代回 the teenage period 通顺；A 幼儿期、B 退休老年、C 毕业后工作阶段均与年龄线索不符；④ 选 D。",
          "syllabusId": "en-05",
          "passage": "Most children who take piano or violin lessons drop them before adolescence, but more adults are picking up instruments for the first time in their thirties or later. They come to lessons for different reasons: some remember a childhood wish that was never fulfilled, others want a hobby that has nothing to do with office work, and a few hope to join a local band or choir.\n\nAdults learn more slowly than children in some ways. Their fingers are less flexible, and music theory often takes repeated explanation. Yet teachers say adult learners have clear advantages. They can sit still for longer, understand why a certain technique matters, and choose pieces that match their own taste. Practice at home is usually planned around a busy week rather than arranged by a parent.\n\nResearch on lifelong learning suggests that playing an instrument can improve concentration and memory, and the social side of music matters too. Adult learners often meet others at monthly recitals, and several local groups welcome players who only want to read simple parts.\n\nTeachers do not promise quick results. The goal is rarely a public performance; more often, it is a private skill that brings steady pleasure. Learners who keep short daily practice sessions, rather than long weekend efforts, usually make the steadiest progress over the first year.",
          "passageLabel": "Reading 4"
        }
      ]
    }
  },
  {
    "id": 6,
    "no": "06",
    "title": "翻译：英译汉与汉译英",
    "sub": "英译汉拆句定词义、转句法；汉译英定主干、定时态语态、补搭配并排查中式英语",
    "minutes": "8 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第四部分·汉译英、第五部分·英译汉；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 02 已掌握时态、语态与非谓语，模块 03 学过从句和特殊句式，模块 05 练过长句找主干。本模块把“读懂”推进到“译对”：英译汉先选词义、再按汉语习惯转句法；汉译英先搭主干、再定时态语态、补修饰。句子看得懂不等于译文通顺，逐词对译是失分主要来源。</p>\n<h3>方法总览：看到什么题，用什么招</h3>\n<table>\n<thead><tr><th>题型</th><th>识别信号</th><th>执行步骤</th><th>判据</th></tr></thead>\n<tbody>\n<tr><td>英译汉·长句找主干（en-18）</td><td>句子长、从句短语多，找不到主干</td><td>通读→按信号词切分→标主谓宾→判从句功能与修饰对象→按汉语重组</td><td>主干清晰、归属明确、信息无遗漏</td></tr>\n<tr><td>英译汉·词义选择（en-17）</td><td>关键词多义、搭配特殊，常用义套不通</td><td>定词性→看搭配→结合话题与色彩选词→必要时引申→回读验证</td><td>搭配成立、逻辑一致、原意不变</td></tr>\n<tr><td>英译汉·被动与物称</td><td>be 加过去分词、by 施动者；事物或抽象名词作主语</td><td>找施动者→转汉语主语或无主句→被动译主动→物称转习惯说法</td><td>不堆“被”字，汉语自然通顺</td></tr>\n<tr><td>英译汉·定语从句拆分</td><td>which/that/who 从句长，前置为“……的”过长</td><td>定先行词→短则前置→长则后置拆分并重复或指代→必要时转状语</td><td>定语可读、指代明确、逻辑正确</td></tr>\n<tr><td>汉译英·句子搭建（en-28）</td><td>拿到中文句要写完整英文句</td><td>定主干→定时态语态→补修饰搭配、主语冠词介词→查清单</td><td>一句一谓语、主干齐全、清单无遗漏</td></tr>\n<tr><td>汉译英·表达准确（en-29）</td><td>中文短句并列、动词连用；译文有逐词对应痕迹</td><td>分主干与次要信息→次要信息转从句/分词/短语→补连接词→排查中式英语→不稳就拆句</td><td>逻辑显化、搭配地道、无粘连缺成分</td></tr>\n</tbody>\n</table>\n<h3>方法 1｜英译汉：先拆句找主干（en-18）</h3>\n<p><b>什么时候用：</b>句子较长、从句短语多，通读后找不到“谁做了什么”。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>通读全句先抓话题，不急着逐词译。</li>\n<li>按连词、关系词、介词、不定式、分词和标点在连接处切分。</li>\n<li>标出主句主谓宾，其余成分归入修饰。</li>\n<li>判断从句功能（定语、状语、名词性从句）及其修饰对象。</li>\n<li>按汉语顺序重组译文。</li>\n</ol>\n<p><b>判据：</b>主干能说清；每个从句知道修饰谁；连接词不悬空；信息无遗漏。</p>\n<p><b>模板：</b>主句〔主＋谓＋宾〕＋从句/短语〔功能〕。</p>\n<p><b>正例：</b>The old bridge built last month crosses the river near our college. → 上月建成的老桥横跨学院附近的河。<b>反例：</b>按词序硬排“那座老桥被建造在上个月，跨过学院附近的河”，被动腔重、语序别扭。</p>\n<h3>方法 2｜英译汉：词义随搭配与上下文选定（en-17）</h3>\n<p><b>什么时候用：</b>关键词多义或构成固定搭配，词典最常用义套进去不通。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>先确定该词在句中的词性。</li>\n<li>看前后搭配（动宾、介词短语、复合名词）。</li>\n<li>结合话题与感情色彩缩小词义范围。</li>\n<li>选贴合搭配的汉语词，必要时引申。</li>\n<li>回读检查搭配与逻辑是否成立。</li>\n</ol>\n<p><b>判据：</b>译出的词与汉语前后词搭配成立；不违背上下文逻辑；不因引申改变原意。</p>\n<table>\n<thead><tr><th>英文搭配</th><th>常见误译</th><th>正确译法</th></tr></thead>\n<tbody>\n<tr><td>make a good impression</td><td>制造好印象</td><td>留下好印象</td></tr>\n<tr><td>set aside money</td><td>把钱放到一边</td><td>留出一笔资金</td></tr>\n<tr><td>take ... by surprise</td><td>把……拿走</td><td>使……大吃一惊</td></tr>\n<tr><td>work out the meaning</td><td>工作出意思</td><td>弄清含义</td></tr>\n</tbody>\n</table>\n<p><b>正例：</b>She made a good impression on the interviewer. → 她给面试官留下了好印象。<b>反例：</b>译成“她制造了一个好印象”，搭配不当。</p>\n<h3>方法 3｜英译汉：被动转主动、长定语拆分与词性转换（en-18）</h3>\n<p><b>什么时候用：</b>看到 be 加过去分词或 by 施动者；定语从句较长；名词、介词直译别扭。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>被动句：找出施动者（by 后名词或泛指的人们），有施动者转汉语主语，无施动者用无主句或“据说”。</li>\n<li>定语从句：短从句前置译“……的”；长从句拆成独立句，重复先行词或用“其/这”指代。</li>\n<li>词性转换：名词化结构、介词可转汉语动词；必要时补动词、量词或范畴词，删去冗余代词连词。</li>\n</ol>\n<p><b>判据：</b>汉语是主动句或通顺无主句，不堆“被”字；前置定语可读；指代明确；增词不新增信息。</p>\n<p><b>模板：</b>It is said that… → 据说……；先行词＋从句 → 先行词，＋代词/重复先行词＋从句内容。</p>\n<p><b>正例：</b>The problem has been discussed by the team. → 团队已经讨论过这个问题。<b>反例：</b>译成“这个问题已经被团队讨论了”，被动腔过重。</p>\n<h3>方法 4｜汉译英：四步成句（en-28）</h3>\n<p><b>什么时候用：</b>拿到中文句子，要写成结构完整的英文句子。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>定主干：剥掉时间地点方式程度修饰，找“谁做了什么”，定主谓宾，判句型。</li>\n<li>定时态语态：按时间线定时态；看到“被/受/由/遭到”判被动。</li>\n<li>补修饰与搭配：定语状语归位，选定搭配与介词；补齐省略的主语、冠词、介词。</li>\n<li>查清单：时态呼应、主谓一致、单复数、冠词、介词、拼写、标点、完整性。</li>\n</ol>\n<p><b>判据：</b>一句只有一个主句谓语，其余转非谓语、从句或名词；主干齐全；清单无遗漏。</p>\n<p><b>模板：</b>〔主语〕＋〔谓语（时态/语态）〕＋〔宾语〕＋〔定语/状语〕；框架 It is…that… / There be…。</p>\n<p><b>正例：</b>“新政策将于明年一月起在所有部门实施。” → The new policy will be carried out in all departments from next January.<b>反例：</b>The new policy will carry out in all departments，漏了被动，主语不能自己执行 carry out。</p>\n<h3>方法 5｜汉译英：流水句合并与排中式英语（en-29）</h3>\n<p><b>什么时候用：</b>中文一串短句并列、多个动词连用；译文有逐词堆出来的痕迹。</p>\n<p><b>编号步骤：</b></p>\n<ol>\n<li>区分主干句与次要信息句。</li>\n<li>次要信息转定语从句、分词短语、介词短语或伴随/结果状语。</li>\n<li>句间补连接词（and/which/while/thus）显化逻辑。</li>\n<li>排查多谓语、缺主语、长定语前置、冠词介词缺失、搭配直译。</li>\n<li>没把握就拆成两句保底，宁可简单正确。</li>\n</ol>\n<p><b>判据：</b>一句一谓语；逻辑有连接词；搭配地道；无逐词对应痕迹、无逗号粘连。</p>\n<p><b>模板：</b>主句 ＋, doing sth / which… / with…；多个短句 → 一个主句 ＋ 修饰成分。</p>\n<p><b>正例：</b>“社区旁新开了一家便利店，方便居民就近购物。” → A new convenience store has been opened near the community, making it easy for residents to shop nearby.<b>反例：</b>The community built a store, it helps people buy things nearby，双谓语加逗号粘连，搭配也是直译。</p>\n<h3>模板与自查清单（交卷前照着做）</h3>\n<ul>\n<li>英译汉：先写主干再挂修饰；回读查漏译，动宾、定中搭配是否成立。</li>\n<li>汉译英：先写最简主谓宾，再补时态、冠词和介词，不从第一个汉字逐词对译。</li>\n<li>每句检查一句一谓语、主谓一致、单复数、冠词与介词。</li>\n<li>连接词不叠用：because 与 so、though 与 but 不同时出现在一句。</li>\n<li>拿不准的词用上位概念绕过去，不在一个词上卡住。</li>\n<li>复杂句没把握就拆成两句，意思完整通顺优先于硬凑复杂句型。</li>\n</ul>\n<h3>考场动作（时间与顺序）</h3>\n<p>以 10 句翻译（5 英译汉加 5 汉译英）、约 20—25 分钟为参考：动笔前 1—2 分钟通读各句，标记话题、时间线索和难词，先做有把握的题。英译汉每句 1.5—2 分钟：拆主干→定词义→调语序→写初稿；汉译英每句 1.5—2 分钟：定主干→定时态语态→补搭配→写初稿。最后 3—4 分钟按清单自查：英译汉看漏译与通顺度，汉译英看时态、主谓一致、单复数、冠词、介词、拼写和标点，确认后再誊写。单句卡住超过 2 分钟先跳过，任何一题不留空白。</p>\n<div class=\"note-box\">常见错因：① 逐词硬译——按词序一对一搬词，不顾句型搭配；纠正：先拆主干、选定搭配，再按目标语习惯重组。② 多谓语连句——一句两个以上限定谓语用逗号相连；纠正：只留一个主句谓语，其余转非谓语、从句或名词。③ 主语、冠词、介词缺失——沿用中文省略；纠正：写完按清单补齐成分。④ 词义取最常用义——脱离搭配硬套；纠正：看词性、搭配、话题再选词。</div>\n<details class=\"think\"><summary>想一想：汉译英遇到一串中文短句，第一步先做什么？</summary><p>先区分主干句与次要信息句，不从第一个字逐词对译。主干写成最简主谓宾后，再把次要信息转从句、分词或短语，补上连接词，最后按清单检查时态、单复数和搭配。</p></details>\n<h3>下一步</h3>\n<p>模块 07「短文写作与考场策略」会把句子翻译能力扩展成整篇短文的结构、句式与时间安排；本模块练的四步成句与排中式英语，正是写作主体段搭句的基础。</p>",
    "tip": "英译汉先拆主干、随搭配选词义；汉译英先定主干、定时态语态、补搭配再查清单；一句一谓语，拿不准就写简单正确句。",
    "mini": {
      "id": "en6m",
      "topic": "翻译：英译汉与汉译英",
      "q": "下列英文翻译最恰当的一项是（ ）：我们每周六晚上整理一次本周的错题。",
      "options": [
        "We go over the mistakes we made this week every Saturday evening.",
        "We tidy wrong questions this week every Saturday night.",
        "We review the mistake made this week in every Saturday evening.",
        "We correct wrong question of this week every Saturday evening."
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "① 定主干：我们（主语）＋整理（谓语）＋错题（宾语） → ② “整理错题” go over the mistakes；“本周的” we made this week 作定语 → ③ “每周六晚上” every Saturday evening，时间状语位置正确 → ④ 选 0。干扰项 1 tidy wrong questions 是中式搭配；2 mistake 未复数、介词 in 误用；3 question 未复数、correct 词义偏“改正”。",
      "syllabusId": "en-28"
    },
    "levels": {
      "basic": [
        {
          "id": "en6b01",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：She finally worked out the meaning of the proverb after looking it up in several dictionaries.",
          "options": [
            "查了几本词典后，她终于弄清了这条谚语的意思。",
            "她终于在几本词典里上班了，也明白了谚语的含义。",
            "看完几本词典后，她把谚语的意思制作出来了。",
            "她终于工作出了谚语的意思，又翻了好几本词典。"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 先看搭配 work out 与 meaning 连用 → ② 此处取“弄清、算出”而非“工作” → ③ 主语 she 对应“她”，after 短语前置成“查了几本词典后” → ④ 选 0。干扰项 1 误把 work 当“上班”；2 把 work out 误作“制作”；3 逐词硬译“工作出”，汉语不通顺。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6b02",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The sudden noise took the children by surprise, and they dropped the spoon on the floor.",
          "options": [
            "突然的噪音拿走了孩子们，他们丢掉了地板上的勺子。",
            "噪音使孩子们惊喜，他们把勺子放在了地板上。",
            "突如其来的声响把孩子们吓了一跳，勺子掉到了地上。",
            "孩子们被声响提前带走，勺子落在地上。"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 固定搭配 take sb. by surprise 意为“使某人吃惊、吓一跳” → ② drop 在此是“失手掉落”而非“丢弃” → ③ 后半句主语 they 承接孩子们，译文可省主语 → ④ 选 2。干扰项 0 按字面把 take 译成“拿走”；1 把 surprise 误作“惊喜”，drop 误作“放置”；3 误解 surprise 为“提前带走”。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6b03",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The boy who repaired the broken bike for his neighbor is my cousin.",
          "options": [
            "男孩修好了邻居的自行车，我的表弟就是他邻居。",
            "帮邻居修好那辆坏自行车的男孩是我表弟。",
            "那个被自行车修好的男孩是我表弟。",
            "邻居修自行车的男孩，我表弟是他。"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 通读找主干：The boy is my cousin → ② who 引导定语从句修饰 boy，先行词是“男孩”，从句译在名词前作“……的” → ③ repaired the broken bike for his neighbor 译为“帮邻居修好那辆坏自行车” → ④ 选 1。干扰项 0 把主语换成“表弟”；2 主被动颠倒；3 语序割裂、指代不清。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6b04",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：It is necessary to book the tickets in advance, since the train leaves at six in the morning.",
          "options": [
            "它是必要的，提前订票，火车早上六点离开。",
            "因为火车早上六点离开，预订票很必要吗？",
            "提前买票是必要的，由于火车晚上六点到站。",
            "火车票早上六点发车，有必要提前预订。"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① It 是形式主语，真正主语是不定式 to book the tickets in advance，不能译成“它” → ② since 表原因，译为“因为/由于” → ③ leaves at six in the morning 是“早上六点发车” → ④ 选 3。干扰项 1 把形式主语 it 误译成“它”；2 把陈述句译成疑问句；0 把 morning 误作 evening、leaves 误作 arrives。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6b05",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The new library opens at eight, whereas the old one closed at nine in the past.",
          "options": [
            "新图书馆八点开门，而旧馆过去是九点关门。",
            "当新图书馆八点开门时，旧馆过去九点关门。",
            "新图书馆八点开门，旧馆过去九点也开门。",
            "新图书馆八点开门，尽管旧馆过去九点关门。"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① whereas 连接两项对比，译为“而”，不是时间连词 → ② opens 对应“开门”，closed 对应“关门”，in the past 译为“过去” → ③ 前后对照关系保留 → ④ 选 0。干扰项 1 把对比误作时间状语；2 把 closed 误译成 opens；3 把对比误作让步“尽管”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6b06",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这家小餐馆每天为附近的工人提供热乎的午餐。",
          "options": [
            "The small restaurant serving hot lunch for nearby worker every day.",
            "This small restaurant provide hot lunch to near workers every day.",
            "This small restaurant serves hot lunch for nearby workers every day.",
            "This restaurant served hot lunches to nearby worker every day."
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 定主干：餐馆（主语）＋提供（谓语）＋午餐（宾语） → ② “每天”提示一般现在时，主语第三人称单数，谓语用 serves → ③ “附近的工人” nearby workers 用复数，provide 搭配与近义介词不当 → ④ 选 2。干扰项 0 用现在分词缺谓语；1 谓语未用第三人称单数、near 用词错误；3 时态错、worker 未用复数。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6b07",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：会议已经推迟到下周三，因为报告厅正在检修。",
          "options": [
            "The meeting has been put off until next Wednesday, because the lecture hall is under repair.",
            "The meeting has delayed until next Wednesday, because lecture hall is repairing.",
            "The meeting was postponed to next Wednesday, because the hall under repair.",
            "Because the lecture hall is repaired, so the meeting has put off to next Wednesday."
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 定主干：会议被推迟，“会议”是承受者，用被动 has been put off → ② “正在检修”用 be under repair 或进行时被动 → ③ because 引导原因从句，不再加 so → ④ 选 0。干扰项 1 缺被动助动词、hall 缺冠词；2 从句缺谓语；3 because 与 so 叠用、被动缺助动词。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6b08",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这位作家不仅写小说，还写剧本。",
          "options": [
            "This writer writes novels not only, but plays also.",
            "This writer not only write novels, but also write plays.",
            "This writer writes not only novels, and also plays.",
            "This writer not only writes novels but also plays."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 区分主干：作家写小说和剧本，not only...but also... 并列两个宾语 → ② 主语第三人称单数，谓语用 writes → ③ 并列结构前后形式一致，plays 承前省略 writes → ④ 选 3。干扰项 1 谓语未用第三人称单数；2 误用 and also；0 not only 位置错位、结构残缺。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6b09",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：他用平静的语气把这次经历讲了出来。",
          "options": [
            "He spoke the experience with calm voice, he very quietly.",
            "He described the experience in a calm voice.",
            "He told the experience by a calm voice, his tone quiet.",
            "He experience described in calm voice."
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 主干：他（主语）＋讲出（谓语）＋经历（宾语） → ② “用平静的语气”固定搭配 in a calm voice，voice 前需冠词 → ③ describe/tell 与经历搭配，避免逗号后另起一句双谓语 → ④ 选 1。干扰项 0 双谓语逗号粘连、voice 缺冠词；2 介词 by 误用、结构割裂；3 语序混乱、缺冠词。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6b10",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：沿着这条街走五分钟，你就会看见那家药店。",
          "options": [
            "Walk along this street five minute, you will see the medicine shop.",
            "Walking along this street five minutes, you will see drugstore.",
            "To walk this street five minutes, you see the drugstore.",
            "Walk along this street for five minutes, and you will see the drugstore."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 前半句是祈使句，走五分钟用 walk along...for five minutes → ② 两句之间用 and 连接，后半句用一般将来时 will see → ③ “药店” drugstore 前需冠词 → ④ 选 3。干扰项 0 minute 未复数、逗号直接粘连两句；1 缺冠词；2 不定式开头与时态均错。",
          "syllabusId": "en-28"
        }
      ],
      "improve": [
        {
          "id": "en6i01",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The local government has set aside a small sum of money for the elderly program.",
          "options": [
            "地方政府把老人项目放到一边，拨了一笔钱。",
            "地方政府为老年人项目留出了一小笔资金。",
            "政府为老年计划卖掉了一笔小钱。",
            "地方政府把一小笔钱放在老人项目旁边。"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 看搭配 set aside 与 money 连用 → ② 此处意为“留出、拨出”，不是“放到一边” → ③ a small sum of money 译为“一小笔资金”，for the elderly program 译目的 → ④ 选 1。干扰项 0 按字面把 set aside 译成“放到一边”；2 把 aside 误作 sell；3 误译成位置“旁边”。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6i02",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：It turned out that the volunteer's name was familiar to every student in the building.",
          "options": [
            "结果是，这栋楼里每位学生都熟悉这位志愿者的名字。",
            "事实证明，志愿者的名字在楼里每个学生面前变成了熟悉。",
            "志愿者的名字被楼里每个学生转过来认识。",
            "转过来，志愿者的名字被学生们熟悉。"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① turn out 是固定表达，意为“结果是、事实证明” → ② be familiar to 意为“为……所熟悉”，主语是被熟悉的对象 → ③ in the building 译为“这栋楼里” → ④ 选 0。干扰项 1 把 familiar 误当动词“变成熟悉”；2、3 把 turn out 逐词拆成“转过来”。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6i03",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The visitors were shown around the factory by an engineer who had worked there for fifteen years.",
          "options": [
            "参观者被一位工程师带领转了工厂，他在那里工作十五年。",
            "工厂被工程师参观了，参观者工作了十五年。",
            "一位在工厂工作了十五年的工程师带领参观者参观了这家工厂。",
            "一位工程师把参观者展示给工厂，他们在那里待了十五年。"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 找主干：visitors 是被带领者，by 后 an engineer 是施动者 → ② 被动转主动，把工程师提为汉语主语；who 从句修饰 engineer，前置成定语 → ③ had worked for fifteen years 译为“工作了十五年” → ④ 选 2。干扰项 0 保留“被”字且定语未归位；1 主被动颠倒；3 把 show around 误作“展示给”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6i04",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The report, which was finished ahead of schedule, will be sent to the head office tomorrow morning.",
          "options": [
            "报告被提前做完，明天早上它被送到头办公室。",
            "提前完成的报告，明天早上会寄给总部吗？",
            "报告提前结束了日程，总部明天上午收到。",
            "这份提前完成的报告明天上午将报送总部。"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 主干：the report will be sent to the head office → ② which 从句是插入式定语，修饰 report，短从句前置译“提前完成的” → ③ ahead of schedule 译为“提前”，tomorrow morning 译为“明天上午” → ④ 选 3。干扰项 0 被动腔重、head office 误译；1 把陈述句译成疑问句；2 把 ahead of schedule 误作“结束日程”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6i05",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The meeting was not called to discuss the budget, but to hear the workers' suggestions.",
          "options": [
            "这次会不是为讨论预算而召集的，而是为听取工人的建议。",
            "会议不是讨论预算，并且听取工人意见。",
            "会议目的不是讨论预算，却在于找出工人的建议。",
            "这次会没有讨论预算，只是听取了工人建议。"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① not...but... 译为“不是……而是……”，前后两项并列对应 → ② be called to do 意为“被召集来做” → ③ hear the suggestions 译为“听取建议”，不是“找出建议” → ④ 选 0。干扰项 1 把对照改成并列递进；2 把 hear 误作“找出”；3 把目的表述改成已发生的事实。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6i06",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：随着在线课程的普及，越来越多的学生开始利用碎片时间复习。",
          "options": [
            "Along with online course popular, more student begin use spare time review.",
            "As online courses popular, more and more students begin using fragment time review.",
            "With the popularity of online courses, more and more students have begun to use their spare time for review.",
            "With the popular of online courses, many students has begun review in spare time."
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 定主干：学生（主语）＋开始利用（谓语）＋碎片时间（宾语） → ② “随着……普及”用 With the popularity of...，popularity 用名词形式 → ③ begin to do 结构，spare time 前加物主代词，review 作介词宾语 → ④ 选 2。干扰项 0 词性、单复数、结构均错；1 缺谓语、fragment time 搭配生硬；3 popular 词性错、主谓不一致。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6i07",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这本教材被广泛用于当地的成人教育班级。",
          "options": [
            "This textbook widely uses in local adult education class.",
            "This textbook is widely used in local adult education classes.",
            "This book is widely use for locally adult education classes.",
            "The textbook widely used to local adult education class."
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 教材是“被使用”的承受者，用被动 be used → ② “广泛” widely 置于 be 与过去分词之间；“当地的” local 修饰 classes → ③ 班级用复数 classes，介词用 in → ④ 选 1。干扰项 0 缺被动、主动语态错；2 过去分词形式错、locally 用词错；3 缺被动助动词、class 未复数。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6i08",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：只有反复练习，才能把规则变成自己的习惯。",
          "options": [
            "Only if you repeat practice, you can turn rules into own habit.",
            "Only by practice repeatedly, can you make rules to your habit.",
            "Only practicing again, you can change rules into yourself habit.",
            "Only by practicing again and again can you turn the rules into your own habits."
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① “只有……才”用 Only by doing 位于句首，主句部分倒装 can you → ② “反复练习” practicing again and again；“变成习惯” turn...into habits → ③ 习惯用复数，own 前加 your → ④ 选 3。干扰项 0 未倒装、repeat practice 搭配错；1 practice 词性与搭配错；2 未倒装、yourself 用词错。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6i09",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：教练建议队员们在赛前充分休息，不要在场上过度跑动。",
          "options": [
            "The coach advised the players to rest well before the match and not to run too much on the field.",
            "The coach suggest players rest enough before match, not run too much in field.",
            "The coach recommends the players to rest well before game, don't run over on field.",
            "Coach advises players resting enough before match, not run overmuch on court."
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 主干：教练（主语）＋建议（谓语）＋队员（宾语）；advise sb. to do sth. 为固定搭配 → ② 否定并列用 and not to run...，不定式结构保留 → ③ “在场上” on the field，“过度” too much → ④ 选 0。干扰项 1 主谓一致与介词错；2 recommend 后不接 sb. to do；3 advise 后接动名词搭配错、court 用词错。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6i10",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：你越认真检查试卷，犯的低级错误就越少。",
          "options": [
            "The more careful you check paper, the less careless mistakes you make.",
            "The more carefully you check the paper, the fewer careless mistakes you will make.",
            "More carefully you check, the few mistakes you will make.",
            "The more carefully you check the exam, the fewer mistake you make."
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① “the + 比较级…, the + 比较级…” 结构前后都用比较级 → ② 修饰动词 check 用副词 carefully；mistakes 可数，用 fewer → ③ 后半句用一般将来时 will make → ④ 选 1。干扰项 0 用形容词 careful、less 修饰可数名词错；2 缺 the、few 未用比较级；3 mistake 未用复数、时态错。",
          "syllabusId": "en-28"
        }
      ],
      "challenge": [
        {
          "id": "en6c01",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：Good study habits help make up for a weaker background, so it is never too late to start reviewing on a regular basis.",
          "options": [
            "良好的学习习惯可以弥补基础的薄弱，因此定期复习永远不算晚。",
            "好的学习习惯组成较弱的背景，开始规律复习还不晚。",
            "学习习惯能制造你的背景不足，所以定期开始复习太晚。",
            "好习惯补偿了你薄弱的底子，因此经常复习来不及了。"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① make up for 固定搭配意为“弥补”，不译“组成/制造” → ② weaker background 译为“基础薄弱”，on a regular basis 译为“定期” → ③ never too late 是“永远不算晚”，so 表结果 → ④ 选 0。干扰项 1 把 make up for 误作“组成”；2 逐词硬译且把 never 译反；3 “补偿”搭配生硬，后半句改变原意。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6c02",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The survey carried out among evening-class students shows that most of them prefer materials tied to real work situations.",
          "options": [
            "调查被夜校学生执行，显示他们最喜欢真实工作材料。",
            "这项在夜校学员中开展的调查显示，他们大多喜欢与真实工作情境相关的材料。",
            "在夜校学生身上做的调查表明，多数人偏爱脱离实际工作的材料。",
            "这项调查在晚班学生中被完成，显示材料和真实工作有关。"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 找主干：The survey shows that...；carried out among... 是后置定语修饰 survey → ② 定语前置译为“在夜校学员中开展的调查”；that 从句是宾语从句 → ③ tied to real work situations 译为“与真实工作情境相关的”，prefer 译为“喜欢” → ④ 选 1。干扰项 0 把后置定语误作被动谓语；2 把 tied to 译反成“脱离”；3 丢了“偏好”这一信息。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6c03",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：Most questions raised at the forum came from trainees who had taken the course before, while a few were put forward by the instructors.",
          "options": [
            "大多问题在论坛被提出，来自以前的学员，少数是老师笔记。",
            "论坛讨论的问题多数由学员提出，他们之前修过课，少数来自教师。",
            "论坛上提出的问题大多来自修过这门课的学员，少数由授课教师提出。",
            "大多数问题被论坛提出，学员以前修过课，而老师是提问者。"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 主干：Most questions came from trainees；raised at the forum 作后置定语 → ② who 从句修饰 trainees，译为“修过这门课的学员”；while 对照“大多数/少数” → ③ be put forward by 译为“由……提出”，instructors 译为“授课教师” → ④ 选 2。干扰项 0 丢修饰成分、把 instructors 误作笔记；1 定语被拆成独立分句；3 把 a few 误解为老师。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6c04",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列对这段短文的译文最准确的一项是（ ）：",
          "options": [
            "培训计划公布后，大多数学员反应积极。他们认为每周固定的任务能让学习稳步推进，尽管也有少数人担心完成书面练习需要的时间。",
            "培训计划被发布，大多数学员正面回答，认为固定每周任务保持学习稳定，虽然有人担心写作时间。",
            "计划公布后，学员大多支持；他们觉得每周任务能让学习坚持下去，但是少数人担心练习太多。",
            "培训计划被释放后，参加者积极回应，固定任务让学习平稳，尽管有人担心额外花费。"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 被动 was released 转主动“公布后”，responded positively 译为“反应积极” → ② fixed weekly tasks 译为“每周固定任务”，keep study steady 译为“让学习稳步推进” → ③ although 译为“尽管”，the time needed to finish the written exercises 指“完成书面练习需要的时间” → ④ 选 0。干扰项 1 逐词硬译、把 written exercises 误作写作；2 把 although 译反成“但是”、增加“练习太多”；3 release 误作“释放”，time 误作花费。",
          "syllabusId": "en-18",
          "passage": "When the training plan was released, most course participants responded positively. They felt that fixed weekly tasks would keep their study steady, although a few were concerned about the time needed to finish the written exercises.",
          "passageLabel": "Passage A · 英译汉"
        },
        {
          "id": "en6c05",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确地传达了这段短文意思的一项是（ ）：",
          "options": [
            "每天读短文章保持英语活跃，一步一步做的复习比考前一次记完所有东西更好用。",
            "每天读一篇短文可以保持英语活跃，复习一步一步完成，比考前临时抱佛脚没用。",
            "每天读短文让英语主动，按步骤复习经常比考试前一次记完更差。",
            "每天读一篇短文能让英语保持语感；循序渐进的定期复习，往往比考前一口气死记所有内容更有效。"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① keep your English active 意译为“保持语感/保持活跃”，memorize everything at once 译为“一口气死记所有内容” → ② done step by step 是插入定语，修饰 regular review，译为“循序渐进的定期复习” → ③ works better than 是比较级“更有效”，不能译反 → ④ 选 3。干扰项 0 表达生硬；1、2 把比较级译反成“没用/更差”。",
          "syllabusId": "en-17",
          "passage": "Reading a short article every day keeps your English active; regular review, done step by step, often works better than trying to memorize everything at once before the test.",
          "passageLabel": "Passage B · 英译汉"
        },
        {
          "id": "en6c06",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：无论任务多难，你都应该先列出要点，再动手写英文句子。",
          "options": [
            "No matter how difficult task, you should first list points, then start English sentence.",
            "However hard the task is, so you should list the key points first, then write English sentence.",
            "However difficult the task is, you should first list the key points and then write the English sentence.",
            "Whatever difficult the task is, you should list key points first, then to write English."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① “无论多难”用 However difficult the task is 引导让步从句，however 修饰形容词 → ② 主句独立，不加 so；“列出要点” list the key points → ③ and then 连接两个并列谓语，write 用动词原形 → ④ 选 2。干扰项 0 缺冠词与谓语结构；1 让步从句与 so 连用；3 whatever 修饰形容词错误、并列结构用不定式错。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6c07",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这本杂志创刊已有十年，现在每期都印四千册。",
          "options": [
            "The magazine has founded ten years ago, now print 4000 copy every issue.",
            "The magazine was founded ten years ago, and now 4,000 copies are printed each issue.",
            "The magazine was founded ten year ago, and 4,000 copies print each issue.",
            "Founded ten years ago, the magazine now prints 4000 copy every issue, it has been ten years."
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① “创刊” be founded，十年前用一般过去时被动 was founded → ② “每期印四千册”是被动，copies are printed each issue；copies 用复数 → ③ 两句用 and 并列，时间状语 ten years ago 对应过去时 → ④ 选 1。干扰项 0 主动语态、copy 未复数；2 year 未复数、后半句主动语态错；3 双谓语逗号粘连、copy 未复数。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6c08",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这份报告既要数据可靠，又要结论清楚，读者才能一看就懂。",
          "options": [
            "This report needs reliable data and clear conclusions, so that readers can understand it at a glance.",
            "This report need not only reliable data, and also clear conclusion, readers can understand at one look.",
            "This report requires reliable data but clear conclusion, reader can know it at glance.",
            "This report not only needs data reliable, but conclusion clear, so reader understand easily."
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 主干：报告需要可靠数据和清楚结论；so that 引出目的“读者一看就懂” → ② reliable data、clear conclusions 形容词前置修饰名词；at a glance 为固定搭配 → ③ reader 泛指用复数，句子不能逗号粘连 → ④ 选 0。干扰项 1 主谓一致、and also 搭配与结构错；2 but 误用、缺冠词；3 语序错位、reader 未复数。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6c09",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：语言能力靠长期积累，每天朗读一段比考前突击背诵更扎实。",
          "options": [
            "Language ability depends long accumulation, daily read aloud one paragraph more solid than exam cram.",
            "Language ability comes from accumulate long time, reading aloud daily passage works steadier than last-minute recite.",
            "Ability of language rely on long time accumulate, read one paragraph daily better than memorize before test.",
            "Language ability comes from long-term accumulation; reading a passage aloud every day works more steadily than cramming before the exam."
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 前半句主干：能力来自积累，accumulation 用名词；后半句动名词短语 reading a passage aloud 作主语 → ② “考前突击” cramming before the exam，与比项形式一致 → ③ 两句用分号隔开，比较级 more steadily 修饰 works → ④ 选 3。干扰项 0 缺介词、read 形式错；1 accumulate 词性、recite 形式错；2 主谓不一致、缺主语结构。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6c10",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：教室后面有一台旧投影仪，上课时老师常用它演示图片和表格。",
          "options": [
            "Classroom back has an old projector, teacher often use it show pictures and tables in class.",
            "At the back of the classroom stands an old projector, which the teacher often uses to show pictures and tables in class.",
            "At the back of classroom there is old projector, teacher often uses it showing pictures and tables.",
            "An old projector stands behind classroom, which teacher often use to show pictures and tables class."
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 主干用倒装句：At the back of the classroom stands an old projector → ② 后半句用 which 引导定语从句修饰 projector，use sth. to do 结构 → ③ 定语“旧的” old 前置于 projector，class 前加介词 in → ④ 选 1。干扰项 0 缺冠词、双谓语；2 缺冠词、uses it showing 搭配错；3 classroom 缺冠词、主谓不一致、class 缺介词。",
          "syllabusId": "en-28"
        }
      ]
    }
  },
  {
    "id": 7,
    "no": "07",
    "title": "短文写作与考场策略",
    "sub": "审题列提纲、三段式成篇、议论与应用文格式、写作时间账",
    "minutes": "6 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第六部分·短文写作与考试说明；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>模块 06 我们已能把单个句子写正确：主谓一致、时态、冠词与名词单复数逐项核对。本模块推进到“成篇达标”：先审题列提纲，用三段式说清观点，按段落五步法展开主体段，再按书信或通知格式处理应用文，并在 120 分钟整卷里管好写作时间与自查余量。</p><h3>方法总览：看到什么题，用什么招</h3><table><thead><tr><th>题型信号</th><th>识别要点</th><th>执行步骤</th><th>判据</th></tr></thead><tbody><tr><td>提纲式观点短文（en-19）</td><td>给中文提纲或段首句，要求展开成篇</td><td>审题三圈 → 三段式提纲 → 段落五步法 → 自查清单</td><td>立场是完整陈述句，每段一个中心，要点无遗漏</td></tr><tr><td>观点/利弊议论（en-20）</td><td>“谈谈看法”“是否同意”“利与弊”</td><td>亮观点 → 给理由 → 举例并解释 → 小结或让步</td><td>理由与例证扣题，衔接词与句间逻辑一致</td></tr><tr><td>建议信/询问信（en-21）</td><td>write a letter to…、suggest、inquire</td><td>称呼 → 目的句 → 背景与建议 → 礼貌收尾 → 匹配落款</td><td>目的在前两句出现，语气正式，落款与称呼一致</td></tr><tr><td>通知/启事（en-21）</td><td>notice、announcement、招募公告</td><td>发文单位 → NOTICE → 日期 → 事由 → 5W 正文 → 署名</td><td>时间、地点、对象、方式齐全，语体简短正式</td></tr><tr><td>整卷答题顺序（en-25）</td><td>120 分钟整卷，写作预留整块时间</td><td>先易后难 → 卡住标记跳过 → 写作内部 3+3+17+4 分钟 → 复查</td><td>各板块不超上限，写作三段完整，最后核对涂卡</td></tr></tbody></table><h3>方法 1｜审题三圈法：圈话题、圈任务、圈要点</h3><p><b>什么时候用：</b>拿到任何写作题的第一步，动笔前 3 分钟内完成。</p><ol><li>圈话题关键词：明确整篇讨论的对象；</li><li>圈任务指令：判断是表态、析利弊、提建议还是写信或通知，定文体；</li><li>圈必须覆盖的要点：提纲条数、收信对象、场合、必须交代的信息；</li><li>在草稿边写一句“立场 + 两到三个支撑点”。</li></ol><p><b>判据：</b>能一句话复述“写什么、给谁看、答哪几点”；提纲要点不漏、文体判断正确。</p><p><b>模板：</b>From the prompt, I must write about ____, and my position is ____.</p><p><b>正例：</b>题目“大学生是否应做兼职”，圈出 part-time job、whether、my opinion；立场定为“有益，理由是积累经验与减轻经济压力”。<b>反例：</b>只圈出话题“兼职”，漏掉“谈谈看法并给原因”，通篇罗列现象却不给立场，属于跑题。</p><h3>方法 2｜三段式提纲与中心论点</h3><p><b>什么时候用：</b>提纲作文、议论文；时间再紧也在草稿边列 3—5 行提纲。</p><ol><li>开头段：引出现象 + 一句中心论点（可表态的陈述句）；</li><li>主体段：1—2 段，每段对应一个支撑点；</li><li>结尾段：重申立场，补一句总结或建议。</li></ol><p><b>判据：</b>提纲每段对应题目一条要点；中心论点是陈述句而不是话题短语。</p><table><thead><tr><th>段落</th><th>任务</th><th>常用篇幅</th></tr></thead><tbody><tr><td>引言段</td><td>点题 + 亮出论点</td><td>2—3 句</td></tr><tr><td>主体段 1—2 段</td><td>理由 + 例证展开</td><td>4—5 句</td></tr><tr><td>结尾段</td><td>重申立场或建议</td><td>1—2 句</td></tr></tbody></table><p><b>正例：</b>论点写成 “University students benefit from part-time work”，主体两段分别讲实践技能与经济独立。<b>反例：</b>论点只写短语 “Part-time jobs”（无立场）；两条理由挤在同一段，层次不清。</p><h3>方法 3｜段落五步法：主题句加展开句</h3><p><b>什么时候用：</b>主体段每段动笔前，把一个理由讲透时。</p><ol><li>主题句：本段唯一中心，放段首；</li><li>阐释句：说明理由为什么成立；</li><li>例子或细节：给一个具体场景；</li><li>解释例证：说明这个例子如何支持主题句；</li><li>收束句（可选）：回扣中心论点。</li></ol><p><b>判据：</b>段内每句都与主题句相关；删掉后不影响论证的句子就删；一段只讲一个 idea。</p><p><b>模板：</b>On the one hand, ____. This means that ____. For example, ____. This shows that ____.</p><p><b>正例：</b>主题句 “Part-time work builds communication skills.” → 阐释 “It forces students to deal with different people.” → 例 “A student working in a café meets customers every day.” → 解释 “Such practice improves listening and speaking.”<b>反例：</b>主题句后堆三个不相关例子、不加阐释；一段内同时讲收入、学习和健康三个话题。</p><h3>方法 4｜议论文论证链与衔接词归类</h3><p><b>什么时候用：</b>主体段需要支撑观点；通读时发现两句之间跳跃、缺过渡。</p><ol><li>先想因果：理由会导致什么结果；</li><li>再想对比：好处与潜在风险分别是什么；</li><li>选一个具体、可感知的例子，后补一句解释；</li><li>按逻辑选衔接词，一处领起只用一个连接词。</li></ol><p><b>判据：</b>例子与论点直接相关；不编造精确统计或人名；衔接词与句间逻辑一致，不机械堆砌。</p><ul><li>并列递进：first, furthermore, besides, finally；</li><li>转折对比：however, on the other hand；</li><li>原因结果：because, since, therefore, as a result；</li><li>举例总结：for example, for instance, in short, to sum up。</li></ul><p><b>正例：</b>讲完优点转风险时用 However 引出转折。<b>反例：</b>转折处误用 Besides；句句 Firstly/Secondly 机械罗列；一句里 however 出现两次。</p><h3>方法 5｜书信格式与语气</h3><p><b>什么时候用：</b>题目要求 write a letter to…、suggest、inquire、complain。</p><ol><li>称呼：知道姓名用 Dear Ms/Mr + 姓；不知姓名用 Dear Sir or Madam；</li><li>开头一句说明写信目的；</li><li>主体 1—2 段：背景细节 + 具体建议或请求；</li><li>结尾：期待回复或致谢；</li><li>落款：姓名称呼配 Yours sincerely；Dear Sir or Madam 配 Yours faithfully。</li></ol><p><b>判据：</b>目的在前两句出现；语气礼貌正式，不用 I'm、don't 这类缩写与俚语；要点全覆盖；落款与称呼匹配。</p><p><b>模板：</b>I am writing to ask whether ____. / I would like to suggest that ____. / I would be grateful if you could ____.</p><p><b>正例：</b>给社团负责人写建议信：Dear Mr. Li, 说明建议活动安排，结尾 Yours sincerely, Wang Ran。<b>反例：</b>开头寒暄三句才说目的；Dear Sir or Madam 配 Yours sincerely；正文用 “I wanna” 等口语表达。</p><h3>方法 6｜通知骨架与 5W 要素</h3><p><b>什么时候用：</b>题目要求 notice、announcement、通知或招募公告。</p><ol><li>顶部写发文单位；</li><li>居中写 NOTICE；</li><li>写发布日期；</li><li>写事由标题（活动/招募名称）；</li><li>正文交代 what / when / where / who / how，多用一般将来时、第三人称；</li><li>末尾署名并注明职务。</li></ol><p><b>判据：</b>5W 齐全；语言正式简短；日期、地点、参与方式不漏项。</p><p><b>模板：</b>A ____ will be held in ____ at ____ on ____. Those who wish to participate should ____.</p><p><b>正例：</b>英语角通知：发文单位 Student Union → NOTICE → 日期 → 标题 English Corner → 正文时间地点内容 → 署名 Secretary。<b>反例：</b>漏写地点或报名截止日期；用第一人称叙事；通知里加入个人感想。</p><h3>模板与自查清单（交卷前照着做）</h3><ul><li>提纲里每条题目要点都在正文中出现；</li><li>每段段首有主题句，段内只讲一个中心；</li><li>每个理由后至少有一句解释或一个例子；</li><li>衔接词与句间逻辑一致，同一连接词不重复堆砌；</li><li>逐项核对：时态一致、主谓一致、可数名词单复数与冠词、句子完整无碎片、拼写标点；</li><li>拿不准的复杂句换回有把握的简单句，不硬塞高级结构；</li><li>书信称呼与落款匹配；通知日期、地点、对象、方式齐全。</li></ul><h3>考场动作（时间与顺序）</h3><p>整卷 120 分钟，客观题约 90 分钟，短文写作预留 25—30 分钟整块时间，不挤到最后。写作内部：审题 3′ → 提纲 3′ → 成文 15—18′ → 自查 3—4′。先做有把握的板块，难题标记跳过；每完成一板块即涂卡，最后 5 分钟核对题号与答案。想不出高级表达先用简单句写完，不在一处反复涂改；时间再紧也要三段齐全、格式完整、不留白。</p><div class=\"note-box\">常见错因：① 跑题或立场缺失——题目要求表态却只罗列现象，纠正动作：动笔前先写一句可表态的中心论点；② 无提纲边写边想——段落重复、要点挤一段，纠正动作：先列三段提纲再成文；③ 议论空泛无例证——通篇口号没有具体解释，纠正动作：每个理由后补一句例子和一句解释；④ 格式失分——称呼与落款不匹配、通知缺日期地点，纠正动作：交卷前按方法 5、6 的清单逐项核对。</div><details class=\"think\"><summary>想一想：如果写作只剩 15 分钟，先保什么？</summary><p>先保三段结构完整、主题句和题目要点齐全、词数达到 120 词左右，再回头打磨个别句子；不要在一个词的拼写上卡住整段。</p></details><h3>下一步</h3><p>本模块是学位英语客观题部分的收口。下一步回到整卷限时模考（120 分钟）完整走一遍：按方法总览表判断文体，用写作时间账管理节奏，再把错题本里的搭配、语法与篇章问题逐条复盘。</p>",
    "tip": "先列三段提纲再动笔：引言点题、主体两条理由加例证、结尾重申建议；交卷前按清单核对搭配、单复数、时态与格式。",
    "mini": {
      "id": "en7m",
      "topic": "短文写作与考场策略",
      "q": "一段主体段动笔前，最该先落实的是哪一步？",
      "options": [
        "围绕本段中心写好主题句，再补理由和例子",
        "把题干和标题完整抄写一遍",
        "先写书信称呼与落款",
        "安排整卷各板块答题顺序"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "① 定位主体段任务：把一个理由讲透；② 按段落五步法，段首先写主题句；③ 再用阐释、例子和解释支撑主题句；④ 选 A。抄写标题不展开，书信称呼和答题顺序都不属于主体段动作。",
      "syllabusId": "en-19"
    },
    "levels": {
      "basic": [
        {
          "id": "en7b01",
          "topic": "短文写作与考场策略",
          "q": "提纲式短文的开头段，最核心的任务是哪一项？",
          "options": [
            "点出话题并用一句完整陈述句亮明立场",
            "把全部理由和例子逐条列完",
            "先讲一段背景故事，临近结尾才点题",
            "直接给出结尾建议与展望"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 按三段式定位引言段；② 引言段 2—3 句完成点题与亮立场；③ 罗列理由例子属于主体段，铺垫太久、结尾建议属于收尾段；④ 选 A。后三项都把段落职责放错了位置。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7b02",
          "topic": "短文写作与考场策略",
          "q": "主体段里，主题句之后的展开句主要承担什么作用？",
          "options": [
            "引入一个与本段无关的新话题",
            "支撑主题句，把理由说具体",
            "代替主题句反复抄写标题",
            "提出与本段完全相反的观点"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 回顾段落五步法：主题句 → 阐释 → 例子 → 解释；② 展开句围绕主题句补充理由、例证与细节；③ 另起话题、反着说或重复标题都属于段落跑偏；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7b03",
          "topic": "短文写作与考场策略",
          "q": "按三段式提纲，下列顺序排列正确的是哪一项？",
          "options": [
            "主体段理由 → 引言点题 → 结尾重申",
            "结尾建议 → 引言点题 → 主体理由",
            "引言点题 → 主体理由与例证 → 结尾重申",
            "引言点题 → 结尾重申 → 主体理由"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 对照方法 2 的三段式：开头点题、主体展开、结尾收束；② 先点题让读者知道立场，再在主体用理由例证支撑，最后结尾重申；③ A、D 把主体段位置放错，B 以结尾开场；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7b04",
          "topic": "短文写作与考场策略",
          "q": "议论文已经说完第一条理由，要追加第二条理由时，最恰当的衔接词是哪一项？",
          "options": [
            "For example",
            "In conclusion",
            "What's more",
            "Yours sincerely"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 识别句间关系：追加同方向理由；② What's more 表示递进，用于引出下一条理由；③ For example 只给例证，In conclusion 用于收尾，Yours sincerely 是书信落款敬语；④ 选 C。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7b05",
          "topic": "短文写作与考场策略",
          "q": "理由之后要引出一个具体例子，最自然的衔接是哪一项？",
          "options": [
            "For instance",
            "On the other hand",
            "In short",
            "Yours faithfully"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 识别句间功能：举例；② For instance 与 For example 用于引出具体例证；③ On the other hand 表转折对比，In short 用于总结，Yours faithfully 是书信落款敬语，三者位置与功能都不对；④ 选 A。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7b06",
          "topic": "短文写作与考场策略",
          "q": "讲完一个做法的好处，接着要提示其潜在风险，最合适的衔接是哪一项？",
          "options": [
            "Besides",
            "Therefore",
            "For example",
            "However"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 识别句间关系：由正面转向风险，属转折对比；② However 引出转折，符合逻辑；③ Besides 表递进，Therefore 表结果，For example 表举例，都与转折逻辑不符；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7b07",
          "topic": "短文写作与考场策略",
          "q": "写给不知姓名的校方负责人，正式书信开头最常用的称呼是哪一项？",
          "options": [
            "Yours sincerely,",
            "Dear Sir or Madam,",
            "Best wishes,",
            "Dear diary,"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 判断应用文类型：正式书信；② 不知收信人姓名时用 Dear Sir or Madam,；③ Yours sincerely 与 Best wishes 是落款敬语，Dear diary 是日记开头，不能用于正式书信；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7b08",
          "topic": "短文写作与考场策略",
          "q": "书信正文结束、署名之前，下列哪一项是标准结尾敬语？",
          "options": [
            "Dear Sir,",
            "I would appreciate it if you could help me.",
            "Yours sincerely,",
            "For example,"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 定位书信格式位置：正文后、署名前；② Yours sincerely, 是标准敬语；③ Dear Sir, 是开头称呼，B 是正文礼貌请求句，For example 是例证衔接词；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7b09",
          "topic": "短文写作与考场策略",
          "q": "整卷 120 分钟，短文写作板块建议预留约多少时间？",
          "options": [
            "5 分钟",
            "10 分钟",
            "40 分钟",
            "25—30 分钟"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 按写作内部时间账：审题 3′、提纲 3′、成文 15—18′、自查 3—4′；② 合计约 25—30 分钟；③ 10 分钟以内难以成篇，40 分钟会挤压阅读与翻译；④ 选 D。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7b10",
          "topic": "短文写作与考场策略",
          "q": "考试中遇到一时想不出解法的题，最合适的处理方式是哪一项？",
          "options": [
            "整道题留白不答",
            "死磕到想出来为止",
            "先标记跳过，先做会做的题，回头再补",
            "随便写一句后不再检查"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "① 按考场顺序原则：先易后难、分值优先；② 卡住的题先做记号跳过，把能拿的分先拿到，剩余时间再回头补；③ 留白会丢分，死磕会拖垮后面题目，乱写不检查也容易失分；④ 选 C。",
          "syllabusId": "en-25"
        }
      ],
      "improve": [
        {
          "id": "en7i01",
          "topic": "短文写作与考场策略",
          "q": "主题句是 \"Online learning saves students much time.\" 下列哪一句是最贴切的支撑句？",
          "options": [
            "Some students prefer traditional classrooms.",
            "They can replay lessons and review materials at any time without traveling to school.",
            "In conclusion, online learning is popular.",
            "Dear Mr. Wang,"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 主题句中心是“省时间”；② 支撑句要说明省时间的具体原因：可回放、不必往返学校；③ A 转向传统课堂，C 是结尾句，D 是书信称呼，都没有支撑主题句；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7i02",
          "topic": "短文写作与考场策略",
          "q": "按段落五步法，主体段内部的正确展开顺序是哪一项？",
          "options": [
            "举例 → 主题句 → 解释例证 → 阐释",
            "阐释 → 例子 → 主题句 → 收束",
            "主题句 → 阐释 → 例子 → 解释例证",
            "例子 → 解释 → 主题句 → 阐释"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 对照方法 3：先写段首主题句；② 再阐释理由为什么成立，接着给具体例子，最后解释例子如何支持主题句；③ 其余排列把例子或主题句提前，段内层次颠倒；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7i03",
          "topic": "短文写作与考场策略",
          "q": "主题句是 \"Morning exercise keeps us fit.\" 段内下列哪一句与本段中心无关，应删去？",
          "options": [
            "Our class held a math quiz last Friday.",
            "It also helps us sleep better at night.",
            "A twenty-minute walk improves heart rate and breathing.",
            "Regular exercise strengthens the body over time."
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 主题句中心是晨练强身；② 段内每句都要围绕该中心，A 讲数学测验，与锻炼无关，应删；③ B 补充睡眠收益，C 给出具体场景，D 总结锻炼作用，均支撑主题句；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7i04",
          "topic": "短文写作与考场策略",
          "q": "议论文中先承认对方一点、再转回到自己的立场，下列哪句最合适？",
          "options": [
            "First of all, part-time jobs are boring.",
            "For example, I have a pet dog.",
            "Yours sincerely,",
            "Although some may say part-time jobs take study time, they teach skills books cannot."
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 识别让步反驳结构：先承认对方合理性再反驳；② Although 引导让步从句，指出兼职虽占用时间，但能学到书本以外的技能；③ B 是单一负面理由，C 是不相关例子，D 是落款敬语；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7i05",
          "topic": "短文写作与考场策略",
          "q": "题目要求评述手机学习软件的利弊，下列哪组要点构成完整论证？",
          "options": [
            "只写软件下载起来很方便",
            "先抱怨网络卡顿，再聊当天天气",
            "立场：软件有帮助；理由：可随时复习；例证：错题可回放；让步：但需要自律",
            "立场：反对一切学习软件，未说明原因"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 完整议论需要观点、理由、例证、让步四项齐全；② C 立场明确、理由具体、例证扣题并补出风险让步；③ 只谈方便、抱怨天气、无理由地一概反对，都不构成完整论证；④ 选 C。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7i06",
          "topic": "短文写作与考场策略",
          "q": "前一句讲“过度刷题会挤占休息时间”，后一句要指出“刷题能巩固知识点”，两句间用哪个衔接最恰当？",
          "options": [
            "Therefore",
            "On the other hand",
            "For example",
            "Finally"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 识别句间关系：由风险转向好处，属转折对比；② On the other hand 引出对比的另一面；③ Therefore 表结果，For example 表举例，Finally 表顺序收尾，均不匹配转折逻辑；④ 选 B。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7i07",
          "topic": "短文写作与考场策略",
          "q": "建议信中礼貌地提出请求，下列哪一句最得体？",
          "options": [
            "Give me a reply now.",
            "I hate your plan.",
            "What's more, it rains.",
            "I would appreciate it if you could consider my suggestion."
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 应用文语体要求礼貌正式；② I would appreciate it if you could… 是标准礼貌请求句型；③ A 催促生硬，B 情绪对立，C 与建议内容无关，都不符合书信语体；④ 选 D。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7i08",
          "topic": "短文写作与考场策略",
          "q": "一则班级活动通知，正文开头必须先交代清楚的要素是哪一项？",
          "options": [
            "活动事由与面向对象",
            "私人署名与职务",
            "餐厅菜单内容",
            "一段个人感想"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 按通知 5W 骨架：先写活动是什么、面向谁；② 再补时间、地点与参与方式；③ 署名放末尾，菜单与个人感想不属于通知正文；④ 选 A。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7i09",
          "topic": "短文写作与考场策略",
          "q": "写作板块预留约 28 分钟，下列内部分配最合理的是哪一项？",
          "options": [
            "审题 10′、提纲 10′、成文 5′、自查 3′",
            "审题 1′、提纲 1′、成文 25′、不自查",
            "审题 3′、提纲 3′、成文 17′、自查 4′",
            "全部时间用于反复打磨开头一段"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 按写作内部时间账：审题圈要点 3′、列提纲 3′；② 成文 15—18′，留 3—4′ 语法自查；③ A 挤占成文时间，B 放弃提纲与自查，D 只打磨开头会丢主体段落；④ 选 C。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7i10",
          "topic": "短文写作与考场策略",
          "q": "按整卷时间方案，Part I 词汇与语法部分建议用时约为多少？",
          "options": [
            "13 分钟",
            "18 分钟",
            "33 分钟",
            "20 分钟"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "① 对照整卷时间分配表；② Part I 词汇与语法约 18 分钟；③ 13 分钟偏紧且对应完形，33 分钟是阅读 Part II 时长，20 分钟是写作 Part VI 时长；④ 选 B。",
          "syllabusId": "en-25"
        }
      ],
      "challenge": [
        {
          "id": "en7c01",
          "topic": "短文写作与考场策略",
          "q": "题目为 \"How to Protect Our Environment in Daily Life\"，下列哪组提纲最符合三段式要求？",
          "options": [
            "引言点明话题 / 主体只列三条理由、每条不加例证 / 结尾简单收尾",
            "引言：点明日常环保很重要 / 主体：两条理由加例证（节水、步行出行）/ 结尾：重申建议并呼吁坚持",
            "引言不点题，直接进入第一条理由 / 主体两个理由合成一段 / 结尾不写观点",
            "引言提出建议 / 主体说明为什么重要 / 结尾不重申观点，只写一句问候"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 按三段式逐条核对：引言点题、主体理由配例证、结尾重申；② B 三段职责完整、例证扣题；③ A 有理由但缺例证，C 开头不点题、理由混段且结尾落空，D 结尾未重申观点；④ 选 B。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7c02",
          "topic": "短文写作与考场策略",
          "q": "学生习作三句：\"Reading is good. I read books every day. Some books are interesting.\" 对照三段式要求，这段最主要的问题是哪一项？",
          "options": [
            "缺少明确主题句与支撑例证，只有零散短句",
            "结构完整，只需检查拼写",
            "缺少书信称呼与落款",
            "缺少考试时间分配说明"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 对照段落五步法：先看有无段首主题句；② 三句只是零散陈述，没有围绕一个中心给出理由或例子，主体段内容不足；③ 本题是议论短文，不需要书信格式，时间分配也不写进作文；④ 选 A。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7c03",
          "topic": "短文写作与考场策略",
          "q": "一篇 120 词左右的短文，下列篇幅与段落分配最合理的是哪一项？",
          "options": [
            "引言与结尾各写 50 词，主体只有 1 句",
            "主体分 3 段，但每段只列一个理由、没有例证",
            "引言 1 句、主体 2 段共 4—5 句各带例证、结尾 1 句，合计约 120 词",
            "引言写 5—6 句铺背景，主体只列两个短语，结尾空缺"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 按三段式篇幅：引言 2—3 句、主体承担展开、结尾 1—2 句；② C 头小身大尾短，主体配理由与例证，词数约 120；③ 首尾过重、主体一句带过，或分段却没有例证，都不符合要求；④ 选 C。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7c04",
          "topic": "短文写作与考场策略",
          "q": "题目 \"Is it wise to study online after class?\" 下列哪组要点最完整（观点 + 理由 + 例证 + 让步）？",
          "options": [
            "只写线上课程报名流程简单",
            "先抱怨网络卡顿，再讲当天天气",
            "观点反对一切线上课程，未给理由",
            "观点：线上课后学习方便；理由：可随时回看；例证：错过的课程可重听；让步：但需要自律"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 完整议论链四项缺一不可；② D 立场、理由、例证、让步齐全且方向一致；③ 只谈流程、抱怨天气、无理由一概反对，都不构成完整论证；④ 选 D。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7c05",
          "topic": "短文写作与考场策略",
          "q": "原句 \"We should sport every day and keep enough sleep.\" 下列哪一项最好地修正了搭配问题？",
          "options": [
            "We should sport every day and keep enough sleep.",
            "We should sports every day and sleep enough.",
            "We should do sports every day and get enough sleep.",
            "We should play sport and enough sleep."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 核对动词搭配：do sports / play sports 表示运动，get enough sleep 表示睡足；② C 两处搭配与主谓都正确；③ A 沿用错误搭配 sport 与 keep sleep，B 把 sports 当动词，D 后半句缺动词、结构不完整；④ 选 C。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7c06",
          "topic": "短文写作与考场策略",
          "q": "前句讲“计划被坏天气打乱”，后句要得出“因此更要提前备一份室内方案”的结论，最合适的衔接是哪一项？",
          "options": [
            "Besides",
            "Therefore",
            "For instance",
            "However"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 识别句间关系：前因后果；② Therefore 与 As a result 引出结果，符合结论逻辑；③ Besides 表递进，For instance 表举例，However 表转折，都不匹配因果；④ 选 B。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7c07",
          "topic": "短文写作与考场策略",
          "q": "给学校图书馆写一封建议信，下列段落安排最合理的是哪一项？",
          "options": [
            "先提两条建议，写完正文后才补称呼，且没有落款",
            "称呼 → 说明写信目的并提两条具体建议（延长开放时间、增加新书）→ 礼貌感谢与期待回复 → 落款",
            "通篇用命令句提要求，既不写称呼也不落款",
            "先写落款和署名，再补问候称呼，正文放在最后"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 按书信顺序：称呼 → 目的与建议 → 礼貌收尾 → 落款；② B 顺序完整、目的句在前、语气礼貌；③ A 先写建议后补称呼且缺落款，C 缺称呼和落款，D 把署名放到问候之前，格式颠倒；④ 选 B。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7c08",
          "topic": "短文写作与考场策略",
          "q": "通知草稿：\"Notice\nWe will hold a open-air book fair on Saturday afternoon. All students are welcome.\nThe Student Union\" 下列哪一处必须修改？",
          "options": [
            "Notice 标题应删去",
            "落款应放在最前面",
            "\"a open-air\" 冠词错误，应为 \"an open-air\"",
            "\"All students\" 应改为 \"No students\""
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 逐项核对通知格式与冠词；② open-air 以元音音素开头，冠词用 an；③ Notice 标题应保留，落款放在末尾，All students 符合通知面向全体的原意，其余说法都不成立；④ 选 C。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7c09",
          "topic": "短文写作与考场策略",
          "q": "下列哪套整卷时间方案合计 120 分钟，安排最合理？",
          "options": [
            "Part I 18′、Part II 33′、Part III 13′、Part IV 14′、Part V 20′、Part VI 20′、复查 2′",
            "前面每一部分都超时，最后靠压缩复查时间补回来",
            "写作先写 50′，阅读最后留 5′",
            "所有题目平均分配，每题 17′"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 把各板块时长相加核对总量；② A 加总 120 分钟并留出 2′ 复查；③ 前面层层超时会挤掉检查时间，写作先写 50′ 或按题平均分配，都会让阅读和翻译来不及做；④ 选 A。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7c10",
          "topic": "短文写作与考场策略",
          "q": "写作只剩 15 分钟、只写了约 50 词，最合理的处理是哪一项？",
          "options": [
            "继续只逐句雕琢已写部分",
            "放弃后半段留白",
            "把已写句子反复抄写凑词",
            "按三段框架补完主体第二条理由和结尾句，先保结构完整与词数，留 2 分钟检查"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "① 时间紧时优先保结构：三段完整、要点齐全、词数达标；② D 先补主体理由与结尾，再留时间自查；③ 只雕琢已写部分会导致后半篇缺失，留白不得分，反复抄写凑词不增加有效内容；④ 选 D。",
          "syllabusId": "en-25"
        }
      ]
    }
  }
];

export const EN_MODULES: Module[] = RAW_MODULES;

export const EN_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of EN_MODULES) {
  for (const tier of ['basic', 'improve', 'challenge'] as const) {
    for (const q of mod.levels[tier]) EN_ALL_QUESTIONS[q.id] = q;
  }
  EN_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

export const EN_MODULE_COUNT = EN_MODULES.length;
export const EN_TIER_QUESTION_COUNT = EN_MODULES.reduce((n, m) => n + m.levels.basic.length + m.levels.improve.length + m.levels.challenge.length, 0);
