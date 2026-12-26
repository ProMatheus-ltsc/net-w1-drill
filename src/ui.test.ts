import { describe, expect, it } from 'vitest';
import appSource from './App.tsx?raw';
import homeSource from './pages/HomePage.tsx?raw';
import learnSource from './pages/LearnPage.tsx?raw';
import practiceSource from './pages/PracticePage.tsx?raw';
import subjectGridSource from './components/SubjectGrid.tsx?raw';
import englishHomeSource from './pages/EnglishHome.tsx?raw';
import paperPracticeSource from './pages/PaperPracticePage.tsx?raw';
import subjectivePageSource from './pages/SubjectivePage.tsx?raw';
import mockPageSource from './pages/MockPage.tsx?raw';
import { SUBJECT_ORDER, TIER_SUBJECTS } from './data/subjects';

describe('导航与首页：三科专业课 + 学位英语整卷，无「计网W2」独立入口，无「考纲覆盖」页', () => {
  it('SUBJECT_ORDER 为三科专业课 + 学位英语；TIER_SUBJECTS 保持三科', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
  });

  it('左侧导航只保留 首页 / 知识点 / 专项练习 / 错题本 / 限时模考 / 学习报告（+ 未登录时的登录入口），无「考纲覆盖」', () => {
    expect(appSource).not.toContain('考纲覆盖');
    expect(appSource).not.toContain('/syllabus');
    expect(appSource).not.toContain('SyllabusPage');
    expect(appSource).not.toContain('BookMarked');
    for (const label of ['首页', '知识点', '错题本', '限时模考', '学习报告']) {
      expect(appSource, `nav missing ${label}`).toContain(`label: '${label}'`);
    }
    // 专项练习在整卷型科目下改名为「模拟卷练习」
    expect(appSource).toContain("'模拟卷练习' : '专项练习'");
    const navBlock = appSource.slice(appSource.indexOf('const navItems = ['), appSource.indexOf('...(user ? [] :'));
    expect(navBlock.match(/label: '/g)?.length).toBe(6);
    expect(navBlock).toContain("label: isPaper ? '模拟卷练习' : '专项练习'");
    expect(navBlock).toContain("isPaper ? [] : [{ to: '/learn'");
    expect(navBlock).toContain("...(isPaper ? [{ to: '/subjective', icon: FileText, label: '主观题' }] : [])");
    expect(navBlock.match(/to: '\/[a-z]*'/g)).toEqual(["to: '/'", "to: '/learn'", "to: '/practice'", "to: '/subjective'", "to: '/wrong'", "to: '/mock'", "to: '/report'"]);
  });

  it('首页科目卡片由 SUBJECT_ORDER 渲染四张卡，三科专业课 + 学位英语，且不出现独立「计网W2」/「W2 专项」/ 考纲入口', () => {
    expect(subjectGridSource).toContain('三科专业课各配知识点与三档题库，学位英语为模拟卷（二）客观题练习 + 主观题在线作答与 AI 批改；账号共用，切换科目不影响彼此进度。');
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

  it('学位英语：非官方真题声明、50 道客观题 + 7 道主观题在线作答、标准 120 分钟，导航为模拟卷练习 + 主观题且在整卷内不出现知识点入口', () => {
    expect(englishHomeSource).toContain('非官方真题');
    expect(englishHomeSource).toContain('50 道客观题');
    expect(englishHomeSource).toContain('7 道主观题');
    expect(englishHomeSource).toContain('Part IV 汉译英');
    expect(paperPracticeSource).toContain('选完立即看解析，答错自动进错题本');
    expect(paperPracticeSource).toContain('主观题（60 分）在线作答，提交后由 AI 老师批改');
    expect(subjectivePageSource).toContain('提交给 AI 老师批改');
    expect(subjectivePageSource).toContain('给分点与参考');
    expect(subjectivePageSource).toContain('非官方真题');
    expect(mockPageSource).toContain('标准 {ENGLISH_FULL_MINUTES} 分钟');
    expect(mockPageSource).toContain("submitEnglishAnswers({");
    expect(appSource).toContain("isPaper ? [] : [{ to: '/learn'");
    expect(appSource).toContain("isPaper ? '模拟卷练习' : '专项练习'");
    expect(appSource).toContain('<Route path="/subjective" element={<SubjectivePage />} />');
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
