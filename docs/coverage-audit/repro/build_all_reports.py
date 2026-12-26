import json, os, glob, subprocess, collections

ROOT = '/Users/liyunfei/IdeaProjects/net-w1-drill'
AUD = os.path.join(ROOT, 'docs/coverage-audit')

# Export AFTER module snapshots from live TS via tsx
tsx_code = """
import { SUBJECTS } from './src/data/subjects';
import { writeFileSync } from 'node:fs';
const out: Record<string, any[]> = {};
for (const s of ['network','ds','db','english'] as const) {
  out[s] = SUBJECTS[s].modules.map((m: any) => ({ id: m.id, title: m.title, source: m.source, content: m.content, mini: m.mini, levels: m.levels }));
}
writeFileSync('docs/coverage-audit/snapshot-after.json', JSON.stringify(out, null, 2));
"""
subprocess.run(['npx', 'tsx', '-e', tsx_code], cwd=ROOT, check=True)
afterSnap = json.load(open(os.path.join(AUD, 'snapshot-after.json')))

# ---------------- Textbook coverage report ----------------
tb_lines = []
tb_lines.append('# 教材对知识点覆盖审计报告（审计前 → 审计后）\n')
tb_lines.append('## 一、审计方法与口径\n')
tb_lines.append('- **教材来源**：项目知识库所附三本教材 PDF 的本地 OCR 全文（只读，不修改原件），逐章核对正文 `第X章 / X.Y / X.Y.Z` 真实标题，构建「章 → 二级节 X.Y」目录树（`docs/coverage-audit/textbook-toc-{network,ds,db}.json`）。')
tb_lines.append('- **OCR 质量说明**：计网教材 PDF 第 6—8 页目录页扫描丢行/缺页，已用正文真实标题逐节补齐（目录树 `tocSource` 字段区分目录行与正文补全）；DB 封面/CIP/前言核实为**第三版**（张红娟、傅婷婷，西安电子科技大学出版社，2011 年 6 月第 3 版第 9 次印刷，ISBN 978-7-5606-2556-0），全书 11 章，原知识库与站点文案误写的「第四版」已更正；DS 为严蔚敏、吴伟民《数据结构（C 语言版）》清华大学出版社 2007 版，全书 12 章（第 8 章经正文核实为「动态存储管理」、第 12 章为「文件」）。')
tb_lines.append('- **章号错位铁证**：知识库 JSON 的 `chapter` 字段与实物教材章号存在系统性偏移（例如计网传输层误标第 5 章实为第 3/6 章、IPv4 子网误标第 4 章实为第 6 章；DB 函数依赖与范式误标第 5 章实为第 7 章、事务恢复误标第 6/7 章实为第 9 章），本次所有 `source` 均按 OCR 实物章号纠正。')
tb_lines.append('- **严格覆盖率** = 评级为 `full`（知识卡直接讲授且含规则/方法/例示，非仅名词带过）的节数 ÷ 总节数；**宽松覆盖率** = `(full + partial)` ÷ 总节数。分「全书所有二级节」与「考纲对应节（examScope=true）」两组报告。')
tb_lines.append('- **知识卡补丁应用位置**：CS 通过 `src/data/coverage-patches.ts` 原地追加补漏讲解并替换模块 `source`（保持模块与题目对象引用不变）；英语 28 考纲点对应单点知识卡补丁直接写入节点 JSON 并经 `scripts/build-english-modules.mjs` 强校验生成 `english-modules.ts`。自习精讲面板（`SelfStudyPanel`）数据单独维护，本次教材补讲落在练习站主知识卡（`LearnPage` 速览卡片与英语知识卡）。\n')

