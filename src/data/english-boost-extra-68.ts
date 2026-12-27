// 英语提分专题 68 扩充题库：每档由 4 题扩到 10 题（新增 6 题/档），题目均为自编（非官方真题）。
import type { Question, TierId } from './types';

const SOURCE = '提分技巧自编（非官方真题，据2026-12-26模考失分点设计）';

function make(topic: string) {
  return (
    id: string,
    qtext: string,
    options: string[],
    answer: number,
    explain: string,
    passage?: string,
    passageLabel?: string,
  ): Question => ({
    id,
    topic,
    q: qtext,
    options,
    answer,
    source: SOURCE,
    explain,
    ...(passage ? { passage, passageLabel } : {}),
  });
}

const T68 = '写作 120 词扩容术：观点＋原因＋例子三步扩';
const q68 = make(T68);

export const EN_BOOST_EXTRA_68: Record<TierId, Question[]> = {
  basic: [
    q68(
      'eb68b05',
      '给观点句 "Reading is a useful habit." 补上一个贴切的“原因（Why）”，最恰当的一项是？',
      ['Reading is a useful, useful and very good habit.', 'Reading is a useful habit, so books are made of paper and ink.', 'Reading is a useful habit, because it opens our eyes and helps us learn new things.', 'Reading is a useful habit, and I have two books at home.'],
      2,
      '①正确项对应第二步补原因：because 后解释“开阔眼界、帮助学新知”，直接回答了为什么阅读有用，句型主谓完整。选项第1项只重复堆叠 useful 形容词，没给理由；选项第2项用 so 接“书由纸和墨制成”，因果逻辑不成立；选项第4项“我有两本书在家”与阅读是否有用无关，属跑题细节。',
    ),
    q68(
      'eb68b06',
      '把短句 "I like running." 按“观点＋具体细节（时间、地点、次数）”扩写，最自然正确的一项是？',
      ['I like running, and I jog in the park near my home for twenty minutes three times a week.', 'I like running, running is very nice and interesting to me.', 'I like run, because running runs in the park every morning.', 'I like running, and running is a sport with two shoes.'],
      0,
      '①正确项对应第三步补细节：in the park near my home（地点）、for twenty minutes（时长）、three times a week（次数）具体可感，且保留了原观点。选项第2项只堆 nice 和 interesting，内容空泛；选项第3项 I like run 缺少动名词 -ing，running runs 语义重复别扭；选项第4项“跑步是一项有双鞋的运动”是废话式细节，不能有效支撑观点。',
    ),
    q68(
      'eb68b07',
      '原稿病句 "Reading books make me happy." 改对后自然扩写，正确的一项是？',
      ['Reading books make me happy, because books is good.', 'Reading books makes me happily, so I read at ten.', 'Read books makes me happy, and I read it every day.', 'Reading books makes me happy, so I usually read a short story before bed.'],
      3,
      '①正确项对应先纠错再扩写：动名词短语 Reading books 作主语视为单数，谓语用 makes；形容词 happy 作宾补正确，后接睡前读短篇故事的具体例子。选项第1项保留 make 主谓不一致，且 books is 也错；选项第2项 happily 是副词不能修饰 me 的状态，at ten 信息模糊；选项第3项 Read books makes 中动词原形 Read 不能直接作主语，it 也误指复数 books。',
    ),
    q68(
      'eb68b08',
      '为观点句 "We should take notes in class." 选一句最贴切的原因扩写，正确的一项是？',
      ['We should take notes in class, because notebooks are cheap in the shop.', 'We should take notes in class, because writing down key points helps us review the lesson later.', 'We should take notes in class, because our pens are blue or black.', 'We should take notes in class, and teachers like standing in front.'],
      1,
      '①正确项对应第二步原因与观点强相关：记下重点有助于课后复习，直接解释了上课记笔记的好处。选项第1项“笔记本在店里便宜”与课堂记笔记的学习价值无关；选项第3项只谈文具外观颜色，属于凑词细节；选项第4项“老师喜欢站在前面”与记笔记的作用毫无逻辑联系。',
    ),
    q68(
      'eb68b09',
      '围绕 "Going to bed early is good for students." 补一个含具体时间和数字的例子，最恰当的一项是？',
      ['Going to bed early is very good, healthy and wonderful.', 'Sleep is important for everyone in the world, young or old.', 'For example, I turn off my phone at nine thirty and go to sleep before ten every night.', 'Early bed makes good sleep, good sleep makes early bed.'],
      2,
      '①正确项对应第三步补具体时间细节：nine thirty、before ten 与 every night 给出可感知的作息时间和频率，句型简单正确。选项第1项只堆 good、healthy、wonderful 形容词；选项第2项只是泛泛重复“睡眠重要”，没有例子；选项第4项绕口令式重复 early bed 与 good sleep，既无新信息也无细节。',
    ),
    q68(
      'eb68b10',
      '把含语法错的草稿 "we should protects our eyes" 改对并按三步扩写，最恰当的一项是？',
      ['We should protect our eyes, so we rest them for ten minutes after reading for an hour.', 'We should protects our eyes, because our eyes are very useful for seeing.', 'We should protect our eyes, we only have two eyes on our face.', 'Protect eyes is must, so we should protecting them every day.'],
      0,
      '①正确项对应第一步先纠错、第二三步补细节：情态动词 should 后用原形 protect，so 引出做眼保健操/休息眼睛的具体时长（ten minutes、an hour）。选项第2项保留 protects 错误；选项第3项逗号粘连两句且“两只眼睛在脸上”只是无效陈述而非行动细节；选项第4项 Protect eyes 缺冠词、is must 缺冠词、should protecting 情态后误用 -ing。',
    ),
  ],
  improve: [
    q68(
      'eb68i05',
      '为观点句 "Reading every day improves our writing." 选一个最能支撑它的具体例子，最恰当的一项是？',
      ['For example, reading is much better than watching television at home.', 'For example, after I read short stories for twenty minutes each night, I can use new phrases in my diary.', 'For example, our school library has more than ten thousand books on three floors.', 'For example, I like reading books on sunny days in the park near my house.'],
      1,
      '①正确项对应第三步例子必须精准支撑观点：每晚读短篇故事二十分钟后能在日记里用上新短语，直接证明“每天阅读提升写作”。选项第1项把话题扯成“阅读比看电视好”，偏离写作能力；选项第3项只说图书馆藏书量和楼层数，与“我写作进步”无关；选项第4项只说喜欢在公园晴天读书，有场景却缺少写作提升的结果细节。',
    ),
    q68(
      'eb68i06',
      '观点句是 "We should eat breakfast every day." 下列哪项扩写既充实自然、又没有堆词或跑题？',
      ['Breakfast is good, great, wonderful and important, and morning is a beautiful time of the day.', 'We should eat breakfast every day, and dinner is also important if we eat noodles in the evening.', 'Breakfast is eaten by people in the morning, and morning breakfast is a kind of breakfast.', 'We should eat breakfast every day, because it gives us energy for morning classes; a bowl of porridge and an egg is enough.'],
      3,
      '①正确项对应三步扩句法：保留原观点，because 补“为上午课程供能”的原因，再用一碗粥加一个蛋作具体例子，没有跑题也没有堆词。选项第1项连堆四个近义形容词，内容依然空洞；选项第2项后半句拐去讨论晚饭吃面条，另起话题；选项第3项只是用“早餐是早上吃的早餐”循环定义凑字数，属于无效重复。',
    ),
    q68(
      'eb68i07',
      '原稿病句 "Playing football are good for our healthy." 改对后扩写，最恰当的一项是？',
      ['Playing football is good for our health, because running after the ball builds our legs and teamwork.', 'Playing football are good for our health, and football is played on grass.', 'Play football is good for healthy, so we play football on playground twice.', 'Playing football is well for our health, because footballs are round.'],
      0,
      '①正确项对应先纠错再扩写：动名词 Playing football 作主语配 is，our health 用名词形式，后接锻炼腿部与团队协作的原因。选项第2项保留 are 主谓一致错误；选项第3项 Play football 原形作主语不稳妥（应为 Playing/To play），our healthy 词性错误，twice 缺 a week；选项第4项 is well 误用 well 修饰抽象性质（应为 good），“因为足球是圆的”也不是运动有益健康的原因。',
    ),
    q68(
      'eb68i08',
      '观点句是 "Students should put away their phones before bedtime." 哪一项补充了最合理、不跑题的原因？',
      ['because phones are expensive and their cases come in many colors.', 'because bedtime is a time when students should put away phones.', 'because the bright screen keeps our brain active and makes it harder to fall asleep.', 'because putting phones away makes our bedrooms look much tidier than ever.'],
      2,
      '①正确项对应第二步原因真实解释观点：屏幕亮光让大脑兴奋、更难入睡，科学合理地解释了睡前收手机的必要性。选项第1项说手机贵、壳颜色多，与睡前使用手机的弊端无关；选项第2项用“睡前应该收手机，因为睡觉时间要收手机”同义循环；选项第4项说收手机让卧室更整洁，只是次要联想而非针对睡眠健康的核心原因。',
    ),
    q68(
      'eb68i09',
      '为观点 "Reviewing lessons after class helps us learn better." 选“观点＋原因＋例子”三要素齐全且语法无误的扩写，正确的一项是？',
      ['Reviewing lessons helps us, because reviewing is review, for example we review.', 'We should review lessons, so review is good and students are happy every day.', 'Review lessons helps us learn, because memory is weak, for example ten minutes.', 'Reviewing lessons after class helps us learn better, because going over notes refreshes weak memory; for example, we can spend fifteen minutes retelling new formulas before dinner.'],
      3,
      '①正确项三要素完整：观点 Reviewing lessons… 动名词单数配 helps，原因 going over notes refreshes weak memory 主谓一致，例子 fifteen minutes 与 retelling new formulas 具体可操作。选项第1项原因和例子都在原地打转（review is review / we review），没有真实理由；选项第2项句型简单粘连，缺具体例子；选项第3项 Review lessons 原形作主语不当，memory is weak 表述绝对，ten minutes 没说是做什么的具体例子。',
    ),
    q68(
      'eb68i10',
      '原稿想表达每周锻炼两次，却写成 "I exercise twice a week, that is to say, I exercise every day." 修正矛盾并补地点细节，最恰当的一项是？',
      ['I exercise twice a week, and every day I exercise in the morning and evening.', 'I exercise twice a week, for example on Tuesday and Saturday afternoons at the school gym.', 'I exercise twice a week, because twice means every day in a week.', 'I exercise every day twice, so twice a week is my daily habit.'],
      1,
      '①正确项统一频率与逻辑：删掉“等于每天锻炼”的矛盾解释，保留 twice a week，并用 Tuesday and Saturday afternoons 与 school gym 给出具体星期与地点细节。选项第1项保留了 every day，与 twice a week 依旧冲突；选项第3项说 twice 等于 every day，逻辑硬伤；选项第4项 every day twice 与 twice a week 自相矛盾，daily habit 也指“每天的习惯”，频率概念混乱。',
    ),
  ],
  challenge: [
    q68(
      'eb68c05',
      '要把一段只写了“First, we should read regularly. Second, we should read widely.”（约35词）的阅读主题提纲自然扩到120词左右，最合理的扩写段落是？',
      ['First, reading is good. Reading is very important and useful. Second, we should read more books and more newspapers.', 'First, we should read regularly. Second, we should read widely. Third, we should buy expensive pens and join a dance club.', 'First, we should read regular and wide. Reading books make us clever, so clever people read book every day.', 'First, we should read regularly. Because a fixed reading time builds a habit, we can read for twenty minutes before bed each night. Second, we should read widely. Reading different kinds of books gives us fresh ideas; for example, we can finish one history story and one science article every weekend.'],
      3,
      '①正确项对应三步扩句法逐项展开：两个原要点完整保留，各补 because 原因（固定时间养成习惯、不同书类带来新思路）和具体细节（睡前二十分钟、每周一篇历史故事加一篇科普文章），无语法错误。选项第1项只重复 good 和 important 形容词，内容空洞；选项第2项新增了原提纲没有的“买贵钢笔、加舞蹈社”，严重跑题；选项第3项 regular 与 wide 词性误用（修饰 read 应用副词），books make 主谓一致也错。',
    ),
    q68(
      'eb68c06',
      '下列哪一个扩写段落属于“看似写了很多词，实则循环重复、没有原因也没有具体细节的无效堆词”？',
      ['Reading helps me relax. After two hours of homework, I feel tired, so I read a light story for fifteen minutes on the balcony.', 'I like swimming very much. Last summer I swam at the city pool three times a week, and each swim lasted forty minutes.', 'A healthy body is good. Good health is very important. Important health makes us healthy, and being healthy is a good thing for our life.', 'We should listen carefully in class, because clear notes and full attention save us time when we review at home in the evening.'],
      2,
      '①正确项对应避坑三“只加形容词/同义重复不算扩写”：C 项反复围绕 good health、important health、being healthy 打转，字数看似不少，却没有解释任何具体原因，也没有任何可感知的例子。其余 A（第1项）、B（第2项）、D（第4项）都分别给出了明确原因（作业后放松、省复习时间）或具体时间数字细节（每周三次每次四十分钟、在阳台读十五分钟），不属于无效堆词。',
    ),
    q68(
      'eb68c07',
      '为观点 "Getting enough sleep helps us study well." 选择语法零错误、细节具体且用词稳妥的扩写句，正确的一项是？',
      ['Getting enough sleep help us study good, because eight hours make us cleverer than other students.', 'Getting enough sleep helps us stay focused in class, because our brains rest at night; for example, seven to eight hours of sleep keeps me awake during morning lessons.', 'If we sleeps enough, we can studies more better and gets good marks easily.', 'Sleep enough is a must for every student, so sleep eight hours is must too.'],
      1,
      '①正确项对应第四步回读核对：动名词 Getting enough sleep 配 helps，our brains rest at night 给出生理原因，seven to eight hours 与 morning lessons 给出具体数字细节，比较级和形容词全对。选项第1项 helps 误写 help、study good 误用形容词，且“比别的同学更聪明”夸大因果；选项第3项 sleeps、studies、gets 在情态动词后误加 -s，more better 比较级重复；选项第4项 Sleep enough is a must 中式语序，is must 缺冠词。',
    ),
    q68(
      'eb68c08',
      '草稿里有一句时态与主谓都错的句子："Yesterday I exercise every day because it make me strong." 按“改对＋扩例子”修正，最恰当的一项是？',
      ['I exercise regularly because it makes me strong; for example, I skip rope for fifteen minutes in the playground after school.', 'Yesterday I exercise every day because it makes me strong, so I did sports at five.', 'I exercise every day yesterday because it make me strong and healthy.', 'Because exercise makes strong, yesterday I am exercising every day for fifteen minutes.'],
      0,
      '①正确项对应第一步先纠错、第三步补例子：删掉与 every day 冲突的 Yesterday，用一般现在时 I exercise… it makes 表示日常习惯与客观效果，再补放学后跳绳十五分钟的具体例子。选项第2项保留 Yesterday 与 every day 冲突，exercise 原形也不配 yesterday；选项第3项保留 yesterday 且 make 未变三单；选项第4项 yesterday 与 am exercising 进行时及 every day 自相矛盾，makes strong 中间缺宾语。',
    ),
    q68(
      'eb68c09',
      '观点句是 "Keeping a small notebook for new words makes vocabulary review easier." 下列哪一组细节例子最贴切、最支持这个观点？',
      ['For example, a notebook is small, so it can be red, blue, green, black or white.', 'For example, when I meet ten new words in a story, I write them in a pocket notebook and test myself with it on the bus.', 'For example, many students buy expensive dictionaries, and dictionaries have thousands of pages.', 'For example, reviewing vocabulary is easier than grammar, so notebooks help everyone get full marks.'],
      1,
      '①正确项对应例子要具体支撑“小本子让复习更容易”：在故事遇到十个生词记进口袋本、坐公交时用它自测，把便携性和复习场景都写具体了。选项第1项只列举笔记本颜色，没有使用与复习细节；选项第3项转而谈买贵词典，对象偏离了“小单词本”；选项第4项空喊“更容易、考满分”，没有可感知的动作细节，还暗含绝对化承诺。',
    ),
    q68(
      'eb68c10',
      '下列关于“运动与健康”的扩写小段落中，要点集中、三步扩写到位且句型正确的一项是？',
      ['We should do sports, because health is good. For example, playing sports is good for us, and we can do it in many places.', 'We should do sports. Last weekend I visited my grandparents by train and ate delicious noodles there with my cousins.', 'Do sports is very important, we must doing sport twice a week. Sport keep us health and happy every day.', 'We should do sports regularly, because exercise keeps our heart strong. For example, we can ride a bike along the river twice a week or walk briskly for half an hour after dinner.'],
      3,
      '①正确项观点、原因（锻炼让心脏强壮）、例子（沿河骑车每周两次或饭后快走半小时）层层相扣，情态动词后用原形，句型简单无误。选项第1项原因写 health is good 属同义反复，例子 do it in many places 空泛无具体细节；选项第2项跑去写周末坐火车看祖父母、吃面条，与运动主题完全跑题；选项第3项 Do sports is 动名词未用 -ing，must doing 情态后误接 -ing，Sport keep 主谓不一致，health 误作形容词。',
    ),
  ],
};
