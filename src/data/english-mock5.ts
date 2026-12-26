import type { Question } from './types';
import type { EnglishPaper } from './english';
import type { SubjectiveItem } from './english-subjective';

export const ENGLISH_SOURCE_5 =
  '学位英语全真模拟卷（五）· 自编平行模拟卷（非官方真题）';

export const ENGLISH_PAPER_5: EnglishPaper = {
  id: 'english-mock-5',
  title: '学位英语全真模拟卷（五）',
  subtitle: '按学位办确认题型结构 · 每周六 14:00 定时平行模拟卷 · 非官方真题',
  notice:
    '整卷满分 100 分、标准考试时间 120 分钟：Part I—III 为 50 道客观题（40 分，建议 64 分钟），Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 7 道主观题（60 分，建议 56 分钟）在整卷限时模考中在线作答，交卷后由 AI 老师批改，得分与点评在「限时模考」页回显。',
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
        'en5-01', 'en5-02', 'en5-03', 'en5-04', 'en5-05', 'en5-06', 'en5-07',
        'en5-08', 'en5-09', 'en5-10', 'en5-11', 'en5-12', 'en5-13', 'en5-14',
        'en5-15', 'en5-16', 'en5-17', 'en5-18', 'en5-19', 'en5-20',
      ],
    },
    {
      id: 'part2',
      no: 'Part II',
      name: '阅读理解',
      brief: '4 篇 × 5 题 = 20 题 × 1 分 = 20 分 · 建议 33 分钟',
      minutes: 33,
      questionIds: [
        'en5-21', 'en5-22', 'en5-23', 'en5-24', 'en5-25', 'en5-26', 'en5-27',
        'en5-28', 'en5-29', 'en5-30', 'en5-31', 'en5-32', 'en5-33', 'en5-34',
        'en5-35', 'en5-36', 'en5-37', 'en5-38', 'en5-39', 'en5-40',
      ],
    },
    {
      id: 'part3',
      no: 'Part III',
      name: '完形填空',
      brief: '10 题 × 1 分 = 10 分 · 建议 13 分钟',
      minutes: 13,
      questionIds: [
        'en5-41', 'en5-42', 'en5-43', 'en5-44', 'en5-45', 'en5-46', 'en5-47',
        'en5-48', 'en5-49', 'en5-50',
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
    'en5-01', 'en5-02', 'en5-03', 'en5-04', 'en5-05', 'en5-06', 'en5-07',
    'en5-08', 'en5-09', 'en5-10', 'en5-11', 'en5-12', 'en5-13', 'en5-14',
    'en5-15', 'en5-16', 'en5-17', 'en5-18', 'en5-19', 'en5-20', 'en5-21',
    'en5-22', 'en5-23', 'en5-24', 'en5-25', 'en5-26', 'en5-27', 'en5-28',
    'en5-29', 'en5-30', 'en5-31', 'en5-32', 'en5-33', 'en5-34', 'en5-35',
    'en5-36', 'en5-37', 'en5-38', 'en5-39', 'en5-40', 'en5-41', 'en5-42',
    'en5-43', 'en5-44', 'en5-45', 'en5-46', 'en5-47', 'en5-48', 'en5-49',
    'en5-50',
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
    source: ENGLISH_SOURCE_5,
    explain,
    ...(passage ? { passage, passageLabel } : {}),
  };
}

const P1 =
  'Digital notebooks and paper planners are everywhere today, and students often wonder which one suits them better. Both tools help people organize ideas, but they do not work in the same way. A digital note allows quick search, easy sharing and tidy copies, while a paper notebook offers a quiet surface for handwritten marks and short sketches (草图).\n\nMany young people prefer apps on their phones or laptops, because notes can be backed up automatically and opened on several devices. Photos, web links and voice recordings can also be attached to one entry. A handwritten list cannot be searched, but the act of writing itself helps some people fix facts in memory.\n\nResearchers who compare the two tools rarely say one is always better. Their studies suggest typing is faster for recording facts, whereas handwriting forces the writer to choose and rephrase key points. Learners who memorize a lesson often keep a paper booklet, while those sharing materials lean digital.\n\nFor most users, the safest choice is to match the tool to the task. A draft to share online can start in an app, but a difficult chapter may deserve a handwritten note in the evening. The best notebook supports thinking rather than hides it behind its features.';