sub_names = {'network': '计算机网络技术', 'ds': '数据结构', 'db': '数据库原理'}
summary_rows = []
for sub in ['network', 'ds', 'db']:
    d = json.load(open(os.path.join(AUD, 'textbook', f'audit-{sub}.json')))
    secs = d['sections']
    tot = len(secs)
    exam = [s for s in secs if s.get('examScope')]
    etot = len(exam)
    def cnt(arr, key, sts): return sum(1 for x in arr if x.get(key) in sts)
    bf, ba = cnt(secs,'beforeStatus',('full',)), cnt(secs,'beforeStatus',('full','partial'))
    af, aa = cnt(secs,'afterStatus',('full',)), cnt(secs,'afterStatus',('full','partial'))
    ebf, eba = cnt(exam,'beforeStatus',('full',)), cnt(exam,'beforeStatus',('full','partial'))
    eaf, eaa = cnt(exam,'afterStatus',('full',)), cnt(exam,'afterStatus',('full','partial'))
    summary_rows.append((sub, tot, etot, bf, ba, af, aa, ebf, eba, eaf, eaa))
    tb_lines.append(f"## 二.{['network','ds','db'].index(sub)+1} {sub_names[sub]}（共 {tot} 个二级节，其中考纲节 {etot} 个）\n")
    tb_lines.append(f"- 教材版本：{d.get('editionNote','')}\n")
    tb_lines.append('| 范围 | 审计前严格 | 审计前宽松 | 审计后严格 | 审计后宽松 |')
    tb_lines.append('|---|---|---|---|---|')
    tb_lines.append(f'| 全书 {tot} 节 | {bf}/{tot}（{bf/tot*100:.1f}%） | {ba}/{tot}（{ba/tot*100:.1f}%） | {af}/{tot}（{af/tot*100:.1f}%） | {aa}/{tot}（{aa/tot*100:.1f}%） |')
    tb_lines.append(f'| 考纲 {etot} 节 | {ebf}/{etot}（{ebf/etot*100 if etot else 0:.1f}%） | {eba}/{etot}（{eba/etot*100 if etot else 0:.1f}%） | {eaf}/{etot}（{eaf/etot*100 if etot else 0:.1f}%） | {eaa}/{etot}（{eaa/etot*100 if etot else 0:.1f}%） |\n')
    tb_lines.append('### 逐章覆盖率表（全书节口径 + 考纲节口径）\n')
    tb_lines.append('| 章 | 章名 | 总节数 | 考纲节 | 全书严格 前→后 | 全书宽松 前→后 | 考纲严格 前→后 |')
    tb_lines.append('|---|---|---|---|---|---|---|')
    for ch in d.get('chapterSummary', []):
        ch_secs = [s for s in secs if s.get('chapter') == ch['chapter']]
        ch_ex = [s for s in ch_secs if s.get('examScope')]
        c_tot, e_tot = len(ch_secs), len(ch_ex)
        c_bf = sum(1 for s in ch_secs if s.get('beforeStatus')=='full')
        c_ba = sum(1 for s in ch_secs if s.get('beforeStatus') in ('full','partial'))
        c_af = sum(1 for s in ch_secs if s.get('afterStatus')=='full')
        c_aa = sum(1 for s in ch_secs if s.get('afterStatus') in ('full','partial'))
        ce_bf = sum(1 for s in ch_ex if s.get('beforeStatus')=='full')
        ce_af = sum(1 for s in ch_ex if s.get('afterStatus')=='full')
        tb_lines.append(f"| 第{ch['chapter']}章 | {ch.get('title','')} | {c_tot} | {e_tot} | {c_bf}/{c_tot}→{c_af}/{c_tot} | {c_ba}/{c_tot}→{c_aa}/{c_tot} | {ce_bf}/{e_tot}→{ce_af}/{e_tot} |")
    tb_lines.append('')
    tb_lines.append('### 漏节与未满分节处理说明（补讲补丁 or 考纲外有意不展开）\n')
    tb_lines.append('| 节号 | 节名 | 考纲节 | 前→后状态 | 原缺漏/保留原因 |')
    tb_lines.append('|---|---|---|---|---|')
    for s in secs:
        if s.get('beforeStatus') != 'full' or s.get('afterStatus') != 'full':
            miss = s.get('missingBefore')
            miss_txt = '；'.join(miss) if isinstance(miss, list) else str(miss or '')
            reason = s.get('reasonIfUnfull') or s.get('notes') or ''
            txt = (miss_txt + ('；' if miss_txt and reason else '') + reason).replace('\n',' ').replace('|','/')[:220]
            tb_lines.append(f"| {s.get('id')} | {s.get('title')} | {'是' if s.get('examScope') else '否'} | {s.get('beforeStatus')}→{s.get('afterStatus')} | {txt} |")
    tb_lines.append('')
    tb_lines.append(f"### `source` 字段纠正清单（{len(d.get('sourceCorrections',[]))} 个模块）\n")
    tb_lines.append('| 模块 ID | 原 source | 纠正后 source | 纠正依据 |')
    tb_lines.append('|---|---|---|---|')
    for c in d.get('sourceCorrections', []):
        tb_lines.append(f"| {c['moduleId']} | {c.get('oldSource','').replace('|','/')} | {c.get('newSource','').replace('|','/')} | {c.get('note','').replace('|','/')} |")
    tb_lines.append('')

