import type { Question } from './types';
import type { EnglishPaper } from './english';
import type { SubjectiveItem } from './english-subjective';

const SOURCE = '学位英语全真模拟卷（四）· 自编平行模拟卷（非官方真题）';

export const ENGLISH_PAPER_4: EnglishPaper = {
  id: 'english-mock-4',
  title: '学位英语全真模拟卷（四）',
  subtitle: '按学位办确认题型结构 · 每周六 14:00 定时平行模拟卷 · 非官方真题',
  notice: '整卷满分 100 分、标准考试时间 120 分钟：Part I—III 为 50 道客观题（40 分，建议 64 分钟），Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 7 道主观题（60 分，建议 56 分钟）在整卷限时模考中在线作答，交卷后由 AI 老师批改，得分与点评在「限时模考」页回显。',
  minutes: 120,
  pass: 30,
  parts: [
    {
      id: 'part1',
      no: 'Part I',
      name: '选择题（词汇与语法）',
      brief: '20 题 × 0.5 分 = 10 分 · 建议 18 分钟',
      minutes: 18,
      questionIds: [
        'en4-01', 'en4-02', 'en4-03', 'en4-04', 'en4-05', 'en4-06', 'en4-07', 'en4-08', 'en4-09', 'en4-10',
        'en4-11', 'en4-12', 'en4-13', 'en4-14', 'en4-15', 'en4-16', 'en4-17', 'en4-18', 'en4-19', 'en4-20',
      ],
    },
    {
      id: 'part2',
      no: 'Part II',
      name: '阅读理解',
      brief: '4 篇 × 5 题 = 20 题 × 1 分 = 20 分 · 建议 33 分钟',
      minutes: 33,
      questionIds: [
        'en4-21', 'en4-22', 'en4-23', 'en4-24', 'en4-25', 'en4-26', 'en4-27', 'en4-28', 'en4-29', 'en4-30',
        'en4-31', 'en4-32', 'en4-33', 'en4-34', 'en4-35', 'en4-36', 'en4-37', 'en4-38', 'en4-39', 'en4-40',
      ],
    },
    {
      id: 'part3',
      no: 'Part III',
      name: '完形填空',
      brief: '10 题 × 1 分 = 10 分 · 建议 13 分钟',
      minutes: 13,
      questionIds: [
        'en4-41', 'en4-42', 'en4-43', 'en4-44', 'en4-45', 'en4-46', 'en4-47', 'en4-48', 'en4-49', 'en4-50',
      ],
    },
  ],
  offline: [
    {
      name: 'Part IV 汉译英',
      score: '4 题 × 5 分 = 20 分',
      desc: '4 句中文译成英文，网站内在线作答，提交后由 AI 老师按给分点批改，建议 14 分钟。',
    },
    {
      name: 'Part V 英译汉',
      score: '2 题 × 10 分 = 20 分',
      desc: '2 段英文译成中文，网站内在线作答，提交后由 AI 老师按给分点批改，建议 20 分钟。',
    },
    {
      name: 'Part VI 短文写作',
      score: '1 题 × 20 分',
      desc: '按 3 个要点写 120 词左右，网站内在线作答，提交后由 AI 老师按内容、结构、语言批改，建议 20 分钟。',
    },
  ],
  questionIds: [
    'en4-01', 'en4-02', 'en4-03', 'en4-04', 'en4-05', 'en4-06', 'en4-07', 'en4-08', 'en4-09', 'en4-10',
    'en4-11', 'en4-12', 'en4-13', 'en4-14', 'en4-15', 'en4-16', 'en4-17', 'en4-18', 'en4-19', 'en4-20',
    'en4-21', 'en4-22', 'en4-23', 'en4-24', 'en4-25', 'en4-26', 'en4-27', 'en4-28', 'en4-29', 'en4-30',
    'en4-31', 'en4-32', 'en4-33', 'en4-34', 'en4-35', 'en4-36', 'en4-37', 'en4-38', 'en4-39', 'en4-40',
    'en4-41', 'en4-42', 'en4-43', 'en4-44', 'en4-45', 'en4-46', 'en4-47', 'en4-48', 'en4-49', 'en4-50',
  ],
};

function q(
  id: string,
  topic: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
  passage?: string,
  passageLabel?: string,
): Question {
  return {
    id,
    topic,
    q: prompt,
    options,
    answer,
    source: SOURCE,
    explain,
    ...(passage ? { passage, passageLabel } : {}),
  };
}

