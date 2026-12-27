// 英语失分提分专题 61—65：依据王依然 2026-12-26 学位英语模考错题定制，题目均为自编（非官方真题）。
// 本文件为提分卡片与三档练习数据，结构对齐 course.ts 的 Module / types.ts 的 Question。
import type { Module } from './course';
import type { Question } from './types';

const Q_SOURCE = '提分技巧自编（非官方真题，据2026-12-26模考失分点设计）';
const CARD_SOURCE = '提分技巧自编（非官方真题，据王依然2026-12-26学位英语模考错题定制）';

function q(
  id: string,
  topic: string,
  qtext: string,
  options: string[],
  answer: number,
  explain: string,
  passage?: string,
  passageLabel?: string,
): Question {
  return {
    id,
    topic,
    q: qtext,
    options,
    answer,
    source: Q_SOURCE,
    explain,
    ...(passage ? { passage, passageLabel } : {}),
  };
}

export const BOOST_61_65: Module[] = [
  {
    id: 61,
    no: '61',
    title: '汉译英四步法与“绝不空题”保命术',
    sub: '专治汉译英 8/20：句型 + 时态被动 + 兜底句',
    minutes: '40 分钟',
    source: CARD_SOURCE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先定时态语态再套句型，写不出就用简单短句兜底，绝不留空题。',
    content:
      '<p class="lead"><b>一句话口诀：先搭主干定时态，套定句型补搭配，写不出也绝不空着。</b></p>' +
      '<table><thead><tr><th>步骤</th><th>考场动作</th><th>一句话说明</th></tr></thead><tbody>' +
      '<tr><td>1</td><td>圈主语与时态标志</td><td>先找中文主语和动作，圈出 next year、last year 等时间词</td></tr>' +
      '<tr><td>2</td><td>套固定句型搭框架</td><td>据说、据报道等先写固定句型，再往框架里填内容</td></tr>' +
      '<tr><td>3</td><td>定时态语态补搭配</td><td>过去事用过去时，被动用 be done</td></tr>' +
      '<tr><td>4</td><td>兜底成句通读检查</td><td>生词换简单词写短句，查单复数与介词</td></tr>' +
      '</tbody></table>' +
      '<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="汉译英四步流程示意">' +
      '<rect x="10" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="85" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">定时态语态</text>' +
      '<text x="170" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="180" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="255" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">套固定句型</text>' +
      '<text x="340" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="350" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="425" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">补搭配宾语</text>' +
      '<text x="510" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="520" y="18" width="150" height="54" rx="10" fill="#fff3e6" stroke="#f0a04b"/>' +
      '<text x="595" y="50" text-anchor="middle" font-size="13" fill="#7a4a12">兜底成句</text>' +
      '</svg>' +
      '<h3>① 一句话口诀与适用题型</h3>' +
      '<p>这张卡专门帮你对付汉译英：卷子上 4 句中文要译成英文，阅卷按给分点打分——句型对不对、时态对不对、被动用没用、搭配准不准，各占一部分分。做题时先看有没有“据说、据报道、应该、坚持”这类现成说法，有的话先套它的固定句型；句子里出现 next year、last year、at the moment、two hours 这类时间词，先想清楚是现在、过去还是将来；如果主语是被别人作用到的一方（比如航班、图书馆、铁路、信件），就要想到用被动。</p>' +
      '<p>几个词说人话：被动＝主语是“被……”的那一方，比如“航班被延误”；陈述语序＝主语在前、动词在后，像平时说话那样不倒过来；固定句型＝一套不能拆改的现成搭配，先把框架写出来，再往里填内容。怎么认出这种题：题干给中文句子让你译成英文，或选择题让你挑一个结构、时态、语态都正确的译文。</p>' +
      '<h3>② 3—4 步考场操作流程</h3>' +
      '<p><b>第一步：圈出主语和时间标志。</b>读中文句，先圈出主语是谁、核心动作是什么、时间词是哪个，先把“现在 / 过去 / 将来”这个基准时间定下来；时间词看不清时，就按句意判断：事情已经发生、现在的习惯，还是将来的打算。</p>' +
      '<p><b>第二步：套固定句型。</b>“据说、据报道”用 It is said that / It is reported that；“因为……”用 Because of 加名词短语，或用 Because 引导从句。注意：because 和 so 不能在同一句里连用，although 和 but 也不能连用。</p>' +
      '<p><b>第三步：定时态语态、补搭配。</b>过去发生的事用过去时；被动用 be 加过去分词，be 的形式由时间词决定；动词和介词、宾语按成套词块补全，别凭中式语感自己凑伙伴词。</p>' +
      '<p><b>第四步：兜底成句，通读一遍。</b>遇到生词就换成自己会的简单词，先写出主谓宾完整的短句；通读一遍，检查连词有没有重复、主谓单复数是否一致、介词和宾语齐不齐。</p>' +
      '<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>' +
      '<ul>' +
      '<li><b>原题 en2-51（得 2/5）</b>：原句 <code>It\'s says the company will be open the part company in Shanghai next year.</code> → 改对后 <code>It is said that the company will open a new branch in Shanghai next year.</code> → 一句话为什么：句型混写，要拆成 It is said that 固定句型加 will open 主动；branch 是分公司，part company 是错误搭配。</li>' +
      '<li><b>原题 en2-53（得 2/5）</b>：原句 <code>Because the weather is bad, so the flight is delay two hours.</code> → 改对后 <code>Because of the bad weather, the flight was delayed for two hours.</code> → 一句话为什么：because 与 so 不连用；过去事件用过去时；航班被延误用 was delayed；持续多久要补 for。</li>' +
      '<li><b>原题 en2-54（空题 0/5）</b>：考场上未作答 → 参考句 <code>Whatever difficulties you meet, don\'t give up easily.</code>，简单句兜底可写 <code>We should never give up when we meet difficulties.</code> → 一句话为什么：写简单句也能拿部分分，留空等于直接放弃这 5 分。</li>' +
      '<li><b>全新示范</b>：“坚持练习，你一定会在这次考试中带来改变。” → <code>Keep practicing, and you will make a difference in this exam.</code> → 先写祈使句加 and 连接将来句，make a difference 是固定词块。</li>' +
      '</ul>' +
      '<p>失分小结：51 得 2/5（失 3 分）、52 得 4/5（失 1 分）、53 得 2/5（失 3 分）、54 空题 0/5（失 5 分），四题一共得 8/20、丢了 12 分（3+1+3+5=12），是这次模考最疼的一块。要先堵住四个口子：句型混写、连词重复、被动写不完整、还有空着不写。</p>' +
      '<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>' +
      '<ul>' +
      '<li>避坑一：because 和 so、although 和 but 不要在同一句里连用，一句只留一个连词；两个谓语之间必须有连词或正确结构。</li>' +
      '<li>避坑二：别漏 be 动词，也别把过去分词写成原形；被动必须 be 加过去分词同时齐全，be 的形式要和时间词对得上。</li>' +
      '<li>避坑三：别凭中式语感凑搭配，比如 make a good habit、give back society；先回忆成套词块，再填介词和宾语。</li>' +
      '</ul>' +
      '<p>建议用时：每句翻译控制在 3 分钟内；一句卡住超过 1 分钟，先写主谓宾兜底短句，做完别的题再回来润色。提分逻辑：这张卡针对汉译英 8/20 暴露出的句型、时态、被动和空题四类丢分；四步法把“想到什么写什么”换成“按步成句”，哪怕句式简单，结构完整也能拿到部分给分。模拟目标：汉译英从 8 分冲 12—16 分；能提多少看平时练得扎不扎实，目标仅供参考，不承诺一定涨分。</p>' +
      '<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：希赛网《成人学士学位英语重点复习技巧》 <code>https://www.educity.cn/chengkao/8931.html</code>；自考生学位网《英译汉/汉译英答题方法：使用正确句型》 <code>https://xuewei.zikaosw.cn/news/13005.html</code>；国开非英语专业学位英语《翻译》辅导讲义 PDF <code>https://cdn.yun.sooce.cn/6/21979/pdf/1698052581262e8853968c26514a80e8baa35c5fbec83.pdf</code>；山东省成教学位英语《通关宝典》PDF <code>https://files.tianyiwangxiao.com/2026/5/e755236281c34aa585752f6d274b31d5.pdf</code>。</div>',
    mini: q(
      'eb61m',
      '汉译英四步法与“绝不空题”保命术',
      '选出句子结构、时态与语态都正确的英文译文：据说这家公司明年将在上海开设一家新分公司。',
      [
        'It is said that the company will open a new branch in Shanghai next year.',
        "It's says the company will be open the part company in Shanghai next year.",
        'It says that the company opened a new branch in Shanghai next year.',
        'Because the company will open a new branch, so it is in Shanghai next year.',
      ],
      0,
      '①正确项（It is said that the company will open a new branch...）对应第二步套固定句型：It is said that 是“据说”的固定框架，will open 表将来主动，branch 意为分公司。干扰项第二项把框架混写成 It\'s says，且 open 误用被动 be open、part company 搭配错误；干扰项第三项 It says that 表“上面写着”，opened 过去时与 next year 将来时间冲突；干扰项第四项 because 与 so 同句连用，逻辑结构混乱。',
    ),
    levels: {
      basic: [
        q(
          'eb61b01',
          '汉译英四步法与“绝不空题”保命术',
          '选出“因为天气恶劣，航班延误了两个小时”结构正确的译文。',
          [
            'Because of the bad weather, the flight was delayed for two hours.',
            'Because the weather is bad, so the flight is delay two hours.',
            'Because the bad weather, the flight delayed two hours ago.',
            'The flight was delay because of bad weather in two hours.',
          ],
          0,
          '①正确项（Because of the bad weather, the flight was delayed for two hours.）对应第三步：Because of 加名词短语，航班是被延误用 was delayed，持续多久补 for。干扰项第二项 because 与 so 连用，is delay 缺 be 与过去分词；干扰项第三项 Because 后直接跟名词短语结构错误，delayed 前缺 be 动词；干扰项第四项 was delay 未用过去分词，in two hours 表将来两小时后，与“已延误两小时”句意冲突。',
        ),
        q(
          'eb61b02',
          '汉译英四步法与“绝不空题”保命术',
          '兜底题：表达“遇到困难时我们绝不轻易放弃”，哪种写法句子最完整、最不易出错？',
          [
            'Give up not easily when meet difficulties.',
            'We should never give up when we meet difficulties.',
            'Never easy give up in difficulties meet.',
            'Meet difficulties, don\'t give up easy no matter.',
          ],
          1,
          '①正确项（We should never give up when we meet difficulties.）对应第四步兜底成句：主谓宾完整，when 从句主语与谓语齐全，never 修饰动词短语。干扰项第一项缺主语，when 从句也缺主语；干扰项第三项副词语序错误，动词与宾语被拆散；干扰项第四项状语结构混乱，easy 应为副词 easily，no matter 后缺从句引导词。',
        ),
        q(
          'eb61b03',
          '汉译英四步法与“绝不空题”保命术',
          '选出“她已经养成每天早起的习惯”搭配正确的译文。',
          [
            'She has made a good habit of getting up early every day.',
            'She has done a habit to get up early every day.',
            'She has developed a good habit of getting up early every day.',
            'She has made a good habit to early rise every day.',
          ],
          2,
          '①正确项（She has developed a good habit of getting up early...）对应第三步补搭配：develop/form a good habit of doing 是“养成做某事的习惯”固定词块，of 后接动名词。干扰项第一项 make a habit 是中式搭配，标准动词为 develop 或 form；干扰项第二项 do a habit 搭配错误，to get up 结构也不符；干扰项第四项搭配错误，early rise 语序不当，缺动名词形式。',
        ),
        q(
          'eb61b04',
          '汉译英四步法与“绝不空题”保命术',
          '选出“志愿者们想回馈社会”译文正确的一项。',
          [
            'The volunteers want to give back to the society to it.',
            'The volunteers want to give back society in return.',
            'The volunteers want to return back the society.',
            'The volunteers want to give back to society.',
          ],
          3,
          '①正确项（The volunteers want to give back to society.）对应第三步：give back to society 是“回馈社会”固定词块，to 为介词，society 前不加定冠词。干扰项第一项多余 to it，结构赘余；干扰项第二项缺介词 to，in return 不能直接替换 to；干扰项第三项 return back 语义重复，且缺介词 to。',
        ),
      ],
      improve: [
        q(
          'eb61i01',
          '汉译英四步法与“绝不空题”保命术',
          'at the moment 语境下，翻译“这座新桥正在我们学校附近修建”，正确的一项是？',
          [
            'The new bridge builds near our school at the moment.',
            'The new bridge is being built near our school at the moment.',
            'The new bridge built near our school now.',
            'The new bridge is building near our school at the moment.',
          ],
          1,
          '①正确项（The new bridge is being built...）对应第三步：at the moment 表现在进行，桥是被修建，用现在进行被动 is being built。干扰项第一项一般现在时主动，未体现进行与被动；干扰项第二项 built 过去式，缺 be 动词且与 now 时间冲突；干扰项第三项 is building 是主动进行，桥不能主动修建。',
        ),
        q(
          'eb61i02',
          '汉译英四步法与“绝不空题”保命术',
          '选出“老师建议我们每天复习笔记”句型正确的译文。',
          [
            'The teacher suggests us to review our notes every day.',
            'The teacher suggests we reviews our notes every day.',
            'The teacher suggests that we review our notes every day.',
            'The teacher suggests we reviewing our notes every day.',
          ],
          2,
          '①正确项（The teacher suggests that we review our notes...）对应第二步套句型：suggest 后接 that 从句，从句用动词原形；也可说 suggest doing。干扰项第一项 suggest sb to do 不是正确搭配；干扰项第二项从句谓语 reviews 与主语 we 不一致；干扰项第三项缺 that 且 reviewing 不能单独作从句谓语。',
        ),
        q(
          'eb61i03',
          '汉译英四步法与“绝不空题”保命术',
          '翻译“他把一生献给了植物研究”，搭配正确的是？',
          [
            'He spent his whole life to the study of plants.',
            'He devoted his whole life in studying plants.',
            'He took his whole life for plant study.',
            'He devoted his whole life to the study of plants.',
          ],
          3,
          '①正确项（He devoted his whole life to the study of plants.）对应第三步：devote...to... 是“把……献给……”固定搭配，to 为介词后接名词。干扰项第一项 spent 后接 on 或 in doing，不接 to；干扰项第二项 devoted 后介词应为 to 而非 in；干扰项第三项 took...for 搭配语义与介词均错误。',
        ),
        q(
          'eb61i04',
          '汉译英四步法与“绝不空题”保命术',
          '考场上遇到生词或复杂句，下列哪种做法最稳妥且不易空题丢分？',
          [
            '先用简单词和短句写出完整句意，能拿部分分，绝不留空。',
            '直接空题，等全部做完再回来补，优先保住其他题。',
            '凭感觉写一串与句意无关的复杂词，争取让句子看起来完整。',
            '把中文原句逐字译成单个英文单词，不考虑句型与时态。',
          ],
          0,
          '①正确项（先用简单词和短句写出完整句意）对应第四步兜底成句：结构完整的简单句可拿部分给分，留空则该题 0 分。干扰项第二项空题会直接丢失本题分值，回来补也容易时间不足；干扰项第三项词与句意无关，阅卷按内容与结构扣分；干扰项第四项逐字翻译没有句型与时态，不是完整句子。',
        ),
      ],
      challenge: [
        q(
          'eb61c01',
          '汉译英四步法与“绝不空题”保命术',
          '接近完整句：选出“据报道，那条旧铁路去年被关闭了”的正确译文。',
          [
            'It is reported that the old railway closes last year.',
            'It reports that the old railway was close last year.',
            'It is reported that the old railway was closed last year.',
            'It is reported the old railway close by last year.',
          ],
          2,
          '①正确项（It is reported that the old railway was closed last year.）对应第二、三步：It is reported that 是固定句型；铁路是被关闭，last year 用过去被动 was closed。干扰项第一项 closes 一般现在时主动，与 last year 冲突；干扰项第二项 It reports 主动语态错误，close 未用过去分词；干扰项第三项缺连词 that，close 未用过去分词，by last year 结构也不通。',
        ),
        q(
          'eb61c02',
          '汉译英四步法与“绝不空题”保命术',
          '选出“由于交通拥堵，我们迟到了十分钟”的正确译文。',
          [
            'Because the heavy traffic, we were late for ten minutes.',
            'Because of the heavy traffic, so we late ten minutes.',
            'The heavy traffic, so we were late ten minutes ago.',
            'Because of the heavy traffic, we were ten minutes late.',
          ],
          3,
          '①正确项（Because of the heavy traffic, we were ten minutes late.）对应第二、三步：Because of 加名词短语；were late 表过去状态，ten minutes 作程度状语。干扰项第一项 Because 后应接从句，不能直接跟名词短语；干扰项第二项 Because of 与 so 连用，we 后缺谓语；干扰项第三项逗号前不是从句，so 连接结构错误，ten minutes ago 改变了“迟到十分钟”的句意。',
        ),
        q(
          'eb61c03',
          '汉译英四步法与“绝不空题”保命术',
          '“坚持练习，你一定会在这次考试中带来改变。”正确译文是？',
          [
            'Keep practicing, and you will make a difference in this exam.',
            'Keep practicing, so you will make difference to this exam.',
            'Keep practice, you will make a different in this exam.',
            'Keep to practice, you will make a difference for this exam.',
          ],
          0,
          '①正确项（Keep practicing, and you will make a difference...）对应第四步：祈使句加 and 连接将来句；make a difference 是固定词块，意为带来改变。干扰项第二项 so 连接不当，make difference 缺冠词 a；干扰项第三项 keep 后应接动名词，different 是形容词不能作宾语；干扰项第四项 keep to practice 搭配错误，for this exam 介词不符。',
        ),
        q(
          'eb61c04',
          '汉译英四步法与“绝不空题”保命术',
          '综合兜底题：若只认识句中部分词，下列哪种成句方式最符合给分要求？',
          [
            '只写认识的单个词，不补主语与谓语。',
            '先用主谓宾简单句写全句意，再把不会的词换成已知简单词。',
            '照抄题干英文单词，不连成句子。',
            '写一句与题目无关的常见套话凑字数。',
          ],
          1,
          '①正确项（先用主谓宾简单句写全句意，再把不会的词换成已知简单词）对应第四步：完整短句结构成立，可保住句型与基本分。干扰项第一项只写单词没有句子结构，按碎词不给完整分；干扰项第三项照抄单词不连成句，句意无法成立；干扰项第四项套话与题目无关，内容项失分。',
        ),
      ],
    },
  },
  {
    id: 62,
    no: '62',
    title: '高频固定搭配词块与词性排除速选',
    sub: '先判词性再辨搭配，复用高频词优先锁定正确项',
    minutes: '40 分钟',
    source: CARD_SOURCE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先按后缀判词性排除，再核对词块介词与宾语，高频复用词优先。',
    content:
      '<p class="lead"><b>一句话口诀：先判词性排干扰，再对词块配介词，高频复用词优先。</b></p>' +
      '<table><thead><tr><th>步骤</th><th>考场动作</th><th>一句话说明</th></tr></thead><tbody>' +
      '<tr><td>1</td><td>看空格前后判词性</td><td>冠词、介词、系动词后需要哪种词类先定</td></tr>' +
      '<tr><td>2</td><td>按后缀快速分组</td><td>名词、形容词、副词后缀先把选项分成几组</td></tr>' +
      '<tr><td>3</td><td>核对搭配与近义辨析</td><td>动词介词、宾语对象逐一比对，近义看搭配对象</td></tr>' +
      '<tr><td>4</td><td>复用高频词代入复读</td><td>优先选常考复用词，整句代回读通顺再落笔</td></tr>' +
      '</tbody></table>' +
      '<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="搭配选词流程示意">' +
      '<rect x="10" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="85" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">判词性</text>' +
      '<text x="170" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="180" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="255" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">对词块</text>' +
      '<text x="340" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="350" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="425" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">辨近义</text>' +
      '<text x="510" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="520" y="18" width="150" height="54" rx="10" fill="#fff3e6" stroke="#f0a04b"/>' +
      '<text x="595" y="50" text-anchor="middle" font-size="13" fill="#7a4a12">代入复读</text>' +
      '</svg>' +
      '<h3>① 一句话口诀与适用题型</h3>' +
      '<p>这张卡专治词汇选择题：四个选项意思相近、长得像，或词性相同，单看中文释义分不出高下。怎么认出这种题：空格在名词、动词、形容词的位置，选项是近义动词、近义形容词，或是“动词加介词”的词块；句中常出现 rules、habit、society、life 这类常考搭配对象。</p>' +
      '<p>几个词说人话：词性＝名词、动词、形容词、副词这类词类；词块＝动词和介词、宾语绑在一起的固定搭配，介词错了就算错；复用词＝历次考试反复出现的高频词。先判词性，能把词性不符的干扰项先剔掉；再对搭配，近义词比搭配对象和褒贬。</p>' +
      '<h3>② 3—4 步考场操作流程</h3>' +
      '<p><b>第一步：看空格前后判词性。</b>冠词 a/an/the、介词、系动词 be、副词 very/too 后面需要哪一类词，先定下来；名词位置看单复数，动词位置看时态语态。</p>' +
      '<p><b>第二步：按后缀快速分组。</b>-tion、-ment、-ness 是名词后缀；-ful、-less、-ive 是形容词后缀；-ly 多为副词；-ize、-ify 多为动词后缀。先把选项按词性分组，剔掉词性不符的。</p>' +
      '<p><b>第三步：核对搭配，再辨近义。</b>动词和介词、宾语对象逐一比对；近义词看搭配对象是人还是物、看褒贬和程度。比如 effective 看结果有没有效果，efficient 看过程效率高不高，两者不能互换。</p>' +
      '<p><b>第四步：高频词代入复读。</b>先核对高频复用词和本句搭配成不成立；选定后把整句代回复读一遍，搭配、词性、句意都通顺再落笔。</p>' +
      '<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>' +
      '<ul>' +
      '<li><b>原题 en2-02（词汇题）</b>：<code>The new medicine has proved ______ in treating the disease.</code> 正确项 effective（有效果）。易混干扰 efficient（效率高）。→ 一句话为什么：medicine 看治疗结果是否有效，用 effective；efficient 描述流程省时、效率高，搭配对象不同。</li>' +
      '<li><b>原题 en2-03（词汇题）</b>：<code>Everyone should ______ the traffic rules when crossing the road.</code> 正确项 observe（遵守规则）。→ 一句话为什么：observe the rules 是固定搭配，notice 是注意到、watch 是观看、look 需加 at，都不与 rules 搭配。</li>' +
      '<li><b>原题 en2-10（词汇题）</b>：<code>The scientist ______ his whole life to the study of plants.</code> 正确项 devoted，devote...to... 固定搭配。→ 一句话为什么：to 是介词后接名词，spend 接 on/in doing，介词与框架不能混。</li>' +
      '<li><b>原题 en2-52（汉译英，得 4/5）</b>：她写 <code>make a good habit</code>，升级为 <code>develop / form a good habit of</code>。→ 一句话为什么：习惯搭配的标准动词是 develop 或 form，of 后接动名词，少丢习惯搭配分。</li>' +
      '<li><b>英译汉 55 题错译词块</b>：<code>give back to society</code> 是回馈社会，<code>make a difference</code> 是带来改变、产生影响；两个词块按整体理解，不拆成单个词硬翻。</li>' +
      '<li><b>全新示范</b>：<code>The young doctor devoted her energy to helping rural patients, and her clinic serves three villages.</code> 先判 devoted 为谓语动词，再核 devote...to... 搭配，to 后接动名词 helping。</li>' +
      '</ul>' +
      '<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>' +
      '<ul>' +
      '<li>避坑一：只背中文释义不看词性，选进语法不符的词；选空前先说出这个词的词性、在句中充当什么成分。</li>' +
      '<li>避坑二：近义只认共同释义，不比搭配对象和褒贬；effective 与 efficient、notice 与 observe 要按搭配对象区分。</li>' +
      '<li>避坑三：固定搭配记不全伙伴词，介词或宾语凭语感拼错；先回忆成套词块，再填介词和宾语。</li>' +
      '</ul>' +
      '<p>建议用时：词汇选择题单题 30—45 秒，先 10 秒判词性分组，再 15—20 秒核对搭配，最后 5 秒代入复读；超过 45 秒先标记最可能项。提分逻辑：这张卡针对词汇搭配题暴露出的近义混淆、搭配缺失和词性误判；词性排除加词块核对，把“读着顺”换成“有搭配证据”。模拟目标：词汇搭配题减少近义误选；能提多少看平时词块积累，目标仅供参考，不承诺一定涨分。</p>' +
      '<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：希赛网《成人学士学位英语重点复习技巧》 <code>https://www.educity.cn/chengkao/8931.html</code>；高校学士学位外语联盟《学位外语考试备考指南》 <code>https://xwyylm.webtrn.cn/cms/zytz/3866.htm</code>。</div>',
    mini: q(
      'eb62m',
      '高频固定搭配词块与词性排除速选',
      '选出“这种新药已被证明对治疗该病有效果”用词正确的一项。',
      [
        'The new medicine has proved effective in treating the disease.',
        'The new medicine has proved efficient in treating the disease.',
        'The new medicine has proved affected in treating the disease.',
        'The new medicine has proved effort in treating the disease.',
      ],
      0,
      '①正确项（proved effective in treating...）对应第三步近义辨析：effective 看结果“有效果”，与 medicine 治疗结果搭配。干扰项第二项 efficient 强调效率高，描述过程省时，搭配对象不符；干扰项第三项 affected 意为受影响的，语义与句子不符；干扰项第四项 effort 是名词“努力”，不能作 proved 的表语形容词。',
    ),
    levels: {
      basic: [
        q(
          'eb62b01',
          '高频固定搭配词块与词性排除速选',
          'All members of the reading club should ______ the agreed rules when they meet online.',
          ['notice', 'observe', 'watch', 'look'],
          1,
          '①正确项 observe（遵守）对应第三步：observe the rules 是“遵守规则”固定搭配。干扰项 notice 意为注意到，对象不是规则；watch 意为观看，搭配比赛或屏幕；look 意为看，不及物需加 at，均不与 rules 搭配。',
        ),
        q(
          'eb62b02',
          '高频固定搭配词块与词性排除速选',
          'The elderly researcher ______ her whole career to studying local wild birds.',
          ['spent', 'took', 'devoted', 'used'],
          2,
          '①正确项 devoted 对应第三步：devote...to... 是“把……献给……”固定搭配，to 为介词后接动名词 studying。干扰项 spent 后接 on 或 in doing，不接 to；took 与 for 搭配表花费时间，框架不符；used 后接宾语但无“献身于”的语义搭配。',
        ),
        q(
          'eb62b03',
          '高频固定搭配词块与词性排除速选',
          'The student tried to ______ a good habit of reading aloud every morning.',
          ['make', 'do', 'take', 'develop'],
          3,
          '①正确项 develop 对应第三步：develop/form a good habit of doing 是“养成做某事习惯”标准词块。干扰项 make、do、take 均不与 a good habit 构成标准搭配；中式英语 make a habit 不能作为正确项。',
        ),
        q(
          'eb62b04',
          '高频固定搭配词块与词性排除速选',
          '下列词块中，词性后缀判断正确的是？',
          [
            '-tion 结尾表示名词，如 information',
            '-ful 结尾表示副词，如 helpful',
            '-ly 结尾表示形容词，如 quickly',
            '-ize 结尾表示名词，如 realize',
          ],
          0,
          '①正确项（-tion 结尾表示名词）对应第二步后缀分组：-tion、-ment、-ness 是名词后缀。干扰项第二项 -ful 是形容词后缀不是副词；干扰项第三项 -ly 多为副词后缀不是形容词；干扰项第四项 -ize 是动词后缀不是名词。',
        ),
      ],
      improve: [
        q(
          'eb62i01',
          '高频固定搭配词块与词性排除速选',
          'Many volunteers hope to ______ after graduating, so they join community service early.',
          ['return back the society', 'give back to society', 'give back society in', 'pay back to society'],
          1,
          '①正确项 give back to society 对应第三步：“回馈社会”固定词块，to 为介词，society 前不加定冠词。干扰项第一项 return back 语义重复且缺 to；干扰项第二项缺介词 to，in 赘余；干扰项第三项 pay back 意为偿还欠款，不表回馈社会，搭配对象不符。',
        ),
        q(
          'eb62i02',
          '高频固定搭配词块与词性排除速选',
          'The new plan will ______ to many families in the neighborhood.',
          ['make different', 'make a different', 'make a difference', 'make difference'],
          2,
          '①正确项 make a difference 对应第三步：固定词块意为带来改变、产生影响，difference 为可数名词需带冠词 a。干扰项第一项 different 是形容词不能作宾语；干扰项第二项同样误用形容词 different；干扰项第三项缺冠词 a，词块不完整。',
        ),
        q(
          'eb62i03',
          '高频固定搭配词块与词性排除速选',
          'The medicine proved ______: the fever dropped within two hours, although the treatment process was not the fastest.',
          ['efficient', 'affected', 'effortless', 'effective'],
          3,
          '①正确项 effective 对应第三步：发烧两小时内退下说明结果有效，用 effective；not the fastest 排除效率高。干扰项第一项 efficient 强调过程效率，与句意不符；干扰项第二项 affected 意为受影响的，语义不通；干扰项第三项 effortless 意为不费力的，与药效无关。',
        ),
        q(
          'eb62i04',
          '高频固定搭配词块与词性排除速选',
          '按“复用词优先”原则，选词时最先核对哪一项？',
          [
            '高频复用词与本句搭配是否成立，再看近义干扰项。',
            '哪个选项字母出现次数少就选哪个。',
            '拼写最长、看起来最像正式词的选项。',
            '平时没见过的生僻词优先选。',
          ],
          0,
          '①正确项（高频复用词与本句搭配是否成立）对应第四步：优先核对常考词块与搭配证据，再比较近义项。干扰项第二项按字母出现次数选择没有任何依据；干扰项第三项拼写长短不是选词标准；干扰项第四项生僻词优先与复用词优先原则相反，且无搭配证据。',
        ),
      ],
      challenge: [
        q(
          'eb62c01',
          '高频固定搭配词块与词性排除速选',
          'Rules are made to be ______; breaking them brings everyone inconvenience.',
          ['notice', 'watched', 'observed', 'looked'],
          2,
          '①正确项 observed 对应第三步：be observed 是被动语态，observe the rules 即遵守规则。干扰项 notice 意为注意到，watch 意为观看，look 意为看，三者均不与 rules 构成“遵守”搭配；look 还需加介词 at。',
        ),
        q(
          'eb62c02',
          '高频固定搭配词块与词性排除速选',
          'The young doctor ______ her energy to helping rural patients, and her clinic serves three villages.',
          ['spent', 'devoted in', 'took for', 'devoted'],
          3,
          '①正确项 devoted 对应第三步：devote...to... 搭配，to 为介词后接动名词 helping。干扰项第一项 spent 后接 on/in doing，框架不符；干扰项第二项 devoted 后介词应为 to 而非 in；干扰项第三项 took...for 搭配语义与介词均错误。',
        ),
        q(
          'eb62c03',
          '高频固定搭配词块与词性排除速选',
          '选出句子中后缀判断与词性一致的一项。',
          [
            'The result was disappointing to most readers.（-ing 分词作形容词修饰事物）',
            'The quickly reply came this morning.（-ly 应为形容词）',
            'His kindness made him a happily man.（-ness 应为形容词）',
            'They discussed the nation peaceful.（-tion 应为副词）',
          ],
          0,
          '①正确项（disappointing 作形容词修饰 result）对应第二步：分词 -ing 可作形容词描述事物。干扰项第二项 quickly 拼写错误，-ly 是副词，不能修饰名词 reply；干扰项第三项 happiness 才是名词，happily 是副词，不能修饰 man；干扰项第四项 nation 是名词，peaceful 是形容词，不能放在句末作副词。',
        ),
        q(
          'eb62c04',
          '高频固定搭配词块与词性排除速选',
          '复合句综合：“老师希望学生们养成定期复习的习惯，并把所学回馈给身边的人。”',
          [
            'The teacher hopes students make a habit of review and give back to the society.',
            'The teacher hopes students form a good habit of regular review and give back to society.',
            'The teacher hopes students do a habit to review often and return back society.',
            'The teacher hopes students take a habit reviewing and give back the society.',
          ],
          1,
          '①正确项（form a good habit of regular review and give back to society）对应第三、四步：form a habit of 与 give back to society 两个词块框架完整。干扰项第一项 make a habit 是中式搭配，society 前多定冠词；干扰项第二项 do a habit 搭配错误，return back 语义重复且缺 to；干扰项第三项 take a habit 搭配错误，reviewing 缺介词，give back 后缺 to。',
        ),
      ],
    },
  },
  {
    id: 63,
    no: '63',
    title: '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
    sub: '只攻本次语法丢的三处：被动变形、从句语序、wish 现在虚拟',
    minutes: '40 分钟',
    source: CARD_SOURCE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先判施受再定被动形式，从句守陈述语序，wish 与现在相反用 were。',
    content:
      '<p class="lead"><b>一句话口诀：先判施受定被动，从句不倒装，wish 现在相反用 were。</b></p>' +
      '<table><thead><tr><th>步骤</th><th>考场动作</th><th>一句话说明</th></tr></thead><tbody>' +
      '<tr><td>1</td><td>判主语是施事还是受事</td><td>主语发出动作用主动，承受动作用被动</td></tr>' +
      '<tr><td>2</td><td>套被动结构 be 加分词</td><td>be 按时态变形，过去分词不能漏写</td></tr>' +
      '<tr><td>3</td><td>从句守陈述语序</td><td>疑问词后主语在前动词在后，不倒装</td></tr>' +
      '<tr><td>4</td><td>wish 看相反时间套形式</td><td>与现在事实相反 be 用 were，动词用过去式</td></tr>' +
      '</tbody></table>' +
      '<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="语法三剑客流程示意">' +
      '<rect x="10" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="85" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">判施受</text>' +
      '<text x="170" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="180" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="255" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">套被动</text>' +
      '<text x="340" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="350" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="425" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">从句语序</text>' +
      '<text x="510" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="520" y="18" width="150" height="54" rx="10" fill="#fff3e6" stroke="#f0a04b"/>' +
      '<text x="595" y="50" text-anchor="middle" font-size="13" fill="#7a4a12">wish 虚拟</text>' +
      '</svg>' +
      '<h3>① 一句话口诀与适用题型</h3>' +
      '<p>这张卡只补这次语法 7/10 丢掉的三处：被动语态变形、宾语从句语序、wish 虚拟语气。<b>其余已经会的语法（比如时态标志词、情态动词基本用法）不重复细讲</b>，做题时顺手核对就行。</p>' +
      '<p>怎么认出这种题：空格填谓语动词、主语像动作承受者（图书馆、问题、信件、寺庙、报告）；空格在 tell me、know、ask 后面的从句里，选项出现疑问词加倒装；句中有 I wish、If only 表达愿望。几个词说人话：被动＝主语被动作到；陈述语序＝主语在前动词在后；虚拟＝说的是和事实相反的愿望。这张卡不重复已会内容，只把三处丢分点拆成固定动作，做题先判断属于哪一类，再套对应步骤。</p>' +
      '<h3>② 3—4 步考场操作流程</h3>' +
      '<p><b>第一步：判施受。</b>先问一句：主语是发出动作还是承受动作？发出者用主动结构，承受者用被动。像 happen、arrive、die 这类不及物动词没有被动。</p>' +
      '<p><b>第二步：套被动结构。</b>被动＝be 加过去分词，两个成分缺一不可；be 的形式按时态和主语单复数变形：is/are 一般现在，was/were 一般过去，is being 现在进行，had been 过去完成。</p>' +
      '<p><b>第三步：从句守陈述语序。</b>宾语从句单独抄出来，疑问词后接主语、再接动词，不把助动词或 be 提到主语前；主句是过去时，从句相应倒退时态。</p>' +
      '<p><b>第四步：wish 看相反时间套形式。</b>wish 后和现在事实相反：be 动词用 were，实义动词用过去式；如果愿望针对过去，再按过去虚拟形式处理。</p>' +
      '<p><b>三步对照自查：</b>被动题先问主语受不受事，再数 be 和过去分词齐不齐；从句题把引导词遮住，看主语位置是不是在前；wish 题先确认愿望针对现在还是过去，再选形式。三处考点常混搭在同一道综合题里，先定位考点再分别套规则，不混着选。</p>' +
      '<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>' +
      '<ul>' +
      '<li><b>原题 en2-12</b>：<code>A new library ______ near our school at the moment.</code> 正确项 <code>is being built</code>。→ 一句话为什么：at the moment 是现在进行，library 是被建，所以 be 变形 is 加 being 加 built。</li>' +
      '<li><b>原题 en2-15</b>：<code>Could you tell me ______?</code> 正确项 <code>where he lives</code>。→ 一句话为什么：宾语从句用陈述语序，疑问词后主语 he 在前、lives 在后，不倒装。</li>' +
      '<li><b>原题 en2-17</b>：<code>I wish I ______ as tall as my brother.</code> 正确项 <code>were</code>。→ 一句话为什么：wish 后是与现在事实相反的愿望，be 动词统一用 were。</li>' +
      '<li><b>全新示范一</b>：<code>The ancient temple was repaired by workers during the past winter.</code> 先判 temple 是被修，过去事用 was repaired。</li>' +
      '<li><b>全新示范二</b>：<code>She asked the guide where she could find the nearest subway station.</code> 从句 where 后 she 在前、could find 在后；主句 asked 为过去时，从句用 could。</li>' +
      '</ul>' +
      '<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>' +
      '<ul>' +
      '<li>避坑一：被动漏 be 动词或漏过去分词；被动必须 be 加分词同时齐全，be 的时态和主语单复数要一致。</li>' +
      '<li>避坑二：宾语从句写成疑问倒装；看到 tell me、know、ask 后先写出主语在前的陈述语序。</li>' +
      '<li>避坑三：wish 后按现在事实选 am/are，或把实义动词写成原形；和现在相反时 be 用 were、动词用过去式。</li>' +
      '</ul>' +
      '<p>建议用时：语法选择题单题 30—40 秒；先判考点归属，再按对应步骤走，纠结超 1 分钟先标记跳过。提分逻辑：这张卡针对这次语法 7/10 丢掉的三处定点补强，不重复已会内容；被动变形、从句语序、wish 虚拟各有固定步骤，减少凭语感误选。模拟目标：语法选择减少这三处的失分；能提多少看练习落实，目标仅供参考，不承诺一定涨分。</p>' +
      '<p>错题回查：这张卡三剑客对应本次卷面上 en2-12、en2-15、en2-17 三处失分；做完练习回到这三句，能说出每一步选形依据，才算过关。</p>' +
      '<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：自考生学位网《英译汉/汉译英答题方法：使用正确句型》 <code>https://xuewei.zikaosw.cn/news/13005.html</code>；国开非英语专业学位英语《翻译》辅导讲义 PDF <code>https://cdn.yun.sooce.cn/6/21979/pdf/1698052581262e8853968c26514a80e8baa35c5fbec83.pdf</code>。</div>',
    mini: q(
      'eb63m',
      '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
      'A new gym ______ near our campus at the moment.',
      ['is being built', 'is building', 'builds', 'has built'],
      0,
      '①正确项 is being built 对应第二步：at the moment 表现在进行，gym 是被建，用现在进行被动 is 加 being 加 built。干扰项第二项 is building 是主动进行，健身房不能主动修建；干扰项第三项 builds 一般现在时主动，未体现进行与被动；干扰项第四项 has built 现在完成时主动，施受与时间均不符。',
    ),
    levels: {
      basic: [
        q(
          'eb63b01',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'The problem ______ at the meeting yesterday.',
          ['was discussed', 'discussed', 'is discussed', 'discusses'],
          0,
          '①正确项 was discussed 对应第一、二步：problem 是被讨论，yesterday 用过去被动 was 加 discussed。干扰项第二项 discussed 是主动过去式，缺 be 动词；干扰项第三项 is discussed 一般现在时被动，与 yesterday 冲突；干扰项第四项 discusses 一般现在时主动，施受与时间均错。',
        ),
        q(
          'eb63b02',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'Could you tell me ______ on this floor?',
          ['where is the library', 'where the library is', 'where was the library', 'where the library are'],
          1,
          '①正确项 where the library is 对应第三步：宾语从句陈述语序，疑问词后主语 the library 在前、is 在后，不倒装。干扰项第一项 where is the library 是疑问倒装；干扰项第二项 where was the library 既是疑问倒装，时态也与现在语境不符；干扰项第三项 the library are 谓语与单数主语不一致。',
        ),
        q(
          'eb63b03',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'I wish I ______ fluent in English now.',
          ['am', 'be', 'were', 'was'],
          2,
          '①正确项 were 对应第四步：wish 后是与现在事实相反的愿望，be 动词统一用 were。干扰项第一项 am 按现在事实选择，未用虚拟；干扰项第二项 be 是原形，不能直接作从句谓语；干扰项第三项 was 是口语旧用法，规范虚拟形式用 were。',
        ),
        q(
          'eb63b04',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'The letters ______ to the customers last Friday.',
          ['sent', 'are sent', 'send', 'were sent'],
          3,
          '①正确项 were sent 对应第一、二步：letters 是被寄出，last Friday 用过去被动 were 加 sent。干扰项第一项 sent 主动过去式，缺 be 动词；干扰项第二项 are sent 一般现在时被动，与 last Friday 冲突；干扰项第三项 send 一般现在时主动，施受与时间均错。',
        ),
      ],
      improve: [
        q(
          'eb63i01',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'I don\'t know ______ the next train to London.',
          ['when will arrive', 'when the train arrives', 'when arrives the train', 'when does arrive'],
          1,
          '①正确项 when the train arrives 对应第三步：know 后宾语从句陈述语序，when 后主语 the train 在前、arrives 在后。干扰项第一项缺主语且助动词前置；干扰项第二项 arrives the train 是倒装语序；干扰项第三项缺主语且 does 前置，不是从句结构。',
        ),
        q(
          'eb63i02',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'If only I ______ more time to prepare for the exam.',
          ['have', 'having', 'had', 'will have'],
          2,
          '①正确项 had 对应第四步：If only 表达与现在事实相反的愿望，实义动词用过去式 had。干扰项第一项 have 是现在事实形式，未用虚拟；干扰项第二项 having 是分词，不能单独作从句谓语；干扰项第三项 will have 表将来，与愿望虚拟语境不符。',
        ),
        q(
          'eb63i03',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'The ancient temple ______ by workers during the past winter.',
          ['is repaired', 'repaired', 'being repaired', 'was repaired'],
          3,
          '①正确项 was repaired 对应第一、二步：temple 是被修缮，过去冬天用过去被动 was 加 repaired。干扰项第一项 is repaired 一般现在时被动，时间冲突；干扰项第二项 repaired 主动过去式，缺 be；干扰项第三项 being repaired 是非谓语形式，不能单独作谓语。',
        ),
        q(
          'eb63i04',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          '关于宾语从句语序，下列说法正确的是？',
          [
            '疑问词后接主语在前、动词在后的陈述语序，不倒装。',
            '宾语从句必须把助动词或 be 动词提到主语前。',
            '从句语序与疑问句完全相同。',
            '宾语从句只能用 that 引导，不能用 where/when。',
          ],
          0,
          '①正确项（陈述语序，不倒装）对应第三步：从句内部主语在前谓语在后，疑问词只起连接作用。干扰项第二项把助动词或 be 提前是疑问句倒装规则，不适用于宾语从句；干扰项第三项从句语序与疑问句相同的说法错误；干扰项第四项 that 之外，where、when、whether 等都可引导宾语从句。',
        ),
      ],
      challenge: [
        q(
          'eb63c01',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'The report ______ carefully before it was presented to the committee.',
          ['checked', 'has checked', 'had been checked', 'is being checked'],
          2,
          '①正确项 had been checked 对应第二步：报告是被检查，presented 为过去动作，检查发生在其之前，用过去完成被动 had been 加 checked。干扰项第一项 checked 主动过去式，缺 be 且施受错误；干扰项第二项 has checked 现在完成时主动，时间与施受均错；干扰项第三项 is being checked 现在进行被动，与过去参照时间不符。',
        ),
        q(
          'eb63c02',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'She asked the guide ______ the nearest subway station.',
          ['where could she find', 'where can she find', 'where she can finds', 'where she could find'],
          3,
          '①正确项 where she could find 对应第三步：ask 后从句陈述语序，where 后 she 在前、could find 在后；主句 asked 为过去时，从句用 could。干扰项第一项 could she find 是疑问倒装；干扰项第二项 can she find 倒装且时态未倒退；干扰项第三项 she can finds 时态未倒退，且 finds 与情态动词 can 后接原形不符。',
        ),
        q(
          'eb63c03',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          'I wish our classroom ______ larger and brighter than it is now.',
          ['were', 'are', 'will be', 'be'],
          0,
          '①正确项 were 对应第四步：wish 后与现在事实相反，be 动词用 were。干扰项第二项 are 按现在事实选择，未用虚拟；干扰项第三项 will be 表将来，不符合愿望虚拟；干扰项第四项 be 原形不能直接作从句谓语。',
        ),
        q(
          'eb63c04',
          '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
          '综合三剑客：下列句子被动、语序与虚拟同时正确的是？',
          [
            'The room was cleaning when we entered; I wish I were there earlier.',
            'The room was being cleaned when we entered; I wish I were on time.',
            'The room cleans when we entered; I wish I am there earlier.',
            'The room was being clean when we enter; I wish I were arrive earlier.',
          ],
          1,
          '①正确项（was being cleaned；I wish I were on time）：房间是被打扫，过去进入时正在进行用过去进行被动；wish 与现在相反 be 用 were。干扰项第一项 was cleaning 主动进行，施受错误；干扰项第二项 cleans 主动一般现在时，am 未用虚拟；干扰项第三项 being clean 未用过去分词 clean，enter 时态与从句谓语 arrive 形式均错。',
        ),
      ],
    },
  },
  {
    id: 64,
    no: '64',
    title: '阅读推断题：一步推导法与“原文原句”陷阱',
    sub: '立足证据只推一步，排掉原句直抄与绝对化过强选项',
    minutes: '40 分钟',
    source: CARD_SOURCE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先找证据句只推一步，原句直抄、绝对词与过强因果先排除。',
    content:
      '<p class="lead"><b>一句话口诀：证据句里找倾向，只推一步不越界，原句直抄是陷阱。</b></p>' +
      '<table><thead><tr><th>步骤</th><th>考场动作</th><th>一句话说明</th></tr></thead><tbody>' +
      '<tr><td>1</td><td>判断题型找证据句</td><td>infer/suggest 题先回原文圈出事实与倾向句</td></tr>' +
      '<tr><td>2</td><td>只推一步得结论</td><td>结合常识跨一步，推出最直接最可能的一项</td></tr>' +
      '<tr><td>3</td><td>排原句直抄与绝对词</td><td>原文原句、all/never/must 等绝对表述先排除</td></tr>' +
      '<tr><td>4</td><td>代回原文验证倾向</td><td>结论与证据方向一致、不添额外假设再落笔</td></tr>' +
      '</tbody></table>' +
      '<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="推断题流程示意">' +
      '<rect x="10" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="85" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">找证据句</text>' +
      '<text x="170" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="180" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="255" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">只推一步</text>' +
      '<text x="340" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="350" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="425" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">排陷阱项</text>' +
      '<text x="510" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="520" y="18" width="150" height="54" rx="10" fill="#fff3e6" stroke="#f0a04b"/>' +
      '<text x="595" y="50" text-anchor="middle" font-size="13" fill="#7a4a12">代回验证</text>' +
      '</svg>' +
      '<h3>① 一句话口诀与适用题型</h3>' +
      '<p>这次阅读一共 12/20，其中推断题 1/3；主旨题 3/3 已经掌握，这张卡不重复讲主旨。怎么认出这种题：题干出现 What can be inferred、It can be inferred、What do one\'s words show、What can we conclude，答案没法从原文直接抄到。</p>' +
      '<p>先分清两类：细节题是原文同义改写直接找，定位句能直接对上；推断题必须由证据句再加一步逻辑得出。几个词说人话：证据句＝作者明写的事实或评价；一步推导＝证据最可能走向的结论，不需要再补额外假设；原文原句陷阱＝把明写句子直接当推断答案。</p>' +
      '<h3>② 3—4 步考场操作流程</h3>' +
      '<p><b>第一步：判断题型，找证据句。</b>看到 infer、suggest、conclude 先回原文，圈出和题干对象相关的事实句、评价句和转折后的倾向，不凭印象选。</p>' +
      '<p><b>第二步：只推一步得结论。</b>把证据句用自己的话概括，结合常识只跨一步，推出最直接、最可能成立的结论；还要再补一个假设才成立的选项，推得太远，排除。</p>' +
      '<p><b>第三步：排掉原句直抄和绝对词。</b>选项措辞和原文一模一样、只是把明写句子搬过来的，不是推断；含 all、never、must、the only、always 等绝对词，或把关联说成必然因果的，先排除。</p>' +
      '<p><b>第四步：代回原文验证倾向。</b>把候选结论代回段落，检查方向和证据一致、褒贬不相反、没有窗口外新增信息，再落笔。</p>' +
      '<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>' +
      '<ul>' +
      '<li><b>原题 en2-24（推断题）</b>：问李先生的话说明了什么。错因方法：把对话里的原句直接当答案，没有推到“项目给他目标感和快乐”这一层。→ 正确方向：由“以前孤单、现在期待周六、孩子让我保持年轻”推出志愿者从中获得价值感。</li>' +
      '<li><b>原题 en2-25（推断题）</b>：问末段可推出什么。错因方法：推了两步过远，或把局部细节当成结论。→ 正确方向：由“计划在其他社区推广、学校愿意纳入课后活动”推出项目被认可并可能推广，不推成“将取代书本课程”。</li>' +
      '<li><b>全新示范微段落</b>：<code>The shelf was set up last spring with no paid manager. Last month a visitor borrowed three novels and promised to return them with a magazine. By Friday the shelf was fuller than the week before.</code> 一步推导：邻居们在主动补充和利用书架，可推出“大家把它当成有价值的共享资源”；不能推出“书架将关闭”“只允许孩子借阅”。</li>' +
      '</ul>' +
      '<p>错题小结：两题都错在方法层——一类是把原文原句直接当答案，一类是推了两步过远；推断题的正确项多为同义转述加一步结论，不是原词堆砌。</p>' +
      '<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>' +
      '<ul>' +
      '<li>避坑一：把原文原句直抄项当推断答案；明写的细节不算推断，推断必须由证据跨一步。</li>' +
      '<li>避坑二：推两步以上，用自己经历补原文没说的环节；需要额外假设才成立的选项一律排除。</li>' +
      '<li>避坑三：放过绝对词和过强因果；all、never、must、only 以及“唯一原因、必然导致”先标记核对。</li>' +
      '</ul>' +
      '<p>建议用时：单篇推断题 1.5—2 分钟，证据句定位约 30 秒，推导与排除约 1 分钟；纠结项先标记，做完回代验证。提分逻辑：这张卡针对阅读 12/20 中推断题 1/3 的方法失分，把“凭感觉选”换成“证据句加一步推导加排除陷阱”；细节题和已会的主旨题不在这张卡范围。模拟目标：阅读从 12 分冲 14—17 分；能提多少看平时限时练习，目标仅供参考，不承诺一定涨分。</p>' +
      '<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：北语网院《学位英语题型分析与真题演练》PDF <code>https://manage.eblcu.cn/specls/cls/999301/4/59.pdf</code>；北语网院《学位英语阅读理解》PDF <code>https://manage.eblcu.cn/specls/cls/999301/3/2/37.pdf</code>；国开《阅读理解》讲义 PDF <code>https://cdn.yun.sooce.cn/6/21979/pdf/1698052645370f60201a356b6d560844b0353a36d2c29.pdf</code>；人人文库《学位英语阅读推断题答题方法》 <code>https://m.renrendoc.com/paper/497402516.html</code>。</div>',
    mini: q(
      'eb64m',
      '阅读推断题：一步推导法与“原文原句”陷阱',
      'What can be inferred from the passage about the book-sharing shelf?',
      [
        'Neighbors seem to treat it as a valued shared resource.',
        'It will be replaced by a paid bookstore soon.',
        'Only children are allowed to borrow books from it.',
        'The books on the shelf are kept for resale.',
      ],
      0,
      '①正确项 Neighbors seem to treat it as a valued shared resource 对应第二步：由读者还书并带来杂志、书架变满，一步推出邻居主动共享。干扰项第二项“很快被付费书店取代”原文无证据，属过度推断；干扰项第三项“只允许孩子借阅”原文未限制，范围被偷换；干扰项第四项“为转售而存书”与共享语境相反。',
      'Many people in the Riverside neighborhood leave spare books on a wooden shelf outside the community hall. The shelf was set up last spring, and no one is paid to manage it. Last month, a visitor wrote a note saying she had borrowed three novels and would return them with a small magazine. By Friday morning, the shelf was fuller than it had been the week before. Some residents have also started leaving bookmarks and short messages inside the covers.',
      'Passage · 推断特训',
    ),
    levels: {
      basic: [
        q(
          'eb64b01',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What can be inferred from the cyclist\'s words?',
          [
            'He refuses to ride to work while the lane is closed.',
            'He is willing to adjust his schedule because of the closure.',
            'He believes the repair work will never be finished.',
            'He prefers the main road to the riverside lane.',
          ],
          1,
          '①正确项 He is willing to adjust his schedule 对应第二步：他说会提前十分钟出门绕路，一步推出愿意调整安排。干扰项第一项“拒绝骑车上班”与他仍骑车上班矛盾；干扰项第二项“维修永远完不成”是 never 绝对化表述，原文无依据；干扰项第三项“更喜欢主路”原文未作比较，属额外假设。',
          'Yesterday the city posted a notice that the riverside bicycle lane would be closed for three weeks. Local riders were told to use the main road instead. A cyclist interviewed this morning said he had planned to ride to work along the lane, but he would leave ten minutes earlier to make up for the detour. He added that he looked forward to the widened path after the work finished.',
          'Passage · 推断特训',
        ),
        q(
          'eb64b02',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What can be inferred from the garden passage?',
          [
            'The garden harvest was entirely wasted because of the dry summer.',
            'Residents show little interest in the community garden.',
            'The garden appears to attract interest beyond its volunteers.',
            'Tomatoes were the only crop planted in the garden.',
          ],
          2,
          '①正确项 The garden appears to attract interest beyond its volunteers 对应第二步：路人询问下一次种植时间，一步推出志愿者之外有人关注。干扰项第一项“收成全部浪费”与番茄长势好于预期相反；干扰项第二项“居民兴趣很低”与路人询问矛盾；干扰项第三项“唯一作物是番茄”原文提到 beans，范围被偷换。',
          'At the Maple Street garden, volunteers harvested tomatoes and beans last Saturday. The produce was divided between the volunteers and a nearby home for elderly residents. One volunteer said that although the summer was dry, the tomato plants had done better than expected. She mentioned that several passers-by had asked when the next planting session would be held, and some even wanted to join the waiting list for next spring.',
          'Passage · 推断特训',
        ),
        q(
          'eb64b03',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'It can be inferred from the library record that ______.',
          [
            'adult readers are always careless about deadlines.',
            'students returned no books on time last year.',
            'the library will stop lending novels next year.',
            'the late-return problem appeared mainly among certain adult readers.',
          ],
          3,
          '①正确项 the late-return problem appeared mainly among certain adult readers 对应第二步：记录显示年轻读者多按时归还，部分成人拖更久，一步推出问题集中在部分成人。干扰项第一项 always 绝对化，并非所有成人都粗心；干扰项第二项“学生一本都没按时还”与记录相反；干扰项第三项“明年停止借阅小说”原文无依据。',
          'The town library keeps a record of books returned after the due date. Last year, young readers returned most books on time, while some adult readers kept novels for several extra weeks. A librarian said late notices had been sent more often to older adults than to students. She added that a new reminder message would be tested next month.',
          'Passage · 推断特训',
        ),
        q(
          'eb64b04',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What does the bakery passage suggest about Saturday morning?',
          [
            'Higher demand led to the early sell-out and longer queues.',
            'Fewer customers visited the bakery than on ordinary days.',
            'The owner plans to close the bakery next weekend.',
            'The bakery baked far too little bread for the market day.',
          ],
          0,
          '①正确项 Higher demand led to the early sell-out 对应第二步：烘焙量如常、顾客比平日多，一步推出需求上升导致早售罄和排队。干扰项第二项“顾客更少”与售罄排队相反；干扰项第三项“下周末关门”原文无依据；干扰项第四项“烤得太少”与“按常规量烘焙”不符，属额外推断。',
          'On Saturday morning, the small bakery on Oak Street sold out of bread before nine o\'clock. The owner said she had baked the usual amount, but more people than usual came after the nearby market opened. A customer waiting outside remarked that the queues were longer this weekend than he had remembered. He added that he had walked past the shop twice before finding a place near the door, and several customers were still arriving when the last loaf went.',
          'Passage · 推断特训',
        ),
      ],
      improve: [
        q(
          'eb64i01',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What can be inferred about the club\'s decision?',
          [
            'The club has already chosen the chapter-by-chapter method.',
            'The two views are unsettled and will be decided by a vote.',
            'The chairperson supports the first group only.',
            'Members will stop reading the shared book until the debate ends.',
          ],
          1,
          '①正确项 The two views are unsettled and will be decided by a vote 对应第二步：两派意见相持、主席说下次会议投票，一步推出悬而未决。干扰项第一项“已选定分章法”与将投票矛盾；干扰项第二项“主席只支持一方”原文未表态；干扰项第三项“停读共享书”与双方继续读同一本书相反。',
          'In the town reading club, members recently argued whether short stories should be reviewed chapter by chapter or after the whole book. Half the club preferred finishing the book first, saying they needed the ending to judge a story. The other half wanted to discuss each chapter as they read. The chairperson said a vote would be held at the next meeting, and both sides would keep reading the same title.',
          'Passage · 推断特训',
        ),
        q(
          'eb64i02',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'It can be inferred that the timetable change ______.',
          [
            'forced the passenger to give up taking the bus.',
            'was opposed by every regular passenger on the route.',
            'made the passenger\'s morning commute less difficult.',
            'had no effect on the passenger\'s waiting time.',
          ],
          2,
          '①正确项 made the passenger\'s morning commute less difficult 对应第二步：过去天冷等十五分钟，现在提前到站正好赶上第一节课，一步推出通勤变轻松。干扰项第一项“被迫放弃公交”与仍乘坐矛盾；干扰项第二项 every 绝对化，原文未说每位乘客反对；干扰项第三项“毫无影响”与等待时间变化相反。',
          'After the new bus timetable took effect, the number 7 bus reached the old town square ten minutes earlier than before. A regular passenger said he used to wait fifteen minutes in the cold morning, but he now arrives just in time for his first class. He checked the schedule twice to make sure he had not misread the new times.',
          'Passage · 推断特训',
        ),
        q(
          'eb64i03',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What can be inferred from the shopper\'s choice?',
          [
            'She bought strawberries mainly to support the growers.',
            'She believed strawberries had become cheaper than last year.',
            'She planned to sell the strawberries at a higher price.',
            'Her purchase was influenced by her granddaughter\'s request.',
          ],
          3,
          '①正确项 D（Her purchase was influenced by her granddaughter\'s request）对应第二步：孙女整周都要草莓，她还是买了一小盒，一步推出受孙女要求影响。干扰项 A“主要为支持果农”原文未提；干扰项 B“比去年便宜”与价格接近翻倍相反；干扰项 C“打算高价转卖”无任何证据。',
          'Local growers brought fewer strawberries to the weekend market this year because of the late frost. Prices were nearly twice last year\'s, and several stalls ran out by noon. A shopper said she bought a small box anyway, because her granddaughter had asked for strawberries all week. She added she would choose other fruit if the prices stayed high, and she planned to compare prices at the other stalls before paying.',
          'Passage · 推断特训',
        ),
        q(
          'eb64i04',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What does the manager\'s reply suggest?',
          [
            'The volunteers\' feedback may lead to practical changes.',
            'The guide will be thrown away without review.',
            'Only the three volunteers\' opinions were recorded.',
            'The museum will close next summer.',
          ],
          0,
          '①正确项 The volunteers\' feedback may lead to practical changes 对应第二步：意见将被复核、新标识已在考虑，一步推出反馈可能带来改动。干扰项第二项“不复核直接丢弃”与将复核矛盾；干扰项第三项“只记录三人意见”与多数人也写了反馈不符；干扰项第四项“明年夏天闭馆”原文无依据。',
          'After the museum\'s summer program, volunteers were asked to comment on the visitor guide. Most wrote that the guide was clear, but three volunteers noted that several signs were too small to read from the doorway. The manager said the comments would be reviewed before next year\'s season, and new signs were already being considered. She also mentioned that a short questionnaire would be added on the closing day, so more visitors could share their views.',
          'Passage · 推断特训',
        ),
      ],
      challenge: [
        q(
          'eb64c01',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What can be concluded from the survey?',
          [
            'Working from home is proven to be the best choice for all workers.',
            'The office has no advantages over home working.',
            'The results suggest a possible benefit, but broader evidence is still needed.',
            'Sick days disappeared entirely among home workers.',
          ],
          2,
          '①正确项 The results suggest a possible benefit, but broader evidence is still needed 对应第二步：研究者提醒样本有限、明年再扩样重复，一步推出现有证据有限。干扰项第一项 all 绝对化且“已证明最佳”超出结论；干扰项第二项“办公室毫无优势”原文未比较；干扰项第三项“病假完全消失”与少请病假不符，entirely 绝对化。',
          'A survey of 300 office workers found that those who worked from home two days a week reported fewer distractions than those at the office every day. The same group also took slightly fewer sick days. Researchers cautioned that the sample was limited and could not prove which arrangement suits every team. They planned to repeat the study with larger groups next year.',
          'Passage · 推断特训',
        ),
        q(
          'eb64c02',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'It can be inferred from the recycling passage that ______.',
          [
            'every collected laptop was repaired and sold online.',
            'the project had little support from students.',
            'the school kept all the old laptops in its own storeroom.',
            'collected machines were reused or recycled rather than simply thrown away.',
          ],
          3,
          '①正确项 collected machines were reused or recycled rather than simply thrown away 对应第二步：多数送社区中心、少数拆零件，一步推出再利用或回收。干扰项第一项“全部修好上网出售”与拆零件矛盾；干扰项第二项“学生支持很低”与更多学生要求参加相反；干扰项第三项“全部存进自己仓库”与捐赠、拆解相反。',
          'The school collected old laptops that students no longer used. A technician checked each machine and wiped the personal data. Most laptops were then sent to a nearby community center, while a few that could not be repaired were taken apart for spare parts. The teacher in charge said the project would run again next spring, and more students had already asked to take part.',
          'Passage · 推断特训',
        ),
        q(
          'eb64c03',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What does the passage suggest about the Corner Café?',
          [
            'It has become a place some students rely on for study.',
            'The owner wants students to stop using laptops there.',
            'It is quieter than the town library by design.',
            'Only customers who buy coffee may study there.',
          ],
          0,
          '①正确项 It has become a place some students rely on for study 对应第二步：同一批学生每天下午来、整理完笔记才走，一步推出成为学习依靠地。干扰项第二项“店主想禁止用电脑”与增设插座相反；干扰项第三项“刻意比图书馆安静”原文未比较；干扰项第四项“只有买咖啡者能自习”无规定依据。',
          'Some students in town study at the Corner Café instead of the library. They say the coffee keeps them awake, and the background noise does not disturb them. A café regular noticed that the same group arrived every afternoon and left only after their notes were organized. The café owner said he had added more power outlets last month because so many laptops were in use.',
          'Passage · 推断特训',
        ),
        q(
          'eb64c04',
          '阅读推断题：一步推导法与“原文原句”陷阱',
          'What can be inferred from the parent\'s remark and the officers\' report?',
          [
            'The safety program had made the crossing completely risk-free.',
            'The measures may have helped, but officials avoid a final judgment.',
            'Parents remain opposed to the new crosswalks.',
            'The accident count rose after the signs were posted.',
          ],
          1,
          '①正确项 The measures may have helped, but officials avoid a final judgment 对应第二步：事故减少、家长觉得更安全，但官员说一年结果受天气车流影响、继续监测，一步推出谨慎结论。干扰项第一项 completely 绝对化，并非毫无风险；干扰项第二项“家长仍反对”与家长认可更安全矛盾；干扰项第三项“事故数上升”与减少相反。',
          'Over the past year, the city painted crosswalks more clearly and posted signs near the school gates. Traffic officers reported fewer accidents involving children on those roads than in the previous year. A parent said she still waited to cross with her younger child, but she felt the crossing had become safer. Officials noted that results over one year could be affected by weather and traffic changes, so they would continue monitoring.',
          'Passage · 推断特训',
        ),
      ],
    },
  },
  {
    id: 65,
    no: '65',
    title: '阅读词义猜测题：上下文五大线索法',
    sub: '对比因果同位并列褒贬五线索，代回原文读通再定词',
    minutes: '40 分钟',
    source: CARD_SOURCE,
    preview: 'full',
    prereq: [],
    tip: '三档各 4 题、每档答对 3 题过关；先划线索词定方向，候选词义代回原句读通、褒贬一致再落笔。',
    content:
      '<p class="lead"><b>一句话口诀：对比因果同位并列加褒贬，五条线索定词义，代回读通才落笔。</b></p>' +
      '<table><thead><tr><th>步骤</th><th>考场动作</th><th>一句话说明</th></tr></thead><tbody>' +
      '<tr><td>1</td><td>看词性与搭配位置</td><td>先判断目标词是名形副还是动词</td></tr>' +
      '<tr><td>2</td><td>划前后逻辑线索词</td><td>but/like/because/冒号/and 标出方向</td></tr>' +
      '<tr><td>3</td><td>按五线索推出词义</td><td>反义、因果、定义、并列、褒贬逐一对照</td></tr>' +
      '<tr><td>4</td><td>代回原文验证读通</td><td>候选词替换后句意通顺、褒贬一致</td></tr>' +
      '</tbody></table>' +
      '<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="词义猜测流程示意">' +
      '<rect x="10" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="85" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">判词性</text>' +
      '<text x="170" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="180" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="255" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">找线索</text>' +
      '<text x="340" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="350" y="18" width="150" height="54" rx="10" fill="#e8f1ff" stroke="#5b8def"/>' +
      '<text x="425" y="50" text-anchor="middle" font-size="13" fill="#1f3b63">推词义</text>' +
      '<text x="510" y="50" text-anchor="middle" font-size="16" fill="#5b8def">→</text>' +
      '<rect x="520" y="18" width="150" height="54" rx="10" fill="#fff3e6" stroke="#f0a04b"/>' +
      '<text x="595" y="50" text-anchor="middle" font-size="13" fill="#7a4a12">代回验证</text>' +
      '</svg>' +
      '<h3>① 一句话口诀与适用题型</h3>' +
      '<p>这次阅读词义猜测 0/2 全丢，是必须拿下的 2 分。怎么认出这种题：题干问 The word/phrase “X” in the passage is closest in meaning to / probably means，画线词是生僻词或熟词僻义。</p>' +
      '<p>几个词说人话：上下文线索＝目标词前后句给出的对比、解释、并列或评价；褒贬一致＝上下文是正面评价，目标词也应偏正面，方向相反先排除。不靠词根硬猜，也不按熟词本义直接选。这张卡把五线索固定成四步动作，遇到生词先不急着查词表，先回相邻句子找方向。</p>' +
      '<h3>② 3—4 步考场操作流程</h3>' +
      '<p><b>第一步：看词性与搭配位置。</b>先判断目标词是名词、形容词、副词还是动词，看它修饰什么、搭配什么；词性不符的选项先剔。</p>' +
      '<p><b>第二步：划前后逻辑线索词。</b>标出 but、unlike、instead、because、so that、冒号、括号、破折号、that is、and、or 等，判断前后是反义、因果、定义、并列还是同向评价。</p>' +
      '<p><b>第三步：按五线索推出词义。</b>①对比反义：but/unlike/not…instead 前后意思相反；②因果解释：because/so that/冒号给出原因或结果；③同位定义：括号、破折号、that is 直接解释；④并列平行：and/or 连接同褒贬、同词性；⑤褒贬色彩一致：整段评价方向决定目标词正负。</p>' +
      '<p><b>第四步：代回原文验证。</b>把候选词义替换进原句，读一遍：句意通顺、逻辑一致、褒贬相同才成立；读不通或方向相反，回线索再推。</p>' +
      '<p><b>线索优先级：</b>先看对比反义和同位定义，方向最直接；再看因果与并列结构；褒贬色彩作为最后校验。同一段里可能出现两条线索互相印证，两条指向一致时词义最稳。</p>' +
      '<h3>③ 王依然真实错例改对（12-26 模考）与全新示范</h3>' +
      '<ul>' +
      '<li><b>原题 en2-29</b>：<code>It works best when it becomes a regular habit, not an exceptional activity.</code> 目标词 exceptional，正确项 unusual（不寻常的）。→ 一句话为什么：与 regular（常规的）反义对比，not 提示方向相反，推出“例外的、不寻常的”。</li>' +
      '<li><b>原题 en2-39</b>：<code>This does not mean that computers should be banned from classrooms.</code> 目标词 banned，正确项 forbidden（被禁止的）。→ 一句话为什么：禁令语境下 be banned 与 be forbidden 同义，按上下文禁止含义对应。</li>' +
      '<li><b>全新示范一（对比反义）</b>：<code>At first, Mr. Chen was reluctant to join the class; his daughter encouraged him every week, and by the third meeting he arrived early.</code> reluctant 与后来积极参与对比，推出 unwilling（不情愿的）。</li>' +
      '<li><b>全新示范二（因果解释）</b>：<code>Without regular maintenance, the fence began to deteriorate: paint peeled and boards bent after the rain.</code> 冒号后给出变坏的迹象，推出 become worse（恶化）。</li>' +
      '</ul>' +
      '<p>错题小结：两题都丢在只按熟词或词根猜，没有回前后句找线索；词义题答案一定藏在目标词相邻的对比、解释或并列结构里。建议把每次遇到的猜词错题按线索类型登记，考前按对比、因果、定义、并列、褒贬五类回看一遍。</p>' +
      '<h3>④ 考场避坑 3 条、建议用时与提分逻辑</h3>' +
      '<ul>' +
      '<li>避坑一：按熟词本义或词根硬猜，不看上下文；熟词僻义必须按语境取义。</li>' +
      '<li>避坑二：忽略褒贬方向；上下文正面评价却选贬义项，或相反，先核对色彩。</li>' +
      '<li>避坑三：选出后不代回原句；替换后读不通、搭配不成立，说明词义推错。</li>' +
      '</ul>' +
      '<p>建议用时：词义题单题 40—60 秒，划线索约 15 秒，推义与排除约 25 秒，代回验证 10 秒。提分逻辑：这张卡针对阅读 12/20 中词义猜测 0/2 的失分，五线索把“凭感觉猜”换成“按上下文定向推”；这 2 分线索明确、套路稳定，是优先拿分的板块。模拟目标：阅读从 12 分冲 14—17 分；能提多少看平时限时练习，目标仅供参考，不承诺一定涨分。</p>' +
      '<p>错题回查：这张卡对应 en2-29、en2-39 两题；回看这两句，能指出每条线索是对比、因果还是同义，再用候选词代回读通，才算掌握。词义题不靠词汇量硬拼，线索找对，生僻词也能推出方向。</p>' +
      '<div class="ref-links" style="font-size:12px;color:#666">方法参考资料，非官方真题：北语网院《学位英语阅读理解》PDF <code>https://manage.eblcu.cn/specls/cls/999301/3/2/37.pdf</code>；国开《阅读理解》讲义 PDF <code>https://cdn.yun.sooce.cn/6/21979/pdf/1698052645370f60201a356b6d560844b0353a36d2c29.pdf</code>。</div>',
    mini: q(
      'eb65m',
      '阅读词义猜测题：上下文五大线索法',
      'The word "reluctant" in the passage is closest in meaning to ______.',
      ['unwilling', 'eager', 'skilled', 'patient'],
      0,
      '①正确项 unwilling 对应第二步对比反义线索：起初不愿参加与第三周提前到场形成对比，推出不情愿的。干扰项第二项 eager（渴望的）与后来积极参与方向一致，与起初状态相反；干扰项第三项 skilled（熟练的）上下文无技能线索；干扰项第四项 patient（耐心的）与情绪线索不符。',
      'At first, Mr. Chen was reluctant to join the evening cooking class. He said he had never boiled water for himself, and he was afraid of looking foolish in front of other students. His daughter encouraged him every week. By the third meeting, however, he arrived early and helped set out the bowls. The teacher later said his first dish had turned out quite well.',
      'Passage · 词义特训',
    ),
    levels: {
      basic: [
        q(
          'eb65b01',
          '阅读词义猜测题：上下文五大线索法',
          'The word "abundance" in the passage is closest in meaning to ______.',
          ['small number', 'large quantity', 'heavy rain', 'great distance'],
          1,
          '①正确项 large quantity 对应第二步并列与解释线索：灌木丛长满黑莓树莓、背空袋来装，推出数量多。干扰项第一项 small number 与长满相反；干扰项第二项 heavy rain 上下文无天气线索；干扰项第三项 great distance 与数量无关。',
          'The forest trail passes through a valley where wild berries grow in abundance. Hikers often carry empty bags on the way down, because the bushes are full of blackberries and raspberries. A ranger warned that the fruit should be washed before eating, since birds and insects also visit the same bushes. He added that hikers should leave some berries for the wildlife, and avoid picking any plant they could not clearly identify.',
          'Passage · 词义特训',
        ),
        q(
          'eb65b02',
          '阅读词义猜测题：上下文五大线索法',
          'The word "diligent" in the passage most likely describes someone who ______.',
          ['studies with little effort', 'works carefully and steadily', 'seldom asks questions', 'changes plans often'],
          1,
          '①正确项 works carefully and steadily 对应第二步同位解释线索：每晚复习、课后提问、从不缺席练习，推出勤奋稳定。干扰项第一项“很少努力”与行为相反；干扰项第三项“很少提问”与课后提问矛盾；干扰项第四项“常改计划”上下文无依据。',
          'Mia is a diligent student: she reviews her notes every evening, asks questions after class, and never misses a practice. Her tutor says her steady work is more important than talent, and her test scores have climbed term by term. She still sets aside an hour each weekend to go over weak points. She keeps a small notebook of mistakes, and reviews it before each quiz so that the same errors do not appear twice.',
          'Passage · 词义特训',
        ),
        q(
          'eb65b03',
          '阅读词义猜测题：上下文五大线索法',
          'The word "awkward" in the passage is closest in meaning to ______.',
          ['comfortable and cheerful', 'easy and natural', 'embarrassed and uncomfortable', 'noisy and crowded'],
          2,
          '①正确项 embarrassed and uncomfortable 对应第二步对比与场景线索：没人笑、同学移开视线，说明气氛尴尬难堪。干扰项第一项“舒适愉快”与沉默气氛相反；干扰项第二项“轻松自然”与场面相反；干扰项第四项“嘈杂拥挤”上下文无场面线索。',
          'An awkward silence followed his remark. He had meant to joke about the old timetable, but nobody laughed, and several classmates looked away. His seatmate quickly changed the topic to the upcoming sports meet. After a few minutes, the room felt relaxed again. The speaker himself later admitted he had not chosen his words carefully, and he tried to explain the joke once more before the bell rang.',
          'Passage · 词义特训',
        ),
        q(
          'eb65b04',
          '阅读词义猜测题：上下文五大线索法',
          'The word "modest" in the passage is closest in meaning to ______.',
          ['large and generous', 'expensive and famous', 'sudden and surprising', 'simple and not large'],
          3,
          '①正确项 simple and not large 对应第二步解释线索：奖品是书和证书而非现金，推出规模不大、不丰厚。干扰项第一项“丰厚慷慨”与非现金奖品相反；干扰项第二项“昂贵有名”上下文无奖品价值线索；干扰项第三项“突然意外”与奖项性质无关。',
          'For a modest prize, the contest asked teenagers to write about a neighborhood volunteer. The winners received a book and a certificate rather than cash. One judge said the stories were short, but most described real people and small, helpful acts. The exhibition of entries would run for two weeks at the community center. Visitors could vote for their favorite piece, and the winning essay would be read aloud at the closing ceremony next Saturday.',
          'Passage · 词义特训',
        ),
      ],
      improve: [
        q(
          'eb65i01',
          '阅读词义猜测题：上下文五大线索法',
          'The word "deteriorate" in the passage most likely means ______.',
          ['improve gradually', 'become worse', 'remain unchanged', 'dry up quickly'],
          1,
          '①正确项 become worse 对应第二步因果与冒号解释线索：掉漆、木板弯曲说明栅栏状况变坏。干扰项第一项“逐渐改善”与迹象相反；干扰项第三项“保持不变”与掉漆弯曲矛盾；干扰项第四项“快速干透”上下文无干燥线索。',
          'Without regular maintenance, the old wooden fence began to deteriorate. The paint peeled, and several boards bent after the heavy rain. The owner repaired it before the condition grew worse, replacing the weakest posts and sealing the rest with fresh paint. A neighbor noticed the change and asked whether the fence would stand through the coming winter. The owner said he would check the posts again once the autumn storms passed.',
          'Passage · 词义特训',
        ),
        q(
          'eb65i02',
          '阅读词义猜测题：上下文五大线索法',
          'The word "compulsory" in the passage is closest in meaning to ______.',
          ['optional', 'unnecessary', 'required', 'boring'],
          2,
          '①正确项 required 对应第二步对比线索：无可选择跳过，与后文 optional（可选）对比，推出必修的、要求必做的。干扰项第一项 optional 是对比项本身，方向相反；干扰项第二项 unnecessary 与必修相反；干扰项第四项 boring 是主观感受，上下文无评价线索。',
          'For all first-year students, the safety course is compulsory; there is no choice to skip it. The college explains that every student must know the emergency exits and fire drill rules before using the labs. Optional workshops, by contrast, may be picked according to personal interest. Students who miss the course are asked to attend a special session before the next term, and they cannot book lab time until the requirement is completed.',
          'Passage · 词义特训',
        ),
        q(
          'eb65i03',
          '阅读词义猜测题：上下文五大线索法',
          'The word "genuine" in the passage is closest in meaning to ______.',
          ['false and polite', 'short and formal', 'sudden and loud', 'real and sincere'],
          3,
          '①正确项 real and sincere 对应第二步褒贬与评价线索：邻居后来说感谢不是客套习惯、而是真心的，推出真诚真实。干扰项第一项“虚假客套”与真心相反；干扰项第二项“简短正式”上下文无形式线索；干扰项第三项“突然响亮”与感谢的性质无关。',
          'Her smile seemed genuine when she thanked the neighbors for the help. They had carried her boxes up three flights, and she insisted on handing each of them a small homemade cookie. The neighbors later said the thanks did not sound polite by habit, but truly meant. One neighbor remarked that she had looked relieved, as if the favor had taken a weight off her shoulders. The gesture was remembered long after the move was finished.',
          'Passage · 词义特训',
        ),
        q(
          'eb65i04',
          '阅读词义猜测题：上下文五大线索法',
          'The word "scarcely" in the passage most likely means ______.',
          ['almost none', 'quite a lot', 'carefully', 'suddenly'],
          0,
          '①正确项 almost none 对应第二步并列解释线索：剩下的果实很少、植株停止结果，推出几乎没有。干扰项第二项“相当多”与果实少相反；干扰项第三项“仔细地”是方式副词，上下文无动作方式线索；干扰项第四项“突然地”与数量无关。',
          'After the long winter, the greenhouse scarcely had any tomatoes left. The few remaining fruits were small, and most plants had stopped bearing. The grower ordered new seedlings, expecting a better harvest when the weather warmed. He also checked the soil and replaced the broken frame panel, hoping the next season would recover the plants. The stall at the market sold mostly herbs and leafy greens while waiting for the new crop.',
          'Passage · 词义特训',
        ),
      ],
      challenge: [
        q(
          'eb65c01',
          '阅读词义猜测题：上下文五大线索法',
          'The word "reliable" in the passage is closest in meaning to ______.',
          ['colorful', 'brief', 'dependable', 'unusual'],
          2,
          '①正确项 dependable 对应第二步解释线索：预报与田里实际发生相符，推出可靠的、可依靠的。干扰项第一项 colorful（多彩的）与预报质量无关；干扰项第二项 brief（简短的）上下文未比较篇幅；干扰项第四项 unusual（不寻常的）与准确可靠的评价不符。',
          'For the weather report, farmers prefer a reliable forecast: one that matches what actually happens in the field. Last season, a loose prediction promised a dry week, but it rained for five days and ruined part of the crop. The local station now checks rainfall records before publishing its weekly advice. It also publishes a confidence note for each forecast, so farmers can decide how much the report should affect their planting decisions.',
          'Passage · 词义特训',
        ),
        q(
          'eb65c02',
          '阅读词义猜测题：上下文五大线索法',
          'The word "compensate" in the passage most likely means ______.',
          ['refuse to pay', 'blame the passengers', 'keep the passengers waiting', 'make up for a loss'],
          3,
          '①正确项 make up for a loss 对应第二步因果线索：延误后发餐券并退部分票款，推出弥补损失。干扰项第一项“拒绝赔偿”与发券退款相反；干扰项第二项“责怪乘客”上下文无指责线索；干扰项第三项“让乘客继续等”与补偿动作无关。',
          'To compensate for the delay, the airline offered passengers a meal voucher and a refund of part of the ticket price. Some travelers said the gesture did not fully cover the missed meeting, but they accepted it calmly. The notice at the gate listed the terms of the offer in plain language. Passengers were told how to claim the refund within seven days, and a help desk remained open until the last flight of the evening had left.',
          'Passage · 词义特训',
        ),
        q(
          'eb65c03',
          '阅读词义猜测题：上下文五大线索法',
          'The word "vague" in the passage is closest in meaning to ______.',
          ['not clear or specific', 'clear and detailed', 'friendly and polite', 'short and correct'],
          0,
          '①正确项 not clear or specific 对应第二步解释线索：说不出哪一天、谁改动、为什么，推出含糊不具体。干扰项第二项“清晰详细”与含糊相反；干扰项第三项“友好礼貌”上下文无态度评价线索；干扰项第四项“简短正确”与说不清楚不符。',
          'His explanation was vague: he said the report had been moved to another time, but he could not say which day, who had moved it, or why. The manager asked him to check the calendar and reply with a clear answer by noon. Colleagues waiting for the report were clearly annoyed. The speaker tried several times to add details, but each new answer still left the team uncertain about when the materials would be ready.',
          'Passage · 词义特训',
        ),
        q(
          'eb65c04',
          '阅读词义猜测题：上下文五大线索法',
          'The word "preserve" in the passage is closest in meaning to ______.',
          ['tear down quickly', 'protect and keep', 'sell to a foreign buyer', 'replace with new buildings'],
          1,
          '①正确项 protect and keep 对应第二步对比线索：居民主张保留木屋顶和窄巷，与改建成购物中心相对，推出保护留存。干扰项第一项“迅速拆除”与保留相反；干扰项第三项“卖给外国买家”上下文无出售线索；干扰项第四项“用新楼替换”是改建方主张，与 preserve 方向相反。',
          'Locals hope to preserve the old market hall, which has stood on the square since 1920. Some developers suggest rebuilding it as a shopping center, while residents argue that its wooden roof and narrow alleys are part of the town\'s memory. A public meeting will be held next month to discuss both plans. Supporters of the hall have collected signatures from nearby streets, and they plan to present old photographs showing how the building has served the neighborhood for generations.',
          'Passage · 词义特训',
        ),
      ],
    },
  },
];