# English 28 syllabus points
en = json.load(open(os.path.join(AUD, 'textbook', 'audit-english.json')))
tb_lines.append('## 三、学位英语 28 个考纲知识点覆盖审计（en-02…en-29）\n')
tb_lines.append(f"- 审计前：{json.dumps(en.get('beforeStats'), ensure_ascii=False)}")
tb_lines.append(f"- 应用 8 条补漏补丁后：{json.dumps(en.get('afterStats'), ensure_ascii=False)}")
tb_lines.append('- 题型结构覆盖：大纲六类题型（词汇与语法选择、阅读理解、完形填空、英译汉、汉译英、短文写作）均有对应方法卡覆盖；大纲不含听力，未虚构听力训练。')
tb_lines.append('- 补漏明细（卡片 `content` 插入位置均在 `<details>` 想一想之后、「下一步」之前，中文长度与 HTML 安全均通过生成器强校验）：\n')
tb_lines.append('| 单点节点 | 补充内容 |')
tb_lines.append('|---|---|')
for p in en.get('cardPatches', []):
    tb_lines.append(f"| {p.get('nodeId')} | {p.get('reason','')} |")
tb_lines.append('')

with open(os.path.join(ROOT, 'docs/textbook-coverage-audit.md'), 'w') as f:
    f.write('\n'.join(tb_lines))
print('wrote textbook-coverage-audit.md', len(tb_lines), 'lines')

# Appended part of /tmp/build_reports.py — run after English card patches & EN rebuild
import json, os, glob, collections

ROOT = '/Users/liyunfei/IdeaProjects/net-w1-drill'
AUD = os.path.join(ROOT, 'docs/coverage-audit')
afterSnap = json.load(open(os.path.join(AUD, 'snapshot-after.json')))

KIND_MAP = {
    'replace-out-of-scope': '超纲替换',
    'off-syllabus': '超纲替换',
    'replace-out-of-syllabus': '超纲替换',
    'replace-cross-chapter': '串章替换',
    'cross-chapter': '串章替换',
    'replace-missing-point': '补漏要点换题',
    'missing-point': '补漏要点换题',
    'fix-answer': '答案/解析修正',
    'answer-fix': '答案/解析修正',
    'dedupe': '去重改写',
    'duplicate': '去重改写',
    'expand-explain': '解析补强',
}

def norm_kind(k):
    return KIND_MAP.get(k, KIND_MAP.get(k.replace('replace-', ''), k))

node_files = sorted(glob.glob(os.path.join(AUD, 'nodes', '*.json')))
all_nodes = []
per_sub = collections.defaultdict(list)
for fp in node_files:
    arr = json.load(open(fp))
    for x in arr:
        all_nodes.append((os.path.basename(fp), x))
        per_sub[x['subject']].append(x)