const P2 =
  'Second-hand trading websites have become popular among young consumers in recent years. Instead of throwing away textbooks, furniture or unused gifts, people now list them online so that others can buy them at a lower price. The platforms cover a wide range of goods, from bicycles and headphones to kitchen tools and clothing.\n\nSupporters say the habit saves money and reduces waste, since an item that still works well need not become rubbish and a buyer can own a quality product without paying a new price. Sellers clear space at home, and platforms rate each user so honest deals are easier to check.\n\nYet the market is not free of problems. Some goods are sold with hidden faults (瑕疵), and buyers must read the description carefully before paying, while a few sellers refuse to return money when the product arrives broken. Platforms therefore advise users to keep messages and pay through the protected channel rather than by direct transfer.\n\nStill, the growth of these websites shows a real change in buying habits. More people now ask whether they really need a brand-new object, and many are willing to use something someone else has cared for. If such careful sharing continues, it may turn wasteful spending into a more reasonable way of life.';

const P3 =
  'Remote teams communicate through messages, video calls and shared documents, and their rules differ from those of an ordinary office. Without a desk next to a colleague, written clarity matters more than a quick whisper by the printer. A clear message should state the task, the deadline and the person who is responsible.\n\nManagers often set simple working hours so that everyone knows when replies are expected, and outside those hours messages may wait until the next morning. This rule protects workers from answering late-night chats and helps them rest, while colleagues confirm a task once it has been read so no one doubts whether it was received.\n\nMeetings online also need a different discipline (自律规范): participants should prepare the report in advance, speak one at a time and write short summaries afterward. Long written threads can confuse the team, and a five-minute call often settles what messages cannot. Good remote communication replaces informal office contact with a written record.\n\nSome workers worry that home offices weaken team bonds, and this risk deserves attention. Yet teams that keep a steady, fair rhythm of messages and calls can still trust one another. One workplace study points out that respect, more than the screen between people, holds a remote group together.';

const P4 =
  'Small automatic tools have quietly taken over many routine jobs at home. A robot vacuum sweeps the floor while its owner is at work, a washing machine runs a chosen cycle by itself, and smart speakers remind the family about shopping lists. These gadgets (小装置) were once expensive, but their prices have fallen enough to enter ordinary homes.\n\nUsers say the most obvious benefit is saved time: instead of pushing a heavy machine around every evening, a person can relax after dinner, read a book or call a friend. Cooking remains a hands-on task, but automatic rice cookers, coffee makers and dishwashers cut many short steps that used to crowd the kitchen.\n\nSuch tools do not run without cost: they need regular cleaning, batteries and a stable network, and some break down after a year of use. An old object that still works may serve better than a new device, so buyers should check reviews and buy only what matches their daily life.\n\nExperts on home technology expect automation to spread further, and the next gadgets may handle larger tasks. Still, the goal should not be to remove every physical chore from life. A tidy home, they remind us, is useful only if it leaves people enough energy for study, company and rest.';

const CLOZE =
  'Last spring I signed up for a short online course on gardening, expecting a quiet lesson that I could finish alone. I did not know that the course would connect me with people in my own street, and that those strangers would soon become ____41____.\n\nThe first week felt ____42____. I read the materials at my own pace and never posted in the group, ____43____ the organizer kept inviting every member to share one small photo of their plant. On the eighth day, I uploaded a picture of a seedling, ____44____ and thin, and several neighbors wrote warm replies.\n\nOne message in particular changed my mind. A retired teacher, who ____45____ tomatoes for years, offered to show us how to keep the soil loose. We met on a Saturday morning in the small shared yard, ____46____ coffee in hand. He was patient and cheerful, and his simple advice ____47____ much more useful than the long articles I had read online.\n\nAfter that, I began to look forward to each class. ____48____ the course ended, we agreed to keep the group alive and exchange seeds in spring. I had expected to learn only about plants, but I ____49____ a sense of belonging. My advice to new learners is simple: join the small conversations, and you may ____50____ more than you planned.';

