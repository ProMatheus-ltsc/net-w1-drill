import { describe, expect, it } from 'vitest';
import appSource from './App.tsx?raw';
import homeSource from './pages/HomePage.tsx?raw';
import learnSource from './pages/LearnPage.tsx?raw';
import practiceSource from './pages/PracticePage.tsx?raw';
import { SUBJECT_ORDER } from './data/subjects';

describe('导航与首页：只有三科板块，无「计网W2」独立入口，无「考纲覆盖」页', () => {
  it('SUBJECT_ORDER 恰好 3 个科目', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db']);
    expect(SUBJECT_ORDER).toHaveLength(3);
  });

  it('左侧导航只保留 首页 / 知识点 / 专项练习 / 错题本 / 限时模考 / 学习报告（+ 未登录时的登录入口），无「考纲覆盖」', () => {
    expect(appSource).not.toContain('考纲覆盖');
    expect(appSource).not.toContain('/syllabus');
    expect(appSource).not.toContain('SyllabusPage');
    expect(appSource).not.toContain('BookMarked');
    for (const label of ['首页', '知识点', '专项练习', '错题本', '限时模考', '学习报告']) {
      expect(appSource, `nav missing ${label}`).toContain(`label: '${label}'`);
    }
    const navBlock = appSource.slice(appSource.indexOf('const navItems = ['), appSource.indexOf('...(user ? [] :'));
    expect(navBlock.match(/label: '/g)?.length).toBe(6);
    expect(navBlock.match(/to: '\/[a-z]*'/g)).toEqual(["to: '/'", "to: '/learn'", "to: '/practice'", "to: '/wrong'", "to: '/mock'", "to: '/report'"]);
  });

  it('首页文案为三科口径，且不出现独立「计网W2」/「W2 专项」/ 考纲入口', () => {
    expect(homeSource).toContain('三科各自独立的知识点、三档题库、错题本与模考；账号共用，切换科目不影响彼此进度。');
    expect(homeSource).not.toContain('计网W2');
    expect(homeSource).not.toContain('计网 W2');
    expect(homeSource).not.toContain('W2 专项');
    expect(homeSource).not.toContain('考纲覆盖');
    expect(homeSource).not.toContain('/syllabus');
    // 首页科目卡片由 SUBJECT_ORDER 渲染（3 张卡），没有硬编码的第四个科目
    expect(homeSource).toContain('SUBJECT_ORDER.map');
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