expected = {'network': set(range(1,19)), 'ds': set(range(1,23)), 'db': set(range(1,21)), 'english': set(range(1,61))}
missing_info = []
for s, ids in expected.items():
    got = {x['moduleId'] for x in per_sub[s]}
    if got != ids:
        missing_info.append(f'{s} 缺节点 JSON: {sorted(ids-got)}, 多: {sorted(got-ids)}')
print('coverage completeness issues:', missing_info)

sub_cn = {'network':'计算机网络技术','ds':'数据结构','db':'数据库原理','english':'学位英语'}
lines = []
lines.append('# 考察题目对知识点覆盖程度审计报告（120 个练习单元）\n')
lines.append('## 一、总览与统计口径\n')
lines.append('- 审计范围：计网 18 + 数据结构 22 + 数据库 20 = **60 个专业课题库模块**（每模块三档共 30 题，另 1 道 mini），以及学位英语 **60 个单点节点**（每节点三档共 12 题，另 1 道 mini），合计 **120 个练习单元、2520 道三档固定题**（另 120 道 mini 小练单独核查并在 repairs/notes 记录）。')
lines.append('- 要点来源：从审计前快照（`docs/coverage-audit/snapshot-before/`）各模块知识卡 `content` 提炼 4—6 个具体讲授要点（`cardPoints`）。')
lines.append('- **要点完全覆盖率** = `fullPoints` 总数 ÷ `cardPoints` 总数（`full` = 至少 1 道三档题直接考查该要点的判别/计算/应用；只在选项或干扰项出现名词记为 `partial`，未涉及记为 `missing`）。**平均要点覆盖比例（加权）** 同时给出 `full` 记 1、`partial` 记 0.5、`missing` 记 0 的口径，并注明公式。')
lines.append('- **在纲题比例** = 三档题中属于本知识卡范围且非近似重复的题数（`inScopeCount`）÷ 三档题总数（30 或 12）。超纲、串章、近似重复对、答案存疑题数均从各节点 `before`/`after` 数组去重汇总（同一题在同一节点只计 1 次）。')
lines.append('- 详细逐节点 JSON（含 `cardPoints`、每要点对应题号 `pointCoverage`、`repairs` 逐题原因与改前改后摘要）保存在 `docs/coverage-audit/nodes/*.json`（共 ' + str(len(node_files)) + ' 份）。')
if missing_info:
    lines.append('- ⚠️ 完整性提示：' + '；'.join(missing_info))
lines.append('')

summary_table = []
tot_kind = collections.Counter()
for s in ['network','ds','db','english']:
    arr = sorted(per_sub[s], key=lambda x: x['moduleId'])
    tot_pts = sum(len(x.get('cardPoints',[])) for x in arr)
    b_full = sum(len(x['before'].get('fullPoints',[])) for x in arr)
    a_full = sum(len(x['after'].get('fullPoints',[])) for x in arr)
    b_part = sum(len(x['before'].get('partialPoints',[])) for x in arr)
    a_part = sum(len(x['after'].get('partialPoints',[])) for x in arr)
    b_miss = sum(len(x['before'].get('missingPoints',[])) for x in arr)
    a_miss = sum(len(x['after'].get('missingPoints',[])) for x in arr)
    b_mod_all = sum(1 for x in arr if len(x['before'].get('fullPoints',[]))==len(x.get('cardPoints',[])))
    a_mod_all = sum(1 for x in arr if len(x['after'].get('fullPoints',[]))==len(x.get('cardPoints',[])))
    b_in = sum(x['before'].get('inScopeCount',0) for x in arr)
    a_in = sum(x['after'].get('inScopeCount',0) for x in arr)
    tot_q = sum(x['before'].get('totalTierQuestions',0) for x in arr)
    b_out = sum(len(x['before'].get('outOfScopeIds',[])) for x in arr)
    a_out = sum(len(x['after'].get('outOfScopeIds',[])) for x in arr)
    b_cross = sum(len(x['before'].get('crossChapterIds',[])) for x in arr)
    a_cross = sum(len(x['after'].get('crossChapterIds',[])) for x in arr)
    b_dup = sum(len(x['before'].get('duplicatePairs',[])) for x in arr)
    a_dup = sum(len(x['after'].get('duplicatePairs',[])) for x in arr)
    b_susp = sum(len(set(x['before'].get('suspectAnswerIds',[]))) for x in arr)
    a_susp = sum(len(set(x['after'].get('suspectAnswerIds',[]))) for x in arr)
    kc_b = collections.Counter()
    kc_a = collections.Counter()
    rep_total = 0
    for x in arr:
        for r in x.get('repairs', []):
            kc_b[norm_kind(r.get('kind','other'))] += 1
            rep_total += 1
    tot_kind.update(kc_b)
    wavg_b = (b_full + 0.5*b_part)/tot_pts if tot_pts else 0
    wavg_a = (a_full + 0.5*a_part)/tot_pts if tot_pts else 0
    summary_table.append((sub_cn[s], len(arr), tot_pts, b_full, a_full, b_part, a_part, b_miss, a_miss, b_mod_all, a_mod_all, b_in, a_in, tot_q, b_out, a_out, b_cross, a_cross, b_dup, a_dup, b_susp, a_susp, rep_total, dict(kc_b)))