const PASSAGE_1 =
  'Many people believe that exercise has to be long and hard to bring real benefits. But a growing number of trainers and doctors now point to a much smaller habit: stretching for ten minutes after waking up. This simple routine, which requires no special equipment, can quietly prepare the body for the whole day.\n\n' +
  'Morning stretching is gentle on the joints and easy to repeat every day. It gently wakes the muscles that have rested through the night, improves blood flow, and loosens the shoulders and back that often feel stiff after a long period of sitting. People who keep this habit for a month usually report that they stand straighter and feel less tired at noon.\n\n' +
  'The best time to stretch is before breakfast, while the mind is still calm. A slow neck turn, a few deep breaths, and a gentle reach toward the toes are enough to start. Beginners should not push their bodies to the limit, since sudden force may cause injury.\n\n' +
  'Experts also suggest pairing stretching with a short walk outdoors. The combination does not take much time, but it sets a steady tone for the hours ahead. For busy students and office workers, this may be the most realistic exercise habit they can keep.';

const PASSAGE_2 =
  'Many children join team sports such as basketball, volleyball, and relay running. Parents often focus on wins and scores, but coaches say the most valuable lesson learned on the field is cooperation, not individual skill. A team whose members trust one another can beat a group of talented players who refuse to share the ball.\n\n' +
  'Cooperation shows in small daily choices. Before a match, players set a common plan rather than trying to shine alone. During the game, they pass to the teammate in a better position, call out warnings when the defense is open, and encourage one another after a missed shot. These habits, built over weeks of practice, hold the team together when pressure rises.\n\n' +
  'Children who learn cooperation on the field often carry it into the classroom and the workplace. They understand that a shared goal demands patience, listening, and sometimes giving up one\u2019s own preferred way for the good of the group. Coaches describe such players as reliable members of any team.\n\n' +
  'Of course, teamwork does not remove competition. It simply teaches players to compete side by side rather than against their own friends. In this sense, a sports field can be a classroom where young people practice the skills they will need in later life.';

const PASSAGE_3 =
  'After a long day of classes, many students sit down with a phone or a laptop and stay up scrolling until late. They may believe that screen time is a harmless way to relax, yet sleep experts warn that this habit can quietly disturb the rest of the whole body.\n\n' +
  'The blue light given off by screens slows the production of the sleep hormone (荷尔蒙), which helps the body know when night has come. When students read or watch videos in bed, their brains remain active long after the lights go out. The next morning, they wake up tired, and their attention drops during lectures.\n\n' +
  'Screen fatigue goes beyond sleep. Long hours of fixed focus dry the eyes, tighten the neck, and reduce the blood flow that keeps the mind sharp. Doctors suggest a simple twenty-minute break for every two hours in front of a screen: look out the window, walk around, and let the eyes rest on something distant.\n\n' +
  'Improving sleep does not require expensive tools. Keeping screens away from the bedroom, dimming the lights an hour before bed, and writing down unfinished tasks on paper all help the mind settle. Students who make these changes usually fall asleep faster and feel more ready to learn the next day.';

const PASSAGE_4 =
  'When students fail a test or struggle with a difficult task, the words they say to themselves matter more than most realize. Some people keep telling themselves they are hopeless, and such inner voices slowly lower their confidence. Others choose a calmer way to talk to themselves, which researchers call positive self-talk.\n\n' +
  'Positive self-talk does not mean pretending that every problem is easy. It means looking at a setback without blame and saying what can be done next. For example, after a poor score, a student may think, \u2018I did not master this unit yet, but I can review the weak points one by one.\u2019 This sentence separates the mistake from the whole person, leaving room for improvement.\n\n' +
  'Studies show that people who use gentle self-talk recover faster from stress and perform more steadily in difficult tasks. They do not label themselves as losers, so they rarely give up at the first failure, and instead treat difficulties as challenges that practice can solve.\n\n' +
  'Changing an old inner habit takes time, and at first students may write encouraging sentences on a card or repeat them aloud before practice. Over weeks, these words become a natural part of their thinking. This quiet self-kindness may be one of the most useful skills for study and daily life.';

