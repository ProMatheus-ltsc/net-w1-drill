import type { Question } from './types';
import type { SubjectiveItem } from './english-subjective';
import type { EnglishPaper } from './english';

const SOURCE = '学位英语全真模拟卷（三）· 自编平行模拟卷（非官方真题）';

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

export const ENGLISH_PAPER_3: EnglishPaper = {
  id: 'english-mock-3',
  title: '学位英语全真模拟卷（三）',
  subtitle: '按学位办确认题型结构 · 每周六 14:00 定时平行模拟卷 · 非官方真题',
  notice: '整卷满分 100 分、标准考试时间 120 分钟：Part I—III 为 50 道客观题（40 分，建议 64 分钟），Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 7 道主观题（60 分，建议 56 分钟）在整卷限时模考中在线作答，交卷后由 AI 老师按给分点批改，得分与点评在「限时模考」页回显。',
  minutes: 120,
  pass: 30,
  parts: [
    { id: 'part1', no: 'Part I', name: '选择题（词汇与语法）', brief: '20 题 × 0.5 分 = 10 分 · 建议 18 分钟', minutes: 18, questionIds: ['en3-01', 'en3-02', 'en3-03', 'en3-04', 'en3-05', 'en3-06', 'en3-07', 'en3-08', 'en3-09', 'en3-10', 'en3-11', 'en3-12', 'en3-13', 'en3-14', 'en3-15', 'en3-16', 'en3-17', 'en3-18', 'en3-19', 'en3-20'] },
    { id: 'part2', no: 'Part II', name: '阅读理解', brief: '4 篇 × 5 题 = 20 题 × 1 分 = 20 分 · 建议 33 分钟', minutes: 33, questionIds: ['en3-21', 'en3-22', 'en3-23', 'en3-24', 'en3-25', 'en3-26', 'en3-27', 'en3-28', 'en3-29', 'en3-30', 'en3-31', 'en3-32', 'en3-33', 'en3-34', 'en3-35', 'en3-36', 'en3-37', 'en3-38', 'en3-39', 'en3-40'] },
    { id: 'part3', no: 'Part III', name: '完形填空', brief: '10 题 × 1 分 = 10 分 · 建议 13 分钟', minutes: 13, questionIds: ['en3-41', 'en3-42', 'en3-43', 'en3-44', 'en3-45', 'en3-46', 'en3-47', 'en3-48', 'en3-49', 'en3-50'] },
  ],
  offline: [
    { name: 'Part IV 汉译英', score: '4 题 × 5 分 = 20 分', desc: '4 句中文译成英文，网站内在线作答，提交后由 AI 老师按给分点批改，建议用时 14 分钟。' },
    { name: 'Part V 英译汉', score: '2 题 × 10 分 = 20 分', desc: '2 段英文译成中文，网站内在线作答，提交后由 AI 老师按给分点批改，建议用时 20 分钟。' },
    { name: 'Part VI 短文写作', score: '1 题 × 20 分', desc: '按 3 个要点写 120 词左右，网站内在线作答，提交后由 AI 老师按内容、结构、语言批改，建议用时 20 分钟。' },
  ],
  questionIds: ['en3-01', 'en3-02', 'en3-03', 'en3-04', 'en3-05', 'en3-06', 'en3-07', 'en3-08', 'en3-09', 'en3-10', 'en3-11', 'en3-12', 'en3-13', 'en3-14', 'en3-15', 'en3-16', 'en3-17', 'en3-18', 'en3-19', 'en3-20', 'en3-21', 'en3-22', 'en3-23', 'en3-24', 'en3-25', 'en3-26', 'en3-27', 'en3-28', 'en3-29', 'en3-30', 'en3-31', 'en3-32', 'en3-33', 'en3-34', 'en3-35', 'en3-36', 'en3-37', 'en3-38', 'en3-39', 'en3-40', 'en3-41', 'en3-42', 'en3-43', 'en3-44', 'en3-45', 'en3-46', 'en3-47', 'en3-48', 'en3-49', 'en3-50'],
};