const QUESTIONS: Question[] = [
  // Part I 词汇与搭配 10
  q('en5-01', '词汇与搭配', 'The local café ______ free coffee to customers who bring their own reusable cup.', ["offers", "charges", "affords", "supplies"], 0, 'offer sth to sb 向某人提供某物；charge 收费；afford 负担得起；supply 通常搭配 supply sb with sth，不与 to 直接搭配。'),
  q('en5-02', '词汇与搭配', 'Many residents ______ their old books and stationery on a second-hand platform.', ["borrow", "trade", "lend", "keep"], 1, 'trade sth on a platform 在平台上交易旧物；borrow 借入；lend 借出；keep 保留，均不符合二手交易语境。'),
  q('en5-03', '词汇与搭配', 'The teacher\'s clear notes made the difficult concept easy to ______ for freshmen.', ["repeat", "forget", "understand", "explain"], 2, 'easy to understand 易于理解；repeat 重复；forget 忘记；explain 解释，笔记帮助理解而非重复或忘记概念。'),
  q('en5-04', '词汇与搭配', 'The two sides finally reached an ______ after three rounds of discussion.', ["announcement", "excuse", "invention", "agreement"], 3, 'reach an agreement 达成一致，固定搭配；announcement 公告；excuse 借口；invention 发明，均不与 reach 搭配。'),
  q('en5-05', '词汇与搭配', 'We should ______ the chance to practice spoken English whenever we can.', ["seize", "miss", "waste", "lose"], 0, 'seize the chance 抓住机会；miss/lose 错失；waste 浪费，与“应当”的积极语境相反。'),
  q('en5-06', '词汇与搭配', 'The new app allows users to ______ their exercise records on a shared board.', ["delete", "store", "compare", "borrow"], 1, 'store records 存储记录；delete 删除；compare 比较；borrow 借入，共享看板通常用于保存记录。'),
  q('en5-07', '词汇与搭配', 'Traffic ______ in the city center remains heavy during rush hours.', ["light", "crowd", "flow", "sign"], 2, 'traffic flow 车流；light 灯；crowd 人群；sign 标志，heavy 修饰车流而非人群或信号灯。'),
  q('en5-08', '词汇与搭配', 'A balanced diet and enough sleep ______ to better concentration.', ["apply", "object", "belong", "contribute"], 3, 'contribute to 有助于；apply to 申请/应用；object to 反对；belong to 属于，均不合句意。'),
  q('en5-09', '词汇与搭配', 'The hotel ______ a free breakfast to guests who book through its website.', ["provides", "refuses", "charges", "borrows"], 0, 'provide sth to sb 提供给某人；refuse 拒绝；charge 收费；borrow 借入，与“免费早餐”语境一致。'),
  q('en5-10', '词汇与搭配', 'Please ______ the passage into two shorter sentences for the summary.', ["double", "divide", "repeat", "delete"], 1, 'divide...into... 把……分成……；double 加倍；repeat 重复；delete 删除，与 into two sentences 搭配。'),
  // Part I 语法 10
  q('en5-11', '语法', 'The report ______ at the moment, and it will be finished by Friday.', ["is writing", "has written", "is being written", "writes"], 2, 'at the moment 提示现在进行时，report 与 write 是被动关系，用现在进行时被动 is being written。'),
  q('en5-12', '语法', 'I wonder ______ the online workshop will be held next Monday.', ["where will it be held", "where it was held", "where was it held", "where it will be held"], 3, '宾语从句用陈述语序，排除倒装的 A/C；next Monday 表将来，排除过去时的 B，选 where it will be held。'),
  q('en5-13', '语法', 'If he ______ more time last summer, he would have learned basic cooking.', ["had had", "has", "has had", "would have"], 0, '主句 would have done 表示与过去事实相反，if 从句用过去完成时 had had。'),
  q('en5-14', '语法', 'The manager said the meeting ______ postponed to the following Friday.', ["is", "had been", "will be", "has been"], 1, '主句 said 为过去时，从句动作先于主句发生，时态呼应使用过去完成时 had been postponed。'),
  q('en5-15', '语法', 'Neither the teacher nor the students ______ aware of the schedule change.', ["was", "is", "were", "has been"], 2, 'neither...nor... 连接主语时谓语就近，靠近 the students 为复数，用 were。'),
  q('en5-16', '语法', '______ the task ahead of time, the team celebrated over a simple lunch.', ["Finished", "To finish", "Finish", "Having finished"], 3, 'the team 与 finish 是主动关系，且动作先于庆祝发生，用现在分词完成式 Having finished 作状语。'),
  q('en5-17', '语法', 'The workshop, ______ we joined last week, focused on email writing.', ["which", "who", "whose", "where"], 0, '先行词 the workshop 指物，在从句中作 joined 的宾语，用 which。'),
  q('en5-18', '语法', 'She plays ______ piano for an hour every evening.', ["a", "the", "an", "no article"], 1, 'play the + 乐器名词，西洋乐器前加定冠词 the。'),
  q('en5-19', '语法', 'The report is divided ______ three main sections.', ["on", "at", "into", "with"], 2, 'be divided into 被分成……部分，固定介词搭配。'),
  q('en5-20', '语法', 'You ______ bring printed slides; the room has a projector connected to Wi-Fi.', ["mustn't", "can't", "shouldn't", "needn't"], 3, 'needn\'t 不必；mustn\'t 禁止；can\'t 不能；shouldn\'t 不应该。后半句“房间有联网投影”提示“不必”打印幻灯片。'),
  // Part II Passage 1 笔记工具
  q('en5-21', '阅读理解·主旨题', 'What is the passage mainly about?', ["The choice between digital and paper notes and how to match them to tasks.", "Why paper notebooks are disappearing from campus.", "How digital tools change the way people take photos.", "The best way to share links in class."], 0, '全文对比电子笔记与纸质手账，并在末段建议按任务选择工具，选 A；B 说纸质本消失、C 只谈拍照、D 只谈分享链接，均以偏概全。', P1, 'Passage 1'),
  q('en5-22', '阅读理解·细节题', 'What do digital notes allow according to paragraph 2?', ["They require handwritten marks to be stored.", "They can be backed up automatically and opened on several devices.", "They force writers to rephrase every key point.", "They cannot carry photos or voice recordings."], 1, '第二段说电子笔记可自动备份、在多设备打开，还能附照片、链接和录音，选 B；C/D 与原文相反，A 是纸质本的特点。', P1, 'Passage 1'),
  q('en5-23', '阅读理解·细节题', 'What does handwriting help some people do?', ["Search old entries within seconds.", "Share notes with classmates online.", "Fix facts in memory through the act of writing.", "Attach web links to entries."], 2, '第二段末句说书写动作本身帮助一些人把事实固定在记忆中，选 C；A/B/D 都是电子笔记的功能。', P1, 'Passage 1'),
  q('en5-24', '阅读理解·细节题', 'What advice does the passage give for a difficult chapter?', ["Record it in an app and share it online at once.", "Drop it and move to an easier lesson.", "Ask an expert to rewrite the key points.", "Write a handwritten note in the evening rather than recording everything in an app."], 3, '末段说难章节可在晚上写一张手写笔记，选 D；A/B/C 原文未提及。', P1, 'Passage 1'),
  q('en5-25', '阅读理解·词义猜测', 'The word "fix" in paragraph 2 probably means ______.', ["keep firmly in mind", "repair a broken object", "remove completely", "copy quickly"], 0, 'fix facts in memory 意为“把事实牢固地记在脑子里”，与 keep firmly in mind 同义；repair 是“修理”的干扰义。', P1, 'Passage 1'),
  // Part II Passage 2 二手交易平台
  q('en5-26', '阅读理解·主旨题', 'What does the passage mainly discuss?', ["How to open a new online shop.", "The rise of second-hand trading platforms, their benefits and risks.", "Why new products are always cheaper than old ones.", "The history of rubbish collection in cities."], 1, '全文介绍二手交易平台的流行、省钱减废的好处与售后风险，选 B；A 谈开店、C 与价格常识相反、D 谈垃圾收集，均偏离。', P2, 'Passage 2'),
  q('en5-27', '阅读理解·细节题', 'Why do supporters say the habit saves money and reduces waste?', ["Buyers receive free goods from the platform.", "The platform pays for all repairs.", "Buyers can get working goods at a lower price, and usable items do not become rubbish.", "Users are asked to throw away broken items."], 2, '第二段说好用的东西不必变垃圾，买家低价买到质量不错的商品，选 C；A/B/D 原文均未提及。', P2, 'Passage 2'),
  q('en5-28', '阅读理解·细节题', 'What do platforms advise users to do when there is a fault?', ["Pay the seller by direct transfer.", "Refuse to read the product description.", "Leave the group after the deal.", "Keep messages and pay through the protected channel."], 3, '第三段末句建议保留聊天记录并通过受保护渠道付款，不要直接转账，选 D；A 与原文相反，B/C 不合文意。', P2, 'Passage 2'),
  q('en5-29', '阅读理解·推断题', 'What can be inferred from the final paragraph?', ["Sharing habits may lead to more reasonable spending.", "People no longer buy brand-new objects.", "Second-hand platforms will close in the near future.", "Wasteful spending has already disappeared."], 0, '末段说谨慎分享可能把浪费式消费变成更合理的生活方式，选 A；B“不再买新品”、C“平台将关闭”、D“浪费已消失”均为过度推断。', P2, 'Passage 2'),
  q('en5-30', '阅读理解·词义猜测', 'The word "faults" in paragraph 3 probably means ______.', ["high prices", "hidden problems with the goods", "honest users", "free gifts"], 1, 'faults 指商品隐藏的毛病、瑕疵；high prices 高价、honest users 诚信用户、free gifts 赠品均不符语境。', P2, 'Passage 2'),
  // Part II Passage 3 远程办公沟通
  q('en5-31', '阅读理解·主旨题', 'What is the main idea expressed in the passage?', ["Why video calls are better than face-to-face meetings.", "How to write a report for an online course.", "Communication rules and discipline for remote teams.", "The disadvantages of home offices."], 2, '全文讲远程团队的消息规范、工时约定、会议纪律等沟通规则，选 C；A 比较工具优劣、B 只谈报告写作、D 只谈居家办公缺点，均片面。', P3, 'Passage 3'),
  q('en5-32', '阅读理解·细节题', 'What should a clear message state?', ["The weather, the weekend plan and the user's name.", "The length of the meeting and the number of messages.", "The printer location and the desk next to it.", "The task, the deadline and the responsible person."], 3, '第一段末句说清晰的消息应写明任务、截止时间和负责人，选 D；A/B/C 均为无关信息。', P3, 'Passage 3'),
  q('en5-33', '阅读理解·细节题', 'What is the purpose of setting simple working hours?', ["To protect workers from late-night messages and help them rest.", "To force everyone to chat after midnight.", "To reduce the number of online meetings.", "To confirm that tasks have been read."], 0, '第二段说工时约定保护员工不必回复深夜消息、帮助休息，选 A；B 与原意相反，C/D 不是该规则的目的。', P3, 'Passage 3'),
  q('en5-34', '阅读理解·细节题', 'What are online participants asked to do?', ["Write long threads instead of speaking.", "Prepare the report in advance, speak one at a time and summarize afterward.", "Repeat the meeting several times in writing.", "Avoid writing any record of the call."], 1, '第三段说参会者应提前准备报告、轮流发言、会后写简短小结，选 B；A/C/D 与原文相反。', P3, 'Passage 3'),
  q('en5-35', '阅读理解·观点态度', 'What is the author\'s attitude toward remote teams?', ["Doubtful that they can ever trust each other.", "Rejecting home offices because bonds weaken easily.", "Constructive: steady fair communication and respect can keep the team together.", "Uninterested in the team's internal relations."], 2, '末段作者肯定稳定公平的消息与通话节奏能让团队互相信任，强调尊重的作用，态度建设性，选 C；A/B/D 与原文立场相反。', P3, 'Passage 3'),
  // Part II Passage 4 家务自动化工具
  q('en5-36', '阅读理解·细节题', 'What small automatic tools does paragraph 1 describe?', ["Hand tools sold in ordinary hardware stores.", "Expensive new cars bought for family trips.", "Traditional brooms and cloths kept in the kitchen.", "Robot vacuums, self-running washing machines and smart speakers."], 3, '第一段列举扫地机器人、自动运行的洗衣机和智能音箱，选 D；A/B/C 与原文不符。', P4, 'Passage 4'),
  q('en5-37', '阅读理解·细节题', 'What is the most obvious benefit users mention?', ["Saved time that can be used for rest or reading.", "Lower cost of cooking every meal.", "A larger kitchen for daily chores.", "Fewer visitors at home."], 0, '第二段说最明显的好处是节省时间，可用于饭后休息、读书或打电话，选 A；B/C/D 原文未提及。', P4, 'Passage 4'),
  q('en5-38', '阅读理解·细节题', 'What do buyers need to consider before buying such gadgets?', ["They never need cleaning or batteries.", "They may break down after a year and need regular upkeep.", "They should always be kept in a box.", "They replace every physical chore completely."], 1, '第三段说工具需要定期清洁、电池和稳定网络，有些一年后就损坏，选 B；A 与原文相反，C/D 表述绝对化。', P4, 'Passage 4'),
  q('en5-39', '阅读理解·推断题', 'What can be inferred about the author\'s view on home automation?', ["It should remove every chore from daily life.", "It will soon replace human cooks and gardeners.", "It is useful only when it leaves people energy for study, company and rest.", "It is too expensive for ordinary families forever."], 2, '末段说工具只有在为人留出学习、陪伴和休息的精力时才有意义，选 C；B 与“不应消除所有家务”相反，A/D 为无依据推断。', P4, 'Passage 4'),
  q('en5-40', '阅读理解·推断题', 'What does the expert remind us in the last paragraph?', ["A tidy home matters more than study and rest.", "Gadgets should be bought without checking reviews.", "Automation spreads more slowly than people expect.", "The goal is a home that leaves energy for study, company and rest."], 3, '末段专家提醒，整洁家居只有在让人有余力学习、社交和休息时才有价值，选 D；A 主次颠倒，B 与第三段建议看评价相反，C 原文未提速度。', P4, 'Passage 4'),
  // Part III 完形填空
  q('en5-41', '完形填空', 'Choose the best word for blank 41.', ["friends", "enemies", "customers", "strangers"], 0, '陌生人很快成为朋友，与后文邻居帮助、温暖回复呼应；enemies 敌人、customers 顾客、strangers 陌生人与 become 后语境不符。', CLOZE, 'Cloze · 完形填空'),
  q('en5-42', '完形填空', 'Choose the best word for blank 42.', ["busy", "lonely", "proud", "lucky"], 1, '第一周不发帖、独自看材料，感到孤单 lonely；busy 忙碌、proud 自豪、lucky 幸运均与后文融入过程不符。', CLOZE, 'Cloze · 完形填空'),
  q('en5-43', '完形填空', 'Choose the best word for blank 43.', ["Because", "So", "Although", "Unless"], 2, '尽管组织者一直邀请每位成员分享照片，“我”仍未发帖，转折用 Although；Because 原因、So 结果、Unless 除非均不合逻辑。', CLOZE, 'Cloze · 完形填空'),
  q('en5-44', '完形填空', 'Choose the best word for blank 44.', ["newly", "wrongly", "hardly", "weakly"], 3, '幼苗瘦弱单薄，weakly and thin；newly 刚、wrongly 错误地、hardly 几乎不，不与 thin 并列描写幼苗状态。', CLOZE, 'Cloze · 完形填空'),
  q('en5-45', '完形填空', 'Choose the best word for blank 45.', ["grew", "sold", "bought", "ate"], 0, '退休老师种了多年西红柿，grew tomatoes；sold 卖、bought 买、ate 吃，与“教大家松土”的种菜经验不符。', CLOZE, 'Cloze · 完形填空'),
  q('en5-46', '完形填空', 'Choose the best word for blank 46.', ["Without", "With", "Besides", "Instead of"], 1, 'with coffee in hand 手里拿着咖啡，介词短语作伴随状语；Without 没有、Besides 除……之外、Instead of 代替均不合句意。', CLOZE, 'Cloze · 完形填空'),
  q('en5-47', '完形填空', 'Choose the best word for blank 47.', ["sounded", "remained", "proved", "seemed"], 2, 'his advice proved much more useful 他的建议被证明更有用；sounded 听起来、remained 仍然、seemed 似乎，不与 much more useful 形成“经验证”的含义。', CLOZE, 'Cloze · 完形填空'),
  q('en5-48', '完形填空', 'Choose the best word for blank 48.', ["Before", "While", "Since", "After"], 3, '课程结束后大家约定保留小组、春天互换种子，After 引导时间状语；Before 在……之前、While 当……时、Since 自从均不合先后顺序。', CLOZE, 'Cloze · 完形填空'),
  q('en5-49', '完形填空', 'Choose the best word for blank 49.', ["gained", "missed", "refused", "avoided"], 0, 'gained a sense of belonging 获得归属感；missed 错过、refused 拒绝、avoided 避免，与积极收获的语境相反。', CLOZE, 'Cloze · 完形填空'),
  q('en5-50', '完形填空', 'Choose the best word for blank 50.', ["give up", "take away", "put off", "turn down"], 1, 'take away more than planned 收获超出预期；give up 放弃、put off 推迟、turn down 拒绝，均与“加入小对话”的建议不符。', CLOZE, 'Cloze · 完形填空'),
];

