import { describe, expect, it } from 'vitest';
import appSource from './App.tsx?raw';
import homeSource from './pages/HomePage.tsx?raw';
import learnSource from './pages/LearnPage.tsx?raw';
import practiceSource from './pages/PracticePage.tsx?raw';
import subjectGridSource from './components/SubjectGrid.tsx?raw';
import englishHomeSource from './pages/EnglishHome.tsx?raw';
import mockPageSource from './pages/MockPage.tsx?raw';
import reportPageSource from './pages/ReportPage.tsx?raw';
import gradingPanelSource from './components/GradingPanel.tsx?raw';
import englishHistorySource from './components/EnglishMockHistory.tsx?raw';
import { SUBJECT_ORDER, TIER_SUBJECTS } from './data/subjects';

describe('导航与首页：三科专业课 + 学位英语整卷，无「计网W2」独立入口，无「考纲覆盖」页', () => {
  it('SUBJECT_ORDER 为三科专业课 + 学位英语；TIER_SUBJECTS 保持三科', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
  });

  it('左侧导航：三科专业课保留 首页 / 知识点 / 专项练习 / 错题本 / 限时模考 / 学习报告；学位英语只保留 首页 / 错题本 / 限时模考 / 学习报告，无「考纲覆盖」', () => {
    expect(appSource).not.toContain('考纲覆盖');
    expect(appSource).not.toContain('/syllabus');
    expect(appSource).not.toContain('SyllabusPage');
    expect(appSource).not.toContain('BookMarked');
    for (const label of ['首页', '知识点', '专项练习', '错题本', '限时模考', '学习报告']) {
      expect(appSource, `nav missing ${label}`).toContain(`label: '${label}'`);
    }
    const navBlock = appSource.slice(appSource.indexOf('const navItems = ['), appSource.indexOf('...(user ? [] :'));
    // 首页 / 错题本 / 限时模考 / 学习报告 4 项常驻；知识点与专项练习只在非整卷科目出现
    // 去掉只在非整卷科目显示的「知识点 / 专项练习」两行后，英语常驻导航正好 4 项
    const alwaysNavLines = navBlock.split('\n').filter((l) => l.includes("label: '") && !l.includes("label: '知识点'") && !l.includes("label: '专项练习'"));
    expect(alwaysNavLines.length).toBe(4);
    expect(navBlock).toContain('...(isPaper ? [] : [');
    expect(navBlock).toContain("{ to: '/learn'");
    expect(navBlock).toContain("{ to: '/practice'");
    expect(navBlock).not.toContain('/subjective');
    expect(navBlock).not.toContain('主观题');
    expect(navBlock).not.toContain('模拟卷练习');
    expect(alwaysNavLines.join('\n').match(/to: '\/[a-z]*'/g)).toEqual(["to: '/'", "to: '/wrong'", "to: '/mock'", "to: '/report'"]);
  });

  it('首页科目卡片由 SUBJECT_ORDER 渲染四张卡，三科专业课 + 学位英语，且不出现独立「计网W2」/「W2 专项」/ 考纲入口', () => {
    expect(subjectGridSource).toContain('三科专业课各配知识点与三档题库，学位英语为模拟卷（二）整卷限时模考（含主观题在线作答与 AI 批改）；账号共用，切换科目不影响彼此进度。');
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

  it('学位英语只保留整卷限时模考：无模拟卷练习 / 独立主观题入口，旧路径重定向到 /mock，批改结果在限时模考页回显', () => {
    expect(englishHomeSource).toContain('非官方真题');
    expect(englishHomeSource).toContain('道客观题');
    expect(englishHomeSource).toContain('道主观题');
    expect(englishHomeSource).toContain('Part IV 汉译英');
    expect(englishHomeSource).toContain('整卷限时模考');
    expect(englishHomeSource).not.toContain('/practice');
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
    expect(appSource).toContain('isPaper ? [] : [');
    expect(appSource).toContain('<Route path="/subjective" element={<Navigate to={isPaper ? \'/mock\' : \'/\'} replace />} />');
    expect(appSource).toContain("element={isPaper ? <Navigate to=\"/mock\" replace /> : <LearnPage key={subjectId} />}");
    expect(appSource).toContain("element={isPaper ? <Navigate to=\"/mock\" replace /> : <PracticePage />}");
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

  it('切换当前科目时留在当前页面，不强制跳回首页', () => {
    const switchBlock = appSource.slice(appSource.indexOf('const switchTo ='), appSource.indexOf('return (', appSource.indexOf('const switchTo =')));
    expect(switchBlock).toContain('setSubjectId(id)');
    expect(switchBlock).not.toContain("navigate('/')");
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
});