const PASSAGE_1 = [
  'Every Tuesday and Thursday evening, the hall of a community center comes alive after work. Adults of different ages gather for a night school that opened two years ago. Its classes range from computer skills and spoken English to cooking and paper-cutting (剪纸). Most students are office workers who want to learn after a long day, while some residents hope to pick up skills for a possible job change.',
  'At first, the organizers worried that the classes would be poorly attended. They had prepared lesson plans and invited teachers, but were unsure whether people would study after work. The first English class attracted only a dozen students, but those early students kept coming and began to bring neighbors.',
  'The results soon became visible, and students learned to send emails, order food online and buy tickets without help. Retired residents said the classes gave them a reason to leave home and meet people. The teachers, most of whom live nearby, also found the work meaningful.',
  'Now the night school offers twice as many courses as before, and the center plans to add weekend classes for certificate exams. Organizers believe that learning does not stop at any age, and as one student said, the evening hours are also a chance to grow with neighbors.',
].join('\n\n');

const PASSAGE_2 = [
  'A book corner is not a library, but a shared space where neighbors can borrow, read and leave books. In one district, it began with a wooden shelf near a stairwell. A retired teacher put a dozen of her books on it and wrote: take a book if you like, and leave one when you can.',
  'At first, few residents noticed the shelf, and some worried the books would be lost or damaged. Slowly, however, more books appeared: a family left storybooks, a student donated a novel, and an office worker put two dictionaries on the shelf. People also began leaving short messages under the covers.',
  'The messages tell what the books meant to their previous owners. One reader wrote that a poetry book had comforted her during a difficult year; another noted that a travel book first made him dream of the sea. These notes, written in pencil, turn each borrowed book into a conversation between strangers who will never meet.',
  'After two years, the corner has grown into three shelves with over three hundred books. The district office now provides a light box and a table, but the books are still donated by residents. The teacher never expected such a warm result, and the corner has become a quiet community landmark.',
].join('\n\n');

const PASSAGE_3 = [
  'Cities are usually planned for the young and the active, with wide roads, fast crossings and stairways that have few handrails (扶手). For elderly residents, such design can make daily life difficult, and many stay indoors because they do not feel safe outside.',
  'One city has recently tried to make its older neighborhoods more age-friendly. Its planners looked at the streets through the eyes of walkers over sixty. They shortened long crossings, added benches every two hundred meters, and painted near-bus-stop steps in a brighter color so weak eyes could see them clearly.',
  'The changes did not cost much, but they changed people\'s habits. Grandmothers now go out to buy vegetables alone instead of waiting for their children. Old men stop to chat on the new benches, and a few take short walks in the evening, while nurses reported that fewer seniors needed help crossing the street.',
  'Not everyone agrees the money has been well spent, since some young residents complain that benches take up parking space and slower crossings delay traffic. Still, the council will continue the program in two more districts. Its planners argue that a good street serves all ages, and comfort for the elderly shows a civilized community.',
].join('\n\n');

const PASSAGE_4 = [
  'For many working adults, learning after work means watching online videos on a phone while riding the subway. This flexible way of study fits a busy timetable, but it has a weakness: students often learn alone, with little chance to ask questions or check whether they really understand.',
  'A recent training program for office workers tried to combine online and offline study. Participants watched short video lessons at home in the evenings, and once a week they met in a classroom for discussion and practice. The organizers believed that online courses could deliver knowledge efficiently, while face-to-face meetings kept learners responsible and motivated.',
  'During the twelve-week program, the organizers kept records of attendance and homework. Most participants completed all the video lessons, and the weekly meetings were rarely empty. In the final test, those who took part in discussions scored higher than learners who studied the same videos alone. Interviews showed that the combination helped people stick to the plan when work became busy.',
  'The program is still small, and its future depends on whether enough teachers can be found for the weekly meetings. Yet its early results suggest that self-study and group study are not competing choices. For adult learners, the best route may be online knowledge supported by a regular offline gathering.',
].join('\n\n');

const CLOZE_PASSAGE = [
  'Last spring, I joined a weekend group visiting elderly residents who live alone nearby. I had expected simple work, but my first visit showed how much preparation it takes.',
  'On Saturday, we carried fruit and a notebook to Mrs. Wang\'s room. She had ____41____ in bed for days because of a bad knee, and her nephew was away on business. We did not know what to say, so we ____42____ to the kitchen and helped sort the medicines in the drawer.',
  '____43____, the visit became easier after that. Mrs. Wang liked to tell stories about her younger days, and we listened ____44____ while she showed old photos. She was especially ____45____ with a group photo at her daughter\'s wedding. We wrote down the names and ____46____ a note to call again next week.',
  'When we left, she held my hand, saying she had not talked for weeks. I realized old people do not need expensive gifts; what they ____47____ most is company and patient attention.',
  'At the next meeting, some of us were ____48____ about our mistakes, but the leader encouraged us to keep trying. She said trust between volunteers and residents builds ____49____, visit by visit.',
  'Now I still visit Mrs. Wang every other weekend. The work takes time and is not always exciting, ____50____ it has become one of the most meaningful parts of my life.',
].join('\n\n');

