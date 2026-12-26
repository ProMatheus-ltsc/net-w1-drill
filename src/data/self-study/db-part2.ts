import type { SelfStudyEntry } from './types';

export const DB_STUDY_2: Record<string, SelfStudyEntry> = {
  'db:6': {
    key: 'db:6',
    subject: 'db',
    moduleId: 6,
    title: 'SQL 单表查询与条件筛选',
    textbook: '教材第3章3.4.1—3.4.4节',
    overview:
      '本节点是 SQL 查询的第一部分，对应教材第 3 章 3.4.1—3.4.4 节。你将掌握单表查询的基本骨架 SELECT…FROM…WHERE，学会从一张表中挑选列、筛出行、去掉重复行，并使用比较、逻辑、区间、集合、模式匹配等条件表达式完成筛选；同时认识 NULL 的三值逻辑陷阱和 ORDER BY 排序。单表查询是后面分组、连接、子查询的地基，考试中的选择题和写 SQL 题都从这里起步，本节点只讨论一张表上的查询，分组统计与多表拼表放到后续节点。',
    studySteps: [
      '先读教材第 3 章 3.4.1—3.4.2 节，对照本站“SELECT…FROM 基本结构与选列”弄清 SELECT、FROM 各自负责什么。',
      '再读 3.4.3 节条件表达式，看本站“比较条件与逻辑组合”“区间、集合与模式匹配”两节，把比较运算符、AND、OR、BETWEEN、IN、LIKE 逐个套到例子上。',
      '跟着本站“NULL 与三值逻辑陷阱”例题走一遍，弄清为什么等号 NULL 查不到数据。',
      '阅读 3.4.4 节排序，完成本站 ORDER BY 例题，先刷基础关概念题。',
      '再做提升关两步推理题，最后用挑战关综合题检查多条件组合、多列排序是否写对。',
    ],
    sections: [
      {
        heading: 'SELECT…FROM 基本结构与选列',
        detail:
          '<p>单表查询的基本骨架是 SELECT 列名表 FROM 表名，SELECT 后面写希望结果出现的列，FROM 后面写数据来自哪张表。像在抽屉里挑东西：FROM 决定翻哪个抽屉，SELECT 决定拿出哪几件。SELECT 后写星号 * 表示取全部列；列之间用逗号隔开，也可以给列起别名，别名会出现在结果表头。查询不会修改基本表，只是把满足要求的行按指定列投影出来。</p><ul><li>要去掉结果中完全相同的重复行，在 SELECT 后加 DISTINCT，例如按所在系去重；DISTINCT 作用于后面所有列的组合，不是只去重紧邻的那一列。</li><li>不写 WHERE 时返回表中全部行；列名必须存在于 FROM 指定的表中，否则报列不存在。</li><li>SQL 关键字不区分大小写，但表名、列名和字符串值按数据库约定区分；字符串值要加引号。</li></ul><p>易错提醒：SELECT 选的是列（投影），WHERE 筛的是行（选择），两者不要混；DISTINCT 放在 SELECT 之后、列名之前。</p>',
        example: {
          q: 'Student(Sno, Sname, Sdept)，要求列出表中出现过的所有所在系，不允许重复，应怎样写？',
          steps: [
            '先确定数据来自 Student 表，FROM Student。',
            '结果只需要 Sdept 一列，SELECT Sdept。',
            '题目要求不允许重复，列名前加 DISTINCT。',
          ],
          answer: 'SELECT DISTINCT Sdept FROM Student;',
        },
      },
      {
        heading: 'WHERE 比较条件与逻辑组合',
        detail:
          '<p>WHERE 子句在表中筛选满足条件的行，条件由比较运算符和逻辑运算符组成。比较运算符包括等于、不等于、大于、小于、大于等于、小于等于；逻辑运算符 AND、OR、NOT 把多个小条件拼成一个大条件。AND 表示两个条件同时成立，OR 表示满足其一即可，NOT 表示取反。运算优先级上 NOT 高于 AND，AND 高于 OR，拿不准时一定要加括号，括号内的组合先算。</p><ul><li>AND 连接的条件缺一不可，常用于“某系且某年龄段”这类同时限制；OR 连接常用于“某几类取值之一”。</li><li>把 AND 写成 OR 是最常见错误：两个条件要求同时满足时用 AND，用 OR 会把另一类行也放进来。</li><li>条件中可以出现列名、常量和比较表达式；字符串常量要加引号，日期类型按数据库约定格式书写。</li></ul><p>易错提醒：WHERE 只能筛行，不能在这里对列做聚合统计；判断相等用一个等号，不要写成赋值号。</p>',
        example: {
          q: '查询 CS 系、年龄在 18 到 20 岁（含端点）的学生姓名，写出完整查询语句。',
          steps: [
            '两个限制同时成立，先用 AND 连接：所在系等于 CS，年龄在区间内。',
            '年龄区间用 BETWEEN 18 AND 20，含 18 和 20 两个端点。',
            'FROM Student，SELECT 取 Sname。',
          ],
          answer: "SELECT Sname FROM Student WHERE Sdept='CS' AND Sage BETWEEN 18 AND 20;",
        },
      },
      {
        heading: '区间、集合与模式匹配 LIKE',
        detail:
          '<p>除了直接比较，WHERE 还提供三类常用条件。BETWEEN 下界 AND 上界 表示取值落在闭区间内，含两端端点，等价于 列大于等于下界 且 列小于等于上界。IN(值列表) 表示列值等于列表中任意一个值，等价于一串 OR 连接的相等条件；列表里给的是枚举值，不是区间。LIKE 做字符串模式匹配，两个通配符：百分号代表任意长度（可以为零个字符）的字符串，下划线代表恰好一个字符。</p><ul><li>LIKE 配“张%”匹配姓张、名字长度不限的字符串；LIKE 配“张_”匹配姓张且全名恰好两个字；LIKE 配“%李%”匹配任意位置出现李的字符串。</li><li>NOT IN 表示不在列表中；NOT BETWEEN 表示落在区间之外。</li><li>通配符只在 LIKE 后生效，普通相等比较不会把百分号和下划线当作通配符。</li></ul><p>易错提醒：BETWEEN 用于连续区间，IN 用于离散枚举；想匹配固定个数汉字用下划线，想匹配任意长度用百分号。</p>',
        example: {
          q: '查询所有姓李的学生姓名，姓名第一个汉字为李、后面名字长度不限，写出 LIKE 条件与查询语句。',
          steps: [
            '姓李即姓名第一个汉字为李，后面名字长度不限。',
            '开头固定李，后面用百分号匹配任意长度剩余部分。',
            'SELECT Sname FROM Student，WHERE 后接 LIKE 条件。',
          ],
          answer: "SELECT Sname FROM Student WHERE Sname LIKE '李%';",
        },
      },
      {
        heading: 'NULL 与三值逻辑陷阱',
        detail:
          '<p>NULL 表示“未知或不存在”，不是 0、不是空字符串。任何值与 NULL 做比较，结果都不是真也不是假，而是 NULL（未知），这就是数据库的三值逻辑：真、假、未知。因此 WHERE 条件中写 列等于 NULL 或 列不等于 NULL，结果恒为未知，一行都选不出来；判断空值只能用 IS NULL 或 IS NOT NULL。</p><ul><li>三值逻辑的组合规则：OR 只要一侧为真，结果即为真；AND 只要一侧为假，结果即为假；两侧都未确定时才可能得到未知。</li><li>算术运算中只要参与值含 NULL，结果通常也是 NULL；聚合函数 SUM、AVG、MAX、MIN 计算时会忽略 NULL 行。</li><li>插入时未给出的可空列自动取 NULL；NOT NULL 列不允许出现 NULL。</li></ul><p>易错提醒：NULL 不能与任何值画等号，包括 NULL 自己；查询“尚无所在系”的学生必须写 IS NULL，写成等号 NULL 是高频错误。</p>',
        example: {
          q: '查询尚无所在系（Sdept 为 NULL）的学生，正确条件怎么写？为什么不能用等号 NULL？',
          steps: [
            'NULL 表示未知，与任何值比较结果都为未知，等号 NULL 不会得到真。',
            'WHERE 只保留条件为真的行，未知行被排除，所以等号 NULL 查不到任何记录。',
            '判断空值使用 IS NULL，非空用 IS NOT NULL。',
          ],
          answer: 'SELECT Sname FROM Student WHERE Sdept IS NULL;',
        },
      },
      {
        heading: 'ORDER BY 排序',
        detail:
          '<p>查询结果默认按表中行的物理顺序返回，顺序不保证有意义；需要有序结果时用 ORDER BY 子句，写在 WHERE 之后。ASC 表示升序（从小到大、字典序从前到后），DESC 表示降序，不写时默认 ASC。排序可以按多个列进行：ORDER BY 中先写的列优先，前一列值相同的行再按后一列排序，例如先按年龄降序，同龄再按姓名升序。</p><ul><li>排序列可以是 SELECT 结果中出现的列，也可以是表达式；排序只改变输出顺序，不改动基本表。</li><li>NULL 在排序中的位置由数据库约定，不同系统可能排在最前或最后，做题时以题目说明为准。</li><li>ORDER BY 与 WHERE 的先后顺序固定：FROM、WHERE、ORDER BY，不能把排序条件写进 WHERE。</li></ul><p>易错提醒：多列排序时列的先后顺序就是优先级；DESC 只作用于紧邻的那一列，其余列若需要降序要分别写 DESC。</p>',
        example: {
          q: '全体学生按年龄 Sage 降序排列，年龄相同再按姓名 Sname 升序，写出查询语句。',
          steps: [
            '先确定主排序列 Sage，要求降序，写 Sage DESC。',
            '同龄时按姓名升序，补 Sname ASC（ASC 可省略）。',
            'SELECT 列出学号、姓名、年龄，FROM Student。',
          ],
          answer: 'SELECT Sno, Sname, Sage FROM Student ORDER BY Sage DESC, Sname ASC;',
        },
      },
    ],
    keyPoints: [
      'SELECT 选列（投影），FROM 选表，WHERE 筛行（选择），ORDER BY 排序。',
      'DISTINCT 去掉结果中重复行，作用于后面所有列的组合。',
      'BETWEEN 含两端端点；IN 用于离散枚举，等价于 OR 连接的相等条件。',
      'LIKE 中百分号匹配任意长度串，下划线匹配单个字符；通配符只在 LIKE 后生效。',
      'NULL 只能用 IS NULL / IS NOT NULL 判断，等号 NULL 结果恒为未知。',
      'ORDER BY 先写的列优先；ASC 升序默认，DESC 降序。',
    ],
    formulaBox: [
      '基本骨架：SELECT 列名表 FROM 表名 WHERE 条件 ORDER BY 排序列 ASC|DESC。',
      '区间：列 BETWEEN 下界 AND 上界，等价于 列大于等于下界 且 列小于等于上界。',
      '集合：列 IN(v1,v2,v3)，等价于 列=v1 OR 列=v2 OR 列=v3。',
      '模式：百分号匹配任意长度（含零个），下划线匹配恰好一个字符。',
    ],
    pitfalls: [
      {
        mistake: '把 AND 写成 OR 表示“同时满足”。',
        correct: '同时满足用 AND；OR 只要求其一成立，会多选出另一类行。',
      },
      {
        mistake: '用等号 NULL 判断空值。',
        correct: 'NULL 与任何值比较结果为未知，必须用 IS NULL / IS NOT NULL。',
      },
      {
        mistake: '认为 BETWEEN 是开区间或只取下界。',
        correct: 'BETWEEN 含两端端点，等价于大于等于下界 且 小于等于上界。',
      },
      {
        mistake: '以为 DISTINCT 只去重紧邻列。',
        correct: 'DISTINCT 作用于 SELECT 后所有列的组合。',
      },
      {
        mistake: '多列排序时 DESC 作用于后面所有列。',
        correct: 'DESC 只修饰紧邻一列，其余列降序需分别标注。',
      },
    ],
    selfCheck: [
      { q: 'SELECT 和 WHERE 分别负责什么？', a: 'SELECT 决定结果出现哪些列（投影），WHERE 筛选满足条件的行。' },
      { q: 'LIKE 配“王_”匹配什么样的姓名？', a: '姓王且全名恰好两个字的姓名。' },
      { q: '为什么等号 NULL 查不到记录？', a: 'NULL 与任何值比较结果为未知，WHERE 只保留为真的行。' },
      { q: 'ORDER BY Sage DESC, Sname ASC 的排序优先级？', a: '先按年龄降序，同龄再按姓名升序。' },
      { q: 'DISTINCT 放在哪个位置？', a: 'SELECT 之后、列名之前。' },
    ],
  },
  'db:7': {
    key: 'db:7',
    subject: 'db',
    moduleId: 7,
    title: 'SQL 分组、连接与子查询',
    textbook: '教材第3章3.4.5—3.4.7、3.4.8节',
    overview:
      '本节点对应教材第 3 章 3.4.5—3.4.7、3.4.8 节，承接单表查询。你将学会用聚合函数 COUNT、SUM、AVG、MAX、MIN 配合 GROUP BY 做分组统计，分清 WHERE 分组前筛行与 HAVING 分组后筛组的分工；掌握内连接、外连接、自然连接把多张表拼起来查询；再理解嵌套子查询先内层后外层，以及 IN、ANY、ALL、EXISTS 的用法。分组与连接是 SQL 写题和选择题的高频考点，也是后面视图、更新语句的基础。',
    studySteps: [
      '读教材 3.4.5 节聚合函数与 GROUP BY，看本站“聚合函数与分组”小节，跟做每门课平均分例题。',
      '对照本站“WHERE 与 HAVING 的分工”弄清两条筛选时机，再刷基础关分组概念题。',
      '读 3.4.6 节连接查询，看本站“连接查询”小节和配套示意图，区分内连接、左外连接、自然连接。',
      '读 3.4.7、3.4.8 节嵌套子查询，看本站“子查询”小节，跟做 IN 与 ANY、ALL、EXISTS 例题。',
      '完成提升关与挑战关综合题，重点检查 SELECT 中是否只出现分组列和聚合结果。',
    ],
    sections: [
      {
        heading: '聚合函数与 GROUP BY 分组',
        detail:
          '<p>聚合函数把一组值压缩成一个统计值：COUNT 统计个数，SUM 求和，AVG 求平均，MAX 取最大值，MIN 取最小值。想按类别分别统计时，先用 GROUP BY 把行按某列的值分成若干组，再对每组分别套用聚合函数。例如按学号分组，每组是同一个学生的全部选课记录，AVG(Grade) 就是该生的平均成绩。</p><ul><li>分组后 SELECT 列表中只允许出现两类内容：分组列本身，以及聚合函数结果；未分组的普通列不能直接出现在 SELECT 中，因为同一组内该列可能取多个值，取值不确定。</li><li>COUNT(*) 统计行数，包括某列为 NULL 的行；COUNT(列名) 只统计该列非空的行。SUM、AVG、MAX、MIN 计算时忽略 NULL。</li><li>GROUP BY 后可按多个列分组，先按第一列分，第一列相同再按第二列细分。</li></ul><p>易错提醒：聚合函数不能嵌套套聚合，例如 AVG(COUNT(*)) 不允许；分组列与聚合结果要一一对应。</p>',
        example: {
          q: 'SC(Sno, Cno, Grade)，统计每门课程的平均成绩，写出查询语句。',
          steps: [
            '按课程号 Cno 分组，GROUP BY Cno。',
            '每组用 AVG(Grade) 计算平均成绩，SELECT 中只出现 Cno 和聚合结果。',
            'FROM SC，结果列出课程号与平均成绩。',
          ],
          answer: 'SELECT Cno, AVG(Grade) FROM SC GROUP BY Cno;',
        },
      },
      {
        heading: 'WHERE 与 HAVING 的先后分工',
        detail:
          '<p>同一条分组查询里有两道筛选关卡，时机不同。WHERE 在分组之前执行，作用于原始表的每一行：先把不满足条件的行剔除掉，剩下的行才进入分组；WHERE 中不能使用聚合函数，因为此时还没形成组。HAVING 在分组之后执行，作用于分组得到的每一组：按聚合条件决定保留哪些组，例如只保留人数超过 3 人的系。</p><ul><li>判断口诀：筛原始行用 WHERE，筛统计结果用 HAVING；HAVING 必须配合 GROUP BY 使用。</li><li>执行顺序大致为：FROM 取表 → WHERE 筛行 → GROUP BY 分组 → HAVING 筛组 → SELECT 出列 → ORDER BY 排序。</li><li>能写在 WHERE 的条件尽量写在 WHERE，先筛行再分组可以减少参与统计的行数，效率更好。</li></ul><p>易错提醒：WHERE 后写 COUNT(*) 大于 3 会报错，聚合条件只能放 HAVING；HAVING 不是分组的替代品，没有 GROUP BY 时 HAVING 没有组可筛。</p>',
        example: {
          q: '统计每个学号的平均成绩，并只保留平均成绩大于 80 的学号，写出语句。',
          steps: [
            '先按学号 Sno 分组，AVG(Grade) 为该生平均分。',
            '平均成绩大于 80 是对分组结果的条件，用 HAVING 而非 WHERE。',
            'FROM SC，SELECT 中只出现 Sno 与 AVG(Grade)。',
          ],
          answer: 'SELECT Sno, AVG(Grade) FROM SC GROUP BY Sno HAVING AVG(Grade) > 80;',
        },
      },
      {
        heading: '连接查询：内连接、外连接与自然连接',
        detail:
          '<p>一张表只存一类信息，查“姓名配成绩”必须把 Student 与 SC 按学号拼起来，这就是连接查询。内连接 JOIN … ON 只保留两表中满足连接条件的行：左表某行在右表找不到匹配，右表某行在左表找不到匹配，双方都不出现在结果中。左外连接 LEFT JOIN 以左表为基准，左表所有行保留，右表找不到匹配时对应列填 NULL；右外连接反之。自然连接自动按两张表的同名列做等值比较，并在结果中去掉重复的同名列。</p><ul><li>连接条件通常写在 ON 后，等值连接要求两边同名列值相等；逗号并列两表而不写连接条件会得到笛卡尔积，行数为两表行数相乘。</li><li>想保留尚未选课的学生（成绩列补 NULL），应以 Student 为左表用左外连接；内连接会丢掉未选课学生。</li><li>三表连接依次连接，每接一张表给一个连接条件；列名重名时用 表名.列名 区分。</li></ul><p>易错提醒：内连接是“双方都匹配才留”，外连接是“一侧全留、另一侧补 NULL”；自然连接按同名属性自动匹配，不用手写等值条件。</p>',
        example: {
          q: '查询学生姓名及其选课成绩，Student 与 SC 按学号连接，写出内连接语句。',
          steps: [
            '确定两表：Student、SC，连接条件为 Student.Sno = SC.Sno。',
            '内连接用 JOIN … ON，SELECT 取 Sname 与 Grade。',
            'SELECT 取姓名与成绩，FROM Student 后接 JOIN SC。',
          ],
          answer: 'SELECT Sname, Grade FROM Student JOIN SC ON Student.Sno = SC.Sno;',
        },
      },
      {
        heading: '嵌套子查询：IN、ANY、ALL、EXISTS',
        detail:
          '<p>嵌套子查询是把一个 SELECT 嵌在另一个 SELECT 内部。非相关子查询先执行内层，把内层结果交给外层参与条件判断。IN 判断外层列值是否出现在内层结果集合中；ANY 表示与内层集合中任一值比较成立即可，例如大于 ANY 表示比其中某个值大；ALL 表示与集合中所有值比较都成立，大于 ALL 表示比其中最大值还大；EXISTS 只判断内层是否返回非空结果，有结果即为真，不关心具体列值。</p><ul><li>IN 与 EXISTS 不等价：IN 把内层值集合拿来做相等匹配，EXISTS 只看内层有没有行。</li><li>比较运算符与 ANY、ALL 配合：大于 ANY、小于 ANY、等于 ANY；等于 ANY 等价于 IN。</li><li>内层查询返回一列多行时才能与 IN、ANY、ALL 配合；EXISTS 内层通常写 SELECT *。</li></ul><p>易错提醒：“比所有都大”用大于 ALL，“比至少一个大”用大于 ANY；ANY 不等于随便挑一个值成立，必须有比较运算符搭配。</p>',
        example: {
          q: '查询选修了课程号 C1 的学生姓名，写出 IN 子查询语句。',
          steps: [
            '内层先在 SC 中选出选了 C1 的学号集合：SELECT Sno FROM SC WHERE Cno 等于 C1。',
            '外层在 Student 中用 IN 匹配这些学号，取 Sname。',
            '外层 FROM Student，WHERE Sno IN 内层结果。',
          ],
          answer: "SELECT Sname FROM Student WHERE Sno IN (SELECT Sno FROM SC WHERE Cno='C1');",
        },
      },
      {
        heading: '分组统计中的 NULL 与常见统计口径',
        detail:
          '<p>做统计题前先看清统计口径。COUNT(*) 数的是表中行数，不论列是否为空；COUNT(列) 数的是该列非空的行数，NULL 行不计入。SUM、AVG、MAX、MIN 忽略 NULL：一组成绩中若有 NULL，平均值分母是成绩非空的个数，而不是行数。AVG 的结果等于非空值之和除以非空值个数。</p><ul><li>想统计选课人数用 COUNT(*) 或 COUNT(DISTINCT Sno)；想统计某列非空个数用 COUNT(列)。</li><li>MAX、MIN 对字符串按字典序比较，对数值按大小比较；空组不产生结果行。</li><li>分组后某组全部为 NULL 时，聚合结果通常为 NULL，而不是 0。</li></ul><p>易错提醒：AVG 不是总和除以总行数，而是除以非空值个数；COUNT(列) 与 COUNT(*) 的差别是选择题高频陷阱。</p>',
        example: {
          q: '关系 R(B) 四行，B 值分别为 10、NULL、20、30，COUNT(*)、COUNT(B)、AVG(B) 各是多少？',
          steps: [
            'COUNT(*) 数所有行，共 4 行。',
            'COUNT(B) 不计 NULL，非空值 10、20、30 共 3 个。',
            'AVG(B) 忽略 NULL：(10+20+30)/3 = 20。',
          ],
          answer: 'COUNT(*)=4，COUNT(B)=3，AVG(B)=20。',
        },
      },
    ],
    svg:
      '<svg viewBox="0 0 520 150"><text x="20" y="18" font-size="11" fill="#333">内连接：双方匹配才留</text><circle cx="60" cy="80" r="38" fill="#3d7ea6" fill-opacity="0.25"/><circle cx="95" cy="80" r="38" fill="#c26b35" fill-opacity="0.25"/><text x="28" y="135" font-size="10" fill="#666">左表</text><text x="100" y="135" font-size="10" fill="#666">右表</text><text x="190" y="18" font-size="11" fill="#333">左外连接：左表全留，右表补 NULL</text><circle cx="230" cy="80" r="38" fill="#3d7ea6" fill-opacity="0.25"/><circle cx="265" cy="80" r="38" fill="none" stroke="#c26b35" stroke-dasharray="4 3"/><text x="198" y="135" font-size="10" fill="#666">左表全留</text><text x="270" y="135" font-size="10" fill="#666">右表</text><text x="370" y="18" font-size="11" fill="#333">自然连接：同名列等值匹配去重列</text><circle cx="410" cy="80" r="38" fill="#2f6f63" fill-opacity="0.2"/><circle cx="445" cy="80" r="38" fill="#2f6f63" fill-opacity="0.2"/></svg>',
    keyPoints: [
      '分组统计：GROUP BY 分组，配合 COUNT/SUM/AVG/MAX/MIN；SELECT 中只能出现分组列和聚合结果。',
      'WHERE 分组前筛行（不能用聚合），HAVING 分组后筛组（可用聚合条件）。',
      'COUNT(*) 计行数含 NULL；COUNT(列) 排除 NULL；SUM/AVG/MAX/MIN 忽略 NULL。',
      '内连接只留匹配行；左外连接保留左表全部、右表补 NULL；自然连接按同名列等值匹配并去重列。',
      '子查询先内层后外层；IN 属于集合，大于 ANY 比任一，大于 ALL 比所有，EXISTS 判断非空。',
      '执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY。',
    ],
    formulaBox: [
      '分组模板：SELECT 分组列, 聚合(列) FROM 表 GROUP BY 分组列 HAVING 聚合条件。',
      '平均：AVG(列)=非空值之和/非空值个数；SUM 忽略 NULL。',
      '连接模板：SELECT 列 FROM 左表 JOIN 右表 ON 左表.同名列=右表.同名列。',
      '比较集合：大于 ANY 比任一值大；大于 ALL 比所有值大（即大于最大值）；等于 ANY 等价 IN。',
    ],
    pitfalls: [
      {
        mistake: '在 WHERE 中写聚合条件 COUNT(*) 大于 3。',
        correct: '聚合条件分组后筛组，必须写 HAVING；WHERE 只筛原始行。',
      },
      {
        mistake: '分组后 SELECT 中写未分组的普通列。',
        correct: '只能写分组列和聚合函数结果，否则同组取值不确定。',
      },
      {
        mistake: '把 COUNT(列) 当成 COUNT(*)。',
        correct: 'COUNT(列) 排除该列 NULL 行，COUNT(*) 统计全部行。',
      },
      {
        mistake: '用内连接想保留未选课学生。',
        correct: '未选课学生右表无匹配，内连接会丢弃；应使用左外连接补 NULL。',
      },
      {
        mistake: '把大于 ALL 理解成比任一值大。',
        correct: '大于 ALL 要求比所有值都大（大于最大值）；比任一值大是大于 ANY。',
      },
    ],
    selfCheck: [
      { q: 'WHERE 和 HAVING 分别在什么时候筛行？', a: 'WHERE 分组前筛原始行，HAVING 分组后筛组。' },
      { q: '内连接和左外连接结果差别？', a: '内连接只留双方匹配行；左外连接保留左表全部，右表无匹配补 NULL。' },
      { q: '大于 ANY 和大于 ALL 哪个要求更严格？', a: '大于 ALL 更严格，要比所有值都大；大于 ANY 比其中一个大即可。' },
      { q: 'COUNT(*) 与 COUNT(列) 在含 NULL 时有何差别？', a: 'COUNT(*) 计全部行；COUNT(列) 不计该列 NULL 行。' },
      { q: 'EXISTS 关心内层返回的具体值吗？', a: '不关心，只判断内层是否返回非空结果。' },
    ],
  },
  'db:8': {
    key: 'db:8',
    subject: 'db',
    moduleId: 8,
    title: 'SQL 数据更新与视图',
    textbook: '教材第3章3.3、3.5、3.6节',
    overview:
      '本节点对应教材第 3 章 3.3、3.5、3.6 节，从查询转入数据更新与视图。你将掌握 INSERT 插入新元组、UPDATE 修改已有元组、DELETE 删除元组三类更新语句，理解漏写 WHERE 的严重后果，以及 DELETE 与 DROP TABLE、TRUNCATE 的区别；再认识视图这种由基本表导出的虚表：如何创建、如何查询、视图为什么只存定义不存数据，以及哪些视图可以更新、WITH CHECK OPTION 的约束作用。更新语句直接改动数据，WHERE 条件必须写准，本节点不涉及完整性约束的类型划分，那是下一节点的内容。',
    studySteps: [
      '读教材 3.3 节数据更新，看本站“INSERT 插入”“UPDATE 更新”“DELETE 删除”三节，对照例题逐条跟做。',
      '跟做“漏写 WHERE 后果”的对比例子，记住 UPDATE、DELETE 无 WHERE 作用于全表。',
      '读 3.5 节视图概念，看本站“视图概念、创建与使用”小节和配套示意图，弄清视图只存定义。',
      '读 3.6 节视图更新，看本站“视图可更新性”小节，区分可更新简单视图与聚合、分组、多表视图。',
      '完成基础、提升、挑战三档题，重点核对语句中 SET、WHERE、引号是否写对。',
    ],
    sections: [
      {
        heading: 'INSERT 插入元组',
        detail:
          '<p>插入语句格式为 INSERT INTO 表名(列1,列2) VALUES(值1,值2)。列与值按位置一一对应：个数相同、顺序一致、类型兼容。列出的列可以只是部分列，未列出的列若声明了 DEFAULT 取默认值，允许 NULL 则自动取 NULL，NOT NULL 且无默认值的列遗漏会报错。</p><ul><li>字符型、日期型常量要加引号；数值型直接写数字。</li><li>插入多行可在 VALUES 后给多组括号，逗号分隔；也可配合子查询把另一张表的查询结果批量插入。</li><li>插入违反主键、外键、CHECK 等约束的行，数据库会拒绝并报错，不会写入半行数据。</li></ul><p>易错提醒：列清单与值清单错位是最常见错误；想给某列插 NULL 直接写 NULL，不要写成带引号的字符串 NULL。</p>',
        example: {
          q: '向 Student 表插入学号 S2、姓名李四的一行，其余列暂空，写出语句。',
          steps: [
            '列出给出的两列 Sno、Sname。',
            'VALUES 中对应写两个值，姓名为字符串常量加引号。',
            '其余未列出的列允许为空，自动取 NULL。',
          ],
          answer: "INSERT INTO Student(Sno, Sname) VALUES ('S2', '李四');",
        },
      },
      {
        heading: 'UPDATE 更新元组',
        detail:
          '<p>更新语句格式为 UPDATE 表名 SET 列1=值1, 列2=值2 WHERE 条件。SET 给出要修改的列和新值，WHERE 限定哪些行被修改；可以同时改多列，列之间用逗号隔开。新值可以是常量，也可以是基于原列的表达式，例如 Grade 等于 Grade 加 5，表示在原成绩上加 5。</p><ul><li>WHERE 一旦漏写，UPDATE 作用于全表所有行，整张表该列都会被改成新值，这是更新操作最危险的失误。</li><li>SET 中不能写查询条件；条件判断放 WHERE，赋值放 SET，两者分工明确。</li><li>更新同样受约束限制：改后的主键仍须唯一非空，外键仍须参照有效主键。</li></ul><p>易错提醒：UPDATE 中赋值用单等号，条件判断也用单等号；不要把新值表达式写成独立语句。</p>',
        example: {
          q: '把 SC 中课程号 C1 的成绩提高 5 分，写出语句。',
          steps: [
            '表为 SC，SET 中 Grade 在原值上加 5：Grade = Grade + 5。',
            'WHERE 限定只改 C1 的记录，避免全表成绩一起加。',
            'UPDATE SC 开头，SET 后写新值表达式。',
          ],
          answer: "UPDATE SC SET Grade = Grade + 5 WHERE Cno = 'C1';",
        },
      },
      {
        heading: 'DELETE 删除元组',
        detail:
          '<p>删除语句格式为 DELETE FROM 表名 WHERE 条件，作用是按条件删除元组，表结构、约束、索引仍然保留。DELETE 不带 WHERE 会清空全表所有元组；想只删满足条件的行，WHERE 必须写准。要注意三组概念区别：DELETE 删除元组，保留结构；DROP TABLE 把表的数据、结构、约束一并删除；TRUNCATE 一次性清空全表数据，通常不可回滚，也不会逐行记录删除日志。</p><ul><li>DELETE 可以配合子查询限定要删除的行；删除被外键参照的行时，按参照完整性策略拒绝、级联或置空。</li><li>DELETE 删除的是整行，不能只删某一列；某列要清空值用 UPDATE 置 NULL。</li><li>删除前先确认条件：删错行难以恢复，正式操作前一般先 SELECT 核对条件命中的行。</li></ul><p>易错提醒：DROP TABLE 不是删除数据的手段，它会连表结构一起删掉；DELETE 只删行，不删表。</p>',
        example: {
          q: '删除选修课程号 C1 的所有选课记录，写出语句。',
          steps: [
            'DELETE FROM SC，WHERE 限定 Cno 等于 C1。',
            '不要漏 WHERE，否则会清空整张 SC 表。',
            '删除整行，不删除表结构与索引。',
          ],
          answer: "DELETE FROM SC WHERE Cno = 'C1';",
        },
      },
      {
        heading: '视图概念、创建与使用',
        detail:
          '<p>视图是由基本表或其他视图导出的虚表。数据库中只保存视图的定义（一条 SELECT 查询语句），不单独保存视图对应的数据副本；每次通过视图查询时，系统把视图定义展开，到基本表上实时取数。基本表数据变化后，视图下次查询自然反映新值，不需要同步复制。创建视图格式为 CREATE VIEW 视图名 AS SELECT 语句；查询视图与查询基本表写法相同，直接 SELECT 列 FROM 视图名。</p><ul><li>视图的作用：简化复杂查询（把多表连接、常用筛选固定成一个视图）、提供逻辑独立性（基本表结构变化时视图可缓冲影响）、隐藏敏感列（只开放学号、姓名等允许列，隐藏工资等敏感数据）。</li><li>视图不存数据，因此不存在“视图里的旧数据”；删除视图用 DROP VIEW，只删定义，不删基本表数据。</li><li>视图可以基于视图再建视图，但层级过深时维护成本上升。</li></ul><p>易错提醒：视图看起来像表，但本质是“存了一条查询定义”；它不复制数据，也不额外加速物理存储。</p>',
        example: {
          q: '基于 Student 中 CS 系学生建立视图 CS_Student，写出创建语句。',
          steps: [
            'CREATE VIEW CS_Student AS，后接查询基本表的 SELECT。',
            'SELECT * FROM Student WHERE Sdept 等于 CS。',
            '视图只保存这条 SELECT 定义，不复制数据。',
          ],
          answer: "CREATE VIEW CS_Student AS SELECT * FROM Student WHERE Sdept = 'CS';",
        },
      },
      {
        heading: '视图可更新性与 WITH CHECK OPTION',
        detail:
          '<p>简单视图——由单个基本表导出、不含聚合函数、不含 GROUP BY、不含 DISTINCT、不是多表连接——其结果行能一一对应回基本表行，通常可以通过视图执行 INSERT、UPDATE、DELETE，修改最终落到基本表。含聚合统计、分组去重、DISTINCT、多表连接的视图，结果无法唯一对应到基本表行，一般不允许直接更新。WITH CHECK OPTION 写在视图定义末尾：通过视图插入或修改的行，必须仍然满足视图的 WHERE 条件，否则拒绝；防止改完之后行从视图里“消失”。</p><ul><li>通过可更新视图的修改最终作用于导出它的基本表，视图本身不存数据副本。</li><li>WITH CHECK OPTION 只约束经视图进行的更新，直接在基本表上操作不受该选项限制。</li><li>视图隐藏敏感列后，用户经视图看不到也改不了未开放的列。</li></ul><p>易错提醒：聚合视图不能更新是因为统计结果对应一组行，无法定位要改哪一行；不是所有视图都能 INSERT、UPDATE、DELETE。</p>',
        example: {
          q: '视图 CS_Student 定义带 WITH CHECK OPTION，通过它插入一条系别为 MA 的记录，结果如何？',
          steps: [
            'WITH CHECK OPTION 要求插入或修改后的行仍满足视图条件 Sdept 等于 CS。',
            '系别 MA 不满足该条件，数据库拒绝插入。',
            '若强行写入，报错且基本表中不会出现该行。',
          ],
          answer: '插入被拒绝；只有 Sdept 为 CS 的行才能通过该视图写入。',
        },
      },
    ],
    svg:
      '<svg viewBox="0 0 520 150"><rect x="20" y="50" width="120" height="60" fill="#3d7ea6" fill-opacity="0.15" stroke="#3d7ea6"/><text x="38" y="85" font-size="11" fill="#333">基本表 Student</text><rect x="200" y="50" width="120" height="60" fill="#c26b35" fill-opacity="0.15" stroke="#c26b35"/><text x="215" y="80" font-size="11" fill="#333">视图定义</text><text x="212" y="96" font-size="10" fill="#666">SELECT …</text><rect x="380" y="50" width="120" height="60" fill="#2f6f63" fill-opacity="0.15" stroke="#2f6f63"/><text x="392" y="85" font-size="11" fill="#333">虚表（不存数据）</text><line x1="140" y1="80" x2="200" y2="80" stroke="#888" stroke-width="1"/><line x1="320" y1="80" x2="380" y2="80" stroke="#888" stroke-width="1"/><text x="148" y="40" font-size="10" fill="#666">只存定义</text><text x="326" y="40" font-size="10" fill="#666">查询时展开取数</text></svg>',
    keyPoints: [
      'INSERT 插元组、UPDATE 改元组、DELETE 删元组；列与值个数、顺序、类型一一对应。',
      'UPDATE、DELETE 漏写 WHERE 会作用于全表；正式操作前先 SELECT 核对命中行。',
      'DELETE 删元组保留结构；DROP TABLE 连结构一起删；TRUNCATE 清空全表。',
      '视图是只存定义、数据来自基本表的虚表；CREATE VIEW 定义，查询写法同基本表。',
      '单表、无聚合、无分组、无 DISTINCT、无多表连接的简单视图通常可更新；聚合、分组、连接视图一般不可更新。',
      'WITH CHECK OPTION 要求经视图修改后仍满足视图定义条件，否则拒绝。',
    ],
    formulaBox: [
      '插入：INSERT INTO 表(列1,列2) VALUES(值1,值2)。',
      '更新：UPDATE 表 SET 列=值 WHERE 条件；删行：DELETE FROM 表 WHERE 条件。',
      '建视图：CREATE VIEW 视图名 AS SELECT … [WITH CHECK OPTION]。',
      '可更新视图判据：单表导出、无聚合、无 GROUP BY、无 DISTINCT、非连接视图。',
    ],
    pitfalls: [
      {
        mistake: 'UPDATE、DELETE 省略 WHERE。',
        correct: '无 WHERE 作用于全表；必须先写准条件，先 SELECT 核对命中行。',
      },
      {
        mistake: '把 DELETE FROM 当成 DROP TABLE。',
        correct: 'DELETE 删元组保留结构；DROP TABLE 删除表结构与全部数据。',
      },
      {
        mistake: '认为视图保存一份数据副本。',
        correct: '视图只存定义，查询时从基本表实时导出，基本表变了视图随之变。',
      },
      {
        mistake: '以为聚合、分组视图也能直接更新。',
        correct: '结果不能唯一对应基本表行，一般不可更新；仅简单单表视图通常可更新。',
      },
      {
        mistake: '给可空列插带引号的字符串 NULL。',
        correct: '插空值直接写 NULL，带引号的 NULL 是普通字符串。',
      },
    ],
    selfCheck: [
      { q: 'INSERT 未列出的列取什么值？', a: '有 DEFAULT 取默认值，允许空则取 NULL，NOT NULL 无默认值则报错。' },
      { q: 'DELETE 不带 WHERE 会发生什么？', a: '删除表中全部元组，表结构仍保留。' },
      { q: '视图里存的是什么？', a: '只存 SELECT 定义，不存数据副本。' },
      { q: '哪些视图一般不能直接更新？', a: '含聚合、GROUP BY、DISTINCT、多表连接的视图。' },
      { q: 'WITH CHECK OPTION 起什么作用？', a: '经视图修改的行必须仍满足视图 WHERE 条件，否则拒绝。' },
    ],
  },
  'db:9': {
    key: 'db:9',
    subject: 'db',
    moduleId: 9,
    title: '完整性与触发器',
    textbook: '教材第4章4.1—4.2节',
    overview:
      '本节点对应教材第 4 章 4.1—4.2 节，讨论数据库的数据完整性与触发器。完整性保证数据的正确性、有效性和相容性，防止不符合语义的错误数据进入数据库。你将掌握三类完整性规则：实体完整性（主键非空唯一）、参照完整性（外键取空或等于被参照主键）、用户定义完整性（NOT NULL、UNIQUE、CHECK、DEFAULT 等业务约束）；再认识触发器这种依附于表、由增删改事件自动触发的特殊过程，理解 BEFORE、AFTER 时机和它与普通约束的分工。本节点不涉及事务隔离与并发控制。',
    studySteps: [
      '读教材 4.1 节完整性概念，看本站“完整性：正确性、有效性与相容性”小节，先弄清三个性质的含义。',
      '对照“实体完整性”“参照完整性”两节，跟做主键、外键与级联策略例题。',
      '读用户定义完整性部分，看本站“业务约束”小节，区分 NOT NULL、UNIQUE、CHECK、DEFAULT 各自限制什么。',
      '读 4.2 节触发器，看本站“触发器”小节，跟做 BEFORE INSERT 校验与 AFTER DELETE 留痕例题。',
      '刷三档题，重点把规则与完整性类型一一对应。',
    ],
    sections: [
      {
        heading: '完整性：正确性、有效性与相容性',
        detail:
          '<p>数据库完整性指数据在逻辑上的正确性、有效性和相容性：正确性指数据符合事实，有效性指取值落在允许的范围和类型内，相容性指同一数据在不同表、不同位置之间一致，不互相矛盾。完整性要解决的是“不该进来的数据别进来”，像小区门禁拦住不符合身份的人；它和安全性不同，安全性防的是未授权访问，完整性防的是错误数据。</p><ul><li>完整性约束由 DBMS 在写入、更新时自动校验，违反约束的操作被拒绝。</li><li>完整性约束可以在建表时定义，也可以后续追加；约束随表存在，表被删除约束一并消失。</li><li>本节点只讨论完整性与触发器，并发、事务恢复属于后面节点的内容。</li></ul><p>易错提醒：完整性不是“数据不丢失”，那是备份与恢复的话题；完整性针对的是写入和更新的数据质量。</p>',
      },
      {
        heading: '实体完整性',
        detail:
          '<p>实体完整性要求关系的主键（主码）属性非空且取值唯一，保证每个元组都能被唯一标识。主键由 PRIMARY KEY 定义，一张表最多一个主键；主键可以由单列组成，也可以由多列组合而成。复合主键的整组取值非空且唯一，参与组合的每一列都是标识的一部分，都不允许取 NULL。</p><ul><li>主键与 UNIQUE 约束的区别：UNIQUE 只保证唯一，允许出现 NULL；主键既唯一又强制非空。</li><li>非主属性允许重复，也允许为 NULL（除非另有 NOT NULL 约束）。</li><li>插入主键重复或为空的行，数据库拒绝；更新主键为重复值同样被拒绝。</li></ul><p>易错提醒：复合主键不能只看第一列是否唯一，整组值必须唯一；任一列取 NULL 都违反实体完整性。</p>',
        example: {
          q: 'SC(Sno, Cno, Grade) 以（学号，课程号）为复合主键，下列哪行违反实体完整性：①学号课程号都非空、成绩 85；②学号课程号非空、成绩 NULL；③学号取 NULL、课程号非空、成绩 90。',
          steps: [
            '实体完整性要求主键整组非空且唯一。',
            '①②主键两列都非空，成绩为非主属性允许 NULL；③学号是主键组成部分却取 NULL，违反规则。',
            '复合主键任一列取 NULL 都违反规则，不论其余列是否重复。',
          ],
          answer: '③违反实体完整性；①②不违反。',
        },
      },
      {
        heading: '参照完整性',
        detail:
          '<p>参照完整性约束外键的取值：外键要么取 NULL（表示尚未参照任何记录），要么等于被参照关系中某个已存在的主键值。外键由 FOREIGN KEY … REFERENCES 定义。当被参照行被删除或更新时，子表中引用它的记录按约定策略处理：CASCADE 级联动作（被参照行删则引用行一并删）、SET NULL 置空、RESTRICT 或 NO ACTION 拒绝这次操作。</p><ul><li>SET NULL 要求外键列允许空值；若外键同时是主键组成部分，不能置空，也就不能采用该策略。</li><li>没有任何子表记录引用时，被参照行可以删除，不破坏参照完整性。</li><li>复合外键各列整体对应被参照表的复合主键，取值整体参照。</li></ul><p>易错提醒：外键不能参照被参照表中不存在的主键值；外键为 NULL 是合法状态，不等于参照了一个空实体。</p>',
        example: {
          q: '部门表（部门号，部门名）与职工表（职工号，部门号），部门号为外键。删除一个仍有职工的部门：CASCADE、SET NULL、RESTRICT 分别怎样处理？',
          steps: [
            'CASCADE：级联删除，职工表中引用该部门的记录一并删除。',
            'SET NULL：把相关职工的部门号置为 NULL。',
            'RESTRICT/NO ACTION：拒绝删除该部门。',
          ],
          answer: 'CASCADE 级联删职工；SET NULL 置空部门号；RESTRICT 拒绝删除。',
        },
      },
      {
        heading: '用户定义完整性（业务约束）',
        detail:
          '<p>用户定义完整性是针对具体业务语义设定的规则，由 DBMS 按列检查。常见手段：NOT NULL 规定该列必须有值；UNIQUE 规定取值唯一；CHECK 规定取值范围或取值集合，例如成绩在 0 到 100 之间、性别只能取男女；DEFAULT 为列设定默认值，插入时未给该列则取默认值。</p><ul><li>CHECK 可以写区间、枚举和简单逻辑表达式，是业务范围限制最常用的约束。</li><li>NOT NULL 与 UNIQUE 可以叠加在同一列上；DEFAULT 不限制取值，只在缺省时兜底。</li><li>这类约束与实体、参照完整性并列，规则随建表语句落库，违反即拒绝写入。</li></ul><p>易错提醒：性别只能取男女、成绩 0 到 100 这类属于用户定义完整性，不要归到实体或参照完整性；UNIQUE 不是主键。</p>',
        example: {
          q: '规定成绩 Grade 必须在 0 到 100 之间，这属于哪类完整性？约束怎么写？',
          steps: [
            '该规则按业务语义限制列的取值范围，属于用户定义完整性。',
            '用 CHECK 限定 Grade 大于等于 0 且小于等于 100。',
            '该约束在建表时随列定义写入，违反即拒绝写入。',
          ],
          answer: '用户定义完整性；CHECK (Grade >= 0 AND Grade <= 100)。',
        },
      },
      {
        heading: '触发器：事件、时机与与约束的分工',
        detail:
          '<p>触发器是依附于某张表、由 INSERT、UPDATE、DELETE 事件自动触发执行的特殊过程，不需要用户手动调用。触发器可以在事件发生前（BEFORE）或发生后（AFTER）运行：BEFORE 触发器在写入前校验、规范化或改写数据，不合法则阻止写入；AFTER 触发器在写入完成后做跨表联动、归档、审计留痕等后续动作。一张表上可以定义多个触发器，分别对应不同事件和时机。</p><ul><li>普通完整性约束由 DBMS 自动校验并强制生效，规则固定；触发器可以书写自定义的复杂逻辑，例如删学生后自动把选课记录移入审计表并登记日志。</li><li>触发器不能脱离表独立存在；它与存储过程的区别是：存储过程需显式调用，触发器由事件自动触发。</li><li>触发器动作过深或循环触发会影响性能，设计时要控制层级。</li></ul><p>易错提醒：BEFORE 用于写入前校验改写，AFTER 用于写入后联动留痕；选反时机就会在错误的时点执行逻辑。</p>',
        example: {
          q: '业务要求：插入学生记录前自动把姓名去空格，并检查年龄是否合法，不合法拒绝写入。应选什么时机的触发器？',
          steps: [
            '校验和改写发生在写入基本表之前。',
            'BEFORE INSERT 触发器在插入事件前执行，可先规范化字段再判断合法性，不合法阻止插入。',
            'AFTER INSERT 无法阻止已写入的行，时机必须选 BEFORE。',
          ],
          answer: '使用 BEFORE INSERT 触发器。',
        },
      },
    ],
    keyPoints: [
      '完整性保证数据的正确性、有效性、相容性，防错误数据入库；区别于防未授权访问的安全性。',
      '实体完整性：主键非空且唯一，PRIMARY KEY 定义；复合主键整组非空唯一。',
      '参照完整性：外键取 NULL 或等于被参照表已存在的主键；策略有 CASCADE、SET NULL、RESTRICT/NO ACTION。',
      '用户定义完整性：NOT NULL、UNIQUE、CHECK、DEFAULT 等按业务限制列值。',
      '触发器依附于表，由 INSERT、UPDATE、DELETE 自动触发，可 BEFORE（前校验改写）或 AFTER（后联动留痕）。',
    ],
    formulaBox: [
      '实体完整性：主键非空 + 唯一；UNIQUE 允许 NULL，主键不允许。',
      '参照完整性：外键取值 ∈ {NULL} ∪ {被参照表主键值集合}。',
      '级联策略：CASCADE 级联；SET NULL 置空（列须可空）；RESTRICT/NO ACTION 拒绝。',
      '触发器时机：BEFORE 事件前执行；AFTER 事件后执行。',
    ],
    pitfalls: [
      {
        mistake: '把完整性与安全性混为一谈。',
        correct: '完整性防错误数据入库；安全性防未授权访问，两者目标不同。',
      },
      {
        mistake: '以为 UNIQUE 就是主键。',
        correct: 'UNIQUE 只保证唯一、允许 NULL；主键还强制非空。',
      },
      {
        mistake: '外键可以参照被参照表中不存在的主键。',
        correct: '外键只能取 NULL 或已存在的主键值，否则拒绝。',
      },
      {
        mistake: '触发器可以脱离表单独运行。',
        correct: '触发器依附具体表，由表上增删改事件自动触发。',
      },
      {
        mistake: '用 AFTER INSERT 做写入前合法性拦截。',
        correct: '写入前校验必须用 BEFORE 触发器；AFTER 无法阻止已写入的行。',
      },
    ],
    selfCheck: [
      { q: '实体完整性要求主键满足什么？', a: '非空且取值唯一。' },
      { q: '外键取值允许哪两种情况？', a: '取 NULL，或等于被参照表中已存在的主键值。' },
      { q: 'CHECK 限制成绩范围属于哪类完整性？', a: '用户定义完整性。' },
      { q: 'CASCADE 和 RESTRICT 在删除被参照行时分别怎样？', a: 'CASCADE 级联删除引用行；RESTRICT 拒绝删除。' },
      { q: 'BEFORE 与 AFTER 触发器的区别？', a: 'BEFORE 在写入前执行可校验改写，AFTER 写入后执行联动留痕。' },
    ],
  },
  'db:10': {
    key: 'db:10',
    subject: 'db',
    moduleId: 10,
    title: '函数依赖与候选键',
    textbook: '教材第7章7.1—7.2节',
    overview:
      '本节点对应教材第 7 章 7.1—7.2 节，是关系数据库理论的起点。你将理解函数依赖 X→Y 的含义：X 值相同则 Y 值必然相同；区分平凡与非平凡依赖、完全函数依赖与部分函数依赖、传递函数依赖；学会用属性闭包 X⁺ 的逐步推导求出由给定属性能决定的全部属性；再依据闭包判定超键、候选键、主属性与非主属性。本节点只做依赖分析与键的求解，不深入范式分解，那是下一节点的内容。',
    studySteps: [
      '读教材 7.1 节函数依赖定义，看本站“函数依赖与平凡依赖”小节，用身份证号到姓名的类比理解 X→Y。',
      '对照“完全、部分依赖”“传递依赖”两节，跟做判断例子，分清三种依赖的成立条件。',
      '看本站“属性闭包 X⁺ 的逐步推导”小节和示意图，按步骤手算 A⁺、AC⁺ 等闭包。',
      '看本站“超键、候选键与主属性”小节，用闭包判定超键、候选键，列出主属性与非主属性。',
      '完成三档题，重点复核闭包每一步并入的属性和候选键的最小性。',
    ],
    sections: [
      {
        heading: '函数依赖定义与平凡、非平凡',
        detail:
          '<p>在关系 R(U) 中，若任意两个元组只要 X 值相同，Y 值就必然相同，就称 Y 函数依赖于 X，记作 X→Y。像“身份证号→姓名”：身份证号定了，姓名就被唯一确定；反过来姓名相同不一定身份证号相同，依赖方向不能反过来。若 Y 是 X 的子集（Y⊆X），X→Y 必然成立，称为平凡函数依赖，它不需要额外数据支撑；若 Y 中含有 X 之外的属性，称为非平凡函数依赖，考试讨论的一般是非平凡依赖。</p><ul><li>函数依赖是语义层面的约束：由业务规则决定，不是某几行数据碰巧相等。</li><li>X→Y 成立不代表 Y→X 也成立；双向都成立时 X、Y 互为决定因素。</li><li>判断依赖方向：先固定左边值，看右边是否被唯一确定。</li></ul><p>易错提醒：平凡依赖右边属性必须都在左边集合内；AB→A 是平凡依赖，AB→C 是非平凡依赖。</p>',
        example: {
          q: '下列哪些是平凡函数依赖：AB→A、AB→C、A→B、B→AC？',
          steps: [
            '逐个检查右边是否为左边集合的子集。',
            'AB→A：A⊆AB，平凡；AB→C：C 不在 AB，非平凡；A→B：B 不在 A，非平凡；B→AC：AC 不在 B，非平凡。',
            '只有右边属性全部包含在左边集合中，才是平凡函数依赖。',
          ],
          answer: '只有 AB→A 是平凡函数依赖，其余为非平凡。',
        },
      },
      {
        heading: '完全函数依赖与部分函数依赖',
        detail:
          '<p>若 X→Y，且 X 的任何真子集都不能决定 Y，称 Y 完全函数依赖于 X；说明确定 Y 必须使用完整的 X。若存在 X 的某个真子集 X′ 也能决定 Y，称 Y 部分函数依赖于 X；说明 Y 只依赖 X 的一部分。复合键场景最典型：选课表（学号，课程号，成绩）中，学号与课程号合起来才能决定成绩，学号单独不能、课程号单独也不能，成绩对候选键是完全函数依赖。</p><ul><li>判断部分依赖：找出 X 的真子集，看是否有子集单独推出 Y；能推出即为部分依赖。</li><li>单属性决定的依赖不存在“部分”一说：左边只有一个属性时，它没有真子集，只能是完全依赖。</li><li>部分依赖说明复合键中有多余成分参与决定 Y，是后面范式分析要处理的问题。</li></ul><p>易错提醒：完全依赖要求“任何真子集都不行”，缺一不可；只要有一个真子集能决定 Y，就降为部分依赖。</p>',
        example: {
          q: 'R(Sno, Cno, Sname, Grade)，已知 Sno→Sname，(Sno,Cno)→Grade。成绩对（学号,课程号）是完全还是部分依赖？',
          steps: [
            '候选键左边是 {Sno,Cno}，检查真子集：{Sno} 单独不能决定 Grade，{Cno} 单独也不能决定 Grade。',
            '没有真子集能推出 Grade，因此 Grade 完全依赖于 (Sno,Cno)。',
            '若某单属性就能决定 Grade，则降为部分函数依赖。',
          ],
          answer: 'Grade 完全函数依赖于 (Sno,Cno)；而 Sname 只由 Sno 决定，对组合键是部分依赖。',
        },
      },
      {
        heading: '传递函数依赖',
        detail:
          '<p>若 X→Y、Y→Z，且 Y 不能决定 X（Y↛X），则 Z 传递依赖于 X。直观上是 X 先决定 Y，再由 Y 间接决定 Z，中间经过一层。判断传递依赖有两个必要条件：先后两条依赖都成立，并且反向的 Y→X 不成立；若 Y→X 也成立，X 与 Y 相互决定，二者地位等价，不属于传递依赖。</p><ul><li>典型例子：学号→班级号，班级号→班主任，班主任经班级号间接由学号决定，班主任传递依赖于学号。</li><li>传递链可以有多环，但本节点只需掌握两步传递；每一环都要检查反向决定是否成立。</li><li>传递依赖同样是后面范式分解要消除的对象，本节点只需识别和判断。</li></ul><p>易错提醒：传递依赖必须满足 Y↛X；漏看这个条件会把相互决定的两组属性误判成传递依赖。</p>',
        example: {
          q: '已知 R(A,B,C) 中 A→B、B→C，且 B→A 不成立，C 对 A 是什么依赖？',
          steps: [
            'A→B、B→C 成立，构成链条。',
            '再检查反向：B↛A，满足传递依赖条件。',
            '若 B→A 也成立，则二者相互决定，不构成传递依赖。',
          ],
          answer: 'C 传递函数依赖于 A。',
        },
      },
      {
        heading: '属性闭包 X⁺ 的逐步推导',
        detail:
          '<p>属性闭包 X⁺ 是在给定函数依赖集 F 下，由 X 出发能推出的全部属性组成的集合。求法是固定迭代：初始闭包集合等于 X；反复扫描 F，只要某条依赖左边的属性全部已在当前闭包中，就把右边属性并入集合；并入后继续扫描，直到一轮扫描没有新增属性为止，当前集合就是 X⁺。每一步并入的属性都要写清依据哪条依赖，避免漏推或多推。</p><ul><li>起点集合必须包含 X 自身；闭包只会增长，不会删属性。</li><li>一条依赖左边满足条件时，右边可以整体并入；右边属性已在集合中则跳过。</li><li>闭包停止增长的标志：完整扫描一遍 F，没有任何新属性并入。</li></ul><p>易错提醒：先并入新属性后要再回头复用这些新属性去匹配更多依赖；只扫一遍就停止会漏推。</p>',
        example: {
          q: 'R(A,B,C)，F={A→B, B→C}，求 A⁺。',
          steps: [
            '初始 A⁺ = {A}。',
            '扫描依赖：A→B 左边 A 在集合中，并入 B，得 {A,B}。',
            '再扫描：B→C 左边 B 已在集合中，并入 C，得 {A,B,C}；再扫一轮无新增，停止。',
          ],
          answer: 'A⁺ = {A,B,C}。',
        },
      },
      {
        heading: '超键、候选键与主属性',
        detail:
          '<p>能决定关系全部属性的属性集称为超键；候选键是最小的超键——闭包 X⁺ 包含全部属性，但去掉其中任何一个属性后，闭包就不再覆盖全部属性。判定步骤：先求候选属性集的闭包，闭包覆盖全部属性即为超键；再检查最小性，去掉任一属性仍覆盖全部属性的，说明含多余成分，不是候选键。从所有候选键中选定一个作为主码。包含在任一候选键中的属性叫主属性，不出现在任何候选键中的为非主属性。</p><ul><li>候选键一定是超键，超键不一定是候选键；候选键可以由单属性或多属性组合构成。</li><li>一个关系可以有多个候选键，但主码只有一个。</li><li>判定主属性时把所有候选键并起来：并集里出现的属性都是主属性，其余为非主属性。</li></ul><p>易错提醒：闭包覆盖全部属性只说明是超键，必须再做最小性检查才是候选键；只凭闭包覆盖就下结论是高频错误。</p>',
        example: {
          q: 'R(A,B,C,D)，F={A→B, C→D}，求候选键与主属性。',
          steps: [
            '分别求闭包：A⁺={A,B}，C⁺={C,D}，都缺属性；AC⁺ 先由 A→B 得 B，再由 C→D 得 D，AC⁺={A,B,C,D} 覆盖全部属性。',
            '最小性检查：去掉 A 得 C⁺={C,D}，去掉 C 得 A⁺={A,B}，都不能覆盖，AC 不可再拆。',
            '候选键为 AC；A、C 是主属性，B、D 是非主属性。',
          ],
          answer: '候选键 AC；主属性 A、C；非主属性 B、D。',
        },
      },
    ],
    svg:
      '<svg viewBox="0 0 520 150"><rect x="20" y="55" width="110" height="40" rx="6" fill="#3d7ea6" fill-opacity="0.15" stroke="#3d7ea6"/><text x="38" y="80" font-size="11" fill="#333">起点 {A}</text><line x1="130" y1="75" x2="180" y2="75" stroke="#888"/><text x="135" y="45" font-size="10" fill="#666">A→B 并入 B</text><rect x="180" y="55" width="110" height="40" rx="6" fill="#3d7ea6" fill-opacity="0.15" stroke="#3d7ea6"/><text x="190" y="80" font-size="11" fill="#333">{A,B}</text><line x1="290" y1="75" x2="340" y2="75" stroke="#888"/><text x="295" y="45" font-size="10" fill="#666">B→C 并入 C</text><rect x="340" y="55" width="140" height="40" rx="6" fill="#2f6f63" fill-opacity="0.15" stroke="#2f6f63"/><text x="355" y="80" font-size="11" fill="#333">{A,B,C} 停止</text></svg>',
    keyPoints: [
      'X→Y：X 值相同则 Y 值必相同；依赖方向不可随便反过来。',
      'Y⊆X 时为平凡依赖；否则为非平凡依赖。',
      '完全依赖：X 的任何真子集都不能决定 Y；存在真子集能决定即为部分依赖。',
      '传递依赖：X→Y、Y→Z 且 Y↛X；双向决定不构成传递依赖。',
      '闭包 X⁺：初始含 X，反复并入左边已满足的依赖右边，直到不再增长。',
      '候选键是最小超键；闭包覆盖全部属性且去掉任一属性就不再覆盖；主属性属于任一候选键。',
    ],
    formulaBox: [
      '闭包迭代：X⁺ ← X；若 α⊆当前闭包且 α→β，并入 β。',
      '超键判据：X⁺ = 全部属性 U；候选键 = 最小超键（不可再拆）。',
      '主属性：出现在任一候选键中；非主属性：不在任何候选键中。',
      '传递依赖条件：X→Y、Y→Z、Y↛X 同时成立。',
    ],
    pitfalls: [
      {
        mistake: '认为 X→Y 成立则 Y→X 也成立。',
        correct: '依赖方向由语义决定，反向通常不成立；双向成立时互为决定因素。',
      },
      {
        mistake: '闭包覆盖全部属性就直接判定为候选键。',
        correct: '还要做最小性检查，去掉任一属性仍覆盖全部属性的是超键而非候选键。',
      },
      {
        mistake: '漏掉闭包迭代中“并入新属性后再回头复用”。',
        correct: '新并入的属性要继续去匹配依赖，直到一轮扫描无新增才停止。',
      },
      {
        mistake: '把 Y→X 也成立的情形判为传递依赖。',
        correct: '传递依赖要求 Y↛X；相互决定不属于传递依赖。',
      },
      {
        mistake: '单属性决定也讨论部分依赖。',
        correct: '单属性左边没有真子集，只能是完全依赖；部分依赖只对多属性左边成立。',
      },
    ],
    selfCheck: [
      { q: '平凡函数依赖的判定条件？', a: '右边 Y 是左边 X 的子集，X→Y 必然成立。' },
      { q: '完全与部分依赖怎么区分？', a: '任何真子集都不能决定 Y 为完全；有真子集能决定为部分。' },
      { q: '求闭包什么时候停止？', a: '完整扫描一轮依赖集没有新增属性并入时停止。' },
      { q: '候选键和超键什么关系？', a: '候选键是最小超键；候选键必为超键，超键不一定是候选键。' },
      { q: '主属性怎么定义？', a: '出现在任一候选键中的属性；其余为非主属性。' },
    ],
  },
};