export const ENGLISH_SUBJECTIVE_5: SubjectiveItem[] = [
  {
    id: 'en5-51',
    partId: 'part4',
    no: 51,
    prompt: '众所周知，人工智能将在未来十年深刻改变人们的工作方式。',
    maxScore: 5,
    points: ['There is no doubt that / It is known that', 'artificial intelligence', 'will deeply change', "the way people work", 'in the next ten years'],
    reference: [
      'There is no doubt that artificial intelligence will deeply change the way people work in the next ten years.',
      '可接受：It is known that AI will greatly change people\'s working methods in the coming decade.',
    ],
    tip: '用 There is no doubt that / It is known that 引出主句，从句用将来时并保持陈述语序。',
  },
  {
    id: 'en5-52',
    partId: 'part4',
    no: 52,
    prompt: '我们应当为自己认真完成的每一份作业感到自豪。',
    maxScore: 5,
    points: ['should', 'take pride in', 'every piece of homework', 'completed carefully', 'by ourselves'],
    reference: [
      'We should take pride in every piece of homework we have completed carefully.',
      '可接受：We should take pride in doing our homework carefully on our own.',
    ],
    tip: '“为……感到自豪”用 take pride in (doing) sth.，should 后接动词原形。',
  },
  {
    id: 'en5-53',
    partId: 'part4',
    no: 53,
    prompt: '新款教学设备已于上月投入使用，供全校师生使用。',
    maxScore: 5,
    points: ['new teaching equipment', 'was put into use / was brought into service', 'last month', 'for all the teachers and students', 'of the whole school'],
    reference: [
      'The new teaching equipment was put into use last month for all the teachers and students of the school.',
      '可接受：The new devices were brought into service last month and are available to teachers and students.',
    ],
    tip: '过去时被动 was/were done；“投入使用”用 be put into use，时间状语 last month 放句末。',
  },
  {
    id: 'en5-54',
    partId: 'part4',
    no: 54,
    prompt: '即使考试结果不理想，你也已经在准备过程中收获了很多。',
    maxScore: 5,
    points: ['Even if / Whether...or...', 'the exam result', 'not satisfactory', 'you have already gained a lot', 'during the preparation'],
    reference: [
      'Even if the exam result is not satisfactory, you have already gained a lot during the preparation.',
      '可接受：Whether the result is good or bad, you have learned much while preparing for it.',
    ],
    tip: 'Even if 引导让步状语从句；“收获很多”用 gain a lot，注意主句用现在完成时。',
  },
  {
    id: 'en5-55',
    partId: 'part5',
    no: 55,
    prompt:
      "Online learning has changed the way students prepare for exams. While some learners still prefer printed books, others record every lesson on their phones and review it whenever they have spare time. In my opinion, the best method is the one that fits your daily rhythm. Make full use of the materials at hand, but do not rely on a single tool when a careful note in the evening helps you understand better.",
    maxScore: 10,
    points: [
      'changed the way students prepare for exams',
      'while 对比两种学习习惯',
      'in my opinion',
      'fits your daily rhythm',
      'make full use of the materials at hand',
      'rely on a single tool',
    ],
    reference: [
      '在线学习改变了学生备考的方式。虽然有些学习者仍然偏爱纸质书，但另一些人把每节课录在手机上，一有空就复习。在我看来，最好的方法是适合自己日常节奏的方法。要充分利用手边的材料，但当晚上认真记笔记能帮你更好理解时，不要只依赖单一工具。',
    ],
    tip: '注意 while 对比关系和 in my opinion、make full use of 等词块要译出，主干完整、意思通顺。',
  },
  {
    id: 'en5-56',
    partId: 'part5',
    no: 56,
    prompt:
      'Good communication at work depends more on listening than on speaking loudly. Employees who listen carefully before replying make fewer mistakes and understand their colleagues better. Whether you are writing an email or discussing a plan in a meeting, clear and simple words save everyone\'s time. If a problem is explained early, a team can solve it together before it grows into a crisis.',
    maxScore: 10,
    points: [
      'depends more on listening than on speaking',
      '定语从句 who listen carefully before replying',
      'make fewer mistakes',
      'whether...or... 无论……还是……',
      'is explained early 被动语态',
      'grows into a crisis',
    ],
    reference: [
      '职场上的良好沟通，更多地取决于倾听而非大声表达。在回答之前认真倾听的员工会犯更少的错误，也更能理解同事。无论你是写电子邮件，还是在会议上讨论方案，清晰简洁的措辞都能为大家节省时间。如果问题能及早说清楚，团队就能在它演变成危机之前共同解决。',
    ],
    tip: '注意 more...than 比较结构、who 定语从句与 whether...or... 并列让步要译准，被动 is explained 可译为“被说明/说清楚”。',
  },
  {
    id: 'en5-57',
    partId: 'part6',
    no: 57,
    prompt:
      'Write an essay of about 120 words on the topic "The Value of Lifelong Learning". Your essay should include:\n1. why lifelong learning matters after graduation;\n2. ways to keep learning in daily life;\n3. your suggestions for young people.',
    maxScore: 20,
    points: ['内容要点：3 个要点是否都写到（约 8 分）', '结构与衔接：是否有清楚的开头、主体、结尾，是否使用连接词（约 6 分）', '语言准确性：语法、拼写、用词是否基本正确（约 4 分）', '词数达标：120 词左右、不少于 120 词（约 2 分）'],
    reference: [
      'Lifelong learning has become a necessary habit in modern life. When we graduate from school, our education does not end, because knowledge keeps changing and new skills appear every year. There are many ways to keep learning. We can read books, take short online courses or listen to lectures in our free time. Visiting museums, talking with experienced people and trying a new hobby are also useful forms of study. What matters most is a steady pace, rather than a short period of hard work. For young people, I suggest setting aside a small amount of time every day for self-study. A reader who keeps a curious mind will not fall behind in a fast-changing world. Lifelong learning, in short, brings richer knowledge and a more confident life.',
    ],
    tip: '按 3 个要点分段展开；参考范文不要求逐句相同，词数 120 左右。',
    minWords: 120,
  },
];

export const ENGLISH_QUESTIONS_5: Question[] = QUESTIONS;