export const ENGLISH_QUESTIONS_3: Question[] = [
  // Part I · 词汇与搭配 01—10
  q('en3-01', '词汇与搭配', 'The community center ______ free evening classes for retired residents every spring.', ['sells', 'refuses', 'offers', 'borrows'], 2, 'offer classes 表示“开设课程”；sell 出售、refuse 拒绝、borrow 借入，均与“为居民提供免费课程”的句意不符。'),
  q('en3-02', '词汇与搭配', 'Many residents ______ the new reading corner because it gives them a quiet place to talk.', ['value', 'dislike', 'miss', 'doubt'], 0, '后半句说明居民认可这个读书角，value 意为“重视、看重”；dislike 厌恶、miss 想念、doubt 怀疑，均与正面理由矛盾。'),
  q('en3-03', '词汇与搭配', 'The old books were ______ from the shelf and replaced with new ones last month.', ['repaired', 'borrowed', 'covered', 'removed'], 3, 'removed from the shelf 表示“从书架上移走”，与 replaced 呼应；repair 修理、borrow 借入、cover 遮盖，不能与 replaced 并列描述换书。'),
  q('en3-04', '词汇与搭配', 'If you ______ your spare time wisely, you can learn a foreign language step by step.', ['waste', 'spend', 'kill', 'spare'], 1, 'spend time 表示“花费时间”，wisely 修饰合理利用；waste 浪费、kill 消磨（贬义）、spare 抽出，搭配与句意不符。'),
  q('en3-05', '词汇与搭配', 'The workshop was so popular that every seat was ______ within half an hour.', ['occupied', 'empty', 'broken', 'moved'], 0, 'be occupied 表示“被占用”，呼应 popular；empty 空着与句意相反，broken 损坏、moved 移动，均不描述座位状态。'),
  q('en3-06', '词汇与搭配', 'Local volunteers ______ fresh vegetables to the elderly who live alone.', ['describe', 'demand', 'defend', 'deliver'], 3, 'deliver sth. to sb. 表示“把某物送到某人处”；describe 描述、demand 要求、defend 保卫，均不与蔬菜搭配。'),
  q('en3-07', '词汇与搭配', 'A good study plan should be ______ enough to allow for unexpected changes.', ['strict', 'flexible', 'useless', 'private'], 1, 'flexible 灵活的，才能留出应对突发变化的余地；strict 严格的、useless 无用的、private 私人的，与 allow for changes 的语境不符。'),
  q('en3-08', '词汇与搭配', 'The two neighbors have kept in close ______ since they met at the book corner.', ['silence', 'danger', 'contact', 'order'], 2, 'keep in close contact 为固定搭配，意为“保持密切联系”；silence 沉默、danger 危险、order 秩序，不与 keep in 搭配。'),
  q('en3-09', '词汇与搭配', 'Most students agree that small group discussion helps them ______ difficult ideas.', ['forget', 'refuse', 'deny', 'grasp'], 3, 'grasp 意为“理解、掌握”，grasp difficult ideas 掌握难懂的观点；forget 忘记、refuse 拒绝、deny 否认，均与讨论的目的相反。'),
  q('en3-10', '词汇与搭配', 'The city has ______ more benches along the path so that walkers can rest now and then.', ['added', 'removed', 'painted', 'hidden'], 0, 'add 表示“增设、增加”，增设长椅供路人休息；remove 移走、paint 粉刷、hide 隐藏，与“便于休息”的目的不符。'),
  // Part I · 语法 11—20
  q('en3-11', '语法', 'The reporter said that the new community library ______ the following month.', ['opens', 'would open', 'has opened', 'opened'], 1, '主句 said 为过去时，从句“下月开放”是从过去看将来，用过去将来时 would open；opens 一般现在、has opened 现在完成、opened 一般过去，均时态呼应不当。'),
  q('en3-12', '语法', 'Look! The old community hall ______ and will be used as a senior activity room next month.', ['is decorating', 'has decorated', 'is being decorated', 'decorated'], 2, 'Look! 提示现在进行时，hall 与 decorate 是被动关系，用现在进行时的被动 is being decorated；其余三项均为主动或过去时。'),
  q('en3-13', '语法', '______ from the top of the hill, the small town looks like a picture.', ['Seen', 'Seeing', 'To see', 'See'], 0, '句子主语 town 与 see 是被动关系，用过去分词 Seen 作状语；Seeing 现在分词表主动，To see 表目的，See 为谓语动词，均不符合。'),
  q('en3-14', '语法', 'I made several new friends at the night school, ______ encouraged me to keep studying.', ['which', 'whose', 'whom', 'who'], 3, '先行词 friends 指人，关系词在从句中作主语，用 who；which 指物，whose 表所属，whom 作宾语，均不符合从句成分。'),
  q('en3-15', '语法', 'Could you kindly tell the new student ______?', ['when does the night class begin', 'when the night class begins', 'when the night class began', 'when begins the night class'], 1, '宾语从句须用陈述语序，且询问常规开课时间用一般现在时，故选 when the night class begins；疑问语序、过去时或倒装结构均排除。'),
  q('en3-16', '语法', 'If I ______ more free time last year, I would have taken up painting.', ['have', 'have had', 'had had', 'will have'], 2, '主句 would have done 表示与过去事实相反，if 从句用过去完成时 had had；have 现在时、have had 现在完成、will have 将来时，均不符合虚拟条件句结构。'),
  q('en3-17', '语法', 'I wish I ______ a second foreign language when I was at college.', ['had learned', 'learned', 'learn', 'have learned'], 0, 'wish 后表示与过去事实相反的愿望，用过去完成时 had learned；learned 对应与现在相反，learn 动词原形，have learned 现在完成，均不匹配。'),
  q('en3-18', '语法', 'Neither the teacher nor the students ______ satisfied with the old timetable.', ['is', 'was', 'has been', 'are'], 3, 'neither...nor... 连接主语时谓语遵循就近原则，靠近主语 the students 为复数，用 are；is、was、has been 均为单数形式。'),
  q('en3-19', '语法', 'The elderly residents often take ______ long walk in the park after dinner.', ['an', 'the', 'a', 'no article'], 2, 'take a walk 为固定搭配，long 以辅音音素开头，用不定冠词 a；an 用于元音音素前，the 表特指，零冠词不符合搭配。'),
  q('en3-20', '语法', '______ the task was tiring, everyone felt proud of the result.', ['Because', 'Although', 'If', 'Unless'], 1, '前后为让步转折关系：任务虽累，但大家为结果自豪，用 Although；Because 表原因、If 表假设、Unless 表条件，均不表示让步。'),

  // Part II · Passage 1（主旨1 + 细节3 + 词义1）21—25
  q('en3-21', '阅读理解·主旨题', 'What is the main idea of the passage?', ['Why retired people prefer staying at home.', 'How the community center sells evening courses.', 'A night school that helps adults learn new skills after work.', 'A new computer course in a local middle school.'], 2, '全文围绕社区夜校为成人提供下班后的学习机会展开，选 C；A 与文意相反，B 把公益课程误作售卖课程，D 把对象误作中学生。', PASSAGE_1, 'Passage 1'),
  q('en3-22', '阅读理解·细节题', 'Why were the organizers worried at first?', ['They could not find a hall for the classes.', 'The course materials were too expensive.', 'They were unsure whether residents would study after work.', 'The local teachers refused to volunteer.'], 2, '第二段明确说组织者不确定人们下班后是否愿意放弃休息来学习，选 C；A、B 文中未提及，D 与“邀请到本地老师”矛盾。', PASSAGE_1, 'Passage 1'),
  q('en3-23', '阅读理解·细节题', 'What did the retired residents say the classes gave them?', ['A reason to leave home and meet people.', 'Free tickets for certificate exams.', 'Money for changing jobs.', 'A chance to teach children cooking.'], 0, '第三段说退休居民认为课程给了他们出门与人交往的理由，选 A；B、C、D 均为文中没有的信息。', PASSAGE_1, 'Passage 1'),
  q('en3-24', '阅读理解·词义猜测', 'The word "visible" in paragraph 3 probably means ______.', ['easy to notice', 'hard to understand', 'very secret', 'rather noisy'], 0, '下文列举学生学会发邮件、老人愿意出门等变化，说明成果“看得见、容易察觉”，visible 与 easy to notice 同义；其余三项均与上下文列举的转变不符。', PASSAGE_1, 'Passage 1'),
  q('en3-25', '阅读理解·细节题', 'What does the community center plan to add?', ['A new library for children.', 'Cooking lessons only for retirees.', 'Evening classes on weekdays only.', 'More weekend classes for certificate exam preparation.'], 3, '末段说中心计划增设周末班，供准备证书考试的学生参加，选 D；A 未提及，B 缩小了对象，C 中“只在工作日”与周末班矛盾。', PASSAGE_1, 'Passage 1'),

  // Part II · Passage 2（主旨1 + 细节2 + 推断1 + 词义1）26—30
  q('en3-26', '阅读理解·主旨题', 'What is the passage mainly about?', ['Why libraries should be built in every district.', 'How a neighborhood book corner grew through shared books and notes.', 'The best novels recommended by a retired teacher.', 'How students donate dictionaries to schools.'], 1, '全文讲邻里读书角从一架旧书发展为社区共享空间，核心是居民共享书籍与留言，选 B；A 把读书角误作图书馆，C、D 只截取局部细节。', PASSAGE_2, 'Passage 2'),
  q('en3-27', '阅读理解·细节题', 'What did the retired teacher write on her note?', ['Take a book if you like, and leave one when you can.', 'Borrow books only with an ID card.', 'Return every book within two weeks.', 'Keep the shelf quiet after dinner.'], 0, '第一段便条内容为“喜欢就拿走一本，方便时留下一本”，选 A；B、C、D 均为文中没有的借阅规定。', PASSAGE_2, 'Passage 2'),
  q('en3-28', '阅读理解·细节题', 'What did people leave under the covers of the books?', ['Money for the next reader.', 'Tickets to local museums.', 'Short messages about what the books meant.', 'Names of nearby bookstores.'], 2, '第二段末与第三段说明人们在书内留下短留言，讲述书对前任读者的意义，选 C；A、B、D 文中均未出现。', PASSAGE_2, 'Passage 2'),
  q('en3-29', '阅读理解·推断题', 'What can be inferred about the messages written in pencil?', ['The notes are written in pencil under the book covers.', 'They are mainly written by the district office.', 'They prove that all readers prefer poetry to travel books.', 'They show that strangers connect through shared reading.'], 3, '第三段说留言把书变成陌生人之间的对话，可推知读者通过共享阅读建立联系，选 D；A 只是原文细节复述，未回答推断；B 与留言来自居民矛盾；C 用 all 绝对化，文中未比较两类书偏好。', PASSAGE_2, 'Passage 2'),
  q('en3-30', '阅读理解·词义猜测', 'The word "landmark" in paragraph 4 probably refers to something that ______.', ['blocks the entrance of the stairwell', 'marks a recognizable place of the community', 'sells books at a low price', 'records the history of the district office'], 1, '读书角成为社区安静的标志地点，landmark 此处指“标志性地点”，选 B；A 误作遮挡入口，C 误作卖书，D 误作档案记录。', PASSAGE_2, 'Passage 2'),

  // Part II · Passage 3（主旨1 + 细节3 + 观点态度1）31—35
  q('en3-31', '阅读理解·主旨题', 'Which topic does the passage mainly discuss?', ['Why young residents prefer wide roads and fast crossings.', 'A city\'s efforts to make its streets safer and friendlier for the elderly.', 'How elderly people exercise in the evening.', 'The history of bus stops in old neighborhoods.'], 1, '全文围绕某城市改造老旧街区、让街道更适合老年人使用展开，选 B；A 把对象误作年轻人，C、D 只涉及局部细节。', PASSAGE_3, 'Passage 3'),
  q('en3-32', '阅读理解·细节题', 'What changes did the planners make?', ['They removed all benches near the crossings.', 'They built new stairways without handrails.', 'They shortened long crossings and added resting benches.', 'They painted bus stops in dark colors.'], 2, '第二段说缩短过长的人行横道、每隔两百米增设长椅、把台阶刷成亮色，选 C；A 与增设长椅相反，B 与加装扶手的方向不符，D 与亮色相反。', PASSAGE_3, 'Passage 3'),
  q('en3-33', '阅读理解·细节题', 'How have grandmothers changed their habits according to paragraph 3?', ['They go out to buy vegetables on their own.', 'They wait for their children to buy vegetables every day.', 'They stop chatting with old men on benches.', 'They begin to take long walks alone at night.'], 0, '第三段说祖母们现在独自出门买菜，不再等孩子陪同，选 A；B 与文意相反，C 未提及，D 把傍晚短途散步误作夜间长距离独行。', PASSAGE_3, 'Passage 3'),
  q('en3-34', '阅读理解·细节题', 'What complaint do some young residents make?', ['The program is too dangerous for seniors.', 'The new steps are too bright for weak eyes.', 'The nurses report too many accidents.', 'The benches take up parking space and slower crossings delay traffic.'], 3, '第四段说部分年轻人抱怨长椅占用停车位、通行变慢使车辆等待更久，选 D；A、B、C 均为文中没有的抱怨内容。', PASSAGE_3, 'Passage 3'),
  q('en3-35', '阅读理解·观点态度', 'What is the author\'s attitude toward the age-friendly program?', ['Strongly opposed.', 'Completely uninterested.', 'Doubtful about its future.', 'Objective with a generally supportive view.'], 3, '作者既列出节省成本、老人获益等正面事实，也记录年轻人的抱怨，末段引述规划者观点，整体客观并倾向支持，选 D；A 反对、B 冷漠、C 怀疑均不符。', PASSAGE_3, 'Passage 3'),

  // Part II · Passage 4（细节3 + 推断2）36—40
  q('en3-36', '阅读理解·细节题', 'What weakness does online learning alone have?', ['Learners rarely get a chance to ask questions or check understanding.', 'It costs too much for most office workers.', 'The videos are too long to finish.', 'It requires expensive classroom equipment.'], 0, '第一段说独自线上学习的弱点是几乎没有机会提问、也无法核对自己是否真懂，选 A；B、C、D 未提及。', PASSAGE_4, 'Passage 4'),
  q('en3-37', '阅读理解·细节题', 'What did the weekly offline meetings provide?', ['Free video lessons for family members.', 'Discussion and practice with other participants.', 'Parking space near the classroom.', 'Certificates for finishing the program.'], 1, '第二段说参与者每周聚一次，在课堂上讨论与练习，选 B；A、C、D 均为文中没有的安排。', PASSAGE_4, 'Passage 4'),
  q('en3-38', '阅读理解·细节题', 'What did the final test show?', ['Those who studied alone scored the highest.', 'Video lessons were not completed by anyone.', 'Participants who joined discussions scored higher than solo learners.', 'Attendance was rarely recorded by organizers.'], 2, '第三段说参加讨论的人在期末测试中比独自看同样视频的人得分更高，选 C；A 与结果相反，B、D 与“记录出勤和作业”的表述矛盾。', PASSAGE_4, 'Passage 4'),
  q('en3-39', '阅读理解·推断题', 'What can be inferred from the program?', ['Self-study and group study should be fully separated.', 'Most participants completed all the video lessons.', 'Online courses deliver no useful knowledge.', 'The combination helps learners keep going when work is busy.'], 3, '第三段末说混合模式帮助学员在工作繁忙时仍坚持计划，选 D；A 与文意相反；B 是原文事实复述，不构成推断；C 否定线上价值，属无依据判断。', PASSAGE_4, 'Passage 4'),
  q('en3-40', '阅读理解·推断题', 'What is a remaining difficulty of the program?', ['It has too many volunteers to choose from.', 'It may not find enough teachers for the weekly meetings.', 'The participants refuse to watch videos at home.', 'The final test is considered too easy.'], 1, '末段说项目规模仍小，未来取决于能否为每周聚会找到足够老师，选 B；A 与缺老师相反，C、D 文中均未提及。', PASSAGE_4, 'Passage 4'),

  // Part III · 完形填空 41—50
  q('en3-41', '完形填空', 'Choose the best word for blank 41.', ['stood', 'sat', 'lain', 'slept'], 2, 'had lain in bed for days 表示“已卧床数日”，与 bad knee 呼应；stood 站立、sat 坐、slept 睡觉，均不与 in bed 及持续时间搭配。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-42', '完形填空', 'Choose the best word for blank 42.', ['hurried', 'refused', 'forgot', 'agreed'], 0, '一时不知说什么，于是“赶忙”去厨房帮忙整理药品，hurried to 表主动行动；refused 拒绝、forgot 忘记、agreed 同意，均不符合先尴尬后行动的语境。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-43', '完形填空', 'Choose the best word for blank 43.', ['Besides', 'However', 'Otherwise', 'Instead'], 1, '前文初次拜访拘谨，后文变得轻松，前后转折，用 However；Besides 表递进，Otherwise 表否则，Instead 表替代，均不表转折。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-44', '完形填空', 'Choose the best word for blank 44.', ['loudly', 'angrily', 'quickly', 'patiently'], 3, '听老人讲往事并翻看旧照片，态度是耐心倾听，patiently；loudly 大声、angrily 生气、quickly 迅速，均与陪伴老人的语境不符。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-45', '完形填空', 'Choose the best word for blank 45.', ['pleased', 'bored', 'tired', 'strict'], 0, '她尤其对那张女儿婚礼合影感到高兴与珍视，pleased with 表满意自豪；bored 厌倦、tired 疲倦、strict 严格，情感色彩与上下文不符。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-46', '完形填空', 'Choose the best word for blank 46.', ['put off', 'put up', 'put away', 'put down'], 1, 'put up a note 表示“写下/贴出便条”，记下名字并留言下周再来；put off 推迟，put away 收好，put down 放下，均不与 note 搭配表示记事。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-47', '完形填空', 'Choose the best word for blank 47.', ['share', 'hate', 'value', 'waste'], 2, '老人最看重的是陪伴与耐心的关注，value 意为“重视”；share 分享、hate 厌恶、waste 浪费，均与“不需要贵重礼物”的句意相反。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-48', '完形填空', 'Choose the best word for blank 48.', ['proud', 'certain', 'careless', 'worried'], 3, '部分队员为自己拜访中的失误感到担忧，worried about 表担心；proud 自豪、certain 确定、careless 粗心，与队长鼓励大家继续尝试的语境不符。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-49', '完形填空', 'Choose the best word for blank 49.', ['up', 'down', 'out', 'away'], 0, 'trust builds up 表示“信任逐步建立起来”，与 visit by visit 呼应；build down 不成立，build out 扩建，build away 非固定搭配。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
  q('en3-50', '完形填空', 'Choose the best word for blank 50.', ['and', 'so', 'but', 'or'], 2, '工作耗时且并不总是有趣，但它已成生活中最有意义的部分之一，前后转折用 but；and 并列、so 因果、or 选择，均不表转折。', CLOZE_PASSAGE, 'Cloze · 完形填空'),
];

export const ENGLISH_SUBJECTIVE_3: SubjectiveItem[] = [
  {
    id: 'en3-51',
    partId: 'part4',
    no: 51,
    prompt: '据报道，这条新的社区步道将于明年春天向居民开放。',
    maxScore: 5,
    points: ['It is reported that', 'will open / will be open', 'the new community path', 'to residents', 'next spring'],
    reference: [
      'It is reported that the new community path will be open to residents next spring.',
      'It is reported that residents will be able to use the new community path next spring.',
    ],
    tip: '重点检查 It is reported that 句型、将来时态和介词 to 是否准确。',
  },
  {
    id: 'en3-52',
    partId: 'part4',
    no: 52,
    prompt: '我们应该充分利用课余时间练习英语口语。',
    maxScore: 5,
    points: ['should', 'make good use of', 'spare time', 'practice spoken English / English speaking'],
    reference: [
      'We should make good use of our spare time to practice spoken English.',
      'We should spend our spare time wisely practicing English speaking.',
    ],
    tip: '“充分利用”用 make good use of，注意 practice 后接动名词。',
  },
  {
    id: 'en3-53',
    partId: 'part4',
    no: 53,
    prompt: '社区活动中心的五台空调在使用了八年后，于去年夏天被更换。',
    maxScore: 5,
    points: ['The five air conditioners', 'were replaced', 'last summer', 'after serving / after being used', 'for eight years'],
    reference: [
      'The five air conditioners in the community center were replaced last summer after they had served for eight years.',
      'After eight years of use, the five air conditioners in the community center were changed last summer.',
    ],
    tip: '注意一般过去时被动 was/were done 与 for eight years 时间段搭配。',
  },
  {
    id: 'en3-54',
    partId: 'part4',
    no: 54,
    prompt: '只要你坚持练习，你的英语口语就会逐步提高。',
    maxScore: 5,
    points: ['As long as', 'keep practicing / keep trying', 'spoken English', 'will improve', 'gradually / step by step'],
    reference: [
      'As long as you keep practicing, your spoken English will improve gradually.',
      'As long as you keep practicing step by step, your spoken English will improve gradually.',
    ],
    tip: 'As long as 引导条件状语从句，主句用一般将来时。',
  },
  {
    id: 'en3-55',
    partId: 'part5',
    no: 55,
    prompt:
      'Community learning plays an important role in helping adults stay active and connected. Many courses are taught by local volunteers who give their time on weekends. While some learners join to pick up a new skill, others hope to meet people with similar interests. Teachers often come up with simple games that make shy students speak more freely. Over time, the classroom becomes a warm space where people grow together rather than compete.',
    maxScore: 10,
    points: [
      'plays an important role in',
      'local volunteers who give their time on weekends',
      'while 对比两种学习者的目的',
      'come up with simple games',
      'a warm space where people grow together',
      'rather than compete',
    ],
    reference: [
      '社区学习在帮助成年人保持活力与社交联系方面发挥着重要作用。许多课程由本地志愿者在周末抽出时间讲授。有些学员来是为了学会一项新技能，而另一些人只是希望结识志趣相投的人。老师们常常设计出简单的小游戏，让腼腆的学生更自在地开口表达。久而久之，课堂成了一个温暖的空间，人们在这里共同成长，而不是相互竞争。',
    ],
    tip: '重点看定语从句、while 对比关系和固定短语是否译准，语句通顺即可。',
  },
  {
    id: 'en3-56',
    partId: 'part5',
    no: 56,
    prompt:
      'Reading a good book is one of the cheapest ways to learn. Wide readers write more clearly and think more deeply than those who never open a book. However, many busy people complain they have no time to read, even though they spend hours on short videos daily. A practical habit is to keep a book by the bed and read a few pages before sleeping; this small routine brings more gains than it costs.',
    maxScore: 10,
    points: [
      'one of the cheapest ways to learn',
      'Wide readers 与 those who never open a book 的对比',
      'complain that they have no time to read',
      'even though 让步关系',
      'keep a book by the bed and read a few pages',
      'this small routine brings more gains than it costs',
    ],
    reference: [
      '读一本好书是了解世界成本最低的方式之一。广泛阅读的学生，通常比从不翻书的人写得更清楚、思考更深入。然而，许多忙碌的人抱怨自己没有时间读书，尽管他们每天要在短视频上花好几个小时。一个切实可行的习惯是在床头放一本书，睡前读上几页；这个小小的日常习惯带来的收获，远超过它所付出的成本。',
    ],
    tip: '注意比较级对比和 even though 让步关系要译出来，避免漏译长句主干。',
  },
  {
    id: 'en3-57',
    partId: 'part6',
    no: 57,
    prompt:
      'Write an essay of about 120 words on the topic "Balancing Work and Study for Adult Learners". Your essay should include:\n1. why many working adults need to keep learning;\n2. the difficulties they may face;\n3. your suggestions for keeping a balance.',
    maxScore: 20,
    points: [
      '内容要点：三个要点是否都写到（约 8 分）',
      '结构与衔接：开头、主体、结尾是否清楚，是否使用连接词（约 6 分）',
      '语言准确性：语法、拼写、用词是否基本正确（约 4 分）',
      '词数达标：120 词左右（约 2 分）',
    ],
    reference: [
      'Many working adults choose to keep learning after work, because the skills they learned at school may become outdated quickly. New knowledge helps them do their jobs better and prepares them for future chances.',
      'Balancing work and study is not easy. They often feel tired after a long day, and study time may be eaten up by overtime or family duties. Some people lose heart when progress seems slow.',
      'In my opinion, learners should make a clear weekly plan and fix a short period for study every day. They can also share their goals with friends who encourage them to keep going. Besides, enough rest keeps the mind fresh and active.',
      'As long as we keep a steady pace, we can improve our skills without sacrificing health or family life.',
    ],
    tip: '按三个要点分段展开；参考范文不要求逐句相同，词数控制在 120 词左右。',
    minWords: 120,
  },
];
