type Props = {
  /** 站内本地可信 HTML 字符串（综合题题干、参考答案等） */
  html: string;
  className?: string;
};

/** 剥离脚本标签的最小兜底：题库与讲义均为本站本地可信数据，这里只去掉 <script> 注入面。 */
function stripScripts(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<script[^>]*>/gi, '');
}

/**
 * 可信 HTML 富文本渲染：把题库中的 <p>/<ul>/<li>/<table> 等片段按 HTML 渲染，
 * 避免像纯文本那样把标签裸显示成 `<p>…</p>` 字符串。
 */
export function RichHtml({ html, className }: Props) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: stripScripts(html) }} />;
}