lines.append('## 二、四科汇总对比表\n')
lines.append('| 科目 | 节点数 | 要点总数 | 要点完全覆盖 前→后 | 加权平均覆盖比例 前→后 | 全部要点满覆盖模块 前→后 | 在纲题 前→后 | 超纲 前→后 | 串章 前→后 | 重复对 前→后 | 存疑答案 前→后 | 改题/修复总数 |')
lines.append('|---|---|---|---|---|---|---|---|---|---|---|---|')
for r in summary_table:
    (name, n, tp, bf, af, bp, ap, bm, am, bma, ama, bi, ai, tq, bo, ao, bc, ac, bd, ad, bs, asu, rt, _) = r
    lines.append(f'| {name} | {n} | {tp} | {bf}/{tp}（{bf/tp*100 if tp else 0:.1f}%）→ **{af}/{tp}（{af/tp*100 if tp else 0:.1f}%）** | {(bf+0.5*bp)/tp*100 if tp else 0:.1f}% → {(af+0.5*ap)/tp*100 if tp else 0:.1f}% | {bma}/{n} → {ama}/{n} | {bi}/{tq} → {ai}/{tq} | {bo}→{ao} | {bc}→{ac} | {bd}→{ad} | {bs}→{asu} | {rt} |')

lines.append('')
lines.append('### 按修复类型汇总（跨科合计与分科）\n')
lines.append('| 修复类型（归一化口径） | 合计题次 | 计网 | 数据结构 | 数据库 | 英语 |')
lines.append('|---|---|---|---|---|---|')
all_kinds = sorted({k for r in summary_table for k in r[-1].keys()})
for k in all_kinds:
    vals = [r[-1].get(k, 0) for r in summary_table]
    lines.append(f"| {k} | {sum(vals)} | " + ' | '.join(str(v) for v in vals) + ' |')
lines.append(f"| **合计** | **{sum(tot_kind.values())}** | " + ' | '.join(str(r[-1] and sum(r[-1].values())) for r in summary_table) + ' |\n')

lines.append('## 三、审计后仍保留部分覆盖（partial）的边角要点（如实说明，未强行凑满）\n')
any_partial = False
for s in ['network','ds','db','english']:
    for x in sorted(per_sub[s], key=lambda z: z['moduleId']):
        pps = x['after'].get('partialPoints', [])
        mps = x['after'].get('missingPoints', [])
        if pps or mps:
            any_partial = True
            pmap = {p['key']: p['text'] for p in x.get('cardPoints', [])}
            desc = '；'.join(f'{k}（{pmap.get(k,"")[:80]}）' for k in (pps + mps))
            lines.append(f"- {sub_cn[s]} 模块/节点 {x['moduleId']}《{x['title']}》：{desc}。说明：{x['after'].get('notes','')[:180]}")
