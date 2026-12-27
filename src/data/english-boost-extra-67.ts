// 英语提分专题 67 扩充题库：每档由 4 题扩到 10 题（新增 6 题/档），题目均为自编（非官方真题）。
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

const T67 = '英译汉：四层剥洋葱断句与短语意译';
const q67 = make(T67);

export const EN_BOOST_EXTRA_67: Record<TierId, Question[]> = {
  basic: [
    q67(
      'eb67b05',
      '后置定语 <code>built in 1998</code> 最恰当的中文处理是哪一项？原句：The stone bridge built in 1998 connects the two villages.',
      ['石桥建于1998年，连接两个村庄', '桥在1998年被两个村庄连接', '1998年建成的石桥（后置定语前置）', '建于1998年的两个村庄之间的石桥'],
      2,
      '①正确项对应第三步定语前置：built in 1998 是过去分词短语后置修饰 stone bridge，译成“1998年建成的石桥”最自然。选项第1项拆成独立句“石桥建于1998年”丢掉了定语与主干的修饰关系；选项第2项把 bridge 与 villages 的施受方向译反；选项第4项错把 two villages 当成桥建成的时间地点背景，修饰对象混乱。',
    ),
    q67(
      'eb67b06',
      '被动结构 <code>were collected by local volunteers</code> 在本句中最自然的译法是？原句：Used books were collected by local volunteers for the village school.',
      ['由当地志愿者收集（或当地志愿者收集了这些旧书）', '被当地志愿者收集着去上学', '当地志愿者被旧书收集了起来', '这些旧书主动收集了当地志愿者'],
      0,
      '①正确项对应第四步被动灵活译：were collected by… 可译“由当地志愿者收集”，也可整体换成主动句“当地志愿者收集了这些旧书”。选项第2项硬加“被”字又误加“去上学”，意思别扭；选项第3项把 volunteers 和 books 的主被动关系颠倒；选项第4项让“旧书”发出“收集”动作，违背常识与原文施受关系。',
    ),
    q67(
      'eb67b07',
      '句中 <code>keep an eye on</code> 最恰当的中文译文是哪一项？原句：Could you keep an eye on my bag while I buy a ticket?',
      ['用眼睛一直盯着我的包', '保持我的眼睛睁着看包', '回头看一眼我的包', '帮忙留意一下我的包'],
      3,
      '①正确项对应第四步短语整体意译：keep an eye on 在请人看东西的日常语境中意为“帮忙留意、照看”。选项第1项按字面硬译成“盯着”，语气不自然且生硬；选项第2项把 keep 拆成“保持眼睛睁着”，逐字硬拼；选项第3项误把 on 理解成回头，丢失了持续留意的含义。',
    ),
    q67(
      'eb67b08',
      '插入语 <code>to be honest</code> 最恰当的翻译处理是哪一项？原句：The journey, to be honest, was longer than we had expected.',
      [
          '说实话，这趟旅程比我们预想的要长',
          '这次旅行诚实地比预期更长',
          '这次诚实的旅行比我们想的要长',
          '比预想的旅行更长，是为了诚实',
        ],
      0,
      '①正确项对应第二步剥离插入语：to be honest 是独立插入语，修饰全句语气，译成“说实话”放在句首或句中最通顺，主干是 The journey was longer than we had expected。选项第2项与第3项把插入语当成修饰 journey 的定语或方式状语，“诚实的旅行”搭配不当；选项第4项把插入语扭曲成目的状语“为了诚实”，原意全失。',
    ),
    q67(
      'eb67b09',
      '状语从句中的 <code>unless</code> 在本句中最恰当的译法是哪一项？原句：You will miss the last bus unless you leave the office now.',
      ['当你离开办公室的时候', '除非你离开办公室，否则会错过末班车（否则就不……）', '因为你现在离开办公室', '只要你离开办公室，就不会错过末班车'],
      1,
      '①正确项对应第四步状语从句逻辑转换：unless 相当于 if…not，表示“除非……否则就不……”，条件与结果方向完整。选项第1项误当成 when 时间状语，丢掉条件关系；选项第3项误当成 because 原因状语，因果颠倒；选项第4项错译成“只要”这一充分条件，把“不离开就错过”的反向条件弄反了。',
    ),
    q67(
      'eb67b10',
      '抽象名词短语 <code>The arrival of the new doctor</code> 在本句中最通顺的译法是？原句：The arrival of the new doctor brought fresh hope to the mountain village.',
      ['新医生的到来（或新医生来了，这件事）', '新医生的到达动作发生在山村', '到达的新医生是新鲜的希望', '山村把新医生带到了希望里'],
      0,
      '①正确项对应抽象名词转译：arrival 是 arrive 的名词形式，中文习惯用主谓或动词性表达“新医生的到来”，与 brought hope 搭配自然。选项第2项“到达动作发生在山村”生硬机械，画蛇添足；选项第3项把后置 of 短语错当主语，句子主干译散；选项第4项把主语 the arrival 错换成了“山村”，施受关系完全颠倒。',
    ),
  ],
  improve: [
    q67(
      'eb67i05',
      '下列译文最通顺完整的一项是？原句：The small town, which used to be quiet and poor, has now become a busy tourist center.',
      [
          '这个小镇过去安静贫穷，现在变成了繁忙的旅游中心，这很重要',
          '这座小镇曾经使用安静和贫穷，现在成为了忙碌的游客中心',
          '这座曾经安静而贫穷的小镇，如今已成为热闹的旅游中心',
          '曾经是安静贫穷的这座小镇，如今游客中心已经很忙了',
        ],
      2,
      '①正确项对应第一至三步拆非限制性定语从句并前置：主干 The small town has become a tourist center，which 从句用 used to be 补充小镇过去的面貌，整体译成“曾经安静而贫穷的小镇，如今已成为……”。选项第1项句尾多加了原文没有的“这很重要”；选项第2项把 used to 误译成“使用”，tourist center 也误译成“游客中心”；选项第4项把后半句重心改成“游客中心已经很忙”，主语与谓语搭配错位。',
    ),
    q67(
      'eb67i06',
      '句中代词 <code>him</code> 最准确的回指译法是哪一项？原句：Tom missed the early train because his brother did not wake him up in time.',
      ['指代 his brother（汤姆的哥哥或弟弟）', '指代 the early train（早班火车）', '不需要回指，直接译成英文 him 即可', '指代主句的 Tom（汤姆没醒，因他兄弟没及时叫醒他）'],
      3,
      '①正确项对应第四步代词回指：从句主语是 his brother（叫醒人的动作发出者），没赶上火车的是 Tom，所以 him 回指主句宾语 Tom，中文再点明一次避免歧义。选项第1项把叫醒别人的施事者错当成被叫醒的人；选项第2项把指人代词 him 错指无生命的 train；选项第3项在汉译英译文中保留英文代词，属于未完成翻译。',
    ),
    q67(
      'eb67i07',
      '句中生词 <code>affordable</code> 根据上下文最恰当的意译是哪一项？原句：Many young workers move to the suburbs because the rent there is more affordable.',
      ['负担得起的、租金相对便宜', '可以大声喧哗的', '需要提前很久预约的', '装饰华丽昂贵的'],
      0,
      '①正确项对应第四步据上下文和构词法意译：afford 是“负担得起”，-able 表“可……的”，上下文讲年轻工人搬到郊区的原因是房租压力，故 affordable rent 指“负担得起、相对便宜”。选项第2项把词形联想成与喧闹有关，毫无语境依据；选项第3项把租房流程臆想成预约制；选项第4项“昂贵”与搬去郊区省钱的原因正好相反。',
    ),
    q67(
      'eb67i08',
      '抽象名词短语 <code>His sudden departure</code> 最通顺的中文处理是哪一项？原句：His sudden departure before the meeting ended surprised all the guests.',
      ['他出乎意料的缺席，使所有客人惊讶地结束了会议', '他留下的突然离开，客人们都感到惊讶', '他突然离开（他提前离开了会议），这让所有客人都很惊讶', '客人们突然离开了他，这令会议很惊讶'],
      2,
      '①正确项对应抽象名词转动词与定语处理：departure 是名词“离开”，中文译成主谓结构“他突然离开”最自然，before 从句补充说明离开的时机。选项第1项 departure 是“提前离开”，不是整个会议没参加的“缺席”，且“客人惊讶地结束会议”混淆了宾语从句；选项第2项“留下的突然离开”自相矛盾；选项第4项把施受关系反转成客人离开了他。',
    ),
    q67(
      'eb67i09',
      '下列译文最通顺完整的一项是？原句：The wooden bridge over the stream was repaired by the villagers last winter.',
      ['这座木桥被村民们去年冬天修理溪流，很通顺', '去年冬天，村民们修理了溪流上面的一座木桥（被动转主动）', '木桥在小溪上面被修理，村民们去年冬天很冷', '村民们被木桥修理了，在去年冬天的溪流上'],
      1,
      '①正确项对应被动转主动与定语前置：主干 The wooden bridge was repaired by the villagers，over the stream 前置成“溪流上面的”，转主动句“村民们修理了……”流畅地道。选项第1项后半句“修理溪流”是原文没有的乱搭配；选项第3项“村民们去年冬天很冷”无中生有，拆散了被动结构；选项第4项“村民们被木桥修理了”把施受双方完全颠倒。',
    ),
    q67(
      'eb67i10',
      '句中 <code>in case</code> 引导从句时最恰当的中文译文是哪一项？原句：Take a light jacket with you in case the evening turns cold.',
      ['只要傍晚变冷，就带上外套', '以防傍晚转凉（万一冷了可以穿）', '因为傍晚已经很冷了', '如果傍晚不冷，就不要带外套'],
      1,
      '①正确项对应状语从句逻辑专项：in case 在此表防备目的，意为“以防、万一”，说明提前带外套是为了防备变冷。选项第1项把 in case 误读成 as long as“只要”或时间条件；选项第3项用“因为已经很冷”把未然防备改成了已然原因；选项第4项自行推出否定条件“如果不冷就不要带”，添加了原句没有的限制。',
    ),
  ],
  challenge: [
    q67(
      'eb67c05',
      '下列译文最通顺完整的一项是？原句：The method developed by these scientists, though simple, has saved thousands of lives.',
      ['这些科学家发展了方法，虽然很简单，但是拯救了数以千计的生命', '这个方法由科学家们发展，虽然简单，千万人的生命被它救了', '虽然简单但已被挽救了数千条生命的科学家们开发的方法', '这些科学家研发的方法虽然简单，却已挽救了成千上万人的生命'],
      3,
      '①正确项对应全流程剥洋葱：主干 The method has saved thousands of lives；developed by… 是后置定语前置成“研发的”；插入让步 though simple 译成“虽然简单”放在主语后或主句前，时态 has saved 译出“已”。选项第1项把过去分词 developed 误读成谓语“发展了方法”，主宾混淆；选项第2项保留生硬被动“千万人的生命被它救了”，翻译腔重；选项第3项则把让步从句硬塞进定语里，变成“被挽救了生命的方法”，逻辑荒谬。',
    ),
    q67(
      'eb67c06',
      '句中熟词僻义 <code>weather</code> 在本句中最恰当的意译是哪一项？原句：The small company managed to weather the economic storm by cutting unnecessary costs.',
      ['给经济风暴预报天气', '在坏天气里出门送货', '平安度过、经受住（经济风暴）', '改变天气来降低成本'],
      2,
      '①正确项对应生词熟词僻义结合语境意译：weather 在此作动词，宾语是比喻义的 economic storm（经济风暴），manage to 表“成功做到”，整体意译为“平安度过、经受住”。选项第1项按名词本义“天气”直译成预报天气，不通；选项第2项把 storm 当成自然风雨出门送货，脱离经济语境；选项第4项把 weather 误当成“改变天气”，原意完全扭曲。',
    ),
    q67(
      'eb67c07',
      '句中替代词 <code>those</code> 的回指译法最恰当的是哪一项？原句：The rooms on the top floor are much brighter than those in the basement.',
      ['指代顶楼，顶楼房间比顶楼亮', '指代 basements，地下室比顶楼亮', 'those 无需译出，直接写“比那些亮”就行', '回指 the rooms（房间），译成“比地下室的房间更明亮”'],
      3,
      '①正确项对应代词/替代词回指补全：those 替代前面出现过的复数名词 rooms，避免重复，中文习惯把比较对象说完整“比地下室的房间更明亮”。选项第1项错把 rooms 回指成 floor，造成“顶楼比顶楼亮”的同义反复；选项第2项把 those 错指成 basement，主宾颠倒；选项第3项生硬保留“那些”，读者看不出具体指什么，代词未落实。',
    ),
    q67(
      'eb67c08',
      '句型 <code>The harder…, the fewer…</code> 在本句中最通顺的译文是哪一项？原句：The harder you practise, the fewer mistakes you will make.',
      ['尽管你练得很难，但你犯的错误更少', '你越刻苦练习，犯的错误就越少', '你练习得很努力，所以硬错误会变少', '除非你更努力练习，否则错误才不会少'],
      1,
      '①正确项对应比较结构“the + 比较级…, the + 比较级…”的逻辑转换：该句型意为“越……就越……”，harder 在此指练习更刻苦，fewer mistakes 指错误更少。选项第1项误译成“尽管”让步关系；选项第3项把 harder 按字面错译成“硬错误”，且语序生硬；选项第4项改写成 unless 条件句后逻辑混乱，“错误才不会少”与原意相反。',
    ),
    q67(
      'eb67c09',
      '分词状语 <code>Hearing the good news</code> 在全句中最恰当的处理是哪一项？原句：Hearing the good news, all the students in the classroom began to clap their hands.',
      ['听到好消息的学生，在教室里所有的手都开始鼓掌', '听到这个好消息，教室里所有学生都鼓起掌来（译作时间/原因状语）', '好消息被学生们听到，教室里的学生拍起了手', '学生们边听好消息边把手放在教室里'],
      1,
      '①正确项对应分词短语作状语的意译：Hearing 的逻辑主语就是主句的 all the students，译成时间或原因状语“听到这个好消息”后接完整主句最通顺。选项第1项把分词状语硬塞进“的学生”当定语，又把 hands 当主语，句子散架；选项第3项画蛇添足加“被”，句式生硬；选项第4项把 clap hands 误译成“把手放在教室里”，动作细节全错。',
    ),
    q67(
      'eb67c10',
      '下列译文最通顺完整的一项是？原句：The ancient bridge, which is under repair, is expected to reopen to visitors next month.',
      ['这座古桥正在修理，它期待下个月重新向游客开放', '古桥被期待下个月开放，因为它正在维修中', '下个月游客被期待着参观正在修理的古桥', '这座正在维修的古桥预计下个月重新向游客开放'],
      3,
      '①正确项对应被动转主动、非限制性定语前置与 be expected to 的习惯译法：is expected to 在中文里自然译成“预计会……”，which is under repair 前置成“正在维修的”修饰古桥。选项第1项把 is expected 硬译成桥自己“期待”，拟人错误且语序啰嗦；选项第2项“古桥被期待”翻译腔重，并把因果关系强加进来（原文 from 只是并列信息而非原因）；选项第3项让“游客”成为被期待的主语，句法与原句完全对不上。',
    ),
  ],
};
