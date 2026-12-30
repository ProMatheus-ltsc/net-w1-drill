import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import appSource from './App.tsx?raw';
import homeSource from './pages/HomePage.tsx?raw';
import learnSource from './pages/LearnPage.tsx?raw';
import practiceSource from './pages/PracticePage.tsx?raw';
import subjectGridSource from './components/SubjectGrid.tsx?raw';
import englishHomeSource from './pages/EnglishHome.tsx?raw';
import mockPageSource from './pages/MockPage.tsx?raw';
import csMockExamSource from './components/CsMockExam.tsx?raw';
import { MOCK_BLUEPRINT } from './data/mock-types';
import mockEngineSource from './data/mock-engine.ts?raw';
import reportPageSource from './pages/ReportPage.tsx?raw';
import methodPageSource from './pages/MethodPage.tsx?raw';
import checkinPageSource from './pages/CheckinPage.tsx?raw';
import wrongPageSource from './pages/WrongPage.tsx?raw';
import stylesSource from './styles.css?raw';
import gradingPanelSource from './components/GradingPanel.tsx?raw';
import englishHistorySource from './components/EnglishMockHistory.tsx?raw';
import { SUBJECTS, SUBJECT_ORDER, TIER_SUBJECTS } from './data/subjects';

describe('导航与首页：四科均为知识点 + 三档练习（学位英语另含整卷限时模考），无「计网W2」独立入口，无「考纲覆盖」页', () => {
  it('SUBJECT_ORDER 为三科专业课 + 学位英语；TIER_SUBJECTS 保持三科', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
  });

  it('左侧导航：四科通用 7 项常驻 首页 / 每日打卡 / 知识点 / 专项练习 / 错题本 / 限时模考 / 学习报告，无「考纲覆盖」', () => {
    expect(appSource).not.toContain('考纲覆盖');
    expect(appSource).not.toContain('/syllabus');
    expect(appSource).not.toContain('SyllabusPage');
    expect(appSource).not.toContain('BookMarked');
    for (const label of ['首页', '每日打卡', '知识点', '专项练习', '错题本', '限时模考', '学习报告']) {
      expect(appSource, `nav missing ${label}`).toContain(`label: '${label}'`);
    }
    const navStart = appSource.indexOf('const navItems = [');
    const navBlock = appSource.slice(navStart, appSource.indexOf('];', navStart));
    const navLines = navBlock.split('\n').filter((l) => l.includes("label: '"));
    expect(navLines).toHaveLength(7);
    expect(navBlock).not.toContain('isPaper');
    expect(navBlock).not.toContain('/subjective');
    expect(navBlock).not.toContain('模拟卷练习');
    expect(navLines.join('\n').match(/to: '\/[a-z]*'/g)).toEqual(["to: '/'", "to: '/checkin'", "to: '/learn'", "to: '/practice'", "to: '/wrong'", "to: '/mock'", "to: '/report'"]);
  });

  it('首页科目卡片由 SUBJECT_ORDER 渲染四张卡，三科专业课 + 学位英语，且不出现独立「计网W2」/「W2 专项」/ 考纲入口', () => {
    expect(subjectGridSource).toContain('subject-tabs');
    expect(subjectGridSource).not.toContain('账号共用，切换科目不影响彼此进度');
    expect(subjectGridSource).toContain('SUBJECT_ORDER.map');
    expect(subjectGridSource).not.toContain('计网W2');
    expect(subjectGridSource).not.toContain('W2 专项');
    for (const src of [homeSource, subjectGridSource]) {
      expect(src).not.toContain('计网W2');
      expect(src).not.toContain('计网 W2');
      expect(src).not.toContain('W2 专项');
      expect(src).not.toContain('考纲覆盖');
      expect(src).not.toContain('/syllabus');
    }
  });

  it('学位英语：保留整卷限时模考（含主观题与 AI 批改），同时新增知识点 + 三档四选一练习；不恢复按部分练习 / 独立主观题页', () => {
    expect(englishHomeSource).toContain('非官方真题');
    expect(englishHomeSource).toContain('道客观题');
    expect(englishHomeSource).toContain('道主观题');
    expect(englishHomeSource).toContain('Part IV 汉译英');
    expect(englishHomeSource).toContain('整卷限时模考');
    expect(englishHomeSource).toContain('最近发展区');
    expect(englishHomeSource).toContain('to="/learn"');
    expect(englishHomeSource).toContain('to="/practice"');
    expect(englishHomeSource).not.toContain('/subjective');
    expect(englishHomeSource).not.toContain('按部分练习');
    expect(englishHomeSource).not.toContain('只练主观题');
    expect(mockPageSource).toContain('标准 {ENGLISH_FULL_MINUTES} 分钟');
    expect(mockPageSource).toContain('开始模考');
    expect(mockPageSource).toContain("submitEnglishAnswers({");
    expect(mockPageSource).toContain('<GradingPanel submission={submission} />');
    expect(mockPageSource).toContain('objectiveAnswers');
    expect(mockPageSource).toContain('listEnglishSubmissions(');
    expect(mockPageSource).toContain('<EnglishMockHistory submissions={history} />');
    expect(mockPageSource).not.toContain('按部分先练');
    expect(mockPageSource).not.toContain('只练主观题');
    expect(mockPageSource).not.toContain('to="/subjective"');
    expect(mockPageSource).not.toContain('模拟卷练习');
    // 四科统一路由：/learn 与 /practice 不再对学位英语重定向到 /mock；旧主观题页重定向到首页
    expect(appSource).not.toContain('isPaper ? [] : [');
    expect(appSource).toContain('<Route path="/subjective" element={<Navigate to="/" replace />} />');
    expect(appSource).toContain('<Route path="/learn" element={<LearnPage key={subjectId} />} />');
    expect(appSource).toContain('<Route path="/practice" element={<PracticePage />} />');
    // 整卷型能力由 subject.paper 标记（四科均 kind=tiers）
    expect(appSource).not.toContain("kind === 'paper'");
  });

  it('学位英语知识点与三档练习：四科统一徽标与说明文案，保留考纲点、材料区、mini 自测与报告附加卡', () => {
    expect(learnSource).toContain('本模块考纲知识点');
    expect(learnSource).toContain('CURRENT_TOPIC_QUEUE'); // 英语只保留提分专题队列，60 基础单点已移除
    expect(practiceSource).toContain('nodeUnlocked');
    expect(learnSource).toContain('moduleSyllabus(subject.id, mod.id)');
    expect(practiceSource).toContain('按知识点三档通关');
    expect(practiceSource).toContain('<PassageBlock label={q.passageLabel} text={q.passage} />');
    // 预习达标角标/徽标统一移除（解锁逻辑与 mod.preview 判定保留在 selectors / 前置锁定提示中）
    for (const src of [learnSource, practiceSource, homeSource]) {
      for (const stale of ['重点 · 三档全通关', '基础 · 基础关必过', 'preview-badge', 'preview-legend', 'preview-summary']) {
        expect(src).not.toContain(stale);
      }
    }
    expect(stylesSource).not.toContain('.preview-badge');
    expect(stylesSource).not.toContain('.preview-legend');
    expect(stylesSource).not.toContain('.preview-summary');
    // 统一后不再出现两套预习标签体系
    for (const src of [learnSource, practiceSource]) {
      for (const stale of ['起步必做', '进阶巩固', '起步模块：三档全部通关', '简单 · 三档全通关', '复杂 · 基础关']) {
        expect(src).not.toContain(stale);
      }
    }
    // 首页与报告页不再为英语走特殊整页分支
    expect(homeSource).not.toContain('return <EnglishHome />');
    expect(homeSource).not.toContain("from './EnglishHome'");
    expect(reportPageSource).not.toContain('return <EnglishReport />');
    expect(reportPageSource).not.toContain('function EnglishReport(');
    expect(reportPageSource).toContain('EnglishReportExtras');
    expect(reportPageSource).toContain('分知识点正确率');
    expect(reportPageSource).toContain('三档专项');
  });

  it('节点完成口径统一：专业课节点必须三档全过，缺卡原因不再把基础关当节点完成', () => {
    expect(checkinPageSource).toContain('达标标准：基础、提升、挑战三档全部过关（每档答对 8/10）');
    expect(checkinPageSource).not.toContain('基础关通过（8/10）');
    expect(checkinPageSource).not.toContain('基础关未通过 8/10（未达标）');
    expect(checkinPageSource).toContain('isNodeRequirementMet');
    expect(checkinPageSource).toContain('planProgress');
    expect(checkinPageSource).toContain('progress.completedNodes}');
    expect(checkinPageSource).toContain('progress.completedEnglish}');
    expect(checkinPageSource).toContain('英语任务（截至今天）');
    expect(checkinPageSource).toContain('每天固定 1 个');
    expect(checkinPageSource).not.toContain('复盘缓冲日：不排新专业课节点');
    expect(checkinPageSource).not.toContain("kind === 'review' ? '复盘'");
    expect(checkinPageSource).toContain('unmetNodes');
    expect(checkinPageSource).toContain('pendingEnglish');
    expect(checkinPageSource).toContain("task.kind === 'weeklyMock'");
    expect(checkinPageSource).not.toContain('totalEnglishPlanned');
    expect(homeSource).not.toContain('totalEnglishPlanned');
    // 预习要求只用于前置解锁，不能与节点完成混为一谈
    expect(practiceSource).toContain('仅用于解锁后续节点，不代表前置节点完成');
    expect(learnSource).toContain('仅用于解锁后续节点，不代表前置节点完成');
    // 英语科目卡片/首页不再把 previewDoneCount 标成“知识卡”
    expect(subjectGridSource).not.toContain('知识卡 {pre}');
    expect(subjectGridSource).toContain('专题通关');
    expect(homeSource).toContain("isEnglish ? '专题通关' : '节点完成'");
    expect(homeSource).not.toContain('预习要求达标');
    expect(subjectGridSource).toContain('节点完成');
    // 练习卡片高亮“下一档待过关”，不再按 preview 只高亮基础关
    expect(practiceSource).not.toContain('isPreviewTier');
    expect(practiceSource).toContain('tier === nextTier');
    // 结算页三档通关必须核对三档真实通过状态，乱序直接过挑战关不能冒充三档全过
    expect(practiceSource).toContain('allThreePassed');
    expect(practiceSource).toContain('remainingTiers.map');
    expect(practiceSource).not.toContain("nextTier ? '本档过关' : '本知识点三档已通关'");
    // 首页完成环只按三档全过的节点/专题计算，不再混合知识卡已学与档位通过数
    expect(homeSource).not.toContain('planUnits');
    expect(homeSource).toContain("isEnglish ? '专题通关' : '节点完成'");
    expect(practiceSource).not.toContain('相邻知识点均无前置锁定');
    expect(practiceSource).toContain('相邻知识点按前置关系解锁');
    // 英语知识卡导航的 ✓ 只在专题三档全过后出现，已读卡不冒充通关
    expect(learnSource).not.toContain('state.learned.includes(m.id) || passedN === 3');
  });

  it('知识点前置锁定与置灰：有 prereq 未达标显示锁定与「需先过」提示，无前置不置灰，无「先过上一档」；档位内不锁', () => {
    expect(practiceSource).toContain('nodeUnlocked');
    expect(practiceSource).toContain('unmetPrereqs');
    expect(practiceSource).toContain('需先过');
    expect(practiceSource).toContain('先完成前置');
    expect(learnSource).toContain('nodeUnlocked');
    expect(learnSource).toContain('本知识点暂未解锁');
    expect(learnSource).toContain('需先过');
    for (const src of [practiceSource, learnSource]) {
      expect(src).not.toContain('先过上一档');
      expect(src).not.toContain('起步必做');
    }
    expect(readFileSync(new URL('./styles.css', import.meta.url), 'utf8')).toContain('.module-btn.locked');
    expect(readFileSync(new URL('./styles.css', import.meta.url), 'utf8')).toContain('.kp-card.locked');
    expect(stylesSource).not.toContain('.plan-item.done { opacity: .72');
  });

  it('今日打卡独立成页：/checkin 隐藏顶部科目切换条、四科汇总不受科目过滤、两组任务 + 缺卡明细与周末补卡', () => {
    expect(appSource).toContain("if (location.pathname === '/login' || location.pathname === '/checkin') return null;");
    expect(checkinPageSource).toContain('lookupFromStudyStates(subjectStates)');
    expect(checkinPageSource).not.toContain('activeSubject');
    for (const text of ['专业课任务', '学位英语任务', '我已完成', '周末补卡清单', '已补卡', 'makeupFrom', '缺卡提醒']) {
      expect(checkinPageSource).toContain(text);
    }
    expect(checkinPageSource).toContain('setSubjectId(');
    // LearnPage 已挂载时同步 ?module=N
    expect(learnSource).toContain('useEffect');
    expect(learnSource).toContain('modules.findIndex((m) => m.id === n)');
  });

  it('学位英语：历次模考记录汇总整卷总分/客观/主观/用时/交卷时间，展开可看题目、学生作答与客观题逐题回顾', () => {
    expect(englishHistorySource).toContain('历次模考记录');
    expect(englishHistorySource).toContain('整卷');
    expect(englishHistorySource).toContain('/ 100');
    expect(englishHistorySource).toContain('用时');
    expect(englishHistorySource).toContain('交卷');
    expect(englishHistorySource).toContain('客观题逐题作答回顾');
    expect(englishHistorySource).toContain('正确答案');
    expect(englishHistorySource).toContain('q.explain');
    expect(englishHistorySource).toContain('GradingPanel');
    expect(gradingPanelSource).toContain('学生作答');
    expect(gradingPanelSource).toContain('题目');
    expect(gradingPanelSource).toContain('submission.answers[item.id]');
    expect(reportPageSource).toContain('主观题批改状态与模考历史');
    expect(reportPageSource).toContain('<EnglishMockHistory submissions={records} />');
    expect(reportPageSource).toContain('listEnglishSubmissions(');
  });

  it('学位英语模考：客观题误点后可以改选，以最后一次选择为准；交卷前不锁死首次选择', () => {
    const pickStart = mockPageSource.indexOf('const pick =');
    const pickBlock = mockPageSource.slice(pickStart, mockPageSource.indexOf('const setText =', pickStart));
    expect(pickBlock).not.toContain('answers[index] !== null');
    expect(pickBlock).toContain('next[index] = option');
    expect(pickBlock).toContain('允许改选');
    expect(mockPageSource).toContain('点其他选项即可改选');
    expect(mockPageSource).toContain('以最后一次选择为准');
  });

  it('切换当前科目时留在当前页面，不强制跳回首页；三档练习进行中切换科目回到专项练习列表', () => {
    const switchBlock = appSource.slice(appSource.indexOf('const switchTo ='), appSource.indexOf('return (', appSource.indexOf('const switchTo =')));
    expect(switchBlock).toContain('setSubjectId(id)');
    expect(switchBlock).not.toContain("navigate('/')");
    expect(switchBlock).toContain("location.pathname.startsWith('/practice/')");
    expect(switchBlock).toContain("navigate('/practice', { replace: true })");
    expect(appSource).toContain('<LearnPage key={subjectId} />');
  });

  it('顶部科目切换是轻量分段控件，只显示科目名、不塞进度档数', () => {
    const bar = appSource.slice(appSource.indexOf('function SubjectBar()'), appSource.indexOf('function Shell()'));
    expect(bar).not.toContain('subjectStates');
    expect(bar).not.toContain('<small>');
    expect(bar).not.toContain('档');
    expect(bar).toContain('aria-label={`切换到${s.name}`}');
  });

  it('学习页 / 练习页不再有「计网W2」独立入口或「考纲覆盖」链接', () => {
    for (const src of [learnSource, practiceSource]) {
      expect(src).not.toContain('计网W2');
      expect(src).not.toContain('W2 专项');
      expect(src).not.toContain('考纲覆盖');
      expect(src).not.toContain('to="/syllabus"');
      expect(src).not.toContain("'/syllabus'");
    }
    expect(appSource).not.toContain('计网W2');
    expect(appSource).not.toContain('networkW2');
    expect(homeSource).not.toContain('networkW2');
  });

  it('学生自学定位：核心页面与方法指南按自学完整闭环组织，旧课前预习话术退出用户界面', () => {
    for (const src of [homeSource, learnSource, practiceSource, checkinPageSource, reportPageSource, methodPageSource]) {
      expect(src).not.toContain('课前预习');
      expect(src).not.toContain('预习达标');
      expect(src).not.toContain('每一次预习');
    }
    expect(homeSource).toContain('自学');
    expect(reportPageSource).toContain('自学');
    expect(methodPageSource).toContain('看讲解');
    expect(methodPageSource).toContain('三档全过');
    expect(methodPageSource).toContain('模考检验');
    expect(appSource).toContain('to="/method"');
    expect(appSource).toContain('自学指南');
  });
  it('去个人姓名化与一对一课表语境：模块标题、来源和核心页面不含王依然或一对一课表引导', () => {
    for (const id of SUBJECT_ORDER) {
      for (const m of SUBJECTS[id].modules) {
        expect(m.title).not.toContain('王依然');
        expect(m.sub).not.toContain('王依然');
        expect(m.source).not.toContain('王依然');
        expect(m.content).not.toContain('王依然');
      }
      expect(SUBJECTS[id].desc).not.toContain('王依然');
      expect(SUBJECTS[id].sourceNote).not.toContain('王依然');
    }
    for (const src of [homeSource, learnSource, practiceSource, checkinPageSource, reportPageSource, methodPageSource]) {
      expect(src).not.toContain('王依然专属');
      expect(src).not.toContain('一对一课表');
      expect(src).not.toContain('一对一课程');
    }
  });
  it('限时模考独立题库池与快照：多题型蓝图齐全，专项三档不引用模考池', () => {
    expect(mockPageSource).toContain('<CsMockExam />');
    expect(MOCK_BLUEPRINT.sections.map((x) => x.kind)).toEqual(['single', 'multi', 'judge', 'fill', 'concept', 'essay']);
    expect(MOCK_BLUEPRINT.sections.reduce((s, x) => s + x.count, 0)).toBe(44);
    expect(MOCK_BLUEPRINT.sections.reduce((s, x) => s + x.count * x.points, 0)).toBe(100);
    expect(MOCK_BLUEPRINT.sections.find((x) => x.kind === 'multi')?.rule).toContain('漏选、错选或未选均不得分');
    expect(MOCK_BLUEPRINT.fullScore).toBe(100);
    expect(MOCK_BLUEPRINT.minutes).toBe(60);
    expect(MOCK_BLUEPRINT.passScore).toBe(80);
    // 专项练习页与三档题库不使用限时模考题池
    expect(practiceSource).not.toContain('MOCK_POOLS');
    expect(practiceSource).not.toContain('mock-engine');
    expect(practiceSource).not.toContain('mock-pool-');
    // 快照随记录持久化，结果页基于快照 scoreMockPaper 而非重新抽题
    expect(csMockExamSource).toContain('snapshot:');
    expect(csMockExamSource).toContain('scoreMockPaper(snapshot, answers)');
    expect(csMockExamSource).toContain('mockWrong');
  });
  it('综合应用题与概念题参考内容富文本渲染，不裸露 HTML 标签，也不用 pre 包裹参考答案', () => {
    expect(csMockExamSource).toContain('item.referenceAnswer}');
    expect(csMockExamSource).toContain('className="essay-stem"');
    expect(csMockExamSource).toContain('essay-answer-rich');
    expect(csMockExamSource).not.toContain('<pre className="essay-answer">');
    expect(mockEngineSource).not.toContain('from \'./study\'');
  });

  it('前端 17 条视觉原则：去多余说明/小标签/框套框/等大卡/阴影渐变/Emoji/编造分钟/超大圆角', () => {
    const cleanCss = readFileSync(new URL('./styles-clean.css', import.meta.url), 'utf8');
    const enhJs = readFileSync(new URL('../public/enhancements.js', import.meta.url), 'utf8');
    const redesigned = [homeSource, learnSource, practiceSource, checkinPageSource, reportPageSource, methodPageSource, subjectGridSource];
    // 标题上方小标签退出主要页面
    for (const src of redesigned) {
      expect(src).not.toContain('page-kicker');
      expect(src).not.toContain('eyebrow');
      expect(src).not.toContain('课前预习');
    }
    // 编造/预估分钟数不再出现在核心页面展示中
    expect(learnSource).not.toContain('mod.minutes');
    expect(checkinPageSource).not.toContain('预计 {');
    expect(checkinPageSource).not.toContain('约 {');
    expect(methodPageSource).not.toContain('card.minutes');
    // 装饰性 Emoji 退出重构页面与增强脚本
    for (const src of [learnSource, checkinPageSource, wrongPageSource, enhJs, subjectGridSource]) {
      expect(/[\u{1F300}-\u{1FAFF}]/u.test(src)).toBe(false);
      expect(src).not.toContain('🧭');
      expect(src).not.toContain('🔒');
    }
    expect(enhJs).not.toContain('coach-kicker');
    // 新样式表不含渐变与任何非 none 阴影，圆角不超过 6px（50% 仅不允许出现在胶囊文本）
    expect(cleanCss).not.toContain('linear-gradient');
    expect(cleanCss).not.toContain('radial-gradient');
    expect(cleanCss).not.toContain('conic-gradient');
    const shadows = cleanCss.match(/box-shadow\s*:[^;}]+/g) ?? [];
    for (const s of shadows) expect(s.replace(/\s+/g, ' ')).toContain('none');
    const radii = [...cleanCss.matchAll(/border-radius\s*:\s*([0-9.]+)px/g)].map((m) => Number(m[1]));
    for (const r of radii) expect(r).toBeLessThanOrEqual(6);
    // 保留 Codex 增强层挂载点与 class 钩子（防重构破坏线上增强）
    const ssPanel = readFileSync(new URL('./components/SelfStudyPanel.tsx', import.meta.url), 'utf8');
    for (const hook of ['ss-panel', 'ss-head', 'ss-overview', 'ss-steps', 'ss-textbook']) {
      expect(ssPanel).toContain(hook);
    }
    expect(cleanCss).toContain('.math-coach');
    expect(cleanCss).toContain('.foundation-drill');
  });

});