if not any_partial:
    lines.append('- 无，全部 120 个节点三档题要点均达到完全覆盖。')
lines.append('')

lines.append('## 四、主要修复清单（按科目精选典型样例 + 完整逐题清单见 JSON）\n')
for s in ['network','ds','db','english']:
    lines.append(f'### {sub_cn[s]} 典型修复示例\n')
    lines.append('| 节点/题号 | 档位 | 类型 | 原因 | 原题摘要 → 新题摘要 |')
    lines.append('|---|---|---|---|---|')
    shown = 0
    for x in sorted(per_sub[s], key=lambda z: z['moduleId']):
        for r in x.get('repairs', []):
            if shown >= 18: break
            old = str(r.get('oldSummary','')).replace('\n',' ').replace('|','/')[:55]
            new = str(r.get('newSummary','')).replace('\n',' ').replace('|','/')[:55]
            reason = str(r.get('reason','')).replace('\n',' ').replace('|','/')[:110]
            lines.append(f"| {x['moduleId']} · {r.get('questionId','')} | {r.get('tier','')} | {norm_kind(r.get('kind',''))} | {reason} | {old} → {new} |")
            shown += 1
    lines.append('')

lines.append('## 五、独立复算、题源诚实与遗留说明\n')
lines.append('- **计算题独立复算**：子网划分（Python `ipaddress` 校验）、香农/奈奎斯特/波特率/时延（多组数值复算）、TCP 拥塞控制逐 RTT 模拟与握手 seq/ack、UDP 长度；数据结构栈出入栈序列模拟器、循环队列模运算、KMP 最长相等前后缀、二叉树遍历还原、哈夫曼 WPL、BST/AVL、Dijkstra/Floyd 距离表、AOE 关键路径 ve/vl、折半查找区间、哈希探测序列与各排序趟次均经脚本复算；SQL 题用 Python `sqlite3` 实际建表执行验证结果集。')
en_fix = sum(v for (name, *_rest, rt, kd) in summary_table if name == '学位英语' for kk, v in kd.items() if kk == '答案/解析修正')
lines.append(f'- **英语答案索引错位集中修正**：审计发现大量早期自编英语题 `answer` 下标与解析推出的正确项错位、双正确干扰项或解析字母/编号引用错乱，共修正 **{en_fix}** 处英语答案/解析问题（如 en01c01、en02c01、en21i02、en33i04 及翻译/写作节点成批错位题），统一在原题位置保持 `answer` 下标不变、重排 `options` 并补全解析排除理由（或修正干扰项重叠），确保英语每档 4 题答案恰为 0/1/2/3 各一次。')
lines.append('- **题源诚实红线**：所有新替换/新编题目均保留或改用明确的自编来源标签（如「本节点知识卡·综合应用题（自编）」「本节点知识卡·过渡题（自编）」及英语固定自编非官方标签），**没有新增任何冒充 408/04735/牛客真题的自编题**；对原题源存疑改写为自编的情况已在对应 `repairs.reason` 中注明。')
lines.append('- **W2（模块 6—10）说明**：三档题要点审计前即全部 full（25/25），保留全部 12 道 408 真题与牛客过渡题槽位不动；仅修正了模块 8/9/10 基础题 `source` 中写错的教材章节号（与知识卡真实教材章节对齐），模块知识卡 `source` 亦已按 OCR 第 2/4/5 章纠正。')
lines.append('- **补丁与快照归档**：审计前模块快照在 `docs/coverage-audit/snapshot-before/`，审计后全量模块与题目快照在 `docs/coverage-audit/snapshot-after.json`；教材逐节判定与补丁源 JSON 在 `docs/coverage-audit/textbook/`。')

with open(os.path.join(ROOT, 'docs/question-coverage-audit.md'), 'w') as f:
    f.write('\n'.join(lines))
print('wrote question-coverage-audit.md', len(lines), 'lines, total repairs:', sum(tot_kind.values()))