const CLOZE =
  'During last winter\u2019s exam period, I often felt tense and could not fall asleep at night. My roommate, who had the same heavy workload, suggested that we ____41____ a swimming class twice a week. I hesitated at first, ____42____ I had never swum before and feared looking foolish in front of others.\n\n' +
  'Our coach was patient, and he ____43____ us from the basics step by step. At the beginning, I ____44____ short of breath after only one length of the pool. But after several weeks, my movements became smoother and I could breathe ____45____. Most surprisingly, I stopped lying awake at night, and my mind felt clear in class.\n\n' +
  'The swimming hour became a ____46____ I looked forward to. It gave me a real ____47____ from the piles of review notes, and the cold water actually helped me relax. Whenever I finished the workout, my worries seemed ____48____ than they had been in the locker room.\n\n' +
  'Exercise alone cannot remove all study pressure, ____49____ it teaches the body to stay calm under stress. If you are also under a tight schedule, my advice is to find a sport you enjoy and keep it regular. You will be pleasantly ____50____ by the change it brings to your mood.';

const QUESTIONS: Question[] = [
  // Part I · 词汇与搭配（10）
  q('en4-01', '词汇与搭配', 'The coach ______ every player\u2019s effort after the final match, even though the team did not win.', ['praised', 'blamed', 'doubted', 'punished'], 0, '后半句“虽然队伍没有赢”说明教练肯定了每位队员的努力，praised 表扬；blamed 责备、doubted 怀疑、punished 惩罚均与让步语境相反。'),
  q('en4-02', '词汇与搭配', 'The old wooden bridge was not strong enough to ______ the heavy truck.', ['supply', 'suppose', 'support', 'suggest'], 2, 'support 在此表示“承受、支撑”桥身的重量；supply 供应、suppose 假定、suggest 建议，均不能与桥和卡车搭配。'),
  q('en4-03', '词汇与搭配', 'Students are advised to ______ notes during lectures so that they can review them later.', ['put off', 'set down', 'take off', 'turn down'], 1, 'set down notes 表示“记下、写下笔记”；put off 推迟、take off 起飞/脱下、turn down 拒绝，均不符合课后复习的语境。'),
  q('en4-04', '词汇与搭配', 'Her interest in painting began to ______ when she was at middle school.', ['appear', 'raise', 'lift', 'grow'], 3, 'grow 表示“逐渐增长、变强”，兴趣开始加深；appear 出现、raise 举起/提高、lift 抬起，均不能与 interest 自然搭配。'),
  q('en4-05', '词汇与搭配', 'The travelers were ______ by the warm welcome they received in the small village.', ['moved', 'shocked', 'worried', 'embarrassed'], 0, 'moved 表示“被感动”，与温暖欢迎的语境一致；shocked 震惊、worried 担心、embarrassed 尴尬，感情色彩不符。'),
  q('en4-06', '词汇与搭配', 'Keeping a diary helps students record their daily ______ and inner thoughts.', ['experiments', 'expectations', 'experiences', 'expressions'], 2, 'daily experiences 日常经历，与内心想法并列；experiments 实验、expectations 期待、expressions 表达，均不能与日记记录的内容搭配。'),
  q('en4-07', '词汇与搭配', 'The instructions are written in ______ language so that every beginner can follow them.', ['formal', 'plain', 'complex', 'obvious'], 1, 'plain language 平实易懂的语言，方便初学者理解；formal 正式的、complex 复杂的与句意相反，obvious 明显的不修饰语言风格。'),
  q('en4-08', '词汇与搭配', 'He talks with local residents ______, but he still needs to enlarge his vocabulary.', ['loudly', 'hardly', 'seldom', 'frequently'], 3, 'frequently 频繁地、经常地，与“仍需扩大词汇量”构成让步；loudly 大声地、hardly 几乎不、seldom 很少，频率或色彩不符。'),
  q('en4-09', '词汇与搭配', 'The two friends have ______ with each other for more than ten years.', ['kept in touch', 'kept away', 'kept up', 'kept on'], 0, 'keep in touch with sb 与某人保持联系，固定搭配；keep away 避开、keep up 保持/跟上、keep on 继续，均不与 with sb 构成该含义。'),
  q('en4-10', '词汇与搭配', 'The speech on environmental protection ______ a strong response from the audience.', ['made', 'offered', 'drew', 'asked'], 2, 'draw a response 引起反响，固定搭配；made 制造、offered 提供、asked 询问，均不能与 response 搭配表示“引发”。'),
  // Part I · 语法（10）
  q('en4-11', '语法', 'The road ______ right now, so we have to take another route.', ['repairs', 'is being repaired', 'has repaired', 'is repairing'], 1, 'right now 提示现在进行时，road 与 repair 是被动关系，用现在进行时被动 is being repaired；其余三项均为主动语态或时态不符。'),
  q('en4-12', '语法', 'I wonder ______ this weekend, so I can book the tickets in advance.', ['where does the museum open', 'where did the museum open', 'where the museum opened', 'where the museum opens'], 3, '宾语从句必须用陈述语序，排除疑问倒装的前两项；wonder 为现在时，从句按一般现在时选 opens，opened 时态呼应不当。'),
  q('en4-13', '语法', 'I wish I ______ more time to prepare for the speech contest.', ['had', 'have', 'am having', 'will have'], 0, 'wish 后接宾语从句表示与现在事实相反的愿望，从句谓语用过去式 had；have、am having、will have 均不构成虚拟语气。'),
  q('en4-14', '语法', 'If she ______ free this weekend, she would join the picnic with us.', ['is', 'will be', 'were', 'has been'], 2, '主句 would join 为与现在相反的虚拟结果，if 从句用过去式 were；is、will be、has been 均为陈述语气，不与主句虚拟形式呼应。'),
  q('en4-15', '语法', 'The report said that the conference ______ the next morning.', ['starts', 'would start', 'has started', 'will start'], 1, '主句 said 为过去时，从句“第二天上午开会”是从过去看的将来，用过去将来时 would start；starts、has started、will start 时态呼应错误。'),
  q('en4-16', '语法', 'Neither of the two answers ______ correct.', ['are', 'were', 'be', 'is'], 3, 'neither of + 复数名词作主语时，谓语动词遵循单数原则，用 is；are、were 为复数，be 为原形，均不符合主谓一致规则。'),
  q('en4-17', '语法', '______ the instructions twice, he still pressed the wrong button.', ['Having read', 'Read', 'To read', 'Reads'], 0, 'he 与 read 是主动关系，且“读过两遍”发生在按错按钮之前，用现在分词完成式 Having read 作状语；Read 被动、To read 目的、Reads 谓语形式均不对。'),
  q('en4-18', '语法', 'The girl ______ father is a doctor is my deskmate.', ['who', 'which', 'whose', 'whom'], 2, '先行词 the girl 与 father 之间是所属关系，定语从句用关系代词 whose；who/whom 指人作主宾格，which 指物，均不表示所属。'),
  q('en4-19', '语法', 'My cousin is ______ honest boy who always helps others.', ['a', 'an', 'the', '/'], 1, 'honest 以元音音素开头，表泛指“一个”用不定冠词 an；a 用于辅音音素前，the 表特指，零冠词不用于单数可数名词前。'),
  q('en4-20', '语法', 'The team has made great progress ______ the guidance of their coach.', ['below', 'on', 'with', 'under'], 3, 'under the guidance of sb 在某人的指导下，固定介词搭配；below 在……正下方、on 在……上、with 用……，均不与 guidance 搭配。'),

  // Part II · Passage 1（主旨 1 + 细节 3 + 词义 1）
  q('en4-21', '阅读理解·主旨题', 'What does the passage mainly talk about?', ['Stretching for ten minutes each morning as a simple beneficial habit', 'The best gym equipment for busy students', 'Why students often feel sleepy at noon', 'The history of sports medicine research'], 0, '全文围绕“晨起十分钟拉伸”这一简单习惯及其好处展开，选 A；B 器材、C 午睡、D 运动医学史均未成为论述主线。', PASSAGE_1, 'Passage 1'),
  q('en4-22', '阅读理解·细节题', 'What does the text say about morning stretching?', ['It requires special equipment and a large space.', 'It needs no equipment and gently wakes the muscles for the day.', 'It should be done for at least one hour every morning.', 'It mainly helps students build strong muscles.'], 1, '第一段说该习惯无需特殊器材，第二段说它轻柔唤醒肌肉；A 与原文相反，C 时长、D 增肌均未提及。', PASSAGE_1, 'Passage 1'),
  q('en4-23', '阅读理解·细节题', 'What is suggested as the best time to do the stretching?', ['Right after lunch, when the stomach is full.', 'Late in the evening, before going to bed.', 'Before breakfast, while the mind is still calm.', 'Only on weekends, when there is plenty of time.'], 2, '第三段明确建议在早餐前、心绪平静时拉伸，选 C；A 饭后、B 晚间、D 仅周末均与原文不符。', PASSAGE_1, 'Passage 1'),
  q('en4-24', '阅读理解·细节题', 'What should beginners avoid according to the passage?', ['Taking slow breaths during the exercise.', 'Turning the neck gently in each direction.', 'Reaching slowly toward the toes.', 'Pushing their bodies to the limit with sudden force.'], 3, '第三段提醒初学者不要把身体逼到极限，突然用力可能受伤，选 D；A、B、C 均为文中建议的轻柔动作。', PASSAGE_1, 'Passage 1'),
  q('en4-25', '阅读理解·词义猜测', 'The word "stiff" in paragraph 2 probably means ______.', ['rigid and not easy to move', 'relaxed and comfortable', 'wet and cold', 'soft and smooth'], 0, 'stiff 描述久坐后肩背僵硬、不易活动，与 rigid and not easy to move 同义；B 放松、C 湿冷、D 柔软顺滑均不符合上下文线索。', PASSAGE_1, 'Passage 1'),

  // Part II · Passage 2（主旨 1 + 细节 2 + 推断 1 + 词义 1）
  q('en4-26', '阅读理解·主旨题', 'What is the main subject discussed in the passage?', ['Winning scores as the main goal of children\u2019s sports', 'Cooperation as the most valuable lesson learned in team sports', 'Why talented players refuse to share the ball', 'The rules of popular team sports around the world'], 1, '首段点题：团队运动中学到的最宝贵一课是合作而非个人技术，选 B；A 分数目标、C 不传球、D 比赛规则均非主线。', PASSAGE_2, 'Passage 2'),
  q('en4-27', '阅读理解·细节题', 'What do coaches say matters most in team sports?', ['The number of goals a player scores in a match', 'The speed at which players run across the field', 'Working together and trusting one another', 'Winning every friendly match the team plays'], 2, '首段教练观点强调合作与相互信任，选 C；A 进球数、B 奔跑速度、D 每场友谊赛获胜均不是文中看重的东西。', PASSAGE_2, 'Passage 2'),
  q('en4-28', '阅读理解·细节题', 'What does cooperation look like during a match?', ['Trying to shoot every ball on one\u2019s own', 'Keeping silent when a teammate makes a mistake', 'Leaving the field when the team falls behind', 'Passing to a better-positioned teammate and calling out warnings'], 3, '第二段说合作表现为把球传给位置更好的队友、提醒队友防守、失误后相互鼓励，选 D；A 单打独斗、B 沉默、C 离场均相反。', PASSAGE_2, 'Passage 2'),
  q('en4-29', '阅读理解·推断题', 'What can we infer about talented players who refuse to share the ball?', ['They may still lose to a group of cooperative players.', 'They are always welcomed by their teammates.', 'They certainly become the best players on the team.', 'They need no practice to win an important match.'], 0, '首段说彼此信任的团队可以战胜拒绝传球的天才球员，可推知这类球员仍可能输给配合默契的队伍；B、C、D 含 always/certainly/no practice 等绝对化说法且无依据。', PASSAGE_2, 'Passage 2'),
  q('en4-30', '阅读理解·词义猜测', 'The word "reliable" in paragraph 3 probably means ______.', ['talented but careless', 'dependable and worth trusting', 'independent and proud', 'quick but impatient'], 1, 'reliable 指可靠、值得信赖，与 dependable and worth trusting 同义；A 粗心、C 独立骄傲、D 不耐烦均无上下文线索支持。', PASSAGE_2, 'Passage 2'),

  // Part II · Passage 3（主旨 1 + 细节 3 + 观点态度 1）
  q('en4-31', '阅读理解·主旨题', 'Which of the following best expresses the main idea of the passage?', ['The advantages of using a laptop for evening study', 'How students can choose a suitable smart phone', 'How late screen use disturbs sleep and causes fatigue, and how to ease it', 'The medical treatment of serious eye diseases'], 2, '文章先讲熬夜看屏幕如何扰乱睡眠、造成视疲劳，再给出改善建议，选 C；A 晚自习、B 选手机、D 眼病治疗均未展开。', PASSAGE_3, 'Passage 3'),
  q('en4-32', '阅读理解·细节题', 'How does the blue light from screens affect students?', ['It helps the body fall asleep more quickly at night.', 'It strengthens the production of the sleep hormone.', 'It makes students\u2019 eyes more relaxed after long hours.', 'It slows down the production of the sleep hormone.'], 3, '第二段说屏幕蓝光会减缓睡眠荷尔蒙的产生，选 D；A 助眠、B 增强荷尔蒙、C 放松眼睛均与原文相反。', PASSAGE_3, 'Passage 3'),
  q('en4-33', '阅读理解·细节题', 'What do doctors suggest about screen breaks?', ['A twenty-minute break for every two hours in front of a screen.', 'No break at all until all homework is finished.', 'A five-minute break once a month after long screen time.', 'Resting the eyes on close-up objects such as books.'], 0, '第三段建议每看屏幕两小时休息二十分钟，远眺近处以外的景物，选 A；B 不休息、C 每月一次、D 看近物均与原文不符。', PASSAGE_3, 'Passage 3'),
  q('en4-34', '阅读理解·细节题', 'Which of the following helps the mind settle before bed?', ['Reading long messages on the phone in bed.', 'Keeping screens away from the bedroom and dimming the lights.', 'Keeping all the lights on until one feels sleepy.', 'Thinking over unfinished tasks again and again.'], 1, '末段建议把屏幕移出卧室、睡前一小时调暗灯光、把未完成事项写在纸上，选 B；A 床上看手机、C 亮灯、D 反复想心事均相反。', PASSAGE_3, 'Passage 3'),
  q('en4-35', '阅读理解·观点态度', 'What is the author\u2019s attitude toward late-night screen use?', ['Supportive.', 'Unconcerned.', 'Critical.', 'Doubtful but approving.'], 2, '作者用“harmless way to relax”反讽，并指出其扰乱休息、造成疲劳的危害，立场明确带有批评，选 C；A 支持、B 漠视、D 有保留地赞同均不符。', PASSAGE_3, 'Passage 3'),

  // Part II · Passage 4（细节 3 + 推断 2）
  q('en4-36', '阅读理解·细节题', 'What is positive self-talk according to the text?', ['Telling oneself that every problem is simple and easy.', 'Keeping silent after failing an important test.', 'Repeating that one is the best in every subject.', 'Talking to oneself calmly after a setback without self-blame.'], 3, '第二段说明积极自我对话不是假装问题简单，而是受挫后不责备自己、冷静考虑下一步，选 D；A 假装容易、B 沉默、C 自夸均不符。', PASSAGE_4, 'Passage 4'),
  q('en4-37', '阅读理解·细节题', 'What does the example sentence "I did not master this unit yet" show?', ['It separates the mistake from the whole person and leaves room to improve.', 'It proves that the student has failed the whole course.', 'It means the unit can never be understood.', 'It encourages the student to blame the textbook.'], 0, '第二段说该句式把错误与整个人分开，留出改进空间，选 A；B 整门课失败、C 永远学不会、D 归咎课本均与原文相反。', PASSAGE_4, 'Passage 4'),
  q('en4-38', '阅读理解·细节题', 'What do studies show about people who use gentle self-talk?', ['They give up as soon as they meet a failure.', 'They recover faster from stress and perform more steadily.', 'They never feel anxious in any difficult task.', 'They depend entirely on praise from others.'], 1, '第三段研究表明温和自我对话的人从压力中恢复更快、在困难任务中表现更稳，选 B；A 轻易放弃、C 从不焦虑、D 全靠表扬均无依据。', PASSAGE_4, 'Passage 4'),
  q('en4-39', '阅读理解·推断题', 'What can we infer about students who keep calling themselves hopeless?', ['Their inner voice has no influence on their study.', 'They will certainly improve without any effort.', 'Their confidence may be lowered little by little over time.', 'They are born to be more talented than others.'], 2, '首段说反复告诉自己“没希望”会慢慢压低自信，可推知这类学生信心会逐渐下降；A 无影响、B 不努力也进步、D 天生更有天赋均无依据。', PASSAGE_4, 'Passage 4'),
  q('en4-40', '阅读理解·推断题', 'What does the author suggest about changing an old inner habit?', ['It can be finished in a single day of practice.', 'It depends on a special card bought from a shop.', 'It requires no effort and happens naturally.', 'It takes repeated practice until the encouraging words feel natural.'], 3, '末段说改变旧习惯需要时间，先写卡片、大声重复，数周后才成为自然想法，选 D；A 一天完成、B 购买特殊卡片、C 不费力均为干扰项。', PASSAGE_4, 'Passage 4'),

  // Part III · 完形填空
  q('en4-41', '完形填空', 'Choose the best word for blank 41.', ['entered', 'signed up for', 'looked for', 'kept up with'], 1, 'sign up for a class 报名参加课程，固定搭配；entered 进入、looked for 寻找、kept up with 跟上，均不与 swimming class 构成该语境。', CLOZE, 'Cloze · 完形填空'),
  q('en4-42', '完形填空', 'Choose the best word for blank 42.', ['although', 'unless', 'until', 'because'], 3, '后半句“从没游过泳、怕出丑”是作者犹豫的原因，用 because 引导原因状语；although 让步、unless 条件、until 时间，逻辑关系不符。', CLOZE, 'Cloze · 完形填空'),
  q('en4-43', '完形填空', 'Choose the best word for blank 43.', ['taught', 'promised', 'reminded', 'praised'], 0, '教练耐心，从基础一步步“教”我们，taught 符合语境；promised 承诺、reminded 提醒、praised 表扬，均与 basics step by step 不搭配。', CLOZE, 'Cloze · 完形填空'),
  q('en4-44', '完形填空', 'Choose the best word for blank 44.', ['kept', 'turned', 'got', 'fell'], 2, 'get short of breath 呼吸急促，固定搭配；kept 保持、turned 变得、fell 摔倒/落下，均不与 short of breath 搭配。', CLOZE, 'Cloze · 完形填空'),
  q('en4-45', '完形填空', 'Choose the best word for blank 45.', ['nervously', 'smoothly', 'hurriedly', 'angrily'], 1, '动作变顺畅后，呼吸也平稳流畅，smoothly 与 smoother 呼应；nervously 紧张、hurriedly 匆忙、angrily 生气，感情色彩不符。', CLOZE, 'Cloze · 完形填空'),
  q('en4-46', '完形填空', 'Choose the best word for blank 46.', ['duty', 'promise', 'meeting', 'routine'], 3, '游泳时间成为作者期待的固定日常 routine，与前文 twice a week 复现；duty 义务、promise 承诺、meeting 会面，均不符。', CLOZE, 'Cloze · 完形填空'),
  q('en4-47', '完形填空', 'Choose the best word for blank 47.', ['break', 'chance', 'excuse', 'rest'], 0, 'a break from the piles of review notes 从成堆复习笔记中抽身休息，固定搭配；chance 机会、excuse 借口、rest 歇息，均不与 from notes 搭配。', CLOZE, 'Cloze · 完形填空'),
  q('en4-48', '完形填空', 'Choose the best word for blank 48.', ['louder', 'stronger', 'lighter', 'heavier'], 2, '锻炼后担忧变得更轻，lighter 与 relax 的情绪色彩一致；louder 更响、stronger 更强、heavier 更重，均与语境相反。', CLOZE, 'Cloze · 完形填空'),
  q('en4-49', '完形填空', 'Choose the best word for blank 49.', ['and', 'but', 'so', 'or'], 1, '“运动不能消除全部压力”与“它教会身体在压力下保持冷静”之间是转折关系，用 but；and 并列、so 因果、or 选择，逻辑不符。', CLOZE, 'Cloze · 完形填空'),
  q('en4-50', '完形填空', 'Choose the best word for blank 50.', ['worried', 'annoyed', 'bored', 'surprised'], 3, 'be surprised by 对……感到惊喜，与 pleasantly 搭配；worried 担心、annoyed 恼怒、bored 厌烦，均与正面结果不符。', CLOZE, 'Cloze · 完形填空'),
];

