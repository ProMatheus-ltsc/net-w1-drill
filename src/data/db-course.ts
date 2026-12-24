import { makeModule } from './question-bank';
import { DB_BANK_1 } from './db-bank-1';
import { DB_BANK_2 } from './db-bank-2';
import type { Module } from './course';
import { mergeSyllabusSupplements } from './syllabus-supplements';
import type { Question } from './types';

const DB_BANK = { ...DB_BANK_1, ...DB_BANK_2 };

export const DB_MODULES: Module[] = [
  {
    id: 1,
    no: '01',
    title: '数据库系统与数据模型', preview: 'full',
    sub: 'DBMS、三级模式与两级映像、E-R 模型、关系模型',
    minutes: '5 分钟',
    source: '教材第1章1.2—1.4节；第2章2.2、2.5节',
    content: `
      <h3>基本概念</h3>
      <ul>
        <li><b>DB</b>：长期存储在计算机内、有组织、可共享的数据集合。</li>
        <li><b>DBMS</b>：位于用户与操作系统之间的系统软件，负责数据定义、操纵、控制与维护。</li>
        <li><b>DBS</b>：数据库、DBMS、应用程序、DBA 和用户等构成。<b>DBMS 是数据库系统的核心</b>。</li>
        <li>数据管理三阶段：<b>人工管理 → 文件系统 → 数据库系统</b>。</li>
      </ul>
      <h3>三级模式与两级映像</h3>
      <table><thead><tr><th>模式</th><th>描述内容</th><th>说明</th></tr></thead><tbody>
        <tr><td>外模式</td><td>用户视图</td><td>可有多个，对应视图</td></tr>
        <tr><td>模式</td><td>全局逻辑结构</td><td>一个数据库只有一个</td></tr>
        <tr><td>内模式</td><td>物理存储结构</td><td>一个数据库只有一个</td></tr>
      </tbody></table>
      <p><b>外模式/模式映像</b>保证逻辑独立性；<b>模式/内模式映像</b>保证物理独立性。</p>
      <h3>E-R 模型与关系模型</h3>
      <p>E-R 图：<b>矩形</b>表示实体，<b>椭圆</b>表示属性，<b>菱形</b>表示联系；联系分 1:1、1:n、m:n。关系模型用二维表表示数据及联系：行是<b>元组</b>，列是<b>属性</b>。主键唯一标识元组且非空；外键引用另一关系的主键。</p>
      <div class="note-box">实体完整性：主键非空且唯一；参照完整性：外键取 NULL 或等于被参照关系的主键值；用户定义完整性：NOT NULL、UNIQUE、CHECK 等。</div>
      <details class="think"><summary>想一想：为什么一个数据库可有多个外模式？</summary><p>不同用户关心不同部分的数据。每个用户或应用可以对应一个外模式（视图），既方便使用又能隐藏无关/敏感数据。</p></details>`,
    tip: 'DBMS 是核心；三级模式“外—模—内”；外/模保逻辑独立、模/内保物理独立；E-R 图矩形实体、椭圆属性、菱形联系。',
    mini: { id: 'dbm1', topic: '数据库系统与数据模型', q: '外模式/模式映像保证了数据的（ ）。', options: ['物理独立性', '逻辑独立性', '完整性', '并发性'], answer: 1, source: '教材第1章1.4节', explain: '外模式/模式映像使模式改变时外模式可不变，保证逻辑独立性。' },
    levels: makeModule('数据库系统与数据模型', DB_BANK[1]),
  },
  {
    id: 2,
    no: '02',
    title: '关系代数与 SQL 查询', preview: 'basic',
    sub: '选择/投影/连接、SELECT、分组排序、子查询与连接',
    minutes: '6 分钟',
    source: '教材第3章3.4节；第6章6.3节',
    content: `
      <h3>关系代数五种基本运算</h3>
      <table><thead><tr><th>运算</th><th>符号</th><th>作用</th><th>对应 SQL</th></tr></thead><tbody>
        <tr><td>并</td><td>∪</td><td>合并两个相容关系并去重</td><td>UNION</td></tr>
        <tr><td>差</td><td>−</td><td>属于 R 但不属于 S 的元组</td><td>EXCEPT / MINUS</td></tr>
        <tr><td>笛卡尔积</td><td>×</td><td>所有组合</td><td>CROSS JOIN</td></tr>
        <tr><td>选择</td><td>σ</td><td>按条件选行</td><td>WHERE</td></tr>
        <tr><td>投影</td><td>π</td><td>按列选并去重</td><td>SELECT DISTINCT 列</td></tr>
      </tbody></table>
      <p>附加运算：交（∩）、连接（⋈）、自然连接（同名属性等值并去掉重复列）、除法（“对所有”查询）。</p>
      <h3>SQL 查询核心</h3>
      <div class="flow"><span>FROM / JOIN</span><i>→</i><span>WHERE 行筛选</span><i>→</i><span>GROUP BY 分组</span><i>→</i><span>HAVING 组筛选</span><i>→</i><span>SELECT 投影</span><i>→</i><span>ORDER BY 排序</span></div>
      <ul>
        <li><b>BETWEEN 60 AND 80</b> 包含边界；<b>LIKE '张%'</b> 匹配以张开头的字符串。</li>
        <li><b>IS NULL</b> 判断空值，不能写 = NULL。</li>
        <li><b>COUNT(*)</b> 统计所有行；<b>COUNT(列)</b> 忽略该列为 NULL 的行。</li>
        <li>聚合函数不能直接写在 WHERE 中，分组后筛选要用 HAVING。</li>
      </ul>
      <div class="note-box">自然连接 vs 等值连接：自然连接要求同名属性相等，并在结果中去掉重复的同名列；普通等值连接不要求同名，也不去重列。</div>
      <details class="think"><summary>想一想：为什么投影结果可能少于原元组数？</summary><p>投影只保留部分列，若两行在保留列上的值完全相同，关系是集合不能有重复元组，因此重复行会被去掉。</p></details>`,
    tip: 'σ 选行、π 选列去重；SQL 顺序 FROM→WHERE→GROUP→HAVING→SELECT→ORDER；空值用 IS NULL；分组后筛选用 HAVING。',
    mini: { id: 'dbm2', topic: '关系代数与 SQL 查询', q: '关系代数中，选择运算 σ 对应 SQL 查询的（ ）子句。', options: ['SELECT', 'FROM', 'WHERE', 'ORDER BY'], answer: 2, source: '教材第6章6.3节', explain: '选择运算按条件筛选元组，对应 SQL 的 WHERE 子句。' },
    levels: makeModule('关系代数与 SQL 查询', DB_BANK[2]),
  },
  {
    id: 3,
    no: '03',
    title: 'SQL 更新、视图与完整性', preview: 'full',
    sub: '增删改、视图、主键/外键/CHECK、索引与权限',
    minutes: '5 分钟',
    source: '教材第3章3.2、3.3、3.6节；第4章4.1、4.2、4.4节',
    content: `
      <h3>SQL 更新与对象操作</h3>
      <table><thead><tr><th>操作</th><th>语句</th><th>要点</th></tr></thead><tbody>
        <tr><td>插入</td><td>INSERT INTO 表 VALUES (…)</td><td>列值须满足约束</td></tr>
        <tr><td>修改</td><td>UPDATE 表 SET 列=值 WHERE …</td><td>漏写 WHERE 会改全表</td></tr>
        <tr><td>删除行</td><td>DELETE FROM 表 WHERE …</td><td>不删表结构</td></tr>
        <tr><td>删表</td><td>DROP TABLE 表</td><td>结构和数据一起删</td></tr>
        <tr><td>视图</td><td>CREATE VIEW … AS SELECT …</td><td>虚表，不存储数据</td></tr>
        <tr><td>索引</td><td>CREATE INDEX … ON 表(列)</td><td>加速查询，增加更新开销</td></tr>
      </tbody></table>
      <h3>视图的作用</h3>
      <ul>
        <li>简化查询、提供逻辑独立性、保护敏感数据（安全性）。</li>
        <li>视图数据来自基本表，基本表改变，视图查询结果随之改变。</li>
        <li>含聚合、GROUP BY、DISTINCT 等的视图通常不能直接更新；<b>WITH CHECK OPTION</b> 要求通过视图修改的数据仍满足视图条件。</li>
      </ul>
      <h3>完整性约束</h3>
      <table><thead><tr><th>约束</th><th>关键字</th><th>作用</th></tr></thead><tbody>
        <tr><td>实体完整性</td><td>PRIMARY KEY</td><td>主键非空且唯一（一张表最多一个主键）</td></tr>
        <tr><td>参照完整性</td><td>FOREIGN KEY</td><td>外键取 NULL 或等于被参照主键</td></tr>
        <tr><td>用户定义完整性</td><td>NOT NULL / UNIQUE / CHECK / DEFAULT</td><td>按业务限制列值</td></tr>
      </tbody></table>
      <p><b>触发器</b>在 INSERT/UPDATE/DELETE 前后自动执行，可做跨表复杂校验；<b>GRANT / REVOKE</b> 属于数据控制语言 DCL。</p>
      <details class="think"><summary>想一想：为什么外键可以取 NULL？</summary><p>外键为 NULL 表示“目前尚未参照任何记录”，例如新学生还没选课；若填写了非空值，则必须是被参照表中存在的主键值。</p></details>`,
    tip: 'DELETE 删行、DROP 删表；视图是虚表；PRIMARY KEY 实体、FOREIGN KEY 参照、CHECK 自定义；索引加速查询但拖慢更新。',
    mini: { id: 'dbm3', topic: 'SQL 更新、视图与完整性', q: '保证外键值参照被参照表主键的约束是（ ）。', options: ['实体完整性', '参照完整性', '用户定义完整性', '视图'], answer: 1, source: '教材第4章4.1节', explain: 'FOREIGN KEY 定义外键，实现参照完整性。' },
    levels: makeModule('SQL 更新、视图与完整性', DB_BANK[3]),
  },
  {
    id: 4,
    no: '04',
    title: '函数依赖与范式', preview: 'basic',
    sub: '候选键、部分/传递依赖、1NF—BCNF 与模式分解',
    minutes: '6 分钟',
    source: '教材第7章7.1—7.3节',
    content: `
      <h3>函数依赖</h3>
      <ul>
        <li><b>X→Y</b>：X 值相同则 Y 值必相同。</li>
        <li><b>完全函数依赖</b>：X 的任何真子集都不能决定 Y。</li>
        <li><b>部分函数依赖</b>：存在 X 的真子集就能决定 Y。</li>
        <li><b>传递函数依赖</b>：X→Y、Y→Z，且 Y 不能决定 X。</li>
      </ul>
      <h3>范式判断（逐级严格）</h3>
      <table><thead><tr><th>范式</th><th>条件</th><th>消除的问题</th></tr></thead><tbody>
        <tr><td>1NF</td><td>每个属性值不可再分（原子）</td><td>非原子分量</td></tr>
        <tr><td>2NF</td><td>1NF + 非主属性完全依赖候选键</td><td>非主属性对候选键的部分依赖</td></tr>
        <tr><td>3NF</td><td>2NF + 非主属性不传递依赖候选键</td><td>非主属性对候选键的传递依赖</td></tr>
        <tr><td>BCNF</td><td>每个非平凡依赖 X→Y 的决定因素 X 是超键</td><td>主属性对候选键的部分/传递依赖</td></tr>
      </tbody></table>
      <p>求候选键常用<b>属性闭包</b>：只出现在函数依赖左部的属性必在候选键中；逐步把能推出的属性加入闭包，直到包含全部属性。</p>
      <div class="note-box">例：R(A,B,C)，F={A→B, B→C}。候选键为 A；B、C 完全依赖 A，满足 2NF；但 A→B→C 是传递依赖，不满足 3NF，最高为 2NF。</div>
      <p><b>模式分解</b>：无损连接（自然连接能还原原关系）+ 保持函数依赖。若所有属性都是主属性，则一定满足 3NF（但不一定是 BCNF）。</p>
      <details class="think"><summary>想一想：为什么 3NF 不一定是 BCNF？</summary><p>3NF 只约束非主属性；若决定因素本身是主属性但不是超键，仍可能出现 BCNF 违例。例如 R(A,B,C)，F={AB→C, C→B}，候选键 AB、AC，达到 3NF 但 C→B 中 C 不是超键，不是 BCNF。</p></details>`,
    tip: '1NF 原子、2NF 去部分依赖、3NF 去传递依赖、BCNF 决定因素都含候选键；所有属性都是主属性 → 至少 3NF。',
    mini: { id: 'dbm4', topic: '函数依赖与范式', q: '若关系模式满足 1NF，且每个非主属性都完全函数依赖于候选键，则至少属于（ ）。', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 1, source: '教材第7章7.2节', explain: '这是 2NF 的定义：在 1NF 基础上消除非主属性对候选键的部分依赖。' },
    levels: makeModule('函数依赖与范式', DB_BANK[4]),
  },
  {
    id: 5,
    no: '05',
    title: '事务、并发、恢复与数据库设计', preview: 'basic',
    sub: 'ACID、隔离级别、封锁与死锁、日志恢复、设计六阶段',
    minutes: '6 分钟',
    source: '教材第8章8.1—8.5节；第9章9.1—9.3节',
    content: `
      <h3>事务 ACID</h3>
      <ul>
        <li><b>原子性 A</b>：事务操作要么全做，要么全不做。</li>
        <li><b>一致性 C</b>：事务使数据库从一个一致状态转到另一个一致状态。</li>
        <li><b>隔离性 I</b>：并发事务的内部操作互不干扰。</li>
        <li><b>持久性 D</b>：事务提交后修改永久保存。</li>
      </ul>
      <h3>并发问题与隔离级别</h3>
      <p>并发可能引起：<b>丢失修改、读脏数据、不可重复读、幻读</b>。隔离级别由低到高：读未提交 → 读已提交 → 可重复读 → 串行化。S 锁（读锁）之间兼容；X 锁（写锁）与其他锁均不兼容；两个事务互相等待对方资源形成<b>死锁</b>。</p>
      <h3>日志与恢复</h3>
      <p>遵循<b>先写日志后写数据</b>。故障恢复：对未提交事务执行 <b>UNDO</b>（撤销），对已提交事务执行 <b>REDO</b>（重做）。两段锁协议（2PL）保证并发调度可串行化，但不能完全避免死锁。</p>
      <h3>数据库设计六阶段</h3>
      <div class="flow"><span>需求分析</span><i>→</i><span>概念结构设计</span><i>→</i><span>逻辑结构设计</span><i>→</i><span>物理设计</span><i>→</i><span>数据库实施</span><i>→</i><span>运行维护</span></div>
      <ul>
        <li>需求分析成果：数据流图、数据字典。</li>
        <li>概念设计工具：E-R 图；逻辑设计：E-R 图转关系模式；物理设计：存储结构、索引等。</li>
        <li>1:n 联系：在 n 端加 1 端主键作为外键；m:n 联系：单独建关系，主键为双方主键组合；1:1 联系：可在任一端加另一端主键作为外键。</li>
      </ul>
      <details class="think"><summary>想一想：为什么提交后要用 REDO 而不是 UNDO？</summary><p>事务提交意味着应满足持久性，其修改必须保留；故障可能使部分修改尚未写入磁盘，因此要用日志 REDO 重新应用已提交事务的修改。</p></details>`,
    tip: 'ACID 四特性；隔离级别“未提交→已提交→可重复读→串行化”；未提交 UNDO、已提交 REDO；设计六阶段先需求再概念后逻辑。',
    mini: { id: 'dbm5', topic: '事务、并发、恢复与数据库设计', q: '事务一旦提交，对数据库的修改永久保存，这体现了事务的（ ）。', options: ['原子性', '一致性', '隔离性', '持久性'], answer: 3, source: '教材第9章9.1节', explain: '持久性（Durability）要求事务提交后修改永久保存，即使发生故障也不丢失。' },
    levels: makeModule('事务、并发、恢复与数据库设计', DB_BANK[5]),
  },
];

mergeSyllabusSupplements('db', DB_MODULES);

export const DB_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of DB_MODULES) {
  for (const q of [...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) DB_ALL_QUESTIONS[q.id] = q;
  DB_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

export const DB_MOCK = {
  id: 'db-mock',
  name: '数据库原理限时模考',
  pass: 16,
  minutes: 20,
  questions: DB_MODULES.flatMap((mod) => [
    mod.levels.basic[0],
    mod.levels.improve[2],
    mod.levels.challenge[5],
    mod.levels.challenge[9],
  ]),
};