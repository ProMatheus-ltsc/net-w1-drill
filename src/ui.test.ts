import { describe, expect, it } from 'vitest';
import appSource from './App.tsx?raw';
import homeSource from './pages/HomePage.tsx?raw';
import learnSource from './pages/LearnPage.tsx?raw';
import practiceSource from './pages/PracticePage.tsx?raw';
import subjectGridSource from './components/SubjectGrid.tsx?raw';
import englishHomeSource from './pages/EnglishHome.tsx?raw';
import mockPageSource from './pages/MockPage.tsx?raw';
import reportPageSource from './pages/ReportPage.tsx?raw';
import checkinPageSource from './pages/CheckinPage.tsx?raw';
import methodPageSource from './pages/MethodPage.tsx?raw';
import englishStateSource from './state/english.ts?raw';
import gradingPanelSource from './components/GradingPanel.tsx?raw';
import englishHistorySource from './components/EnglishMockHistory.tsx?raw';
import { SUBJECT_ORDER, TIER_SUBJECTS } from './data/subjects';

describe('导航与首页：四科均为知识点 + 三档练习（学位英语另含整卷限时模考），无「计网W2」独立入口，无「考纲覆盖」页', () => {
  it('SUBJECT_ORDER 为三科专业课 + 学位英语；TIER_SUBJECTS 保持三科', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
  });

  it('左侧导航：四科通用 7 项常驻 首页 / 今日打卡 / 知识点 / 专项练习 / 错题本 / 限时模考 / 学习报告，无「考纲覆盖」', () => {
    expect(appSource).not.toContain('考纲覆盖');
    expect(appSource).not.toContain('/syllabus');
    expect(appSource).not.toContain('SyllabusPage');
    expect(appSource).not.toContain('BookMarked');
    for (const label of ['首页', '今日打卡', '知识点', '专项练习', '错题本', '限时模考', '学习报告']) {
      expect(appSource, `nav missing ${label}`).toContain(`label: '${label}'`);
    }
    const navBlock = appSource.slice(appSource.indexOf('const navItems = ['), appSource.indexOf('...(user ? [] :'));
    const navLines = navBlock.split('\n').filter((l) => l.includes("label: '"));
    expect(navLines).toHaveLength(7);
    expect(navBlock).not.toContain('isPaper');
    expect(navBlock).not.toContain('/subjective');
    expect(navBlock).not.toContain('模拟卷练习');
    expect(navLines.join('\n').match(/to: '\/[a-z]*'/g)).toEqual(["to: '/'", "to: '/checkin'", "to: '/learn'", "to: '/practice'", "to: '/wrong'", "to: '/mock'", "to: '/report'"]);
  });

  it('首页科目卡片由 SUBJECT_ORDER 渲染四张卡，三科专业课 + 学位英语，且不出现独立「计网W2」/「W2 专项」/ 考纲入口', () => {
    expect(subjectGridSource).toContain('三科专业课各配知识点与三档题库；学位英语把 7 大方法模块拆成 60 个单点知识点（按最近发展区 1→60 阶梯、每日 1 点打卡、每点三档小练），另保留模拟卷（二）整卷限时模考（含主观题在线作答与 AI 批改）；账号共用，切换科目不影响彼此进度。');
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

  it('学位英语知识点与三档练习：知识点页按模块展示考纲知识点，专项页带材料区与三档入口，报告合并三档 + 模考统计', () => {
    expect(learnSource).toContain('本模块考纲知识点');
    expect(learnSource).toContain('moduleSyllabus(subject.id, mod.id)');
    expect(learnSource).toContain('按最近发展区从词汇与搭配');
    expect(practiceSource).toContain('按知识点三档通关');
    expect(practiceSource).toContain('<PassageBlock label={q.passageLabel} text={q.passage} />');
    expect(practiceSource).toContain('最近发展区');
    expect(reportPageSource).toContain('EnglishReport');
    expect(reportPageSource).toContain('分知识点正确率');
    expect(reportPageSource).toContain('三档专项');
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
    expect(reportPageSource).toContain('历次模考记录');
    expect(reportPageSource).toContain('listEnglishSubmissions(');
    expect(reportPageSource).toContain('交卷时间');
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

  it('学位英语 60 个单点知识点 + 每日打卡：首页/导航入口、打卡页与知识卡页、三档 4 题 3 过与逐档解锁文案', () => {
    // 导航与路由：新增 /checkin 与 /method；移动端左侧抽屉仍复用同一套 nav（不另起一套抽屉逻辑）
    expect(appSource).toContain("to: '/checkin'");
    expect(appSource).toContain('<Route path="/checkin" element={<CheckinPage />} />');
    expect(appSource).toContain('<Route path="/method" element={<MethodPage />} />');
    expect(appSource).not.toContain('考纲覆盖');
    // 首页给出清晰「今日打卡」入口 + 60 节点列表
    expect(englishHomeSource).toContain('to="/checkin"');
    expect(englishHomeSource).toContain('今日打卡');
    expect(englishHomeSource).toContain('今天第 ${todayNode.id} / ${total} 个知识点');
    expect(englishHomeSource).toContain('node-grid');
    expect(englishHomeSource).toContain('60 个单点知识点');
    // 打卡页：今日节点、三段/三档步骤、可选回看昨天/错题重练、连续 & 累计 & 已完成 x/60、28 天日历与记录
    expect(checkinPageSource).toContain('今天第 ${todayNode.id} / ${total} 个知识点');
    expect(checkinPageSource).toContain('连续打卡');
    expect(checkinPageSource).toContain('累计打卡');
    expect(checkinPageSource).toContain('已完成节点');
    expect(checkinPageSource).toContain('回看昨天');
    expect(checkinPageSource).toContain('错题重练');
    expect(checkinPageSource).toContain('enRecentDays(28');
    expect(checkinPageSource).toContain('enDaysToExam');
    expect(checkinPageSource).toContain('距考试天数');
    expect(checkinPageSource).toContain('EN_DAILY_MINUTES');
    // 知识卡页：单点节点侧栏、未解锁提示、读后小练、本节点考纲点、去练本关
    expect(learnSource).toContain('EnglishNodeLearn');
    expect(learnSource).toContain('知识点 {node.no} / {String(nodes.length).padStart(2, \'0\')}');
    expect(learnSource).toContain('还没解锁：');
    expect(learnSource).toContain('本节点考纲知识点');
    expect(learnSource).toContain('去练');
    // 专项练习：60 节点总览、每档 4 题 3 过、逐档解锁、前一节点三档全过才解锁下一节点
    expect(practiceSource).toContain('EnglishNodeOverview');
    expect(practiceSource).toContain('每档固定 4 题四选一，答对 3 题过关');
    expect(practiceSource).toContain('前一节点三档全部过关');
    expect(practiceSource).toContain('nodeUnlocked');
    expect(practiceSource).toContain('enRecordCheckin');
    expect(practiceSource).toContain('enRecordReview');
    expect(practiceSource).toContain('去今日打卡');
    // 方法总览页：保留 7 张方法卡 + 每模块单点节点列表
    expect(methodPageSource).toContain('EN_METHOD_CARDS');
    expect(methodPageSource).toContain('7 大方法模块总览');
    expect(methodPageSource).toContain('method-node-list');
    // 打卡规则常量：起点 2026-12-27、60 节点、考试日未通知
    expect(englishStateSource).toContain("EN_CHECKIN_START = '2026-12-27'");
    expect(englishStateSource).toContain('EN_NODE_TOTAL = 60');
    expect(englishStateSource).toContain('EN_EXAM_DATE: string | null = null');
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
});