export const ENGLISH_QUESTIONS_4: Question[] = QUESTIONS;

export const ENGLISH_SUBJECTIVE_4: SubjectiveItem[] = [
  {
    id: 'en4-51',
    partId: 'part4',
    no: 51,
    prompt: '预计这座城市明年将建成一座新的体育中心。',
    maxScore: 5,
    points: ['It is expected that / It is believed that', 'a new sports center', 'will be built / will be set up', 'in the city', 'next year'],
    reference: [
      'It is expected that a new sports center will be built in the city next year.',
      '可接受：It is believed that the city will set up a new sports center next year.',
    ],
    tip: '用 It is expected/believed that 句型，从句用将来时并体现被动含义。',
  },
  {
    id: 'en4-52',
    partId: 'part4',
    no: 52,
    prompt: '我们应该积极参加班级活动，并且与同学友好相处。',
    maxScore: 5,
    points: ['should', 'take an active part in', 'class activities', 'get along well with', 'classmates'],
    reference: [
      'We should take an active part in class activities and get along well with our classmates.',
      '可接受：We should take an active part in class activities and get on well with our classmates.',
    ],
    tip: 'take an active part in 与 get along/on well with 两个词块要写完整。',
  },
  {
    id: 'en4-53',
    partId: 'part4',
    no: 53,
    prompt: '去年冬天，我们学校的旧体育馆被翻新了，还添置了新的器械。',
    maxScore: 5,
    points: ['last winter', 'the old gym', 'was renovated / was rebuilt', 'and', 'new equipment was added / new fitness equipment was installed'],
    reference: [
      'Last winter, the old gym of our school was renovated, and new equipment was added.',
      '可接受：The old gym in our school was rebuilt last winter, and new fitness equipment was installed.',
    ],
    tip: '注意过去时被动 was/were done，两个分句都要体现被动结构。',
  },
  {
    id: 'en4-54',
    partId: 'part4',
    no: 54,
    prompt: '只要我们坚持锻炼，就会逐渐感到精力更充沛。',
    maxScore: 5,
    points: ['If we', 'keep taking exercise / keep doing sports', 'we will', 'gradually', 'feel more energetic'],
    reference: [
      'If we keep taking exercise, we will gradually feel more energetic.',
      '可接受：If we keep doing sports, we will feel more energetic little by little.',
    ],
    tip: 'If 条件从句用一般现在时，主句用一般将来时。',
  },
  {
    id: 'en4-55',
    partId: 'part5',
    no: 55,
    prompt:
      'Many students overlook the value of a short break during a busy study plan. They believe that sitting at a desk for hours means working harder, while the tired mind actually learns less and remembers worse. A fifteen-minute walk, which rests the eyes and changes the body\u2019s position, often makes the next hour far more productive. When they return to the books, they find their ideas clearer and their attention easier to hold.',
    maxScore: 10,
    points: [
      'overlook the value of a short break',
      'sitting at a desk for hours',
      'while 引导的对比：疲惫的大脑学得更少、记得更差',
      'which 引导的定语从句：让眼睛休息、身体变换姿势',
      'more productive / ideas clearer',
    ],
    reference: [
      '许多学生忽视了在繁忙学习计划中间短暂休息的价值。他们认为坐在书桌前几个小时就意味着更努力，但疲惫的大脑实际上学得更少、记得更差。一次十五分钟的散步让眼睛得到休息、身体变换姿势，往往使接下来的一个小时效率高得多。当他们回到书本时，会发现思路更清晰，注意力也更容易集中。',
    ],
    tip: 'while 的对比关系和 which 定语从句要译准确。',
  },
  {
    id: 'en4-56',
    partId: 'part5',
    no: 56,
    prompt:
      'Getting along with classmates is an important part of school life, even for those who prefer to study alone. Listening to others patiently and sharing one\u2019s own ideas politely create a pleasant group atmosphere. If a disagreement appears, discussing it calmly rather than arguing loudly usually brings a fair solution. Friendships built this way can support students through difficult periods and make campus life warmer.',
    maxScore: 10,
    points: [
      'get along with classmates',
      'who 引导的定语从句：更喜欢独自学习的人',
      'listening patiently / sharing ideas politely',
      'rather than arguing loudly',
      'support through difficult periods',
    ],
    reference: [
      '与同学友好相处是校园生活的重要部分，对那些更喜欢独自学习的人来说也是如此。耐心倾听他人、礼貌地分享自己的想法，能营造愉快的集体氛围。如果出现分歧，冷静地讨论而不是大声争吵，通常会带来公平的解决办法。以这种方式建立的友谊能够陪伴学生度过困难时期，让校园生活更温暖。',
    ],
    tip: 'who 定语从句与 rather than 对比要译出来。',
  },
  {
    id: 'en4-57',
    partId: 'part6',
    no: 57,
    prompt:
      'Write an essay of about 120 words on the topic "How to Deal with Study Stress". Your essay should include:\n1. where study stress comes from;\n2. ways to relieve stress, such as exercise, rest and talking with friends;\n3. your own habits and attitude.',
    maxScore: 20,
    points: [
      '内容要点：压力来源、缓解方式、个人习惯三个要点是否都写到（约 8 分）',
      '结构与衔接：开头、主体、结尾清楚，使用连接词（约 6 分）',
      '语言准确性：语法、拼写、用词基本正确（约 4 分）',
      '词数：120 词左右，不足或超出酌情扣分（约 2 分）',
    ],
    reference: [
      'Stress is a common part of student life. Exams, difficult assignments and a tight schedule may leave us tired and anxious. If we ignore these feelings, they may slowly affect our health and performance in class.',
      'To deal with stress, we should first build regular habits. Taking exercise three times a week, such as jogging or swimming, helps release tension and keeps the mind clear. Enough sleep is equally important, because a tired brain can hardly think well. Besides, sharing our worries with close friends often makes problems feel smaller.',
      'As for me, I write down the tasks I have to finish and mark the most important ones first. I set aside time for a short walk each evening. In this way, I stay calm and make steady progress instead of feeling lost under pressure.',
    ],
    tip: '按三个要点分段展开；参考框架不要求逐句相同。',
    minWords: 120,
  },
];
