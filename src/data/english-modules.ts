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
    "content": "<h3>先接上你已经会的</h3><p>你在模拟卷（二）的选择题部分已经接触过一批高频词和固定搭配；本模块把这些零散的词整理成「辨析、搭配、词性」三条主线。这是全科起点模块，不预设语法基础；本模块把词和搭配辨清楚之后，再进入模块 02 学时态、语态与非谓语。</p><h3>一、近义与形近词辨析</h3><p>学位英语选择题最爱考「意思相近、但语境不同」的词。做题时先看句子给出的线索（情绪、结果、搭配对象），再回到选项逐一比对。</p><table><thead><tr><th>词组</th><th>区别要点</th><th>例句</th></tr></thead><tbody><tr><td>disappointed / satisfied / pleased / proud</td><td>disappointed 失望；satisfied、pleased 满意、高兴；proud 自豪，常与 of 搭配。</td><td>She was pleased with the progress. / He is proud of his students.</td></tr><tr><td>effective / efficient</td><td>effective 强调有效果；efficient 强调效率高、省时省力。</td><td>The medicine is effective. / The machine is efficient.</td></tr><tr><td>solve / answer / reply</td><td>solve 接 problem；answer、reply 接 question、letter、email；reply 常与 to 搭配。</td><td>Solve the problem. / Reply to the email.</td></tr><tr><td>understandable / acceptable / available / reasonable</td><td>understandable 易懂；acceptable 可接受；available 可获得、有空；reasonable 合理（价格、理由）。</td><td>The price seems reasonable.</td></tr><tr><td>except / besides</td><td>except 除……之外（不含）；besides 除……之外（还包含）。</td><td>Everyone came except him. / Besides English, he studies math.</td></tr></tbody></table><h3>二、动词短语与固定搭配</h3><p>短语要整体记忆，不要逐字猜。下列搭配在学位英语里反复出现：</p><ul><li><b>put off</b> 推迟；<b>put out</b> 扑灭；<b>put up</b> 张贴、搭建；<b>put on</b> 穿上、上演。</li><li><b>devote … to …</b> 把……奉献给……（to 是介词，后接名词或动名词）。</li><li><b>observe the rules</b> 遵守规则；<b>keep a balance (between … and …)</b> 保持平衡。</li><li><b>touch sb</b> 感动某人；<b>take measures (to do …)</b> 采取措施（做……）。</li></ul><h3>三、词性判断与高频派生</h3><p>选词前先看空格需要什么词性：名词作主语或宾语，动词作谓语，形容词修饰名词，副词修饰动词或形容词。判断时还可以看空格前后的线索：冠词后面通常接名词，系动词后面常接形容词，副词位置多在动词前后或句末。常见派生规律如下：</p><table><thead><tr><th>动词 / 名词</th><th>名词</th><th>形容词</th><th>副词</th></tr></thead><tbody><tr><td>care</td><td>care</td><td>careful</td><td>carefully</td></tr><tr><td>help</td><td>help</td><td>helpful</td><td>helpfully</td></tr><tr><td>use</td><td>use</td><td>useful</td><td>usefully</td></tr></tbody></table><h3>四、固定搭配整体记忆法</h3><ol><li>先记「动词 + 介词 / 副词」整体，再套进句子，例如 keep a balance、take measures。</li><li>同一个动词的不同短语列成表对比（put off / out / up / on），避免看到短语只认识其中一个意思。</li><li>做完题把错项里的搭配连同例句一起抄一遍，下次按整体回忆，而不是逐字翻译。</li></ol><p>学位英语词汇题不考偏难怪词，重点是大纲内高频词在句子中的准确使用；做题时先排除词性不合的选项，再在剩下的近义词里比较差别，比凭感觉选词更稳。</p><div class=\"note-box\">易错点：devote … to … 里的 to 是介词，后面要接名词或 doing；except 表示排除，besides 表示追加，方向不要搞反。</div><details class=\"think\"><summary>想一想：The plan was ______ but the team was not efficient enough to finish it on time. 这里选 effective 还是 efficient？</summary><p>前半句说计划本身有效果，用 effective；后半句说队员效率不足，用 efficient。两词一个看结果，一个看效率。</p></details><p>下一步：本模块把词和搭配辨清楚后，进入模块 02《语法基石：时态、语态与非谓语》，看这些词在句子里以什么形式出现。</p>",
    "tip": "先看句子线索再比对选项；短语整体记、不逐字猜；选空前先判断空格所需词性；except 排除、besides 包含，devote … to 中的 to 是介词。",
    "mini": {
      "id": "en1m",
      "topic": "词汇辨析与词组搭配",
      "q": "When the team returned with the cup, everyone was ______ of their hard work and cheered in the lobby.",
      "options": [
        "proud",
        "ashamed",
        "afraid",
        "bored"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "捧着奖杯归来、在大厅欢呼，说明队员为自己的努力感到自豪，proud 与 of 搭配；ashamed 羞愧，afraid 害怕，bored 厌倦，均与举杯欢呼的语境相反。",
      "syllabusId": "en-06"
    },
    "levels": {
      "basic": [
        {
          "id": "en1b01",
          "topic": "词汇辨析与词组搭配",
          "q": "After losing the match, the players looked ______ and walked off the field with their heads down.",
          "options": [
            "disappointed",
            "careless",
            "grateful",
            "nervous"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "比赛失利、低头离场，情绪是失望，用 disappointed；careless 粗心，grateful 感激，nervous 紧张，都不符合刚输比赛后低头离场的心情。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1b02",
          "topic": "词汇辨析与词组搭配",
          "q": "The mountain doctor ______ more than forty years to treating villagers in remote villages.",
          "options": [
            "managed",
            "devoted",
            "cost",
            "saved"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "devote … to … 表示把……奉献给……，与后面的 to treating 呼应；managed 设法做到，saved 节省，cost 主语是物，都不能接 to treating 这一结构。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1b03",
          "topic": "词汇辨析与词组搭配",
          "q": "The word \"generous\" most nearly means ______.",
          "options": [
            "good-looking",
            "careful with money",
            "willing to give and share",
            "famous"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "generous 意为慷慨的、大方的，指乐于给予和分享；good-looking 好看，careful with money 节俭，famous 出名，都不是该词的含义。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1b04",
          "topic": "词汇辨析与词组搭配",
          "q": "It is polite to ______ \"thank you\" clearly when someone gives you a hand.",
          "options": [
            "talk",
            "tell",
            "speak",
            "say"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "say 后接具体说出的内容（say thank you）；talk 侧重交谈，tell 侧重告诉某人某事，speak 侧重说某种语言或发言，三者都不直接接“谢谢”这一具体话语。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1b05",
          "topic": "词汇辨析与词组搭配",
          "q": "The new machine is ______: it finishes the same task in half the time the old one needed.",
          "options": [
            "effective",
            "efficient",
            "affecting",
            "ordinary"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "句子强调省时省力、效率高，用 efficient；effective 强调有效果而非效率，affecting 动人的，ordinary 普通的，都与“省一半时间”的线索不符。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1b06",
          "topic": "词汇辨析与词组搭配",
          "q": "All passengers must ______ the safety rules before getting on the helicopter.",
          "options": [
            "look for",
            "point out",
            "observe",
            "talk about"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "observe the rules 是固定搭配，意为遵守规则；look for 寻找，point out 指出，talk about 谈论，都不能与 rules 构成“遵守”的意思。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1b07",
          "topic": "词汇辨析与词组搭配",
          "q": "Which of the following words means \"easy to carry from place to place\"?",
          "options": [
            "heavy",
            "local",
            "empty",
            "portable"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "portable 意为便携的、便于携带的；heavy 重的，local 本地的，empty 空的，都不表示“便于携带”。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1b08",
          "topic": "词汇辨析与词组搭配",
          "q": "The children usually ______ football on the grass behind the community center every Sunday.",
          "options": [
            "play",
            "play the",
            "play with",
            "plays"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "球类运动前不加冠词，play football；一般现在时主语 children 为复数，谓语用原形 play；play the 用于乐器，play with 意为玩弄，plays 与主语数不一致。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1b09",
          "topic": "词汇辨析与词组搭配",
          "q": "The textbook is written for beginners, so its explanations are ______ and easy to follow.",
          "options": [
            "acceptable",
            "understandable",
            "reasonable",
            "valuable"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "为初学者编写、容易跟上，说明解释通俗易懂，用 understandable；acceptable 可接受的，reasonable 合理的，valuable 宝贵的，都不强调“看得懂”。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1b10",
          "topic": "词汇辨析与词组搭配",
          "q": "Many new workers find it hard to ______ a balance between heavy workload and family life.",
          "options": [
            "hold",
            "get",
            "keep",
            "leave"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "keep a balance between … and … 是固定搭配，意为保持……之间的平衡；hold 握住，get 得到，leave 离开，都不能与 balance 构成这一搭配。",
          "syllabusId": "en-07"
        }
      ],
      "improve": [
        {
          "id": "en1i01",
          "topic": "词汇辨析与词组搭配",
          "q": "Almost every classmate went to the birthday party ______ Xiao Lin, who had to stay home with a fever.",
          "options": [
            "besides",
            "unlike",
            "toward",
            "except"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "小林发烧留在家里，属于被排除在外的人，用 except（除……之外，不含）；besides 表示除……之外还包含，unlike 不像，toward 朝向，都不表示排除或追加。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1i02",
          "topic": "词汇辨析与词组搭配",
          "q": "The room was cold, so she ______ a thick coat before stepping out into the snow.",
          "options": [
            "put on",
            "put off",
            "put out",
            "put up"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "put on 表示穿上、戴上；put off 推迟，put out 扑灭，put up 张贴、搭建；出门前加衣服，只能用 put on。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1i03",
          "topic": "词汇辨析与词组搭配",
          "q": "The adjective \"anxious\" is used to describe someone who feels ______.",
          "options": [
            "calm",
            "nervous",
            "shy",
            "ashamed"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "anxious 意为焦虑的、紧张的，与 nervous 近义；calm 平静，shy 害羞，ashamed 羞愧，情绪方向都不同。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1i04",
          "topic": "词汇辨析与词组搭配",
          "q": "He listed every reason clearly, which ______ all our doubts about the plan.",
          "options": [
            "kept",
            "made",
            "removed",
            "doubted"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "remove one's doubts 表示消除疑虑；kept 保留，made 制造，doubted 怀疑，都不能与 doubts 搭配表示“打消顾虑”。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1i05",
          "topic": "词汇辨析与词组搭配",
          "q": "I wrote to the support desk on Monday, and they ______ to my email before Wednesday evening.",
          "options": [
            "replied",
            "wrote",
            "solved",
            "reported"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "reply to the email 表示回复邮件，reply 与 to 搭配；wrote 写信，solve 接 problem，reported 汇报，都不与 to 搭配表示“回邮件”。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1i06",
          "topic": "词汇辨析与词组搭配",
          "q": "The young nurse ______ herself to caring for the sick children in the ward day after day.",
          "options": [
            "passed",
            "owned",
            "cost",
            "devoted"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "devote oneself to doing sth 表示投身于、致力于做某事；passed 经过，owned 拥有，cost 花费且物作主语，均不能接 oneself to doing 这一结构。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1i07",
          "topic": "词汇辨析与词组搭配",
          "q": "Which word best describes something that is \"fairly good but not excellent\"?",
          "options": [
            "excellent",
            "average",
            "terrible",
            "perfect"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "average 可表示普通的、一般水平的，即不算出色也不算差；excellent 优秀，perfect 完美，terrible 糟糕，都与“尚可但不突出”不符。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1i08",
          "topic": "词汇辨析与词组搭配",
          "q": "The yellowed photograph always ______ me of the winter I spent in my hometown.",
          "options": [
            "remembered",
            "spoke",
            "reminded",
            "thought"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "remind sb of sth 表示使某人想起某事；remember 主语是人，speak 说，think 想，都不用于“某物使某人回忆起”的结构。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1i09",
          "topic": "词汇辨析与词组搭配",
          "q": "The rescue story ______ the whole neighborhood, and several residents signed up to volunteer.",
          "options": [
            "amazed",
            "touched",
            "shocked",
            "praised"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "touch sb 表示感动某人，后句“报名做志愿者”正是被打动的结果；amazed 使惊讶，shocked 使震惊，praised 表扬，都不表示“触动情感”。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1i10",
          "topic": "词汇辨析与词组搭配",
          "q": "As the saying goes, don't ______ until tomorrow what you can finish today.",
          "options": [
            "put off",
            "put away",
            "put down",
            "put together"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "谚语意为今日事今日毕，put off 表示推迟；put away 收好，put down 放下，put together 组装，都与“拖延”无关。",
          "syllabusId": "en-07"
        }
      ],
      "challenge": [
        {
          "id": "en1c01",
          "topic": "词汇辨析与词组搭配",
          "q": "Although the experiment did not produce the expected result, the coach was ______ with the players' effort and praised them in his report.",
          "options": [
            "disappointed",
            "satisfied",
            "puzzled",
            "ashamed"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "后半句“表扬了队员的努力”说明教练是满意的，satisfied with；disappointed 与表扬矛盾，puzzled 困惑，ashamed 羞愧，均不与 with 搭配表示满意。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1c02",
          "topic": "词汇辨析与词组搭配",
          "q": "After the fire broke out in the wooden garage, neighbors worked together to ______ it before it spread further.",
          "options": [
            "put up",
            "put on",
            "put out",
            "put aside"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "put out a fire 表示扑灭火灾；put up 张贴或搭建，put on 穿上或上演，put aside 留出或搁置，都不能与火灾搭配。",
          "syllabusId": "en-07"
        },
        {
          "id": "en1c03",
          "topic": "词汇辨析与词组搭配",
          "q": "In the sentence \"The lecture was too abstract for the freshmen,\" the word \"abstract\" most probably means ______.",
          "options": [
            "general and hard to grasp",
            "colorful and artistic",
            "full of numbers",
            "short and simple"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "新生听不懂、抓不住大意，说明 abstract 此处指抽象的、笼统难懂的；artistic 艺术的是另一常见义项，full of numbers 满是数字，short and simple 简短简单，都不贴合“听不懂”的语境。",
          "syllabusId": "en-23"
        },
        {
          "id": "en1c04",
          "topic": "词汇辨析与词组搭配",
          "q": "During the review class, the tutor should ______ every question raised by the students patiently and clearly.",
          "options": [
            "reply",
            "raise",
            "discuss",
            "answer"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "answer a question 表示回答问题；reply 为不及物动词，需加 to 再接问题，raise 提出，discuss 讨论，都不表示“给出答案”。",
          "syllabusId": "en-24"
        },
        {
          "id": "en1c05",
          "topic": "词汇辨析与词组搭配",
          "q": "The monthly rent seems ______ for a flat near the campus, especially since heating and furniture are included.",
          "options": [
            "understandable",
            "acceptable",
            "reasonable",
            "valuable"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "租金含暖气和家具，价格算公道，用 reasonable 修饰价格；understandable 易懂，acceptable 侧重勉强可接受，valuable 宝贵，都不强调价格公道。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1c06",
          "topic": "词汇辨析与词组搭配",
          "q": "Mr. Chen ______ most of his life to keeping the small workshop open for the neighborhood.",
          "options": [
            "owned",
            "devoted",
            "passed",
            "cost"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "devote one's life to doing sth 表示把一生奉献于某事；owned 拥有，passed 经过，cost 物作主语，都不能接 life to doing 的结构。",
          "syllabusId": "en-07",
          "passage": "Last summer, a small repair workshop opened near our community. Its owner, Mr. Chen, has run it for twenty years. He takes his work seriously, keeps his shop tidy, and always prepares his tools in advance. Local residents often bring him clocks, lamps and bicycles that have been left unused for years.",
          "passageLabel": "Cloze 1"
        },
        {
          "id": "en1c07",
          "topic": "词汇辨析与词组搭配",
          "q": "In the passage, the word \"tidy\" most nearly means ______.",
          "options": [
            "noisy",
            "dirty",
            "brand-new",
            "neat and in order"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "tidy 意为整洁的、整齐有序的，与 neat and in order 同义；noisy 吵闹，dirty 脏乱，brand-new 崭新，都不是该词含义。",
          "syllabusId": "en-23",
          "passage": "Last summer, a small repair workshop opened near our community. Its owner, Mr. Chen, has run it for twenty years. He takes his work seriously, keeps his shop tidy, and always prepares his tools in advance. Local residents often bring him clocks, lamps and bicycles that have been left unused for years.",
          "passageLabel": "Cloze 1"
        },
        {
          "id": "en1c08",
          "topic": "词汇辨析与词组搭配",
          "q": "Residents bring him old items that have been ______ unused in their homes for years.",
          "options": [
            "lying",
            "laying",
            "lain",
            "lied"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "lie（躺、平放）的现在分词为 lying，lie unused 表示闲置着；laying 来自动词 lay（放置），lain 是过去分词，lied 是 lie（撒谎）的过去式，形式与词义均不合。",
          "syllabusId": "en-24",
          "passage": "Last summer, a small repair workshop opened near our community. Its owner, Mr. Chen, has run it for twenty years. He takes his work seriously, keeps his shop tidy, and always prepares his tools in advance. Local residents often bring him clocks, lamps and bicycles that have been left unused for years.",
          "passageLabel": "Cloze 1"
        },
        {
          "id": "en1c09",
          "topic": "词汇辨析与词组搭配",
          "q": "______ the monthly membership fee, club members also need to buy their own sports shoes before the course starts.",
          "options": [
            "Except",
            "Unlike",
            "Besides",
            "As for"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "会费之外还要另购鞋，表示追加、包含在内，用 besides；except 表示排除，unlike 不像，as for 至于，都不表示“除……之外还”。",
          "syllabusId": "en-06"
        },
        {
          "id": "en1c10",
          "topic": "词汇辨析与词组搭配",
          "q": "To protect the old town, the local council has ______ measures to limit private cars on the narrow streets.",
          "options": [
            "done",
            "made",
            "taken",
            "kept"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "take measures to do sth 是固定搭配，意为采取措施做某事；done 做，made 制造，kept 保持，都不能与 measures 构成这一搭配。",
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
    "content": "<h3>先接上你已经会的</h3><p>模块 01 你已经能辨认一个词的词义和词性（名词、动词、形容词、副词等）。本模块在“选对词形”的基础上，再解决一个更靠后的问题：<b>句子里的动词形态是否正确</b>——是用现在时还是过去时、主动还是被动、该用谓语还是非谓语。这是选择题语法部分最常考的四块内容。</p><h3>一、时态：先找时间标志，再看动作先后</h3><table><thead><tr><th>时间标志 / 语境</th><th>时态</th><th>例句</th></tr></thead><tbody><tr><td>时刻表、课程表、已定好的将来安排</td><td>一般现在时</td><td>The train leaves at 8:20 tomorrow morning.</td></tr><tr><td>at the moment, now, right now</td><td>现在进行时</td><td>She is reading in the library at the moment.</td></tr><tr><td>for / since，从过去持续到现在</td><td>现在完成时</td><td>We have lived here for ten years. / We have lived here since 2015.</td></tr><tr><td>by the time 加过去动作，先发生的事</td><td>过去完成时</td><td>By the time we arrived, the film had begun.</td></tr><tr><td>if / when 引导的时间、条件从句，主句将来</td><td>主将从现</td><td>If it rains tomorrow, we will stay at home.</td></tr></tbody></table><p>口诀：<b>时刻表用现在时，now 用进行时；for/since 用完成时；by the time 过去先用过去完成；主将从现记在心。</b></p><h3>二、语态：主语是动作的承受者就用被动</h3><p>被动结构统一为 <code>be + 过去分词</code>，be 的时态随时间标志变化：</p><ul><li>现在进行被动：<code>is/are being + done</code> — The new library is being built near the park.</li><li>一般过去被动：<code>was/were + done</code> — The flight was delayed because of bad weather.</li><li>现在完成被动：<code>has/have been + done</code> — The work has been finished ahead of time.</li><li>一般将来被动：<code>will be + done</code> — The meeting will be held in the school hall.</li><li>情态动词被动：<code>情态动词 + be + done</code> — The homework must be handed in before Friday.</li></ul><h3>三、非谓语动词：一个简单句只能有一个谓语</h3><table><thead><tr><th>形式</th><th>含义 / 用法</th><th>例句</th></tr></thead><tbody><tr><td>现在分词 doing</td><td>主动、进行，常作状语</td><td>Walking slowly, he noticed a small garden.</td></tr><tr><td>过去分词 done</td><td>被动、完成，常作状语</td><td>Seen from the hill, the town looks very small.</td></tr><tr><td>不定式 to do</td><td>目的、将来动作，作状语或宾补</td><td>He came here to learn English.</td></tr><tr><td>动名词 doing</td><td>作主语或宾语</td><td>Swimming is good exercise. I enjoy reading.</td></tr></tbody></table><h3>四、常见语法错误</h3><ol><li><b>because 与 so 不同句连用</b>：原因连词和结果连词保留一个即可。正确：Because he was ill, he stayed at home. 错误：Because he was ill, so he stayed at home.</li><li><b>although 与 but 不同句连用</b>：正确：Although it was late, he kept working. 错误：Although it was late, but he kept working.</li><li><b>一句两个谓语</b>：简单句只能有一个谓语动词；两个动作要么用连词连接，要么把第二个改成非谓语。错误：He went to the shop bought a pen. 正确：He went to the shop and bought a pen.</li><li><b>时态 / 语态误用</b>：如 is delay 应为 was delayed（过去、被动）；短暂动词不能与 for/since 时间段直接连用。</li><li><b>词性误用</b>：修饰动词要用副词，不能用形容词；如 speak English fluent 错误，speak English fluently 正确。</li></ol><div class=\"note-box\">做题三步：先找主语，判断主语是动作的发出者还是承受者（定语态）；再找时间标志和动作先后（定时态）；最后看句子里是否已有谓语，缺动作再用非谓语。拿不准时，把每个选项代回句子通读一遍，有两个谓语、连词重复或词性不通顺的先排除。</div><details class=\"think\"><summary>想一想：下面这句话错在哪里？</summary><p>Although the exam was difficult, but most of the students passed it. 提示：让步状语从句已经由 although 引导，主句开头不能再用 but，删掉 but 即可。</p></details><p><b>下一步：</b>学完本模块，你已经能判断动词形态；模块 03《从句与特殊句式》将在此基础上处理定语从句、宾语从句、倒装和强调等更长的句子结构。</p>",
    "tip": "做题先定语态（主语发出还是承受动作），再定时态（时间标志与动作先后），最后看已有谓语、用非谓语补位；because/so、although/but 不连用，一句只留一个谓语。",
    "mini": {
      "id": "en2m",
      "topic": "语法基石：时态、语态与非谓语",
      "q": "The morning flight ______ at 9:15, and we should arrive at the airport by 8:30.",
      "options": [
        "takes off",
        "took off",
        "has taken off",
        "is taking off"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "按时刻表的航班安排用一般现在时表将来，takes off 符合时刻表用法；took off 是过去时，has taken off 是现在完成时，表示已经离开，is taking off 是现在进行时，都不表示既定时刻表安排。",
      "syllabusId": "en-08"
    },
    "levels": {
      "basic": [
        {
          "id": "en2b01",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The last bus ______ at 22:30, so we still have enough time to catch it.",
          "options": [
            "leaves",
            "left",
            "has left",
            "is leaving"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "按时刻表发车用一般现在时表将来，leaves 正确；left 是过去时，has left 是现在完成时表示已经离开，is leaving 是现在进行时，都不用于既定时刻表安排。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2b02",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Be quiet! The baby ______ in the next room at the moment.",
          "options": [
            "sleeps",
            "is sleeping",
            "slept",
            "has slept"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "at the moment 是现在进行时标志，用 is sleeping；sleeps 是一般现在时表习惯，slept 是一般过去时，has slept 是现在完成时，均与此刻正在进行的语境不符。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2b03",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "I ______ in this city since I was born.",
          "options": [
            "live",
            "am living",
            "have lived",
            "lived"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "since 加过去起点，主句表示从过去持续到现在，用现在完成时 have lived；live 是一般现在时，am living 是现在进行时，lived 是一般过去时，都不能与 since 构成持续到现在的关系。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2b04",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The morning flight ______ because of heavy snow yesterday.",
          "options": [
            "delays",
            "is delayed",
            "has delayed",
            "was delayed"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "yesterday 提示一般过去时，flight 与 delay 是被动关系，用 was delayed；delays 是主动一般现在时，is delayed 是现在被动，has delayed 是主动现在完成时，时态或语态都不对。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2b05",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "A new sports center ______ near the park now.",
          "options": [
            "builds",
            "is being built",
            "has built",
            "is building"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "now 提示现在进行时，center 与 build 是被动关系，用现在进行被动 is being built；builds 是主动一般现在时，has built 是主动完成时，is building 是主动进行时，均为主动语态。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2b06",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The annual meeting ______ in the school hall next Friday.",
          "options": [
            "will hold",
            "is holding",
            "will be held",
            "holds"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "next Friday 提示一般将来时，meeting 是被举办，用 will be held；will hold 和 is holding 是主动语态，holds 是一般现在时，均未体现被动与将来安排。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2b07",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ the door, the guests walked into the hall.",
          "options": [
            "Opening",
            "Opened",
            "To open",
            "Open"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "guests 与 open 是主动且伴随的关系，用现在分词 Opening 作状语；Opened 表被动完成，To open 表目的，Open 是动词原形，不能直接作句首状语。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2b08",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ from the top of the tower, the lake looks like a mirror.",
          "options": [
            "Seeing",
            "To see",
            "See",
            "Seen"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "lake 与 see 是被动关系，即“从塔顶被看到”，用过去分词 Seen；Seeing 是主动进行，To see 表目的，See 是动词原形，都不能表示被动状态。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2b09",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence is grammatically correct?",
          "options": [
            "Because he was ill, so he stayed at home.",
            "Although it was late, but he kept working.",
            "Because the rain was heavy, the match was put off.",
            "Although he is young, but he knows a lot."
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "because 与 so、although 与 but 不能在同一句连用；C 只保留 because 引导原因状语，语法正确。A、B、D 都属于连词重复，需删掉 so 或 but 之一。",
          "syllabusId": "en-22"
        },
        {
          "id": "en2b10",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence contains a double-predicate error?",
          "options": [
            "She enjoys reading novels in her spare time.",
            "The boy is playing football on the playground.",
            "They are planning a trip to the museum.",
            "He went to the shop bought a notebook."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "简单句只能有一个谓语动词；D 中 went 与 bought 两个谓语并列却缺连词，应为 went to the shop and bought a notebook。其余各句谓语单一，enjoy 后接动名词、is playing、are planning 均为规范结构。",
          "syllabusId": "en-22"
        }
      ],
      "improve": [
        {
          "id": "en2i01",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "By the time the rescue team arrived, the old house ______ down in the storm.",
          "options": [
            "fell",
            "has fallen",
            "had fallen",
            "falls"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "by the time 加过去动作 arrived，房屋倒塌发生在救援队到达之前，是“过去的过去”，用过去完成时 had fallen；fell 是一般过去时，has fallen 是现在完成时，falls 是一般现在时，均未体现先于过去动作完成。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2i02",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "If you ______ harder from now on, you will catch up with your classmates.",
          "options": [
            "study",
            "will study",
            "studied",
            "have studied"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "if 引导条件状语从句遵循“主将从现”，从句用一般现在时 study；will study 是将来时，studied 是过去时，have studied 是完成时，都不能用在主将从现的条件从句中。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2i03",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "She ______ in this design team since she graduated from college.",
          "options": [
            "joined",
            "has joined",
            "has been in",
            "joins"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "join 是短暂动词，不能与 since 引导的时间段直接连用，需用延续性表达 has been in；joined 是一般过去时，has joined 含短暂动词，joins 是一般现在时，都无法表示持续到现在的状态。",
          "syllabusId": "en-08"
        },
        {
          "id": "en2i04",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The damaged bridge ______ yet; it is still under repair.",
          "options": [
            "has not rebuilt",
            "didn't rebuild",
            "isn't rebuilding",
            "hasn't been rebuilt"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "yet 是现在完成时标志，bridge 与 rebuild 是被动关系，用现在完成被动 hasn't been rebuilt；has not rebuilt、didn't rebuild 是主动语态，isn't rebuilding 是主动进行时，均未体现被动。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2i05",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "All the applications must ______ before Friday noon.",
          "options": [
            "be handed in",
            "hand in",
            "be handing in",
            "handed in"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "情态动词的被动结构为 情态动词 + be + 过去分词，applications 是被上交，用 be handed in；hand in 是主动原形，be handing in 是主动进行式，handed in 缺 be 动词，结构都不完整。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2i06",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The letters ______ to the wrong address yesterday.",
          "options": [
            "are sent",
            "were sent",
            "had sent",
            "have been sent"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "yesterday 提示一般过去时，letters 与 send 是被动关系，用 were sent；are sent 是现在被动，had sent 是主动过去完成，have been sent 是现在完成被动，时态均与 yesterday 不符。",
          "syllabusId": "en-09"
        },
        {
          "id": "en2i07",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The manager asked the secretary ______ the report before lunch.",
          "options": [
            "typing",
            "typed",
            "to type",
            "type"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "ask sb to do sth 是固定搭配，不定式 to type 作宾语补足语；typing 是现在分词，typed 是过去分词，type 是动词原形，都不能用在 ask 后的宾补位置。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2i08",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ enough sleep, he felt sleepy during the lecture.",
          "options": [
            "Not having had",
            "Not having",
            "Having not",
            "Not had"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "非谓语的否定词 not 要放在分词之前；“缺觉”先于“犯困”发生，用现在分词完成式 Having had，合为 Not having had；Having not 否定位置错误，Not having 缺完成含义，Not had 形式不成立。",
          "syllabusId": "en-10"
        },
        {
          "id": "en2i09",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Although the task was difficult, ______.",
          "options": [
            "but he finished it on time",
            "and he finished it on time",
            "he finished it on time",
            "so he finished it on time"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "although 引导让步状语从句后，主句不能再用 but；选 C 直接陈述主句即可。A 重复 but，B 用 and 衔接并列不当，D 用 so 表结果，与 although 引导的让步逻辑冲突。",
          "syllabusId": "en-22"
        },
        {
          "id": "en2i10",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence uses the correct part of speech?",
          "options": [
            "He speaks English very fluent.",
            "He speaks fluent English very.",
            "His English speaks fluent.",
            "He speaks English very fluently."
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "修饰动词 speaks 须用副词 fluently，very 作程度副词放在 fluently 前，D 正确。fluent 是形容词不能修饰动词，A 词性误用；B 把 very 放在句末不通；C 主语变成 English，语义与结构都错。",
          "syllabusId": "en-22"
        }
      ],
      "challenge": [
        {
          "id": "en2c01",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "By the time the fair opened, the projects ______ by teachers.",
          "options": [
            "were checked",
            "have been checked",
            "are checked",
            "had been checked"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "by the time 加过去动作 opened，检查先于开幕完成，用过去完成时；projects 与 check 是被动关系，合为过去完成被动 had been checked。were checked 是一般过去被动，have been checked 是现在完成被动，are checked 是一般现在被动，时态先后都不对。",
          "syllabusId": "en-08",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c02",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "A new set of exhibits ______ to the fair next year.",
          "options": [
            "will add",
            "will be added",
            "is adding",
            "has been added"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "next year 提示一般将来时，exhibits 与 add 是被动关系，用 will be added；will add 是主动将来时，is adding 是主动进行时，has been added 是现在完成被动，语态或时间都不匹配。",
          "syllabusId": "en-09",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c03",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ the projects carefully, the visitors asked many questions.",
          "options": [
            "Examining",
            "Examined",
            "To examine",
            "Examine"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "visitors 与 examine 是主动且伴随关系，用现在分词 Examining 作状语；Examined 表被动完成，To examine 表目的，Examine 是动词原形，均不能表示伴随的主动动作。",
          "syllabusId": "en-10",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c04",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The students came to the hall early ______ their displays before the guests arrived.",
          "options": [
            "arranging",
            "arranged",
            "to arrange",
            "arrange"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "提前到场的目的是布置展品，用不定式 to arrange 表目的；arranging 是现在分词表伴随，arranged 是过去分词表被动完成，arrange 是动词原形，都不能在句中作目的状语。",
          "syllabusId": "en-10",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c05",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence about the fair is correct?",
          "options": [
            "Because the fair was popular, so many visitors came.",
            "Although the hall was crowded, but everyone enjoyed it.",
            "The fair was popular, so many visitors came.",
            "Although the fair was crowded, but everyone stayed."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "because 与 so、although 与 but 不能同句连用；C 用 so 连接结果分句，语法正确。A 重复 because/so，B、D 重复 although/but，都属于连词叠加错误，需删去后者。",
          "syllabusId": "en-22",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c06",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The visitors spoke ______ about the interesting projects.",
          "options": [
            "enthusiastic",
            "enthusiasm",
            "enthusiast",
            "enthusiastically"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "修饰动词 spoke 必须用副词 enthusiastically；enthusiastic 是形容词，enthusiasm 是名词，enthusiast 是指“热衷者”的名词，均不能修饰动词，属于词性误用辨析。",
          "syllabusId": "en-22",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c07",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "The students ______ their projects for weeks before the fair opened.",
          "options": [
            "prepared",
            "have prepared",
            "had prepared",
            "prepare"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "before the fair opened 是过去时间参照，准备工作在此之前持续进行，用过去完成时 had prepared；prepared 是一般过去时，have prepared 是现在完成时，prepare 是一般现在时，均未体现先于过去动作完成。",
          "syllabusId": "en-08",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c08",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "A clear name card ______ next to each exhibit when the fair ended.",
          "options": [
            "was left",
            "has left",
            "leaves",
            "left"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "when the fair ended 提示一般过去时，name card 与 leave 是被动关系，即“被留在展品旁”，用 was left；has left 是主动现在完成，leaves 是一般现在时，left 是主动过去式，语态或时态不符。",
          "syllabusId": "en-09",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c09",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "______ from a distance, the display of solar models looked like a small village.",
          "options": [
            "Seeing",
            "Seen",
            "To see",
            "See"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "display 与 see 是被动关系，即“从远处被观看”，用过去分词 Seen；Seeing 是主动进行，To see 表目的，See 是动词原形，不能表示被动状态。",
          "syllabusId": "en-10",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        },
        {
          "id": "en2c10",
          "topic": "语法基石：时态、语态与非谓语",
          "q": "Which sentence has a double-predicate problem?",
          "options": [
            "A group of students stood in front of the hall waiting for the judges.",
            "Visitors wrote down their comments in the notebook.",
            "The winners received a small prize at the closing ceremony.",
            "The teachers walked around the room praised the good ideas."
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "D 中 walked 与 praised 两个谓语并列却缺连词，属于一句双谓语，应改为 walked around the room and praised... 或把 praised 改为非谓语。A 中 waiting 是现在分词作伴随状语，B、C 各只有一个谓语，结构规范。",
          "syllabusId": "en-22",
          "passage": "Last month, our school held its first science fair in the main hall. Students prepared small projects on clean energy and environmental protection, and teachers checked all the works carefully before the opening.",
          "passageLabel": "Text 1"
        }
      ]
    }
  },
  {
    "id": 3,
    "no": "03",
    "title": "从句与特殊句式",
    "sub": "定语从句、名词性从句、状语从句、虚拟语气、倒装与主谓一致",
    "minutes": "8 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第一部分·选择题（语法）；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n      <p>模块 02 里你已经把句子骨架拆开：认识了时态、被动语态和非谓语动词（to do / doing / done）。本模块在此基础上，把“一个句子装下另一个句子”的从句，以及倒装、强调、主谓一致这些特殊句式补齐。做题时先找主干（谁 + 做什么），再看从句在主干里充当什么角色。</p>\n      <h3>一、定语从句：关系词怎么选</h3>\n      <p>定语从句放在被修饰的名词（先行词）后面，关系词选择看先行词在从句里充当的成分：</p>\n      <table><thead><tr><th>先行词</th><th>作主语 / 宾语</th><th>作定语（所属）</th><th>作时间 / 地点状语</th></tr></thead><tbody>\n        <tr><td>人</td><td>who / whom / that</td><td>whose</td><td>—</td></tr>\n        <tr><td>物</td><td>which / that</td><td>whose</td><td>—</td></tr>\n        <tr><td>时间 / 地点</td><td>—</td><td>—</td><td>when / where（= 介词 + which）</td></tr>\n      </tbody></table>\n      <ul>\n        <li>例：The book <b>which</b> you borrowed yesterday is mine.（which 在从句里作 borrowed 的宾语）</li>\n        <li>例：This is the classroom <b>where</b> we have English class.（where = in which，作地点状语）</li>\n        <li>非限制性从句（逗号后）补充说明，只用 which / who，不用 that；介词后面用 which / whom，如 the house in which we live。</li>\n      </ul>\n      <h3>二、名词性从句：从句当名词用</h3>\n      <p>从句在主句里充当名词，可作宾语、主语、表语：</p>\n      <ul>\n        <li><b>宾语从句</b>必须用<b>陈述语序</b>：I don't know where he lives.（不说 where does he live）。</li>\n        <li>that 引导陈述句，本身不充当成分；what 充当从句里的主语或宾语；whether / if 表“是否”。</li>\n        <li>例：<b>What</b> he said at the meeting surprised everyone.（主语从句，what 作 said 的宾语）</li>\n        <li>例：The problem is <b>whether</b> we can finish it on time.（表语从句，whether 一般不能换成 if）</li>\n      </ul>\n      <h3>三、状语从句：连词辨析</h3>\n      <table><thead><tr><th>含义</th><th>连词</th><th>例</th></tr></thead><tbody>\n        <tr><td>除非 / 如果不</td><td>unless = if not</td><td>You'll be late unless you hurry.</td></tr>\n        <tr><td>虽然 / 尽管</td><td>although / though</td><td>Although it rained, we kept walking.</td></tr>\n        <tr><td>因为</td><td>because / since</td><td>He stayed home because he was tired.</td></tr>\n        <tr><td>以便 / 结果</td><td>so that</td><td>Speak louder so that everyone can hear.</td></tr>\n        <tr><td>一……就</td><td>as soon as</td><td>Call me as soon as you arrive.</td></tr>\n      </tbody></table>\n      <p>注意：although / though 与 but 不能在同一句里成对出现；because 与 so 也不能同时用。</p>\n      <h3>四、虚拟语气：说的不是事实</h3>\n      <ul>\n        <li>与现在事实相反：If I <b>were</b> you, I would take the chance. wish 后：I wish I <b>were</b> taller.</li>\n        <li>与过去事实相反：If he <b>had left</b> earlier, he wouldn't have missed the train. wish 后：I wish I <b>had studied</b> harder.</li>\n        <li>suggest / insist / demand / order 后面的宾语从句用 <b>should + 动词原形</b>，should 可省略：The teacher suggested that we (should) read aloud.</li>\n      </ul>\n      <h3>五、倒装与强调</h3>\n      <ul>\n        <li><b>Only + 状语</b>置句首，主句部分倒装：Only then <b>did I understand</b> the rule.（助动词提前）</li>\n        <li><b>Not only ... but also ...</b> 置于句首时前半句倒装：Not only <b>does he speak</b> English well, but he also writes it well.</li>\n        <li><b>强调句</b>：It is / was + 被强调部分 + that / who + 其余部分。去掉 It is...that 后句子仍然成立：It was yesterday <b>that</b> I met her.</li>\n      </ul>\n      <h3>六、主谓一致</h3>\n      <ul>\n        <li><b>就近原则</b>：neither...nor, not only...but also, either...or 谓语与最近的主语一致：Not only the students but also the teacher <b>is</b> here.</li>\n        <li>each / everyone / everybody / nobody / one of 作主语，谓语用单数。</li>\n        <li><b>the number of</b> + 复数名词，谓语单数；<b>a number of</b> + 复数名词，谓语复数：The number of books is large. A number of students are absent.</li>\n      </ul>\n      <div class=\"note-box\">易错点：定语从句看“先行词在从句里的成分”；宾语从句用陈述语序；although 不搭 but；虚拟语气先判断是与现在还是过去相反；Only / Not only 置句首要部分倒装；the number of 用单数、a number of 用复数。</div>\n      <details class=\"think\"><summary>想一想：“This is the house where I grew up.” 里 where 能换成 which 吗？</summary><p>不能直接换。where 在从句里作地点状语（= in which）；若用 which，需要补介词：the house in which I grew up。</p></details>\n      <p>下一步：掌握从句和特殊句式后，进入模块 04《完形填空：语境与搭配》——在完整语篇里同时看上下文逻辑、固定搭配和句式结构。</p>",
    "tip": "先找主干再定从句角色：定语看先行词在从句里当主/宾/定/状；名词性从句看缺不缺成分；状语从句按句意选连词；虚拟语气看现在还是过去相反；Only/Not only 置句首部分倒装；the number of 单数、a number of 复数。",
    "mini": {
      "id": "en3m",
      "topic": "从句与特殊句式",
      "q": "The small village ______ we spent our summer holiday lies at the foot of a mountain.",
      "options": [
        "where",
        "which",
        "who",
        "whose"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "先行词 village 在从句里作地点状语（we spent our summer holiday there），用 where = in which；which 需在从句中作主语或宾语，这里不缺主、宾；who 指人；whose 表所属，均不符合句意与成分。",
      "syllabusId": "en-11"
    },
    "levels": {
      "basic": [
        {
          "id": "en3b01",
          "topic": "从句与特殊句式",
          "q": "The girl ______ is standing by the window is my cousin.",
          "options": [
            "which",
            "who",
            "whom",
            "whose"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "先行词 girl 指人，在从句中作主语，用主格 who；which 指物；whom 作宾语；whose 表所属，三者都不能在这个从句中充当主语。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3b02",
          "topic": "从句与特殊句式",
          "q": "Could you tell me ______ the nearest subway station is?",
          "options": [
            "where is",
            "where",
            "that where",
            "is where"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "宾语从句必须用陈述语序，where 后接主语 + 谓语，故选 where；where is 是疑问语序；that where、is where 结构混乱，都不能构成宾语从句。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3b03",
          "topic": "从句与特殊句式",
          "q": "You will miss the early bus ______ you get up at once.",
          "options": [
            "because",
            "so that",
            "unless",
            "although"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "unless = if not，句意“除非你马上起床，否则会错过早班车”，引导条件状语从句；because 表原因，so that 表目的，although 表让步，均不合句意。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3b04",
          "topic": "从句与特殊句式",
          "q": "If I ______ you, I would accept the offer.",
          "options": [
            "am",
            "will be",
            "be",
            "were"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "与现在事实相反的 if 条件句，be 动词一律用 were；am、will be 是陈述语气，be 原形不能直接用于条件从句，都不符合虚拟语气的构成规则。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3b05",
          "topic": "从句与特殊句式",
          "q": "Only after finishing the task ______ how tired I was.",
          "options": [
            "I realized",
            "did I realize",
            "I did realize",
            "realized I"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "Only + 状语置于句首，主句部分倒装，助动词 did 提前到主语之前，即 did I realize；I realized 未倒装；I did realize 是强调谓语而非倒装；realized I 语序错误。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3b06",
          "topic": "从句与特殊句式",
          "q": "Neither the teacher nor the students ______ in the classroom now.",
          "options": [
            "is",
            "was",
            "are",
            "has been"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "neither...nor 遵循就近原则，谓语与最近的主语 the students（复数）一致，用 are；is、was、has been 都是单数形式，与就近原则不符。",
          "syllabusId": "en-16"
        },
        {
          "id": "en3b07",
          "topic": "从句与特殊句式",
          "q": "I know the boy ______ father is a doctor in the local hospital.",
          "options": [
            "who",
            "which",
            "whose",
            "whom"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "先行词 boy 与 father 是所属关系，用 whose（= the boy's father）；who、whom 指人作主格或宾格，which 指物，都不能表达“某人的”这一所属含义。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3b08",
          "topic": "从句与特殊句式",
          "q": "______ he said at the interview made a deep impression on us.",
          "options": [
            "What",
            "That",
            "Which",
            "Whether"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "主语从句中 said 缺宾语，what 充当该宾语并引导从句；that 只起连接作用、不充当成分；which 表选择；whether 表是否，均不能在从句中作 said 的宾语。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3b09",
          "topic": "从句与特殊句式",
          "q": "______ it was raining heavily, the delivery rider kept working.",
          "options": [
            "Because",
            "Unless",
            "So that",
            "Although"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "前后是让步关系，“尽管雨下得很大，骑手仍继续工作”，用 Although；because 表因果，unless 表条件，so that 表目的，都不表达让步含义。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3b10",
          "topic": "从句与特殊句式",
          "q": "A number of visitors ______ from other cities this weekend.",
          "options": [
            "are",
            "is",
            "has been",
            "was"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "a number of + 复数名词表示“许多”，谓语用复数 are；the number of + 复数名词才用单数谓语，is、has been、was 均为单数形式。",
          "syllabusId": "en-16"
        }
      ],
      "improve": [
        {
          "id": "en3i01",
          "topic": "从句与特殊句式",
          "q": "This is the small town in ______ my grandparents have lived for thirty years.",
          "options": [
            "which",
            "that",
            "where",
            "whom"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "介词 in 后用 which 指物（the town in which = in the town）；that 不能紧跟在介词之后；where 是关系副词，前面不加介词；whom 指人，均不符合此处搭配。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3i02",
          "topic": "从句与特殊句式",
          "q": "The real question is ______ we can raise enough money before the deadline.",
          "options": [
            "that",
            "what",
            "whether",
            "which"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "表语从句表达“是否”的含义，用 whether；that 引导陈述事实，what 在从句中作主、宾语，which 表选择，三者都不表达疑问意义。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3i03",
          "topic": "从句与特殊句式",
          "q": "The coach spoke slowly and clearly ______ every player could follow the plan.",
          "options": [
            "so that",
            "unless",
            "although",
            "because"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "后半句是目的“以便每名队员都听懂计划”，so that 引导目的状语从句；unless 表条件，although 表让步，because 表原因，与句意不符。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3i04",
          "topic": "从句与特殊句式",
          "q": "I wish I ______ harder when I was at high school, but it is too late now.",
          "options": [
            "worked",
            "have worked",
            "work",
            "had worked"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "wish 后对过去事实的虚拟用 had done，when I was at high school 表明是过去的事；worked、have worked、work 都不表示与过去事实相反的虚拟语气。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3i05",
          "topic": "从句与特殊句式",
          "q": "Not only ______ the piano, but he also composes his own music.",
          "options": [
            "he plays",
            "does he play",
            "he does play",
            "plays he"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "Not only 置于句首时前半句部分倒装，助动词 does 提前到主语之前，即 does he play；he plays 未倒装；he does play 是强调谓语；plays he 语序不成立。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3i06",
          "topic": "从句与特殊句式",
          "q": "Each of the students in this class ______ a copy of the workbook.",
          "options": [
            "have",
            "has",
            "are having",
            "were having"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "each of + 复数名词作主语，谓语用单数 has；have、are having、were having 为复数形式，与 each 要求的单数主谓一致规则不符。",
          "syllabusId": "en-16"
        },
        {
          "id": "en3i07",
          "topic": "从句与特殊句式",
          "q": "The old clock, ______ my grandfather bought fifty years ago, still keeps good time.",
          "options": [
            "that",
            "which",
            "who",
            "whose"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "逗号后是非限制性定语从句，补充说明钟表，指物用 which，不用 that；who 指人，whose 表所属，均不能指代这只钟表并在从句中作 bought 的宾语。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3i08",
          "topic": "从句与特殊句式",
          "q": "Could you explain ______ made the online course so popular among beginners?",
          "options": [
            "that what",
            "that",
            "what",
            "which was"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "宾语从句中 made 缺主语，what 充当主语并引导从句；that 不在从句中充当成分；that what 连接词重复；which was 表选择且语序不符。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3i09",
          "topic": "从句与特殊句式",
          "q": "Please send me the photos ______ you arrive at the conference hall.",
          "options": [
            "as soon as",
            "unless",
            "although",
            "so that"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "句意“一到会场就把照片发给我”，as soon as 引导时间状语从句；unless 表条件，although 表让步，so that 表目的，均不表示时间上的紧接。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3i10",
          "topic": "从句与特殊句式",
          "q": "The number of international students in our college ______ steadily increasing.",
          "options": [
            "are",
            "is",
            "have been",
            "were"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "the number of + 复数名词作主语，谓语用单数 is；are、have been、were 为复数形式；只有 a number of 后才接复数谓语。",
          "syllabusId": "en-16"
        }
      ],
      "challenge": [
        {
          "id": "en3c01",
          "topic": "从句与特殊句式",
          "q": "The members of the club, most of ______ are working adults, meet once a week.",
          "options": [
            "who",
            "whom",
            "which",
            "whose"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "介词 most of 后指人用宾格 whom；who 是主格，不能作介词宾语；which 指物；whose 表所属，三者都不能与 most of 搭配指代这些成员。",
          "passage": "Mr. Lin, who has lived in this neighborhood for twenty years, runs a small chess club on weekends. The members of the club, most of whom are working adults, meet once a week in a community center that used to be a small grocery store.",
          "passageLabel": "Passage 1",
          "syllabusId": "en-11"
        },
        {
          "id": "en3c02",
          "topic": "从句与特殊句式",
          "q": "The community center ______ the club meets used to be a small grocery store.",
          "options": [
            "which",
            "that",
            "where",
            "whose"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "从句中 meets 缺地点状语（in the community center），用 where；which、that 需在从句中作主语或宾语，whose 表所属，均不能表示“在这家活动中心里”这一地点含义。",
          "passage": "Mr. Lin, who has lived in this neighborhood for twenty years, runs a small chess club on weekends. The members of the club, most of whom are working adults, meet once a week in a community center that used to be a small grocery store.",
          "passageLabel": "Passage 1",
          "syllabusId": "en-11"
        },
        {
          "id": "en3c03",
          "topic": "从句与特殊句式",
          "q": "______ the research team published last week has changed how we think about this topic.",
          "options": [
            "That",
            "What",
            "Whether",
            "Which"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "主语从句中 published 缺宾语，what 充当宾语并引导从句；that 只起连接作用、不充当成分；whether 表是否，which 表选择，均不能作 published 的宾语。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3c04",
          "topic": "从句与特殊句式",
          "q": "______ the experiment had failed three times, the young scientist refused to give up.",
          "options": [
            "Because",
            "Unless",
            "Although",
            "So that"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "前后为让步关系“尽管失败了三次，科学家仍不肯放弃”；because 表因果，unless 表条件，so that 表目的，都不表达让步含义。",
          "syllabusId": "en-13"
        },
        {
          "id": "en3c05",
          "topic": "从句与特殊句式",
          "q": "The chairman insisted that every member ______ the written report before the meeting.",
          "options": [
            "reads",
            "read",
            "reading",
            "has read"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "insist 后的宾语从句用 (should) + 动词原形，read 为原形；reads 是第三人称单数，reading 是非谓语，has read 是完成时，均不符合该虚拟语气要求。",
          "syllabusId": "en-14"
        },
        {
          "id": "en3c06",
          "topic": "从句与特殊句式",
          "q": "It was in the school library ______ she found the rare reference book she needed.",
          "options": [
            "where",
            "which",
            "that",
            "who"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "强调句结构 It is/was + 被强调部分 + that + 其余；去掉 It was...that 后句子仍成立（She found the book in the library）；where、which、who 用于定语从句，不用于强调结构。",
          "syllabusId": "en-15"
        },
        {
          "id": "en3c07",
          "topic": "从句与特殊句式",
          "q": "Not only the textbook but also these online videos ______ helpful to first-year students.",
          "options": [
            "is",
            "was",
            "are",
            "has been"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "not only...but also 遵循就近原则，谓语与最近的 these online videos（复数）一致，用 are；is、was、has been 均为单数形式，与就近原则不符。",
          "syllabusId": "en-16"
        },
        {
          "id": "en3c08",
          "topic": "从句与特殊句式",
          "q": "I will never forget the day on ______ we first arrived at this campus.",
          "options": [
            "which",
            "that",
            "when",
            "who"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "介词 on 后用 which 指物（the day on which = on the day）；that 不能紧跟介词；when 是关系副词，前面不加介词；who 指人，均不符合此处搭配。",
          "syllabusId": "en-11"
        },
        {
          "id": "en3c09",
          "topic": "从句与特殊句式",
          "q": "The teacher asked the class ______ they had ever read such a story before.",
          "options": [
            "that",
            "whether",
            "what",
            "which"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "宾语从句表达“是否”的含义，用 whether；that 引导陈述事实，what、which 在从句中需作主、宾语，句意上不缺主、宾，故不符。",
          "syllabusId": "en-12"
        },
        {
          "id": "en3c10",
          "topic": "从句与特殊句式",
          "q": "You cannot solve the problem ______ you understand the rule behind it first.",
          "options": [
            "so that",
            "although",
            "because",
            "unless"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "unless = if not，“除非先理解背后的规则，否则解决不了这个问题”；so that 表目的，although 表让步，because 表原因，均不构成该条件关系。",
          "syllabusId": "en-13"
        }
      ]
    }
  },
  {
    "id": 4,
    "no": "04",
    "title": "完形填空：语境与搭配",
    "sub": "上下文逻辑、复现线索、词义与搭配辨析",
    "minutes": "6 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第三部分·完形填空；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>在模块 01 里，你已经积累了一批常见词组搭配；在模块 02、03 里，你也能在单句中判断时态、语态、非谓语和从句结构。本模块把这些单句判断放进<b>篇章语境</b>：完形填空不是四个孤立的词，而是上下文互相提示的一段短文，答案常常藏在前一句或后一句里。</p>\n<h3>核心规则：完形五步</h3>\n<ol>\n<li><b>通读首句抓主题</b>：首句通常不设空，先看清人物、场景和话题，再带着主题往下读。</li>\n<li><b>判逻辑关系</b>：看空格前后是转折、因果、递进还是选择，先选逻辑连接词，再回填实词。</li>\n<li><b>找复现线索</b>：后文出现的原词、同义词、反义词，往往正是空格要填的意思。</li>\n<li><b>看固定搭配</b>：动词与介词、副词与形容词、名词与介词的搭配，先排除搭配不通的选项。</li>\n<li><b>代入通读检查</b>：把选中的词放回原文，检查时态、人称、单复数和上下文是否一致。</li>\n</ol>\n<h3>高频逻辑连接词</h3>\n<table>\n<thead><tr><th>连接词</th><th>关系</th><th>例句</th></tr></thead>\n<tbody>\n<tr><td><code>however</code></td><td>转折</td><td>It was cold; however, we kept walking.</td></tr>\n<tr><td><code>instead</code></td><td>替代/相反</td><td>He did not argue; instead, he left quietly.</td></tr>\n<tr><td><code>besides</code></td><td>递进</td><td>The house is cheap; besides, it has a garden.</td></tr>\n<tr><td><code>therefore</code></td><td>因果（结果）</td><td>It rained, therefore the match was canceled.</td></tr>\n<tr><td><code>otherwise</code></td><td>否则</td><td>Hurry up, otherwise we will miss the bus.</td></tr>\n<tr><td><code>while</code></td><td>对比/同时</td><td>Some like tea, while others prefer coffee.</td></tr>\n</tbody>\n</table>\n<h3>复现线索三类</h3>\n<ul>\n<li><b>原词复现</b>：后文再次出现同一名词，如前句讲 a garden，后句说 grew tomatoes in it。</li>\n<li><b>同义词复现</b>：后文用近义词提示，如 easy 的反义是 difficult，前句说 looked easy，后句说 proved harder。</li>\n<li><b>反义对比</b>：通过 but / however 形成对照，选出与前文意义相反的词。</li>\n</ul>\n<h3>词义与搭配辨析</h3>\n<p>完形常考容易混用的副词、介词短语和名词：<code>quietly</code>（安静地）与 <code>loudly</code>（大声地）要按场景选；<code>with the help of</code>（在……帮助下）、<code>in front of</code>（在……前面）、<code>because of</code>（因为）各自搭配的对象不同；分词作宾补时，如 <code>notice sb. sitting</code>，用现在分词表示动作正在进行。</p>\n<div class=\"note-box\">易错点：不要只看空格所在的句子就选答案；四个选项都能放进句子时，回读前后两句找线索。同时检查时态是否与全文一致、主谓单复数是否吻合。</div>\n<details class=\"think\"><summary>想一想：这道题先看哪一步？</summary><p>遇到先空格、后解释的句子，先走第 2 步判断逻辑，再走第 3 步找复现；遇到四个实词都通顺的句子，先走第 4 步排除搭配错误项，最后用第 5 步通读核对。</p></details>\n<p>下一步：模块 05《阅读理解：定位、主旨、推断与词义》会把篇章阅读从“填一个词”扩展到“读懂整段并答题”，复用本模块的语境与复现线索。</p>",
    "tip": "先通读首句定主题，再按“逻辑 → 复现 → 搭配 → 通读”五步填空；拿不准时优先回前后句找复现线索。",
    "mini": {
      "id": "en4m",
      "topic": "完形填空：语境与搭配",
      "q": "In the sentence \"The work was tiring, ______ she felt proud to have finished it.\", which connector best fits the blank?",
      "options": [
        "so",
        "however",
        "because",
        "therefore"
      ],
      "answer": 1,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "前句疲惫与后句自豪是转折关系，however（然而）符合；so 和 therefore 表因果，because 表原因，都不能连接转折。",
      "syllabusId": "en-26"
    },
    "levels": {
      "basic": [
        {
          "id": "en4b01",
          "topic": "完形填空：语境与搭配",
          "q": "The road was icy this morning; ______, the bus arrived earlier than usual.",
          "options": [
            "Otherwise",
            "Besides",
            "However",
            "Therefore"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "路面结冰按常理公交车会晚点，结果却比平时早到，前后是转折关系，However（然而）符合；Otherwise 否则、Besides 而且、Therefore 因此，均不表转折。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b02",
          "topic": "完形填空：语境与搭配",
          "q": "My grandfather keeps a small ______ in the backyard. He grows tomatoes and carrots in it every spring.",
          "options": [
            "garden",
            "pool",
            "library",
            "kitchen"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "后句“种西红柿和胡萝卜”复现了花园的线索，garden 花园符合；pool 水池、library 图书馆、kitchen 厨房都不能用来种菜。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b03",
          "topic": "完形填空：语境与搭配",
          "q": "She had practiced the speech many times; ______, her hands still shook when she stood on stage.",
          "options": [
            "therefore",
            "besides",
            "otherwise",
            "yet"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "排练多次与上台仍手抖构成转折，yet（然而）连接转折；therefore 因此、besides 而且、otherwise 否则，逻辑方向不符。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b04",
          "topic": "完形填空：语境与搭配",
          "q": "The two boys ______ their bicycles to the park and spent the whole afternoon there.",
          "options": [
            "ride",
            "rode",
            "riding",
            "ridden"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "后句 spent 是一般过去时，and 并列动作时态需一致，用过去式 rode；ride 是原形，riding 是分词，ridden 是过去分词，都不能单独作谓语。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b05",
          "topic": "完形填空：语境与搭配",
          "q": "The question looked easy at first, but it proved far more ______ than we had expected.",
          "options": [
            "difficult",
            "boring",
            "famous",
            "gentle"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "but 前后反义对比，easy 的反义词是 difficult（难的），符合“起初以为简单、实际更难”的对照；boring 无聊、famous 著名、gentle 温和，都不能与 easy 构成反义对照。",
          "syllabusId": "en-26"
        },
        {
          "id": "en4b06",
          "topic": "完形填空：语境与搭配",
          "q": "______ the help of her classmates, Lily finished the project on time.",
          "options": [
            "On",
            "For",
            "Because",
            "With"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "with the help of sb. 是固定搭配“在某人帮助下”，介词必须用 with；because 后接从句、不能直接接名词短语，on/for 也都不能与 the help of 构成搭配。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b07",
          "topic": "完形填空：语境与搭配",
          "q": "The baby was sleeping, so the speaker turned off the music and spoke ______.",
          "options": [
            "loudly",
            "quietly",
            "angrily",
            "proudly"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "婴儿在睡觉，说话必须轻，quietly 安静地符合场景；loudly 大声地相反，angrily 生气地、proudly 自豪地与语境无关。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b08",
          "topic": "完形填空：语境与搭配",
          "q": "We took shelter ______ the heavy rain and waited for the bus at the stop.",
          "options": [
            "in front of",
            "with the help of",
            "because of",
            "instead of"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "躲雨是因为下大雨，because of（因为）后接名词短语；in front of 在……前面、with the help of 在……帮助下、instead of 代替，语义不通。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b09",
          "topic": "完形填空：语境与搭配",
          "q": "The letter from his old friend was such a warm ______ after a lonely winter.",
          "options": [
            "gift",
            "enemy",
            "mistake",
            "shadow"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "老友来信是温暖的礼物，gift 在此处比喻心意；enemy 敌人、mistake 错误、shadow 阴影，都是负面意义，与 warm 不搭配。",
          "syllabusId": "en-27"
        },
        {
          "id": "en4b10",
          "topic": "完形填空：语境与搭配",
          "q": "I noticed an old man ______ on the bench, feeding birds from a paper bag.",
          "options": [
            "sits",
            "sat",
            "to sit",
            "sitting"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "notice sb. doing sth. 表示注意到某人正在做某事，用现在分词 sitting；sits 三单、sat 过去式、to sit 不定式，都不符合宾补结构。",
          "syllabusId": "en-27"
        }
      ],
      "improve": [
        {
          "id": "en4i01",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze A.",
          "options": [
            "argue",
            "stop",
            "sleep",
            "shout"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "前句“路过走得很快”，与“从没想停下来看看”呼应，stop 符合；argue 争吵、sleep 睡觉、shout 喊叫，均与路过市场的语境不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze A",
          "passage": "A small open-air market started last month on the square near my apartment. Every Saturday morning, vendors lay out fresh fruit, homemade bread and old books. At first, I walked past it quickly and never thought to ____1____.\n\nOne rainy Saturday, I waited under a shop window for the rain to pass. A seller offered me hot tea, and we began to talk. His bread used the recipes his mother left ____2____.\n\nThe market has changed my weekends. I now buy vegetables there and have met several neighbors I once only nodded to. Some people worry the prices are higher than those in the supermarket, ____3____ most visitors say the friendly talk and fresh food are worth the money. The square, once quiet after breakfast, now fills with voices and the smell of baking. What began as a simple market has ____4____ a warm meeting place for the community. I am glad I did not ____5____ the first rainy morning away."
        },
        {
          "id": "en4i02",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze A.",
          "options": [
            "out",
            "up",
            "off",
            "behind"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "leave behind 是固定搭配“留下、遗留”，指母亲留下的配方；leave out 遗漏、leave up 留下张贴、leave off 停止，均不与 recipes 搭配。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze A",
          "passage": "A small open-air market started last month on the square near my apartment. Every Saturday morning, vendors lay out fresh fruit, homemade bread and old books. At first, I walked past it quickly and never thought to ____1____.\n\nOne rainy Saturday, I waited under a shop window for the rain to pass. A seller offered me hot tea, and we began to talk. His bread used the recipes his mother left ____2____.\n\nThe market has changed my weekends. I now buy vegetables there and have met several neighbors I once only nodded to. Some people worry the prices are higher than those in the supermarket, ____3____ most visitors say the friendly talk and fresh food are worth the money. The square, once quiet after breakfast, now fills with voices and the smell of baking. What began as a simple market has ____4____ a warm meeting place for the community. I am glad I did not ____5____ the first rainy morning away."
        },
        {
          "id": "en4i03",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze A.",
          "options": [
            "but",
            "so",
            "because",
            "and"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "前半句有人嫌价高，后半句多数人觉得值，前后转折用 but；so 因此、because 因为、and 并列，逻辑不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze A",
          "passage": "A small open-air market started last month on the square near my apartment. Every Saturday morning, vendors lay out fresh fruit, homemade bread and old books. At first, I walked past it quickly and never thought to ____1____.\n\nOne rainy Saturday, I waited under a shop window for the rain to pass. A seller offered me hot tea, and we began to talk. His bread used the recipes his mother left ____2____.\n\nThe market has changed my weekends. I now buy vegetables there and have met several neighbors I once only nodded to. Some people worry the prices are higher than those in the supermarket, ____3____ most visitors say the friendly talk and fresh food are worth the money. The square, once quiet after breakfast, now fills with voices and the smell of baking. What began as a simple market has ____4____ a warm meeting place for the community. I am glad I did not ____5____ the first rainy morning away."
        },
        {
          "id": "en4i04",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze A.",
          "options": [
            "turned",
            "paid",
            "become",
            "opened"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "句意为“从一个普通社区市场变成了温暖的聚会场所”，become 变得符合；turn 需搭配 into，pay 支付，open 打开，搭配和语义都不通。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze A",
          "passage": "A small open-air market started last month on the square near my apartment. Every Saturday morning, vendors lay out fresh fruit, homemade bread and old books. At first, I walked past it quickly and never thought to ____1____.\n\nOne rainy Saturday, I waited under a shop window for the rain to pass. A seller offered me hot tea, and we began to talk. His bread used the recipes his mother left ____2____.\n\nThe market has changed my weekends. I now buy vegetables there and have met several neighbors I once only nodded to. Some people worry the prices are higher than those in the supermarket, ____3____ most visitors say the friendly talk and fresh food are worth the money. The square, once quiet after breakfast, now fills with voices and the smell of baking. What began as a simple market has ____4____ a warm meeting place for the community. I am glad I did not ____5____ the first rainy morning away."
        },
        {
          "id": "en4i05",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze A.",
          "options": [
            "keep",
            "waste",
            "hide",
            "share"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "waste sth. away 在此指“把那个雨天白白错过”，waste 与 away 搭配；keep 保留、hide 藏、share 分享，与“庆幸没有错过”的语境相反。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze A",
          "passage": "A small open-air market started last month on the square near my apartment. Every Saturday morning, vendors lay out fresh fruit, homemade bread and old books. At first, I walked past it quickly and never thought to ____1____.\n\nOne rainy Saturday, I waited under a shop window for the rain to pass. A seller offered me hot tea, and we began to talk. His bread used the recipes his mother left ____2____.\n\nThe market has changed my weekends. I now buy vegetables there and have met several neighbors I once only nodded to. Some people worry the prices are higher than those in the supermarket, ____3____ most visitors say the friendly talk and fresh food are worth the money. The square, once quiet after breakfast, now fills with voices and the smell of baking. What began as a simple market has ____4____ a warm meeting place for the community. I am glad I did not ____5____ the first rainy morning away."
        },
        {
          "id": "en4i06",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze B.",
          "options": [
            "carefully",
            "angrily",
            "suddenly",
            "bravely"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "捡到钱包后小心地打开，carefully 符合拾物者的谨慎态度；angrily 生气地、suddenly 突然地、bravely 勇敢地，均不贴合场景。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze B",
          "passage": "Last Friday afternoon, Lin Tao was walking home from school when he spotted a dark wallet outside the bus stop. He picked it up and opened it ____1____. Inside there were a bank card, a few coins and a photo of an old couple.\n\nThere was no name on the wallet, but the photo gave him a clue. The bus driver said the couple often ____2____ the 4:30 bus to the market, so Lin Tao waited at the stop the next afternoon. Sure enough, a white-haired lady arrived and asked if anyone had ____3____ a wallet.\n\nThe wallet belonged to her husband, who had just left hospital. The lady was so thankful that she ____4____ Lin Tao a box of chocolates. He refused, saying anyone would have done the same. His teacher later praised him in class, but Lin Tao simply said the honest thing had also been the ____5____ thing."
        },
        {
          "id": "en4i07",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze B.",
          "options": [
            "ran",
            "missed",
            "drove",
            "took"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "take the bus 是固定搭配“乘公交”，句中说老夫妇常坐 4:30 的车；ran 跑、miss 错过、drive 开车，与 bus 搭配不当。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze B",
          "passage": "Last Friday afternoon, Lin Tao was walking home from school when he spotted a dark wallet outside the bus stop. He picked it up and opened it ____1____. Inside there were a bank card, a few coins and a photo of an old couple.\n\nThere was no name on the wallet, but the photo gave him a clue. The bus driver said the couple often ____2____ the 4:30 bus to the market, so Lin Tao waited at the stop the next afternoon. Sure enough, a white-haired lady arrived and asked if anyone had ____3____ a wallet.\n\nThe wallet belonged to her husband, who had just left hospital. The lady was so thankful that she ____4____ Lin Tao a box of chocolates. He refused, saying anyone would have done the same. His teacher later praised him in class, but Lin Tao simply said the honest thing had also been the ____5____ thing."
        },
        {
          "id": "en4i08",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze B.",
          "options": [
            "lost",
            "borrowed",
            "found",
            "sold"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "女士询问是否有人捡到钱包，found 与开篇捡到钱包复现；lost 丢失、borrow 借入、sell 卖出，与寻物场景不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze B",
          "passage": "Last Friday afternoon, Lin Tao was walking home from school when he spotted a dark wallet outside the bus stop. He picked it up and opened it ____1____. Inside there were a bank card, a few coins and a photo of an old couple.\n\nThere was no name on the wallet, but the photo gave him a clue. The bus driver said the couple often ____2____ the 4:30 bus to the market, so Lin Tao waited at the stop the next afternoon. Sure enough, a white-haired lady arrived and asked if anyone had ____3____ a wallet.\n\nThe wallet belonged to her husband, who had just left hospital. The lady was so thankful that she ____4____ Lin Tao a box of chocolates. He refused, saying anyone would have done the same. His teacher later praised him in class, but Lin Tao simply said the honest thing had also been the ____5____ thing."
        },
        {
          "id": "en4i09",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze B.",
          "options": [
            "borrowed",
            "returned",
            "lent",
            "offered"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "offer sb. sth. 表示“主动给某人某物”，女士主动塞给他一盒巧克力；borrow 借入、return 归还、lend 借出，方向与搭配都不对。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze B",
          "passage": "Last Friday afternoon, Lin Tao was walking home from school when he spotted a dark wallet outside the bus stop. He picked it up and opened it ____1____. Inside there were a bank card, a few coins and a photo of an old couple.\n\nThere was no name on the wallet, but the photo gave him a clue. The bus driver said the couple often ____2____ the 4:30 bus to the market, so Lin Tao waited at the stop the next afternoon. Sure enough, a white-haired lady arrived and asked if anyone had ____3____ a wallet.\n\nThe wallet belonged to her husband, who had just left hospital. The lady was so thankful that she ____4____ Lin Tao a box of chocolates. He refused, saying anyone would have done the same. His teacher later praised him in class, but Lin Tao simply said the honest thing had also been the ____5____ thing."
        },
        {
          "id": "en4i10",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze B.",
          "options": [
            "hardest",
            "right",
            "last",
            "dull"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "句意为“诚实的做法同时也是正确的做法”，right 与 honest 同义复现；hardest 最难、last 最后、dull 乏味，语义不通。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze B",
          "passage": "Last Friday afternoon, Lin Tao was walking home from school when he spotted a dark wallet outside the bus stop. He picked it up and opened it ____1____. Inside there were a bank card, a few coins and a photo of an old couple.\n\nThere was no name on the wallet, but the photo gave him a clue. The bus driver said the couple often ____2____ the 4:30 bus to the market, so Lin Tao waited at the stop the next afternoon. Sure enough, a white-haired lady arrived and asked if anyone had ____3____ a wallet.\n\nThe wallet belonged to her husband, who had just left hospital. The lady was so thankful that she ____4____ Lin Tao a box of chocolates. He refused, saying anyone would have done the same. His teacher later praised him in class, but Lin Tao simply said the honest thing had also been the ____5____ thing."
        }
      ],
      "challenge": [
        {
          "id": "en4c01",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze C.",
          "options": [
            "and",
            "so",
            "but",
            "because"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "前面想退出，后面管理员挽留再留一周，前后转折用 but；and 并列、so 因果、because 原因，方向不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze C",
          "passage": "When I first volunteered at the city animal shelter, I expected to spend my time playing with cats and dogs. The reality was different: most of my work consisted of cleaning, feeding and writing down medical records. At the beginning, the dirty cages and loud barking made me want to quit, ____1____ the shelter keeper asked me to stay for one more week.\n\nDuring that week, a small scared dog was brought in from a rainy street. It refused food and hid behind a door, and no one could get close to it. Slowly, however, it began to recognize my voice. One evening, it walked out of its corner and allowed me to ____2____ its head. That moment changed everything.\n\nI now return every Saturday. The animals do not speak our language, but they read our patience. A kind word and a steady hand can ____3____ a frightened dog feel safe again. Some people say volunteering costs too much time, ____4____ the hours I spend there have given me a calmer mind and better understanding of responsibility. The shelter still needs more hands, and every new volunteer ____5____ the lives of both the animals and themselves."
        },
        {
          "id": "en4c02",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze C.",
          "options": [
            "pet",
            "cut",
            "wash",
            "borrow"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "pet its head 指“抚摸它的头”，pet 作动词符合狗亲近人的动作；cut 剪、wash 洗、borrow 借，与怕人的狗场景不符。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze C",
          "passage": "When I first volunteered at the city animal shelter, I expected to spend my time playing with cats and dogs. The reality was different: most of my work consisted of cleaning, feeding and writing down medical records. At the beginning, the dirty cages and loud barking made me want to quit, ____1____ the shelter keeper asked me to stay for one more week.\n\nDuring that week, a small scared dog was brought in from a rainy street. It refused food and hid behind a door, and no one could get close to it. Slowly, however, it began to recognize my voice. One evening, it walked out of its corner and allowed me to ____2____ its head. That moment changed everything.\n\nI now return every Saturday. The animals do not speak our language, but they read our patience. A kind word and a steady hand can ____3____ a frightened dog feel safe again. Some people say volunteering costs too much time, ____4____ the hours I spend there have given me a calmer mind and better understanding of responsibility. The shelter still needs more hands, and every new volunteer ____5____ the lives of both the animals and themselves."
        },
        {
          "id": "en4c03",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze C.",
          "options": [
            "refuse",
            "prevent",
            "advise",
            "make"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "make sb./sth. feel safe 是使役结构“使……感到安全”，make 符合；refuse 拒绝、prevent 阻止、advise 建议，后不接此宾补结构表达该义。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze C",
          "passage": "When I first volunteered at the city animal shelter, I expected to spend my time playing with cats and dogs. The reality was different: most of my work consisted of cleaning, feeding and writing down medical records. At the beginning, the dirty cages and loud barking made me want to quit, ____1____ the shelter keeper asked me to stay for one more week.\n\nDuring that week, a small scared dog was brought in from a rainy street. It refused food and hid behind a door, and no one could get close to it. Slowly, however, it began to recognize my voice. One evening, it walked out of its corner and allowed me to ____2____ its head. That moment changed everything.\n\nI now return every Saturday. The animals do not speak our language, but they read our patience. A kind word and a steady hand can ____3____ a frightened dog feel safe again. Some people say volunteering costs too much time, ____4____ the hours I spend there have given me a calmer mind and better understanding of responsibility. The shelter still needs more hands, and every new volunteer ____5____ the lives of both the animals and themselves."
        },
        {
          "id": "en4c04",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze C.",
          "options": [
            "but",
            "so",
            "unless",
            "because"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "前句说有人嫌花时间，后句说自己收获很多，前后转折用 but；so 因此、unless 除非、because 表原因，逻辑方向都不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze C",
          "passage": "When I first volunteered at the city animal shelter, I expected to spend my time playing with cats and dogs. The reality was different: most of my work consisted of cleaning, feeding and writing down medical records. At the beginning, the dirty cages and loud barking made me want to quit, ____1____ the shelter keeper asked me to stay for one more week.\n\nDuring that week, a small scared dog was brought in from a rainy street. It refused food and hid behind a door, and no one could get close to it. Slowly, however, it began to recognize my voice. One evening, it walked out of its corner and allowed me to ____2____ its head. That moment changed everything.\n\nI now return every Saturday. The animals do not speak our language, but they read our patience. A kind word and a steady hand can ____3____ a frightened dog feel safe again. Some people say volunteering costs too much time, ____4____ the hours I spend there have given me a calmer mind and better understanding of responsibility. The shelter still needs more hands, and every new volunteer ____5____ the lives of both the animals and themselves."
        },
        {
          "id": "en4c05",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze C.",
          "options": [
            "hide",
            "change",
            "waste",
            "doubt"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "句意为志愿者改变了动物和自己的生活，change 改变与责任语境搭配；hide 藏、waste 浪费、doubt 怀疑，均为负面意义。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze C",
          "passage": "When I first volunteered at the city animal shelter, I expected to spend my time playing with cats and dogs. The reality was different: most of my work consisted of cleaning, feeding and writing down medical records. At the beginning, the dirty cages and loud barking made me want to quit, ____1____ the shelter keeper asked me to stay for one more week.\n\nDuring that week, a small scared dog was brought in from a rainy street. It refused food and hid behind a door, and no one could get close to it. Slowly, however, it began to recognize my voice. One evening, it walked out of its corner and allowed me to ____2____ its head. That moment changed everything.\n\nI now return every Saturday. The animals do not speak our language, but they read our patience. A kind word and a steady hand can ____3____ a frightened dog feel safe again. Some people say volunteering costs too much time, ____4____ the hours I spend there have given me a calmer mind and better understanding of responsibility. The shelter still needs more hands, and every new volunteer ____5____ the lives of both the animals and themselves."
        },
        {
          "id": "en4c06",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 1 in Cloze D.",
          "options": [
            "break",
            "walk",
            "drive",
            "turn"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "walk in 指“走进来”，与新成员自然入座的语境一致；break in 闯入、打断，drive in 把车开进场地，turn in 上交或就寝，均与走进活动室入座的场景不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze D",
          "passage": "Mr. Chen has run a small chess club in the community hall for fifteen years. On Friday evenings, a group of regulars gather around two wooden boards, moving black and white pieces in silence. The club has no advertisement and no membership fee; newcomers simply ____1____ in and sit down.\n\nI joined the club last autumn, knowing only the basic rules of the game. At my first matches, I lost nearly every round, and I kept ____2____ whether I should come back. An old member noticed my disappointment and invited me to review my losses with him after the session. He never gave me ready-made answers; ____3____, he asked questions that helped me see my own mistakes.\n\nLittle by little, my games improved. Chess teaches patience above all: a hasty move may ruin an hour's careful planning. The club also taught me to lose without complaining and to win without ____4____. People come for the board, but they stay for the friendship. If you feel bored by the same weekend routine, give the club a try. You do not need to be an expert; the only ____5____ is an open mind and a little spare time."
        },
        {
          "id": "en4c07",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 2 in Cloze D.",
          "options": [
            "hoping",
            "forgetting",
            "imagining",
            "wondering"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "wonder whether 是固定搭配“想知道是否”，符合输棋后犹豫要不要再来的心理；hope 希望、forget 忘记、imagine 想象，不接 whether 表此义。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze D",
          "passage": "Mr. Chen has run a small chess club in the community hall for fifteen years. On Friday evenings, a group of regulars gather around two wooden boards, moving black and white pieces in silence. The club has no advertisement and no membership fee; newcomers simply ____1____ in and sit down.\n\nI joined the club last autumn, knowing only the basic rules of the game. At my first matches, I lost nearly every round, and I kept ____2____ whether I should come back. An old member noticed my disappointment and invited me to review my losses with him after the session. He never gave me ready-made answers; ____3____, he asked questions that helped me see my own mistakes.\n\nLittle by little, my games improved. Chess teaches patience above all: a hasty move may ruin an hour's careful planning. The club also taught me to lose without complaining and to win without ____4____. People come for the board, but they stay for the friendship. If you feel bored by the same weekend routine, give the club a try. You do not need to be an expert; the only ____5____ is an open mind and a little spare time."
        },
        {
          "id": "en4c08",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 3 in Cloze D.",
          "options": [
            "Besides",
            "Instead",
            "Therefore",
            "Otherwise"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "老师不给现成答案，反而用提问引导，instead 表“相反、而是”；besides 而且、therefore 因此、otherwise 否则，逻辑不符。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze D",
          "passage": "Mr. Chen has run a small chess club in the community hall for fifteen years. On Friday evenings, a group of regulars gather around two wooden boards, moving black and white pieces in silence. The club has no advertisement and no membership fee; newcomers simply ____1____ in and sit down.\n\nI joined the club last autumn, knowing only the basic rules of the game. At my first matches, I lost nearly every round, and I kept ____2____ whether I should come back. An old member noticed my disappointment and invited me to review my losses with him after the session. He never gave me ready-made answers; ____3____, he asked questions that helped me see my own mistakes.\n\nLittle by little, my games improved. Chess teaches patience above all: a hasty move may ruin an hour's careful planning. The club also taught me to lose without complaining and to win without ____4____. People come for the board, but they stay for the friendship. If you feel bored by the same weekend routine, give the club a try. You do not need to be an expert; the only ____5____ is an open mind and a little spare time."
        },
        {
          "id": "en4c09",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 4 in Cloze D.",
          "options": [
            "shouting",
            "smiling",
            "boasting",
            "leaving"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "与 complain 对照，赢棋不夸耀，boast 自夸符合；shout 喊叫、smile 微笑、leave 离开，与“赢而不傲”的对照不符。",
          "syllabusId": "en-27",
          "passageLabel": "Cloze D",
          "passage": "Mr. Chen has run a small chess club in the community hall for fifteen years. On Friday evenings, a group of regulars gather around two wooden boards, moving black and white pieces in silence. The club has no advertisement and no membership fee; newcomers simply ____1____ in and sit down.\n\nI joined the club last autumn, knowing only the basic rules of the game. At my first matches, I lost nearly every round, and I kept ____2____ whether I should come back. An old member noticed my disappointment and invited me to review my losses with him after the session. He never gave me ready-made answers; ____3____, he asked questions that helped me see my own mistakes.\n\nLittle by little, my games improved. Chess teaches patience above all: a hasty move may ruin an hour's careful planning. The club also taught me to lose without complaining and to win without ____4____. People come for the board, but they stay for the friendship. If you feel bored by the same weekend routine, give the club a try. You do not need to be an expert; the only ____5____ is an open mind and a little spare time."
        },
        {
          "id": "en4c10",
          "topic": "完形填空：语境与搭配",
          "q": "Choose the best word for blank 5 in Cloze D.",
          "options": [
            "requirement",
            "decision",
            "record",
            "habit"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "句意为唯一要求是开放的心态和一点空闲时间，requirement 要求与前句“不必是专家”复现；decision 决定、record 记录、habit 习惯，语义不通。",
          "syllabusId": "en-26",
          "passageLabel": "Cloze D",
          "passage": "Mr. Chen has run a small chess club in the community hall for fifteen years. On Friday evenings, a group of regulars gather around two wooden boards, moving black and white pieces in silence. The club has no advertisement and no membership fee; newcomers simply ____1____ in and sit down.\n\nI joined the club last autumn, knowing only the basic rules of the game. At my first matches, I lost nearly every round, and I kept ____2____ whether I should come back. An old member noticed my disappointment and invited me to review my losses with him after the session. He never gave me ready-made answers; ____3____, he asked questions that helped me see my own mistakes.\n\nLittle by little, my games improved. Chess teaches patience above all: a hasty move may ruin an hour's careful planning. The club also taught me to lose without complaining and to win without ____4____. People come for the board, but they stay for the friendship. If you feel bored by the same weekend routine, give the club a try. You do not need to be an expert; the only ____5____ is an open mind and a little spare time."
        }
      ]
    }
  },
  {
    "id": 5,
    "no": "05",
    "title": "阅读理解：定位、主旨、推断与词义",
    "sub": "细节定位、主旨概括、推理判断、词义猜测与长难句",
    "minutes": "7 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第二部分·阅读理解；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>在模块 01 你已经练过词汇辨析与词组搭配，在模块 04 你已经在语篇里体会过上下文搭配。本模块把“看懂每个单词”再往前推一步：<b>找准依据、快速定位</b>——面对一篇短文，先看清题目要什么，再回原文找到那句话，最后在选项里选出有原文支撑的答案。</p>\n<h3>五类题型与基本步骤</h3>\n<table>\n<thead><tr><th>题型</th><th>题目信号</th><th>做法</th></tr></thead>\n<tbody>\n<tr><td>细节题（en-03）</td><td>According to…, Why…, When…, How often…</td><td>圈出题干关键词，回原文划定位句；正确项常是原文的同义替换，警惕偷换范围、时间与人物。</td></tr>\n<tr><td>主旨题（en-02）</td><td>mainly about, best title, main idea</td><td>看首段、尾段与反复出现的高频词；只讲某一段的局部细节不能当主旨。</td></tr>\n<tr><td>推断题（en-04）</td><td>infer, suggest, imply, likely</td><td>必须有原文依据；照抄原句的选项不是推断，超出原文范围的过度推断也不选。</td></tr>\n<tr><td>词义猜测（en-05）</td><td>The word “…” probably means…</td><td>借助并列、转折、对比和构词法判断，不要只按单词字面义猜。</td></tr>\n<tr><td>长难句 / 句意（en-05）</td><td>The sentence “…” means…</td><td>先找主谓，去掉插入语与从句，按意群断句，再核对选项与句意是否一致。</td></tr>\n</tbody>\n</table>\n<h3>限时阅读节奏</h3>\n<ol>\n<li>先读题干，划出人名、时间、数字、名词等定位词；</li>\n<li>带着问题扫读短文，找到定位句再细读；</li>\n<li>每个选项都回原文核对：有依据才选，找不到依据的排除；</li>\n<li>态度题留意作者用词：赞扬、批评、客观、怀疑，分别对应 positive、critical、objective、doubtful。</li>\n</ol>\n<h3>例句与高频错法</h3>\n<ul>\n<li>细节：原文 <code>Most members meet every Saturday morning.</code>，选项说 <code>every Sunday afternoon</code>，时间被偷换，应排除。</li>\n<li>主旨：原文讲一座城市图书馆的阅读俱乐部，选项只说“借书流程”，属于局部细节，不能概括全文。</li>\n<li>推断：原文说经理 <code>saved her many hours of effort</code>，只能推出“工作有帮助”，不能推出“志愿者报酬很高”。</li>\n<li>词义：<code>unlike his brother, who talks little</code> 是对比提示，outgoing 与“话少”相反，意为外向、好交往。</li>\n</ul>\n<div class=\"note-box\">易错点：细节题最怕范围偷换（most 换成 all）、时间偷换（last spring 换成 next year）；推断题最怕选原文原句照抄，或把作者没说的结论补上；词义题最怕望文生义。</div>\n<details class=\"think\"><summary>想一想：一篇短文里出现了三句例子，主旨题能不能选其中一句的内容？</summary><p>不能。例子是用来支撑主旨的局部材料，主旨题要选覆盖全篇的概括；只描述某一句、某一段的选项应排除。</p></details>\n<p>下一步：模块 06 翻译会把你在本模块练出的“读懂长难句、抓住句意”直接用到英译汉与汉译英中。</p>",
    "tip": "先题干后定位：圈定位词→回原文划句→核对选项；主旨看首尾段与高频词，不选局部细节；推断必有原文依据，既不选照抄原句，也不选过度推断；词义靠对比、并列与构词法；长难句先找主谓再按意群断句。",
    "mini": {
      "id": "en5m",
      "topic": "阅读理解：定位、主旨、推断与词义",
      "q": "Micro 1: The city library opened a free reading club for local residents last spring. Members meet every Saturday morning to share one book they have read. The club now has about 40 members, and some come from nearby villages. What is this passage mainly about?",
      "options": [
        "How the city library was built",
        "A free reading club run by the city library",
        "Why villagers rarely visit the library",
        "The history of local writers"
      ],
      "answer": 1,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "短文围绕图书馆去年春天开设的免费读书俱乐部展开，讲活动时间、参与人数等，选“图书馆运营的一个读书俱乐部”。其余三项分别讲图书馆建造、村民不来馆、本地作家历史，原文均未涉及。",
      "syllabusId": "en-02"
    },
    "levels": {
      "basic": [
        {
          "id": "en5b01",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Micro 1: The city library opened a free reading club for local residents last spring. Members meet every Saturday morning to share one book they have read. The club now has about 40 members, and some come from nearby villages. What is Micro 1 mainly about?",
          "options": [
            "How the city library was built",
            "A free reading club run by the city library",
            "Why villagers rarely visit the library",
            "The history of local writers"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "首句“opened a free reading club”即全文话题，后面两句讲活动时间与人数，都是俱乐部的细节。选与“图书馆读书俱乐部”对应的一项；讲图书馆建造、村民不登门、本地作家历史的三项原文没有依据。",
          "syllabusId": "en-02",
          "passage": "The city library opened a free reading club for local residents last spring. Members meet every Saturday morning to share one book they have read. The club now has about 40 members, and some come from nearby villages.",
          "passageLabel": "Micro 1"
        },
        {
          "id": "en5b02",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Micro 1, how often do members meet?",
          "options": [
            "Every Sunday afternoon",
            "Once a month",
            "Every Saturday morning",
            "Twice a week"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "定位句为“Members meet every Saturday morning to share one book they have read.”，时间是每周六上午，选第三项。周日下午、每月一次、每周两次都是把时间换了说法，原文没有支持。",
          "syllabusId": "en-03",
          "passage": "The city library opened a free reading club for local residents last spring. Members meet every Saturday morning to share one book they have read. The club now has about 40 members, and some come from nearby villages.",
          "passageLabel": "Micro 1"
        },
        {
          "id": "en5b03",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "When Mrs. Wang was asked about her evening class, she replied that she had signed up for the computer course two months earlier. When did Mrs. Wang sign up for the course?",
          "options": [
            "Two months earlier",
            "Last evening",
            "Two weeks earlier",
            "Next month"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "句子末段“two months earlier”直接给出报名时间，选第一项。last evening 把 evening class 误解成上课时间，two weeks 与原文 two months 数量不符，next month 是未来时间，原文未提。",
          "syllabusId": "en-03"
        },
        {
          "id": "en5b04",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Micro 2: Last weekend, twenty students volunteered at a community center. They helped cook lunch, played games with the children, and cleared the garden. After the work, the center manager said the volunteers had saved her many hours of effort. What can we infer from Micro 2?",
          "options": [
            "The volunteers were paid well",
            "The work troubled the manager",
            "The children refused to play games",
            "The work was helpful to the center"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "经理说志愿者“saved her many hours of effort”，说明工作帮了中心大忙，可推断出第四项。原文未提报酬，排除“报酬很高”；经理是正面评价，排除“给她添麻烦”；孩子们是被陪伴做游戏，排除“拒绝玩耍”。",
          "syllabusId": "en-04",
          "passage": "Last weekend, twenty students volunteered at a community center. They helped cook lunch, played games with the children, and cleared the garden. After the work, the center manager said the volunteers had saved her many hours of effort.",
          "passageLabel": "Micro 2"
        },
        {
          "id": "en5b05",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What does the manager's remark in Micro 2 suggest?",
          "options": [
            "Volunteers needed more practice",
            "The work greatly reduced her workload",
            "She doubted the volunteers' ability",
            "The center was short of money"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "“saved her many hours of effort”意为省下好几个小时的工夫，即减轻了她的工作量，选第二项。需要更多练习、怀疑能力、中心缺钱在原文都没有依据，属于过度推断。",
          "syllabusId": "en-04",
          "passage": "Last weekend, twenty students volunteered at a community center. They helped cook lunch, played games with the children, and cleared the garden. After the work, the center manager said the volunteers had saved her many hours of effort.",
          "passageLabel": "Micro 2"
        },
        {
          "id": "en5b06",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The report claimed that most students had finished the task on time, but the teacher doubted the claim. The word “claim” in this sentence probably means ______.",
          "options": [
            "prove",
            "deny",
            "state without sure evidence",
            "repeat loudly"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "后半句老师“doubted the claim”说明这个说法证据不足、还没被证实，claim 在此意为“未经证实地声称”，选第三项。prove 是证明，deny 是否认，repeat loudly 是大声重复，都与“被怀疑”的语境不符。",
          "syllabusId": "en-05"
        },
        {
          "id": "en5b07",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Unlike his brother, who talks little, Tom is an outgoing boy and makes friends easily. The word “outgoing” here probably means ______.",
          "options": [
            "quiet and shy",
            "sociable and friendly",
            "tired and busy",
            "away from home"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "Unlike 提示对比：哥哥话少，Tom 正好相反，且“makes friends easily”（容易交朋友），可见 outgoing 意为外向、好交往，选第二项。quiet and shy 是与对比方向相反的干扰项，tired、离家在外都和句意无关。",
          "syllabusId": "en-05"
        },
        {
          "id": "en5b08",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The book, which was written by a young doctor who had worked in a rural clinic for ten years, describes the daily life of patients there. What does this sentence mainly tell us?",
          "options": [
            "The doctor treats patients online",
            "The clinic has ten doctors",
            "The book sells medicine in the countryside",
            "A book describing patients' life, written by a doctor with ten years' rural experience"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "长难句先找主干“The book describes the daily life of patients there”；两个 which/who 从句补充：作者是在乡村诊所工作十年的年轻医生。第四项同时概括主干与修饰信息。online 问诊、诊所医生数量、卖药在句中均未出现。",
          "syllabusId": "en-05"
        },
        {
          "id": "en5b09",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Micro 3: More people in small towns now pay for groceries with a phone instead of cash. Shop owners say digital payment makes daily business faster, and many elderly residents have learned to scan a code with their children's help. According to Micro 3, who helps elderly residents learn digital payment?",
          "options": [
            "Their grandchildren",
            "Bank staff",
            "Their children",
            "Shop assistants"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "定位句“learned to scan a code with their children's help”明确帮助者是子女，选第三项。grandchildren、银行职员、店员在原文都没有被提到，属于把帮助者换了对象。",
          "syllabusId": "en-03",
          "passage": "More people in small towns now pay for groceries with a phone instead of cash. Shop owners say digital payment makes daily business faster, and many elderly residents have learned to scan a code with their children's help.",
          "passageLabel": "Micro 3"
        },
        {
          "id": "en5b10",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Micro 3 mainly about?",
          "options": [
            "Cash remains the only way to pay in small towns",
            "Digital payment has become common in small towns",
            "Why old people refuse to use phones",
            "How online shopping changes towns"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "首句“More people… pay for groceries with a phone”即话题：小镇上手机支付越来越普遍；后句讲店主和老人的使用情况。第二项概括全文。“现金仍是唯一方式”与原文相反，“老人拒用手机”“网购改变小镇”原文未谈。",
          "syllabusId": "en-02",
          "passage": "More people in small towns now pay for groceries with a phone instead of cash. Shop owners say digital payment makes daily business faster, and many elderly residents have learned to scan a code with their children's help.",
          "passageLabel": "Micro 3"
        }
      ],
      "improve": [
        {
          "id": "en5i01",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 1 mainly about?",
          "options": [
            "How to grow native flowers in gardens",
            "Small urban gardens that brighten daily life",
            "Why large parks are being closed",
            "The history of city planning"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "全文讲城市把闲置空地改成小型公共花园，居民使用后压力减轻、街道人流略增，末段又说其目的是“brighten daily life”，第二项概括全篇。种花技术、关闭大公园、城市规划史都只是局部或未提及的内容。",
          "syllabusId": "en-02",
          "passage": "Many cities are turning unused land into small public gardens. These green spaces, often only a few hundred square meters, are planted with native trees, flowers and herbs. In the past, such empty corners usually became waste piles or parking spots. Today, local residents are invited to take part in designing and looking after them.\n\nA recent survey in a mid-sized city asked 300 residents how they used the new gardens. Most said they walked through the spaces on their way to work or sat there to rest. Nearly half said they felt less stressed after spending ten minutes among the plants. Shop owners along the streets also reported a slight rise in foot traffic.\n\nCity planners stress that the gardens do not replace large parks. They are cheap, quick to build, and meant to brighten daily life. Officials now plan to add green corners near bus stops and community schools.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i02",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to Reading 1, what were such empty corners often used for in the past?",
          "options": [
            "Community meetings",
            "Open-air markets",
            "Waste piles or parking spots",
            "Children's libraries"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "第一段“such empty corners usually became waste piles or parking spots”直接给出过去的用途，选第三项。社区聚会、露天集市、儿童图书馆在原文都未出现，属于把空地用途换成别的说法。",
          "syllabusId": "en-03",
          "passage": "Many cities are turning unused land into small public gardens. These green spaces, often only a few hundred square meters, are planted with native trees, flowers and herbs. In the past, such empty corners usually became waste piles or parking spots. Today, local residents are invited to take part in designing and looking after them.\n\nA recent survey in a mid-sized city asked 300 residents how they used the new gardens. Most said they walked through the spaces on their way to work or sat there to rest. Nearly half said they felt less stressed after spending ten minutes among the plants. Shop owners along the streets also reported a slight rise in foot traffic.\n\nCity planners stress that the gardens do not replace large parks. They are cheap, quick to build, and meant to brighten daily life. Officials now plan to add green corners near bus stops and community schools.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i03",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to the survey in Reading 1, how did most residents use the new gardens?",
          "options": [
            "They walked through or rested there",
            "They held weekly concerts there",
            "They sold herbs there",
            "They built bird houses there"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "第二段“Most said they walked through the spaces on their way to work or sat there to rest.”说明多数人路过穿行或坐下休息，选第一项。音乐会、卖草药、搭鸟窝在调查结果里均未提到。",
          "syllabusId": "en-03",
          "passage": "Many cities are turning unused land into small public gardens. These green spaces, often only a few hundred square meters, are planted with native trees, flowers and herbs. In the past, such empty corners usually became waste piles or parking spots. Today, local residents are invited to take part in designing and looking after them.\n\nA recent survey in a mid-sized city asked 300 residents how they used the new gardens. Most said they walked through the spaces on their way to work or sat there to rest. Nearly half said they felt less stressed after spending ten minutes among the plants. Shop owners along the streets also reported a slight rise in foot traffic.\n\nCity planners stress that the gardens do not replace large parks. They are cheap, quick to build, and meant to brighten daily life. Officials now plan to add green corners near bus stops and community schools.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i04",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What can be inferred from the shop owners' report in Reading 1?",
          "options": [
            "The gardens brought more passers-by to the streets",
            "The gardens raised prices sharply",
            "The owners moved their shops away",
            "The owners worried about garden noise"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "“a slight rise in foot traffic”指路过人流略有增加，可推出花园给街道带来更多行人，选第一项。foot traffic 不等于商品涨价，原文也没说店主搬离或担心噪音，后三项属无依据推断。",
          "syllabusId": "en-04",
          "passage": "Many cities are turning unused land into small public gardens. These green spaces, often only a few hundred square meters, are planted with native trees, flowers and herbs. In the past, such empty corners usually became waste piles or parking spots. Today, local residents are invited to take part in designing and looking after them.\n\nA recent survey in a mid-sized city asked 300 residents how they used the new gardens. Most said they walked through the spaces on their way to work or sat there to rest. Nearly half said they felt less stressed after spending ten minutes among the plants. Shop owners along the streets also reported a slight rise in foot traffic.\n\nCity planners stress that the gardens do not replace large parks. They are cheap, quick to build, and meant to brighten daily life. Officials now plan to add green corners near bus stops and community schools.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i05",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The sentence “The gardens do not replace large parks” in Reading 1 most likely means that ______.",
          "options": [
            "Small gardens are more beautiful than parks",
            "Large parks will all be removed",
            "The gardens serve a smaller, different purpose while parks still matter",
            "People should stop visiting large parks"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "句意为小花园并不取代大公园：二者规模与用途不同，大公园仍然重要，第三项正确。“小花园更美”“大公园全部拆除”“不要再去大公园”都把不取代说成了取代，与句意相反。",
          "syllabusId": "en-05",
          "passage": "Many cities are turning unused land into small public gardens. These green spaces, often only a few hundred square meters, are planted with native trees, flowers and herbs. In the past, such empty corners usually became waste piles or parking spots. Today, local residents are invited to take part in designing and looking after them.\n\nA recent survey in a mid-sized city asked 300 residents how they used the new gardens. Most said they walked through the spaces on their way to work or sat there to rest. Nearly half said they felt less stressed after spending ten minutes among the plants. Shop owners along the streets also reported a slight rise in foot traffic.\n\nCity planners stress that the gardens do not replace large parks. They are cheap, quick to build, and meant to brighten daily life. Officials now plan to add green corners near bus stops and community schools.",
          "passageLabel": "Reading 1"
        },
        {
          "id": "en5i06",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 2 mainly about?",
          "options": [
            "A museum that reorganized exhibits around local people's stories",
            "Why old tools are sold in markets",
            "How video interviews are recorded",
            "How to run a family shop"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "首段说博物馆围绕普通镇民的故事重做主展厅，后两段讲客流变化、年轻人的感受与馆长的设想，第一项概括全篇。旧工具买卖、录像访谈制作、经营家庭店铺都是枝节或未提及内容。",
          "syllabusId": "en-02",
          "passage": "The local history museum used to be a quiet building that few young people visited. Last year, it redesigned its main exhibition around the stories of ordinary townspeople. Old workers, farmers and shopkeepers recorded their memories on video, and their daily tools, photos and written notes were put on show.\n\nThe changes have drawn more visitors. On weekends, school classes come to listen to recorded interviews, and families sometimes stay for an hour. Guides say many young visitors are surprised to find that their grandparents once walked the same streets and used similar tools.\n\nThe museum's budget is still small, and some older exhibits remain in storage. Yet the director believes the new direction works: a museum does not only show rare objects, but also the history of people living nearby. She hopes to add a corner where visitors can write down their own family stories.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i07",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What did the museum put on show after the redesign?",
          "options": [
            "Famous paintings from abroad",
            "Workers' daily tools, photos and written notes",
            "Modern electronic games",
            "Rare foreign coins"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "第一段“their daily tools, photos and written notes were put on show”直接列出展品，选第二项。国外名画、电子游戏、外国古币在文中均未出现，属于把展品类型换掉。",
          "syllabusId": "en-03",
          "passage": "The local history museum used to be a quiet building that few young people visited. Last year, it redesigned its main exhibition around the stories of ordinary townspeople. Old workers, farmers and shopkeepers recorded their memories on video, and their daily tools, photos and written notes were put on show.\n\nThe changes have drawn more visitors. On weekends, school classes come to listen to recorded interviews, and families sometimes stay for an hour. Guides say many young visitors are surprised to find that their grandparents once walked the same streets and used similar tools.\n\nThe museum's budget is still small, and some older exhibits remain in storage. Yet the director believes the new direction works: a museum does not only show rare objects, but also the history of people living nearby. She hopes to add a corner where visitors can write down their own family stories.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i08",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What surprised many young visitors according to Reading 2?",
          "options": [
            "Their grandparents' stories were never recorded",
            "The museum charged high fees",
            "Their grandparents once lived similar local lives",
            "The guides were very young"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "第二段“surprised to find that their grandparents once walked the same streets and used similar tools”说明他们惊讶于祖辈也曾在本地过着相似的生活，选第三项。故事没被记录、门票贵、讲解员年轻在原文都无依据。",
          "syllabusId": "en-03",
          "passage": "The local history museum used to be a quiet building that few young people visited. Last year, it redesigned its main exhibition around the stories of ordinary townspeople. Old workers, farmers and shopkeepers recorded their memories on video, and their daily tools, photos and written notes were put on show.\n\nThe changes have drawn more visitors. On weekends, school classes come to listen to recorded interviews, and families sometimes stay for an hour. Guides say many young visitors are surprised to find that their grandparents once walked the same streets and used similar tools.\n\nThe museum's budget is still small, and some older exhibits remain in storage. Yet the director believes the new direction works: a museum does not only show rare objects, but also the history of people living nearby. She hopes to add a corner where visitors can write down their own family stories.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i09",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What does the director believe according to Reading 2?",
          "options": [
            "Museums should focus only on rare objects",
            "A museum can also present local people's history",
            "Video interviews cost too much to keep",
            "School classes should not visit museums"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "第三段馆长说“a museum does not only show rare objects, but also the history of people living nearby”，即博物馆也能呈现本地人的历史，选第二项。“只看珍稀物品”与她的观点相反，访谈成本、不接待班级在文中未提。",
          "syllabusId": "en-04",
          "passage": "The local history museum used to be a quiet building that few young people visited. Last year, it redesigned its main exhibition around the stories of ordinary townspeople. Old workers, farmers and shopkeepers recorded their memories on video, and their daily tools, photos and written notes were put on show.\n\nThe changes have drawn more visitors. On weekends, school classes come to listen to recorded interviews, and families sometimes stay for an hour. Guides say many young visitors are surprised to find that their grandparents once walked the same streets and used similar tools.\n\nThe museum's budget is still small, and some older exhibits remain in storage. Yet the director believes the new direction works: a museum does not only show rare objects, but also the history of people living nearby. She hopes to add a corner where visitors can write down their own family stories.",
          "passageLabel": "Reading 2"
        },
        {
          "id": "en5i10",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word “exhibits” in paragraph 3 of Reading 2 probably means ______.",
          "options": [
            "visitors",
            "workers",
            "recorded interviews",
            "objects shown for display"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "上文说工具、照片、笔记被 put on show，第三段“some older exhibits remain in storage”指部分旧展品仍存放在库房，exhibits 意为陈列出来的物件，选第四项。visitors 是参观者，workers 是工作人员，interviews 是访谈录音，都不是展品。",
          "syllabusId": "en-05",
          "passage": "The local history museum used to be a quiet building that few young people visited. Last year, it redesigned its main exhibition around the stories of ordinary townspeople. Old workers, farmers and shopkeepers recorded their memories on video, and their daily tools, photos and written notes were put on show.\n\nThe changes have drawn more visitors. On weekends, school classes come to listen to recorded interviews, and families sometimes stay for an hour. Guides say many young visitors are surprised to find that their grandparents once walked the same streets and used similar tools.\n\nThe museum's budget is still small, and some older exhibits remain in storage. Yet the director believes the new direction works: a museum does not only show rare objects, but also the history of people living nearby. She hopes to add a corner where visitors can write down their own family stories.",
          "passageLabel": "Reading 2"
        }
      ],
      "challenge": [
        {
          "id": "en5c01",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 3 mainly about?",
          "options": [
            "Why short videos stay popular at night",
            "The role of sleep and healthy sleep habits",
            "How sleeping pills are produced",
            "Methods of revising for an exam"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "文章先讲长期缺觉的危害，再讲睡眠中大脑整理记忆的作用，最后给出规律作息等健康睡眠建议，第二项概括全篇。短视频受欢迎、安眠药生产、考前复习方法都是局部细节或未提及内容。",
          "syllabusId": "en-02",
          "passage": "Students often hear that eight hours of sleep is necessary, but many stay up late to finish tasks or watch short videos. Researchers warn that chronic poor sleep does more than make people feel tired the next day; it weakens memory, slows reaction and lowers the ability to keep attention for long periods.\n\nSleep is not a passive switch-off. During the night, the brain sorts what was learned during the day, connects new information with old memories, and throws away what is not needed. This explains why learners who sleep well before an exam usually recall ideas more clearly than those who revise all night.\n\nExperts do not advise taking sleeping pills regularly without a doctor's advice. Instead, they suggest steady habits: going to bed and waking up at similar times, keeping screens away from the bed for the last hour, and avoiding heavy meals late in the evening. Light exercise in the afternoon also helps some people fall asleep more easily.\n\nThe amount of sleep needed varies a little from person to person. What matters most is not the exact number of hours but whether one feels alert and rested in the morning. If daytime sleepiness continues for weeks, it may be worth talking to a doctor.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c02",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "According to researchers, what can chronic poor sleep weaken?",
          "options": [
            "Morning appetite and hair",
            "Social skills in class",
            "Memory, reaction and attention",
            "Weekend plans only"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "第一段“it weakens memory, slows reaction and lowers the ability to keep attention”明确列出受影响的是记忆、反应和注意力，选第三项。食欲头发、课堂社交能力、周末计划在原文都没有被列入缺觉的影响。",
          "syllabusId": "en-03",
          "passage": "Students often hear that eight hours of sleep is necessary, but many stay up late to finish tasks or watch short videos. Researchers warn that chronic poor sleep does more than make people feel tired the next day; it weakens memory, slows reaction and lowers the ability to keep attention for long periods.\n\nSleep is not a passive switch-off. During the night, the brain sorts what was learned during the day, connects new information with old memories, and throws away what is not needed. This explains why learners who sleep well before an exam usually recall ideas more clearly than those who revise all night.\n\nExperts do not advise taking sleeping pills regularly without a doctor's advice. Instead, they suggest steady habits: going to bed and waking up at similar times, keeping screens away from the bed for the last hour, and avoiding heavy meals late in the evening. Light exercise in the afternoon also helps some people fall asleep more easily.\n\nThe amount of sleep needed varies a little from person to person. What matters most is not the exact number of hours but whether one feels alert and rested in the morning. If daytime sleepiness continues for weeks, it may be worth talking to a doctor.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c03",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Why do learners who sleep well recall ideas more clearly according to Reading 3?",
          "options": [
            "They revise all night long",
            "The brain organizes memories during sleep",
            "They drink more coffee in the morning",
            "They take notes faster than others"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "第二段说夜间大脑整理当天所学、把新旧记忆联系起来并丢弃无用信息，这正是睡得好的人回忆更清楚的原因，选第二项。彻夜复习与文意相反，咖啡、记笔记速度在文中均未作为解释出现。",
          "syllabusId": "en-04",
          "passage": "Students often hear that eight hours of sleep is necessary, but many stay up late to finish tasks or watch short videos. Researchers warn that chronic poor sleep does more than make people feel tired the next day; it weakens memory, slows reaction and lowers the ability to keep attention for long periods.\n\nSleep is not a passive switch-off. During the night, the brain sorts what was learned during the day, connects new information with old memories, and throws away what is not needed. This explains why learners who sleep well before an exam usually recall ideas more clearly than those who revise all night.\n\nExperts do not advise taking sleeping pills regularly without a doctor's advice. Instead, they suggest steady habits: going to bed and waking up at similar times, keeping screens away from the bed for the last hour, and avoiding heavy meals late in the evening. Light exercise in the afternoon also helps some people fall asleep more easily.\n\nThe amount of sleep needed varies a little from person to person. What matters most is not the exact number of hours but whether one feels alert and rested in the morning. If daytime sleepiness continues for weeks, it may be worth talking to a doctor.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c04",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word “chronic” in paragraph 1 of Reading 3 probably means ______.",
          "options": [
            "sudden and brief",
            "serious and dangerous",
            "joyful and relaxing",
            "long-lasting and repeated"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "chronic 修饰 poor sleep，后文讲它长期影响记忆、反应和注意力，结合常识 chronic 意为“长期的、反复出现的”，选第四项。sudden and brief 是相反方向；serious and dangerous 过度加重；joyful and relaxing 与语境完全不符。",
          "syllabusId": "en-05",
          "passage": "Students often hear that eight hours of sleep is necessary, but many stay up late to finish tasks or watch short videos. Researchers warn that chronic poor sleep does more than make people feel tired the next day; it weakens memory, slows reaction and lowers the ability to keep attention for long periods.\n\nSleep is not a passive switch-off. During the night, the brain sorts what was learned during the day, connects new information with old memories, and throws away what is not needed. This explains why learners who sleep well before an exam usually recall ideas more clearly than those who revise all night.\n\nExperts do not advise taking sleeping pills regularly without a doctor's advice. Instead, they suggest steady habits: going to bed and waking up at similar times, keeping screens away from the bed for the last hour, and avoiding heavy meals late in the evening. Light exercise in the afternoon also helps some people fall asleep more easily.\n\nThe amount of sleep needed varies a little from person to person. What matters most is not the exact number of hours but whether one feels alert and rested in the morning. If daytime sleepiness continues for weeks, it may be worth talking to a doctor.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c05",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The sentence “Sleep is not a passive switch-off” in Reading 3 suggests that ______.",
          "options": [
            "The brain keeps active work during sleep",
            "People should turn off sleep modes",
            "Sleep rests only the body, not the brain",
            "Sleep lasts exactly eight hours"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "下一句解释夜间大脑仍在整理、联系和筛选记忆，可见睡眠时大脑并未关机，第一项正确。“关闭睡眠模式”是对 switch-off 的字面误读；“只休息身体不休息大脑”与句意相反；八小时时长在该句中未作论断。",
          "syllabusId": "en-05",
          "passage": "Students often hear that eight hours of sleep is necessary, but many stay up late to finish tasks or watch short videos. Researchers warn that chronic poor sleep does more than make people feel tired the next day; it weakens memory, slows reaction and lowers the ability to keep attention for long periods.\n\nSleep is not a passive switch-off. During the night, the brain sorts what was learned during the day, connects new information with old memories, and throws away what is not needed. This explains why learners who sleep well before an exam usually recall ideas more clearly than those who revise all night.\n\nExperts do not advise taking sleeping pills regularly without a doctor's advice. Instead, they suggest steady habits: going to bed and waking up at similar times, keeping screens away from the bed for the last hour, and avoiding heavy meals late in the evening. Light exercise in the afternoon also helps some people fall asleep more easily.\n\nThe amount of sleep needed varies a little from person to person. What matters most is not the exact number of hours but whether one feels alert and rested in the morning. If daytime sleepiness continues for weeks, it may be worth talking to a doctor.",
          "passageLabel": "Reading 3"
        },
        {
          "id": "en5c06",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What is Reading 4 mainly about?",
          "options": [
            "Strict rules for avoiding all sweets",
            "Why coffee should leave the diet",
            "Balanced eating and regular light activity",
            "Training for one-hour sports matches"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "文章先讲饮食讲究平衡而非严格禁食，再讲早餐选择，最后讲短时间、规律的运动习惯，第三项概括饮食与日常活动两条线。彻底戒糖、戒掉咖啡、一小时体育训练都是对原文建议的过度加码。",
          "syllabusId": "en-02",
          "passage": "Nutrition advice has changed a lot in the past twenty years. Older rules told people to avoid certain food groups altogether; today's guidance usually stresses balance and small, steady choices rather than strict bans.\n\nA common mistake is to replace breakfast with a sweet coffee drink and a snack. Such a meal raises blood sugar quickly, but energy falls again within two or three hours, which makes people hungry and unable to focus. A simpler breakfast — bread, an egg, fruit or milk — keeps energy steadier through the morning.\n\nExercise is another part of the picture. Experts no longer require one hour of hard training every day. Short walks, cycling and stair climbing also count, and splitting activity into several ten-minute blocks works just as well for most adults. The key is that movement becomes a regular habit instead of a short, painful program.\n\nFinally, the advice keeps returning to simple facts: drink enough water, eat a range of vegetables, and do not treat one sweet meal as a failure. Healthy choices are built over weeks and months, not in a single day.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c07",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What happens after a sweet coffee drink and a snack, according to Reading 4?",
          "options": [
            "Energy stays steady all morning",
            "Blood sugar rises and then drops again soon",
            "Focus improves for two hours",
            "One feels full until evening"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "第二段“Such a meal raises blood sugar quickly, but energy falls again within two or three hours”说明血糖先升、两三小时内又回落，选第二项。能量一上午稳定、专注改善两小时、饱到晚上都与“随后回落、容易饿”的原文相反。",
          "syllabusId": "en-03",
          "passage": "Nutrition advice has changed a lot in the past twenty years. Older rules told people to avoid certain food groups altogether; today's guidance usually stresses balance and small, steady choices rather than strict bans.\n\nA common mistake is to replace breakfast with a sweet coffee drink and a snack. Such a meal raises blood sugar quickly, but energy falls again within two or three hours, which makes people hungry and unable to focus. A simpler breakfast — bread, an egg, fruit or milk — keeps energy steadier through the morning.\n\nExercise is another part of the picture. Experts no longer require one hour of hard training every day. Short walks, cycling and stair climbing also count, and splitting activity into several ten-minute blocks works just as well for most adults. The key is that movement becomes a regular habit instead of a short, painful program.\n\nFinally, the advice keeps returning to simple facts: drink enough water, eat a range of vegetables, and do not treat one sweet meal as a failure. Healthy choices are built over weeks and months, not in a single day.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c08",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "What does the author imply about exercise in Reading 4?",
          "options": [
            "Brief regular movement is also useful",
            "Hard training must be done daily",
            "Stair climbing is harmful",
            "Walking cannot replace sports"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "第三段说步行、骑车、爬楼也算锻炼，拆成几个十分钟片段对多数成人同样有效，可推知短时间、规律的活动也有用，选第一项。“每天必须高强度训练”与原文相反，爬楼有害、步行不能代替运动在文中没有依据。",
          "syllabusId": "en-04",
          "passage": "Nutrition advice has changed a lot in the past twenty years. Older rules told people to avoid certain food groups altogether; today's guidance usually stresses balance and small, steady choices rather than strict bans.\n\nA common mistake is to replace breakfast with a sweet coffee drink and a snack. Such a meal raises blood sugar quickly, but energy falls again within two or three hours, which makes people hungry and unable to focus. A simpler breakfast — bread, an egg, fruit or milk — keeps energy steadier through the morning.\n\nExercise is another part of the picture. Experts no longer require one hour of hard training every day. Short walks, cycling and stair climbing also count, and splitting activity into several ten-minute blocks works just as well for most adults. The key is that movement becomes a regular habit instead of a short, painful program.\n\nFinally, the advice keeps returning to simple facts: drink enough water, eat a range of vegetables, and do not treat one sweet meal as a failure. Healthy choices are built over weeks and months, not in a single day.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c09",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "Which breakfast does the writer call simpler and steadier?",
          "options": [
            "A sweet coffee drink and chips",
            "Only a glass of milk",
            "A large piece of cake",
            "Bread, an egg, fruit or milk"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "第二段“A simpler breakfast — bread, an egg, fruit or milk — keeps energy steadier through the morning”直接给出更简单、能量更平稳的早餐组合，选第四项。甜咖啡配薯片是被批评的错误搭配，只喝牛奶、一块蛋糕在文中未被推荐为平稳早餐。",
          "syllabusId": "en-03",
          "passage": "Nutrition advice has changed a lot in the past twenty years. Older rules told people to avoid certain food groups altogether; today's guidance usually stresses balance and small, steady choices rather than strict bans.\n\nA common mistake is to replace breakfast with a sweet coffee drink and a snack. Such a meal raises blood sugar quickly, but energy falls again within two or three hours, which makes people hungry and unable to focus. A simpler breakfast — bread, an egg, fruit or milk — keeps energy steadier through the morning.\n\nExercise is another part of the picture. Experts no longer require one hour of hard training every day. Short walks, cycling and stair climbing also count, and splitting activity into several ten-minute blocks works just as well for most adults. The key is that movement becomes a regular habit instead of a short, painful program.\n\nFinally, the advice keeps returning to simple facts: drink enough water, eat a range of vegetables, and do not treat one sweet meal as a failure. Healthy choices are built over weeks and months, not in a single day.",
          "passageLabel": "Reading 4"
        },
        {
          "id": "en5c10",
          "topic": "阅读理解：定位、主旨、推断与词义",
          "q": "The word “bans” in paragraph 1 of Reading 4 probably means ______.",
          "options": [
            "warm invitations",
            "health examinations",
            "strict prohibitions",
            "cooking methods"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "与前半句“避免整类食物”相对，bans 指严格禁止，选第三项。warm invitations 是热情邀请，health examinations 是体检，cooking methods 是烹饪方法，都与“禁止食用某类食物”的语境不符。",
          "syllabusId": "en-05",
          "passage": "Nutrition advice has changed a lot in the past twenty years. Older rules told people to avoid certain food groups altogether; today's guidance usually stresses balance and small, steady choices rather than strict bans.\n\nA common mistake is to replace breakfast with a sweet coffee drink and a snack. Such a meal raises blood sugar quickly, but energy falls again within two or three hours, which makes people hungry and unable to focus. A simpler breakfast — bread, an egg, fruit or milk — keeps energy steadier through the morning.\n\nExercise is another part of the picture. Experts no longer require one hour of hard training every day. Short walks, cycling and stair climbing also count, and splitting activity into several ten-minute blocks works just as well for most adults. The key is that movement becomes a regular habit instead of a short, painful program.\n\nFinally, the advice keeps returning to simple facts: drink enough water, eat a range of vegetables, and do not treat one sweet meal as a failure. Healthy choices are built over weeks and months, not in a single day.",
          "passageLabel": "Reading 4"
        }
      ]
    }
  },
  {
    "id": 6,
    "no": "06",
    "title": "翻译：英译汉与汉译英",
    "sub": "英译汉词义选择与句法转换；汉译英句子主干、时态语态与表达准确性",
    "minutes": "8 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第四部分·汉译英、第五部分·英译汉；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3>\n<p>模块 02 学过时态、语态与非谓语，模块 03 学过定语从句、状语从句和特殊句式，模块 05 练过长难句找主干。本模块把这些“读懂”的能力转成“译对”：英译汉先选词义、再转换句法；汉译英先定主干、再补修饰。句子能看懂不代表译文准确，翻译要按汉语习惯重新组织，不能逐词对译。</p>\n<h3>英译汉：词义选择</h3>\n<p>同一个词在不同搭配里意思不同，要结合上下文和词组定词义，不能只取最常见的那个意思：</p>\n<table><thead><tr><th>英文搭配</th><th>常见误译</th><th>正确译法</th></tr></thead><tbody>\n<tr><td>give back to society</td><td>社会关系返回</td><td>回馈社会</td></tr>\n<tr><td>make a difference</td><td>消除差异</td><td>带来改变 / 起作用</td></tr>\n<tr><td>take ... for granted</td><td>拿过来原谅</td><td>视为理所当然</td></tr>\n<tr><td>in the long run</td><td>在长跑中</td><td>从长远看</td></tr>\n</tbody></table>\n<h3>英译汉：句法转换</h3>\n<ul>\n<li><b>定语从句后置拆分</b>：英语把修饰语放在名词后面，汉语习惯放在名词前面，如 the girl who sits by the window 译为“坐在窗边的女孩”。</li>\n<li><b>被动转主动</b>：英语多用被动，汉语硬说“被”字显得生硬，可转为主动或省主语，如 The match was put off 译为“比赛推迟了”。</li>\n<li><b>while 表对比</b>：while 连接两个并列对照项，译为“而、却”；不要译成“当……时”把对比变成时间。</li>\n<li><b>it 形式主语</b>：It is important to ... 中真正主语是后面的不定式，译为“……很重要”，不要把 it 译成“它”。</li>\n<li><b>not ... but ...</b>：译为“不是……而是……”，前后两项并列对应。</li>\n<li><b>长句断句找主干</b>：先抓主谓宾，再把定语、状语分别归位，长句可以断开成几句汉语。</li>\n</ul>\n<h3>汉译英四步法</h3>\n<ol>\n<li><b>定主干</b>：先找主语和谓语动词，把“谁做什么”写成最简英文句子。</li>\n<li><b>定时态语态</b>：看动作发生的时间（过去 / 现在 / 将来）和主被动；被动用 be + 过去分词。</li>\n<li><b>补修饰与搭配</b>：把定语、状语、介词搭配补进去，选地道词组，而不是逐词硬译。</li>\n<li><b>查清单</b>：主谓一致、名词单复数、连词（一句一个连词，because 与 so 不连用）、拼写与标点。</li>\n</ol>\n<div class=\"note-box\">高频错法：because 与 so 连用、though 与 but 连用；一句写两个连词；borrow 等非延续性动词与 for two weeks 连用；instead of 后接动词原形；It is said that 写成 It says；不要空题——宁可写一句简单正确的短句，也不要留空。</div>\n<h3>表达准确性</h3>\n<p>避免逐词硬译：汉语成语和搭配在英文里有固定说法，如“熟能生巧”是 Practice makes perfect，“临阵磨枪”是 last-minute cramming；选词要符合英语搭配习惯，如“沟通能力”用 communication skills。拿不准时，用自己有把握的简单句型表达同一个意思。</p>\n<details class=\"think\"><summary>想一想：汉译英遇到长句，先做哪一步？</summary><p>先定主干，不要从第一个汉字开始逐词对译。先把主语和谓语动词写成最简句，再补时态、语态和修饰，最后按清单检查连词、单复数和拼写。</p></details>\n<p><b>下一步：</b>模块 07「短文写作与考场策略」会把本模块的句子翻译能力扩展成整篇短文的结构、句式与时间安排。</p>",
    "tip": "英译汉先选词义再转句法；汉译英先定主干、定时态语态、补搭配、查清单；because 与 so 不连用，拿不准就写简单正确句。",
    "mini": {
      "id": "en6m",
      "topic": "翻译：英译汉与汉译英",
      "q": "下列英文翻译最恰当的一项是（ ）：我们每天花半小时听英语录音。",
      "options": [
        "We spend half an hour listening to English recordings every day.",
        "We cost half an hour listen English recording every day.",
        "It takes we half an hour to listen English recordings daily.",
        "We spend half hour to hear English recordings every day."
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "spend time doing sth. 是固定搭配，listen to 后接录音，录音用复数 recordings，A 结构与搭配正确。B 中 cost 主语应为事物且 listen 缺 to；C 中 takes 后应用宾格 us 且缺 to；D 中 half 后缺冠词，hear 强调听见，搭配不当。",
      "syllabusId": "en-28"
    },
    "levels": {
      "basic": [
        {
          "id": "en6b01",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：It is not polite to point at others when you talk.",
          "options": [
            "谈话时指着别人是不礼貌的。",
            "交谈时把别人指向自己是不礼貌的。",
            "说话时把要点告诉别人是不礼貌的。",
            "跟别人聊天时指出问题是不礼貌的。"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "point at 表示“指着、指向”，整句主干是“……是不礼貌的”，A 准确。B 把指向对象译反；C 把 point 误作“点明要点”；D 混淆了 point at（指着）与 point out（指出）。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6b02",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The old photo brought back many memories of my childhood.",
          "options": [
            "这张老照片买了许多童年纪念品。",
            "这张老照片存着我童年的许多旧照片。",
            "这张老照片唤起了我童年的许多回忆。",
            "这张老照片把我童年带回了许多记忆里。"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "bring back memories 是固定搭配，意为“唤起、勾起回忆”，C 准确。A 误取 buy 的义；B 误把 memories 当作照片；D 把 bring back 按字面硬译，汉语不通顺。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6b03",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The teacher who taught us English last year will go abroad next month.",
          "options": [
            "去年教我们英语的那位老师下个月要出国。",
            "那位老师去年教我们英语，我们下个月要出国。",
            "去年我们教英语的老师下个月出国。",
            "老师去年教我们英语，他明年才去国外。"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "who 引导定语从句修饰 teacher，先行词是“老师”，从句“去年教我们英语”译在名词前；主句是“老师下个月出国”，A 正确。B 把主语换成了“我们”；C 主被动颠倒；D 把 next month 错译为明年。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6b04",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：It is important for us to get enough sleep every night.",
          "options": [
            "它对我们很重要，每晚都要睡够。",
            "每晚睡足对我们来说很重要。",
            "我们每晚必须得到充足而重要的睡眠。",
            "睡眠对我们重要，每晚都要有它。"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "it 是形式主语，真正主语是不定式 to get enough sleep，应译为“每晚睡足很重要”，B 正确。A、D 把形式主语 it 误译成“它”；C 把 important 错当形容词修饰睡眠。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6b05",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：Tom likes sports, while his brother prefers reading at home.",
          "options": [
            "当汤姆弟弟在家读书时，汤姆喜欢运动。",
            "汤姆喜欢运动，同时他弟弟也喜欢在家运动。",
            "汤姆喜欢运动，而他弟弟更喜欢在家看书。",
            "汤姆喜欢运动，他弟弟却不喜欢在家读书。"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "while 在此连接两项对比，译为“而”，前后形成对照，C 正确。A 把对比误作时间状语；B 把对比改成并列同向；D 把 prefers（更喜欢）译反成否定。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6b06",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：每天早上读二十分钟英语对提高听力很有帮助。",
          "options": [
            "Reading English for twenty minutes every morning is very helpful for improving listening.",
            "Read English twenty minutes every morning is very help to improve listening.",
            "To reading English twenty minutes every morning is very helpful to improved listening.",
            "Every morning read English twenty minute, it is very helpful improve listening."
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "动名词短语作主语，be helpful for doing 为地道搭配，A 结构完整、搭配正确。B 用动词原形作主语且 help 词性错；C 不定式形式错、to 后接过去分词；D 是句子碎片，minute 未复数且缺介词。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6b07",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这本书我已经借了两周了。",
          "options": [
            "I have borrowed this book for two weeks.",
            "I have kept this book for two weeks.",
            "I borrowed this book since two weeks.",
            "This book has lent to me two weeks."
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "与 for two weeks 连用的必须是延续性动词；borrow 是瞬间动作，英语用 keep 表示“保留、借留”，B 正确。A 动词延续性不成立；C 时态与 since 搭配错误；D 被动语态结构残缺。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6b08",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：我们应该互相帮助，而不是互相指责。",
          "options": [
            "We should help one another, but not point each other's fault.",
            "We should mutually help, instead of mutually accuse.",
            "We should help each other, instead of blame each other.",
            "We should help each other instead of blaming each other."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "instead of 后接动名词 blaming，help each other 为地道搭配，D 正确。A 搭配生硬且结构残缺；B 逐词硬译 mutual；C instead of 后用动词原形 blame，语法错误。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6b09",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：在老师的鼓励下，他终于通过了考试。",
          "options": [
            "Under his teacher encourage, he finally passed exam.",
            "With the teacher encourage, he past the exam at last.",
            "With his teacher's encouragement, he finally passed the exam.",
            "By teacher's encouragement, he finally pass the exam."
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "“在……鼓励下”用 with one's encouragement，通过考试用 pass the exam，过去动作用过去式 passed，C 正确。A 用错介词且 encourage 词性错；B 误取 past（经过）；D 介词不当且时态未用过去式。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6b10",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：天气很冷，我们把窗户关上吧。",
          "options": [
            "The weather very cold, we close the window please.",
            "It's cold very, let us closing the window.",
            "Weather is very cold, let we close window.",
            "It is very cold; let's close the window."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "天气用 it 作主语，let's 后接动词原形 close，两句用分号连接，D 完整正确。A 缺谓语 be 动词；B 副词位置错且 let us 后应接原形；C 代词宾格错（let us）且缺冠词。",
          "syllabusId": "en-28"
        }
      ],
      "improve": [
        {
          "id": "en6i01",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：Taking everything for granted will make you lose many chances.",
          "options": [
            "把所有东西都拿过来，会让你丢掉很多机会。",
            "把一切都视为理所当然，会让你失去很多机会。",
            "认为每件事都会被原谅，会使你错过许多机会。",
            "理所当然地拿走一切，你会失去很多 chance。"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "take ... for granted 固定搭配意为“视为理所当然”，B 准确。A 误把 take 字面理解为拿取；C 把 granted 误作“原谅”；D 硬译且夹杂英文单词。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6i02",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：In the long run, regular exercise does more good than harm.",
          "options": [
            "从长远来看，经常锻炼利大于弊。",
            "在很长的跑步过程中，锻炼好处比坏处多。",
            "长远地跑下去，锻炼带来的好处更多。",
            "在长期跑步中，锻炼不会造成伤害。"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "in the long run 是固定短语“从长远看”，more good than harm 意为“利大于弊”，A 正确。B、C、D 都把 run 误解为“跑步”。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6i03",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The new shopping mall was built last year and is now crowded with customers every weekend.",
          "options": [
            "新商场去年被建造，现在每个周末被顾客挤满。",
            "去年建造了新商场，现在顾客每个周末都拥挤。",
            "这座新商场建于去年，现在每到周末都挤满顾客。",
            "新商场去年建成，现在每周顾客都来这里购物。"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "被动 was built 转为汉语“建于”，crowded with 译为“挤满”，符合汉语主动表达习惯，C 正确。A 保留“被”字生硬；B 主谓搭配不当；D 译文增加了原文没有的“来这里购物”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6i04",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The girl who sits by the window is our monitor, while the boy beside her is the new student.",
          "options": [
            "坐在窗边的女孩是我们班长，而她旁边的男孩是新生。",
            "女孩坐在窗边，她是班长，当她旁边的男孩是新生时。",
            "坐在窗边的那位女孩是班长，她旁边男孩也是新生。",
            "窗边的女孩是班长，她旁边的男孩不是新生。"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "定语从句译在名词前，while 表对比译为“而”，A 结构完整、对照清楚。B 把 while 译成时间状语且句子碎；C 把对比改成“也是”并列；D 把对比项译反为否定。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6i05",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The purpose of the meeting is not to discuss the plan, but to solve the problem.",
          "options": [
            "会议目的不是讨论计划，并且要解决问题。",
            "会议目的不在于讨论计划，却在于找出问题。",
            "这个会议没有讨论计划，只是解决了问题。",
            "这次会议的目的不是讨论计划，而是解决问题。"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "not ... but ... 译为“不是……而是……”，前后动词短语并列对应，D 正确。A 把对照改成并列递进；B 把 solve 误作“找出”；C 把原文目的表述改成已发生的事实。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6i06",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：因为这场大雨，比赛被推迟到下周。",
          "options": [
            "Because of the heavy rain, the match was put off until next week.",
            "Because the heavy rain, so the match was delayed to next week.",
            "Because of heavy rain, the match has delay to next week.",
            "Because the rain was heavy, so the match postponed to next week."
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "because of 后接名词短语；被动“被推迟”用 was put off / was delayed，A 正确。B because 后接短语且与 so 连用；C 被动结构错（has delay）；D 与 so 连用且 postpone 缺助动词。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6i07",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：据说这家工厂每天要回收大量废纸。",
          "options": [
            "It says that this factory recycle many waste paper every day.",
            "It is said that the factory recycles a large amount of waste paper every day.",
            "It is said this factory recover a lot of waste paper every day.",
            "It said that the factory recycled a plenty waste paper daily."
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "“据说”用 It is said that ...；waste paper 不可数，用 a large amount of，谓语第三人称单数 recycles，B 正确。A 缺被动且 many 修饰不可数名词错；C 缺 that 且 recover 词义与单复数错；D 缺助动词且 a plenty of 搭配错误。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6i08",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：只有坚持练习，你才能提高口语水平。",
          "options": [
            "Only if you keep practice, you can improve your oral English.",
            "Only when you persist practice, can you improve speak English.",
            "Only if you keep practicing, can you improve your spoken English.",
            "If only you keep practicing, you can improve spoken English."
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "Only if（只有）引导条件状语位于句首时主句部分倒装 can you；keep doing、spoken English 为地道搭配，C 正确。A 未倒装且 keep practice 搭配错；B persist 用法与 speak English 搭配错；D If only 意为“但愿”，语义与结构均错。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6i09",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：老师建议我们每天阅读两篇短文。",
          "options": [
            "The teacher suggest us reading two short passage every day.",
            "Teacher advise us read two short articles every day.",
            "The teacher recommends we to read two short passages daily.",
            "The teacher advises us to read two short passages every day."
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "advise sb. to do sth. 为固定搭配，passage 用复数，D 正确。A 主谓一致错且 passage 未复数；B 缺冠词、advise 形式错；C recommend 后不接 sb. to do 结构。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6i10",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：你遇到的困难越多，就越要保持冷静。",
          "options": [
            "The more difficulties you meet, you should more calm.",
            "The more difficulties you meet, the calmer you should stay.",
            "More difficulties you meet, calmer you should keep.",
            "The more difficulty you meet, the more calm you should stay."
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "“the + 比较级..., the + 比较级...”结构前后都用比较级，stay calm 为搭配，B 正确。A 后半句结构残缺；C 缺 the；D difficulty 未复数且 calm 比较级应为 calmer。",
          "syllabusId": "en-28"
        }
      ],
      "challenge": [
        {
          "id": "en6c01",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：A good reading habit can make up for your limited vocabulary, so keep reading even when you meet new words.",
          "options": [
            "良好的阅读习惯可以弥补词汇量的不足，因此即使遇到生词也要继续读下去。",
            "好的阅读习惯可以组成有限的词汇，所以遇到新词就不要继续。",
            "阅读习惯能制造你的词汇量，因此遇到生词就先停下。",
            "好的阅读习惯可以补偿你有限的词汇，所以继续读下去就够了。"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "make up for 意为“弥补”，limited vocabulary 意为“词汇量不足”，主句与结果分句对应准确，A 正确。B 把 make up for 误作“组成”并把结果译反；C 逐词硬译；D“补偿”搭配生硬，且后半句改变了原意。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6c02",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：The report published in last month's magazine shows that early reading habits have a lasting influence on children's growth.",
          "options": [
            "报告发表在上月杂志上，显示孩子成长受早期阅读习惯影响很长。",
            "上月杂志发表了报告，早期阅读习惯显示对孩子成长有影响。",
            "上个月杂志上发表的报告显示，早期阅读习惯对孩子的成长有长远影响。",
            "报告在杂志出版，表明孩子早期阅读习惯对成长影响不大。"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "先找主干 The report shows that ...；published in ... 是后置定语修饰 report，that 从句是宾语从句，C 断句归位正确。A 把 lasting influence 译成长度长；B 把定语变成独立分句；D 增加了原文没有的“不大”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6c03",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确的一项是（ ）：Most of the questions discussed in the interview were raised by students who had prepared carefully, while a few came from the teacher's notes.",
          "options": [
            "大多问题在访谈中被讨论，由学生提出，少数来自老师笔记。",
            "访谈中讨论的问题大多由认真准备过的学生提出，少数来自老师的笔记。",
            "访谈讨论的问题多数由学生提出，他们准备认真，少数来自教师笔记。",
            "大多数问题被访谈讨论，学生准备认真，而笔记来自老师。"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "discussed in the interview 作后置定语；who had prepared carefully 修饰 students；while 对照“大多数/少数”，B 归位准确。A 丢修饰成分；C 定语被拆成独立分句；D 把 a few 误解为笔记。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6c04",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列对这段短文的译文最准确的一项是（ ）：",
          "passage": "When the new rule was announced, most parents supported it. They believed that clear rules would help children form good habits, although some worried about the extra time it would take.",
          "passageLabel": "Passage A · 英译汉",
          "options": [
            "当新规则被宣布，多数父母支持它。他们相信清楚规则帮助孩子好习惯，虽然一些担心额外时间。",
            "新规定宣布时，家长大多支持；他们认为规则能让孩子习惯好，但是有人担心时间太多。",
            "新规则被公布，多数家长支持；他们相信清晰规则会帮助孩子形成习惯，尽管有人担心额外花费。",
            "新规定公布后，大多数家长表示支持。他们相信明确的规则有助于孩子养成好习惯，尽管也有人担心这会占用额外时间。"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "被动 was announced 转主动“公布后”；although 译为“尽管”；the extra time it would take 指“占用的额外时间”，D 完整准确。A 逐词硬译、句子残缺；B 把 take 误解为“时间太多”；C 把 extra time 误作“额外花费”。",
          "syllabusId": "en-18"
        },
        {
          "id": "en6c05",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列译文最准确地传达了这段短文意思的一项是（ ）：",
          "passage": "If you follow the advice below, you will not waste your precious review time. Small daily steps, repeated patiently, are often more useful than last-minute cramming.",
          "passageLabel": "Passage B · 英译汉",
          "options": [
            "如果你按下面的建议去做，就不会浪费宝贵的复习时间。每天一小步、耐心重复，往往比临阵磨枪更有用。",
            "如果你跟随建议，不会浪费珍贵的复习时间；每天小步子重复，比最后一分钟塞东西有用。",
            "按下面建议走，你不会浪费复习时间；每日小步重复，通常比考前临时抱佛脚没那么有用。",
            "遵循建议后，你将不浪费复习时间；小步骤耐心重复，经常比临时填塞更没用。"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "follow the advice 译为“按建议去做”；last-minute cramming 指“临阵磨枪/考前突击”，more useful 是比较级“更有用”，A 正确。B 把 cramming 字面译成“塞东西”；C 把比较级译反；D 同样译反且“填塞”生硬。",
          "syllabusId": "en-17"
        },
        {
          "id": "en6c06",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：无论遇到什么困难，我们都应该保持冷静，先找出问题的原因。",
          "options": [
            "No matter what difficult we meet, we should keep calm and find reason problem first.",
            "Whatever difficulties we meet, so we should stay calm and find the cause first.",
            "Whatever difficulties we meet, we should stay calm and find out the cause of the problem first.",
            "However difficulties we meet, we should keep calm and find out problem reason first."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "whatever 引导让步状语从句，修饰名词 difficulties；主句独立，不加 so；find out the cause of the problem 为地道表达，C 正确。A difficult 词性错且搭配生硬；B 让步从句与 so 连用；D 用 however 修饰名词错误，且“problem reason”硬译。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6c07",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：会议已经推迟了，因为大厅正在装修。",
          "options": [
            "The meeting has been put off because the hall is being decorated.",
            "The meeting has delay because the hall is decorated.",
            "The meeting was postponed, because the hall is being renovating.",
            "Because the hall decorated, so the meeting has put off."
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "现在完成时被动 has been put off；“正在装修”用现在进行时被动 is being decorated，A 正确。B 被动结构残缺且 is decorated 表状态；C renovating 缺 being 且逗号后重复连词；D 与 so 连用且被动缺助动词。",
          "syllabusId": "en-28"
        },
        {
          "id": "en6c08",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：这份工作不仅要求经验，还要求良好的沟通能力。",
          "options": [
            "This work need not only experience, but also good communicate ability.",
            "This job requires not only experience but also good communication skills.",
            "The job requires not only experience, and also good communication skill.",
            "This job not only requires experience, but good spoken ability."
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "not only ... but also ... 并列两个宾语；communication skills 为地道搭配，B 正确。A 主谓一致错且 communicate 词性错；C 用 and also 且 skill 未复数；D 缺 also 且 spoken ability 搭配不准。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6c09",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：熟能生巧，因此每天坚持朗读十分钟比考前突击更有效。",
          "options": [
            "Skill comes from practice, therefore read aloud ten minute daily is better than exam cram.",
            "Practice perfects, so reading aloud ten minutes every day is more effective than cramming before exam.",
            "More practice, more skill; daily reading aloud ten minute works good than last-minute study.",
            "Practice makes perfect, so reading aloud for ten minutes every day works better than last-minute cramming."
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "“熟能生巧”固定说法 Practice makes perfect；“考前突击”last-minute cramming；动名词短语作主语、比较级 better 搭配正确，D 正确。A 谚语硬译、minute 未复数；B“Practice perfects”不是惯用说法；C 比较级结构残缺且 good 未用比较级。",
          "syllabusId": "en-29"
        },
        {
          "id": "en6c10",
          "topic": "翻译：英译汉与汉译英",
          "q": "下列英文翻译最恰当的一项是（ ）：图书馆是学习的好地方。它安静又整洁，同学们在这里可以专心看书和写作业。",
          "options": [
            "Library is good place study. It quiet and clean, classmates can focus read and homework there.",
            "The library is a good place to study. It is quiet and tidy, so students can read and do their homework there with full attention.",
            "The library is a good place for study. It quiet and tidy, students can read and write homework here attentively.",
            "A library is good studying place. It is quiet clean, so student can concentrate on books and homework."
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "两句都有完整主谓，place to study、do homework、with full attention 为地道表达，B 正确。A 缺谓语 be 动词且冠词缺失；C 第二句缺谓语；D 冠词、单复数与并列形容词均有缺失。",
          "syllabusId": "en-28"
        }
      ]
    }
  },
  {
    "id": 7,
    "no": "07",
    "title": "短文写作与考场策略",
    "sub": "短文结构、议论文与应用文要点、语言检查与考试时间分配",
    "minutes": "6 分钟",
    "preview": "basic",
    "source": "学位英语考纲 第六部分·短文写作与考试说明；自编知识卡与例题（非官方真题）",
    "content": "<h3>先接上你已经会的</h3><p>模块 06 我们练过把句子写正确：主谓一致、时态一致、冠词与名词单复数、词性搭配都能逐个检查。本模块把“句子正确”进一步组织成“篇章达标”：让一篇短文有开头、有展开、有收尾，在 120 词左右讲清观点；同时学会管好整场考试的时间，先易后难、到点上移。</p><h3>一、三段式结构（en-19）</h3><table><thead><tr><th>段落</th><th>主要任务</th><th>常用篇幅</th></tr></thead><tbody><tr><td>引言段</td><td>点题：亮明观点或说明话题</td><td>2—3 句</td></tr><tr><td>主体段（1—2 段）</td><td>2—3 个理由 + 例证展开，支撑主题句</td><td>4—5 句</td></tr><tr><td>结尾段</td><td>重申观点、给出建议或展望</td><td>1—2 句</td></tr></tbody></table><p>每段先写<b>主题句</b>（这一段说什么），再写<b>展开句</b>（理由、例子、细节）。主题句含糊，展开句再多也散。</p><h3>二、议论文写作（en-20）</h3><p>常用链条：<em>观点 → 理由 → 例证 → 让步反驳</em>。常用衔接词如下：</p><ul><li>列理由：<code>First of all</code> / <code>What's more</code> / <code>Besides</code></li><li>给例证：<code>For example</code> / <code>For instance</code></li><li>让步反驳：<code>Although some may say ..., ...</code></li><li>收尾：<code>In conclusion</code> / <code>In a word</code></li></ul><p>120 词左右的分配：引言约 30 词，主体约 70 词，结尾约 20 词。先在草稿上列要点提纲，再动笔，避免边写边改。</p><h3>三、应用文写作（en-21）</h3><p>书信、建议信、通知按四步走：称呼 → 正文（写信目的 + 具体内容）→ 礼貌结尾 → 落款。</p><ul><li>开头目的句：<code>I am writing to apply for ...</code> / <code>I am writing to suggest that ...</code></li><li>礼貌请求：<code>I would appreciate it if you could ...</code></li><li>称呼：<code>Dear Sir or Madam,</code>；落款：<code>Yours sincerely,</code></li><li>通知标题 <code>Notice</code> 顶格写，正文写清活动事由、时间、对象，末尾落单位名。</li></ul><h3>四、语言检查清单（交卷前过一遍）</h3><ul><li>主谓一致：<code>The teacher is ...</code>；全文时态前后一致。</li><li>名词单复数与冠词：<code>an English contest</code>、<code>too much soda</code>。</li><li>词性搭配：<code>do sports / play sports</code>（不说 sport 当动词）；<code>get enough sleep</code>（不说 keep enough sleep）；<code>too much</code> 后接不可数名词。</li><li><code>Only in this way</code> 位于句首时主句倒装：<code>Only in this way can we ...</code>。</li><li>句首大写、标点正确；词数 120 左右，题目给出的要点一个不漏。</li></ul><div class=\"note-box\">易错点：<code>We should sport</code>、<code>keep enough sleep</code>、<code>drink too soda</code>、<code>Only we keep healthy, we can ...</code> 都是基础搭配或语序错误；先把短语写对，再谈文采。</div><h3>五、考试时间分配（en-25，合计 120 分钟）</h3><table><thead><tr><th>部分</th><th>建议用时</th></tr></thead><tbody><tr><td>Part I 词汇与语法</td><td>18′</td></tr><tr><td>Part II 阅读理解</td><td>33′</td></tr><tr><td>Part III 完形填空</td><td>13′</td></tr><tr><td>Part IV 汉译英</td><td>14′</td></tr><tr><td>Part V 英译汉</td><td>20′</td></tr><tr><td>Part VI 短文写作</td><td>20′</td></tr><tr><td>复查</td><td>2′</td></tr></tbody></table><p>策略：先易后难；卡住的题先标记跳过，到点上移；作文不留白，先写主干拿部分分；最后留 2 分钟检查拼写、大写与要点。</p><details class=\"think\"><summary>想一想：如果写作只剩 15 分钟，先保什么？</summary><p>先保三段结构完整、主题句和要点齐全、词数达到 120 左右，再回头打磨个别句子；不要在一个词的拼写上卡住整段。</p></details><p>下一步：回到整卷限时模考（120 分钟）完整走一遍，再把错题本里的搭配、语法和篇章问题逐条复盘。</p>",
    "tip": "先列三段提纲再动笔：引言点题、主体两条理由加例证、结尾重申建议；交卷前按清单检查搭配、单复数、时态与大写。",
    "mini": {
      "id": "en7m",
      "topic": "短文写作与考场策略",
      "q": "一篇 120 词左右的短文，主体段最核心的任务是？",
      "options": [
        "围绕主题句给出 2—3 个理由并配例证展开",
        "重复题干与标题",
        "写书信称呼与落款",
        "安排整卷答题顺序"
      ],
      "answer": 0,
      "source": "本节点知识卡·读后小练（自编，非官方真题）",
      "explain": "主体段围绕主题句给出理由和例子，把观点说具体；重复标题、写书信格式或安排答题顺序都不是主体段的任务。",
      "syllabusId": "en-19"
    },
    "levels": {
      "basic": [
        {
          "id": "en7b01",
          "topic": "短文写作与考场策略",
          "q": "三段式短文的引言段（开头段）最主要的任务是？",
          "options": [
            "点明话题并亮明自己的观点",
            "逐条罗列全部论据",
            "先铺垫背景故事，最后才点题",
            "直接给出结尾建议"
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "引言段负责点题：用一两句话说明话题、亮出观点；逐条罗列论据属于主体段，结尾建议属于收尾段；铺垫太久、最后才点题，会让开头段失去中心。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7b02",
          "topic": "短文写作与考场策略",
          "q": "主体段中，紧跟主题句之后的展开句（理由、例子、细节）主要作用是？",
          "options": [
            "引入一个与本段无关的新话题",
            "支撑主题句，把理由说具体",
            "代替主题句重复标题",
            "提出与本段完全相反的观点"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "展开句围绕主题句补充理由、例证和细节，使观点站得住脚；另起话题、反着说或重复标题都属于段落跑偏。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7b03",
          "topic": "短文写作与考场策略",
          "q": "议论文列举第二个理由时，下列衔接词最恰当的是？",
          "options": [
            "For example",
            "In conclusion",
            "What's more",
            "Yours sincerely"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "What's more 用于追加理由；For example 引出例证，In conclusion 用于结尾，Yours sincerely 是书信落款敬语，均不用于追加理由。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7b04",
          "topic": "短文写作与考场策略",
          "q": "下列哪一句最适合作为议论文的结尾句（重申观点并给出建议）？",
          "options": [
            "First of all, reading is cheap.",
            "Dear Mr. Smith,",
            "I am writing to invite you to a party.",
            "In conclusion, regular reading broadens the mind, and we should keep it as a daily habit."
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "结尾句用 In conclusion 重申阅读的好处并给出坚持阅读的建议；A 是理由句，B 是书信称呼，C 是应用文开头句，都不适合收尾。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7b05",
          "topic": "短文写作与考场策略",
          "q": "一封写给陌生人的建议信/申请信，最常见的开头称呼是？",
          "options": [
            "Yours sincerely,",
            "Dear Sir or Madam,",
            "Best wishes,",
            "Dear diary,"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "不知收信人姓名时用 Dear Sir or Madam,；Yours sincerely 和 Best wishes 是落款敬语，Dear diary 是日记开头，不能用于正式书信。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7b06",
          "topic": "短文写作与考场策略",
          "q": "书信正文结束后、署名之前，最常见的结尾敬语是？",
          "options": [
            "Dear Sir,",
            "I would appreciate it if you could help me.",
            "Yours sincerely,",
            "For example,"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "Yours sincerely, 是正文后、署名前的标准敬语；Dear Sir, 是开头称呼，B 是正文礼貌请求句，For example 是例证衔接词。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7b07",
          "topic": "短文写作与考场策略",
          "q": "下列哪一句是应用文开头最常用的写信目的句？",
          "options": [
            "I am writing to apply for the volunteer position.",
            "What's more, it saves money.",
            "In a word, practice makes perfect.",
            "However, some students disagree."
          ],
          "answer": 0,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "I am writing to ... 直接说明写信目的，是书信开头模板句；B 是追加理由，C 是收尾句，D 是转折句，都不承担开头功能。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7b08",
          "topic": "短文写作与考场策略",
          "q": "整卷 120 分钟，Part VI 短文写作建议用时约为？",
          "options": [
            "5 分钟",
            "10 分钟",
            "40 分钟",
            "20 分钟"
          ],
          "answer": 3,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "按考场节奏，短文写作约 20 分钟：列提纲、写三段、留 2 分钟检查；10 分钟以内难以成篇，40 分钟会挤压阅读和翻译。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7b09",
          "topic": "短文写作与考场策略",
          "q": "考试中遇到一时想不出解法的题，最合适的做法是？",
          "options": [
            "整道题留白不答",
            "死磕到想出来为止",
            "先标记跳过，先做会做的题，回头再补",
            "随便写一句后不再看"
          ],
          "answer": 2,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "先易后难：卡住的题先做记号跳过，把能拿的分先拿到，剩余时间再回头补；留白会丢分，死磕会拖垮后面题目，乱写不检查也容易失分。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7b10",
          "topic": "短文写作与考场策略",
          "q": "一篇 120 词左右的短文，引言段最合理的篇幅是？",
          "options": [
            "全文只写一段，引言与主体混在一起",
            "2—3 句点题",
            "引言写 5—6 句把背景铺满，主体只剩 1 句",
            "引言和结尾合计占一半词数，主体只有一句"
          ],
          "answer": 1,
          "source": "本节点知识卡·基础自测（自编，非官方真题）",
          "explain": "引言段 2—3 句点题即可，主体承担展开、结尾承担收束；全文一段到底没有层次，铺垫过长或把词数压在首尾，都会让主体段撑不起来。",
          "syllabusId": "en-19"
        }
      ],
      "improve": [
        {
          "id": "en7i01",
          "topic": "短文写作与考场策略",
          "q": "主体段写完第一条理由后，要引出第二条理由，最恰当的过渡是？",
          "options": [
            "For example",
            "In conclusion",
            "What's more",
            "Dear Sir,"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "What's more 承接上一条理由引出下一条；For example 只给例子，In conclusion 收尾，Dear Sir 是书信称呼，衔接位置都不对。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7i02",
          "topic": "短文写作与考场策略",
          "q": "主题句是 “Online learning saves students much time.” 下列哪句是最贴切的支撑句？",
          "options": [
            "Some students prefer traditional classrooms.",
            "They can replay lessons and review materials at any time without traveling to school.",
            "In conclusion, online learning is popular.",
            "Dear Mr. Wang,"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "支撑句具体说明省时间的原因：可回放、不必往返学校；A 转向传统课堂，C 是结尾句，D 是称呼，都没有支撑主题句。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7i03",
          "topic": "短文写作与考场策略",
          "q": "议论文中先承认对方一点、再反驳，下列哪句最合适？",
          "options": [
            "Although some may say part-time jobs take study time, they teach skills books cannot.",
            "First of all, jobs are boring.",
            "For example, I have a pet dog.",
            "Yours sincerely,"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "Although 引导让步，先承认兼职占用时间，再指出它能学到书本以外的技能，完成让步反驳；B 是单一负面理由，C 是不相关例子，D 是落款。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7i04",
          "topic": "短文写作与考场策略",
          "q": "下列哪一句语言正确、搭配规范？",
          "options": [
            "We should do more sport to keep healthy.",
            "Drink too soda is bad for our teeth.",
            "Only we keep healthy, we can study well.",
            "We should play sports and get enough sleep every day."
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "D 用 play sports、get enough sleep，搭配与主谓都正确；A 中 sport 在这里应当用复数形式 sports；B 中 soda 是不可数名词，应说 too much soda；C 是 Only if 引导的倒装结构，完整说法是 Only if we keep healthy can we ...，原句语序和连接词都不对。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7i05",
          "topic": "短文写作与考场策略",
          "q": "理由段要举出具体例子，最自然的衔接是？",
          "options": [
            "In conclusion",
            "For instance",
            "Yours sincerely",
            "However much"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "For instance 引出具体例证；In conclusion 用于结尾，Yours sincerely 是落款敬语，However much 是让步结构，不用于引出例子。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7i06",
          "topic": "短文写作与考场策略",
          "q": "建议信中礼貌地提出请求，下列哪句最得体？",
          "options": [
            "Give me a reply now.",
            "I hate your plan.",
            "I would appreciate it if you could consider my suggestion.",
            "What's more, it rains."
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "I would appreciate it if you could ... 是礼貌请求句型；A 催促生硬，B 情绪对立，D 与建议内容无关，都不符合书信语体。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7i07",
          "topic": "短文写作与考场策略",
          "q": "一则班级活动通知（notice）开头首先应写清的是？",
          "options": [
            "通知对象与活动事由",
            "私人署名",
            "餐厅菜单",
            "一段笑话"
          ],
          "answer": 0,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "通知开头先交代活动是什么、面向谁，再补时间地点；署名放末尾，菜单和笑话不属于通知正文内容。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7i08",
          "topic": "短文写作与考场策略",
          "q": "Part I 词汇与语法部分建议用时约为？",
          "options": [
            "13 分钟",
            "20 分钟",
            "33 分钟",
            "18 分钟"
          ],
          "answer": 3,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "按时间方案，Part I 约 18 分钟；13 分钟偏紧，33 分钟是阅读 Part II 的时长，20 分钟写作是 Part VI 的时长。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7i09",
          "topic": "短文写作与考场策略",
          "q": "Part II 阅读理解共 4 篇、建议 33 分钟，最合理的安排是？",
          "options": [
            "每题平均约 8 分钟",
            "全部留到最后",
            "4 篇各约 8 分钟",
            "先写完作文再读阅读"
          ],
          "answer": 2,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "33 分钟分给 4 篇，每篇约 8 分钟，逐篇推进；按题平均计时意义不大，留到最后或先写作文都会挤占阅读时间。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7i10",
          "topic": "短文写作与考场策略",
          "q": "开始写作文时只剩 12 分钟，最合理的做法是？",
          "options": [
            "放弃写作交白卷",
            "先搭三段框架写主题句和要点，再补例证",
            "只写一句标题",
            "死抠一个词的拼写"
          ],
          "answer": 1,
          "source": "本节点知识卡·过渡题（自编，非官方真题）",
          "explain": "时间紧时先保结构：三段主题句和要点先落地，再补例子；白卷得不了分，只写标题、死抠拼写都会丢掉主体段落的分数。",
          "syllabusId": "en-25"
        }
      ],
      "challenge": [
        {
          "id": "en7c01",
          "topic": "短文写作与考场策略",
          "q": "题目为 “How to Spend Our Free Time”，下列哪组提纲最符合三段式要求？",
          "options": [
            "引言：点明话题 / 主体：只列三条理由，每条不加例证 / 结尾：简单收尾",
            "引言：点明合理利用空闲时间很重要 / 主体：两条理由加例证（阅读、运动）/ 结尾：重申建议、呼吁合理安排",
            "引言：不点题，直接进入第一条理由 / 主体：两个理由合成一段 / 结尾：不写观点",
            "引言：提出建议 / 主体：说明为什么重要 / 结尾：没有重申观点，只写一句问候"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "B 完整覆盖引言点题、主体理由+例证、结尾重申建议；A 有理由但缺例证，C 开头不点题、理由混段且结尾落空，D 有建议但结尾未重申观点，都不构成完整的三段式提纲。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7c02",
          "topic": "短文写作与考场策略",
          "q": "对照三段式要求，这段学生习作最主要的问题是？",
          "options": [
            "缺少明确主题句与支撑例证，只有零散短句",
            "结构完整，只需检查拼写",
            "缺少书信称呼与落款",
            "缺少考试时间分配说明"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "passage": "Reading is good. I read books every day. Some books are interesting.",
          "passageLabel": "Sample 1",
          "explain": "三句只是零散陈述，没有围绕一个主题句展开理由或例子，属于主体段内容不足；题目是议论短文，不需要书信格式，时间分配也不写进作文里。",
          "syllabusId": "en-19"
        },
        {
          "id": "en7c03",
          "topic": "短文写作与考场策略",
          "q": "下列哪一句最好地修正了原句 “We should sport every day and keep enough sleep.” 的搭配问题？",
          "options": [
            "We should sport every day and keep enough sleep.",
            "We should sports every day and sleep enough.",
            "We should do sports every day and get enough sleep.",
            "We should play sport and enough sleep."
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "passage": "We should sport every day and keep enough sleep.",
          "passageLabel": "Sample 2",
          "explain": "do sports / play sports 是正确搭配，get enough sleep 表示睡足；A 沿用错误搭配 sport 和 keep sleep；B 把 sports 当动词；D 后半句缺动词，结构不完整。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7c04",
          "topic": "短文写作与考场策略",
          "q": "题目 “Is it good to take online courses?”，下列哪组要点最完整（观点+理由+例证+让步）？",
          "options": [
            "只写 online courses 很便宜",
            "先抱怨网络卡顿，再讲天气",
            "观点反对一切线上课程，无论原因",
            "观点：线上课程方便；理由：节省时间；例证：课程可以回放；让步：但需要自律"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "完整议论要点需要观点、理由、例证和让步缺一不可；只谈价格、抱怨天气、无理由地一概反对，都不构成完整论证。",
          "syllabusId": "en-20"
        },
        {
          "id": "en7c05",
          "topic": "短文写作与考场策略",
          "q": "给学校图书馆写一封建议信，下列段落安排最合理的是？",
          "options": [
            "先提两条建议，写完正文后才补称呼，且没有落款",
            "称呼→说明写信目的并提两条具体建议（延长开放时间、增加新书）→礼貌感谢与期待回复→落款",
            "通篇用命令句提要求，既不写称呼也不落款",
            "先写落款和署名，再补问候称呼，正文放在最后"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "规范书信顺序为称呼—目的与建议—礼貌收尾—落款；A 先写建议后补称呼且缺落款，C 只提要求、缺称呼和落款，D 把署名放到问候之前，格式顺序颠倒，都不符合书信规范。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7c06",
          "topic": "短文写作与考场策略",
          "q": "这则通知草稿中，下列哪一处必须修改？",
          "options": [
            "“Notice” 标题应删去",
            "落款应放在最前面",
            "“a English” 冠词错误，应为 “an English”",
            "“All students” 应改为 “No students”"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "passage": "Notice\nWe are going to hold a English speech contest on Friday afternoon. All students are welcome.\nThe Student Union",
          "passageLabel": "Sample 3",
          "explain": "English 以元音音素开头，冠词用 an；Notice 标题应保留，落款放在末尾，All students 符合通知面向全体的原意，其余说法都不成立。",
          "syllabusId": "en-21"
        },
        {
          "id": "en7c07",
          "topic": "短文写作与考场策略",
          "q": "下列哪套整卷时间方案最合理（合计 120 分钟）？",
          "options": [
            "Part I 18′、Part II 33′、Part III 13′、Part IV 14′、Part V 20′、Part VI 20′、复查 2′",
            "前面每一部分都超时，最后靠压缩复查时间补回来",
            "写作先写 50′，阅读最后留 5′",
            "所有题目平均分配，每题 17′"
          ],
          "answer": 0,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "A 各部分加总 120 分钟并留出 2 分钟复查；前面部分层层超时、挤掉复查时间，会让拼写和要点来不及检查；写作先写 50 分钟或按题平均分配，都会让阅读和翻译来不及做。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7c08",
          "topic": "短文写作与考场策略",
          "q": "Part II 阅读已用 40 分钟、超出计划 7 分钟，最合理的调整是？",
          "options": [
            "立即放弃阅读去写作文，后续不再看",
            "回到前一篇逐句重读",
            "等待监考老师提醒",
            "压缩后面阅读篇目的做题节奏，不再逐句纠结，把超出时间从可控部分补回，保证写作和复查有余量"
          ],
          "answer": 3,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "超时后应控制后续节奏、逐篇取舍，保住写作和复查时间；放弃阅读、回头逐句重读会继续扩大超时，被动等待提醒不解决问题。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7c09",
          "topic": "短文写作与考场策略",
          "q": "写作只剩 15 分钟、只写了 50 词，最合理的处理是？",
          "options": [
            "继续只逐句雕琢已写部分",
            "按三段框架补完主体第二条理由和结尾句，先保证结构完整与词数，留 2 分钟检查",
            "放弃后半段留白",
            "把已写句子反复抄写凑词"
          ],
          "answer": 1,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "优先保证三段完整、要点齐全、词数达标，再打磨句子；只雕琢已写部分会导致后半篇缺失，留白不得分，反复抄写凑词不增加有效内容。",
          "syllabusId": "en-25"
        },
        {
          "id": "en7c10",
          "topic": "短文写作与考场策略",
          "q": "一篇 120 词左右的议论文，下列篇幅与段落分配最合理的是？",
          "options": [
            "引言与结尾各写 50 词，主体只有 1 句",
            "主体分 3 段，但每段只列 1 个理由、没有例证",
            "引言 1 句、主体 2 段共 4—5 句各带例证、结尾 1 句，合计约 120 词",
            "引言写 5—6 句铺背景，主体只列两个短语，结尾空缺"
          ],
          "answer": 2,
          "source": "本节点知识卡·综合应用题（自编，非官方真题）",
          "explain": "C 头小身大尾短，主体承担展开、首尾点题收束；首尾过重、主体一句带过，或主体分段却只有理由没有例证，都不符合三段式要求。",
          "syllabusId": "en-19"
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
