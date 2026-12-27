import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RichHtml } from './components/RichHtml';
import { MOCK_ESSAY_QUESTIONS } from './data/mock-essay';

describe('综合题题干与参考答案按 HTML 渲染，不输出裸标签字符串', () => {
  const tableEssay = MOCK_ESSAY_QUESTIONS.find((q) => q.stem.includes('<table'));

  it('含表格的题干渲染真实 table/th/td 与路由数据，标签不被转义', () => {
    expect(tableEssay, '题库中应有一道含表格的综合题').toBeTruthy();
    const html = renderToStaticMarkup(<RichHtml html={tableEssay!.stem} className="essay-stem" />);
    expect(html).toContain('<table');
    expect(html).toContain('<th');
    expect(html).toContain('<td');
    expect(html).toContain('192.168.10.64/26');
    expect(html).not.toContain('&lt;table');
    expect(html).not.toContain('&lt;p&gt;');
  });

  it('参考答案渲染 p/ul/li 元素，而不是用 <pre> 包裹原标签', () => {
    const html = renderToStaticMarkup(<RichHtml html={tableEssay!.referenceAnswer} className="essay-answer-rich" />);
    expect(html).toContain('<p');
    expect(html).toContain('<ul');
    expect(html).toContain('<li');
    expect(html).not.toContain('<pre');
    expect(html).not.toContain('&lt;');
  });

  it('所有综合题的题干/参考答案含 HTML 标签时，渲染结果均不输出转义裸标签', () => {
    for (const q of MOCK_ESSAY_QUESTIONS) {
      const cases: Array<[string, string]> = [
        ['stem', q.stem],
        ['referenceAnswer', q.referenceAnswer],
      ];
      for (const [label, html] of cases) {
        if (!/<(p|table|ul|ol|li|b|strong|h\d)/.test(html)) continue;
        const out = renderToStaticMarkup(<RichHtml html={html} />);
        expect(out, `${q.id} ${label} 不应出现 &lt; 转义`).not.toContain('&lt;');
        expect(out, `${q.id} ${label} 不应出现 &gt; 转义`).not.toContain('&gt;');
      }
    }
  });
});
