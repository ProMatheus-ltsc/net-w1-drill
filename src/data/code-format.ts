/**
 * 数据结构题干/解析/自习精讲里的 C 语言代码排版：
 * 把挤在中文句子里的多语句代码拆成按缩进分行的代码块。
 */
import type { Module } from './course';
import type { Question } from './types';
import type { SelfStudyEntry } from './self-study/types';

const ASCII_ISLAND = /[A-Za-z0-9_ \t\r\n;=+\-*/%<>!&|()\[\]{}.,#:'"\\]+/g;

// 足以判断一段 ASCII 文本是代码而不是普通英文/数学记号的信号
const CODE_SIGNAL = /(?:->|;|\{|\}|==|!=|<=|>=|\+\+|--|\b(?:for|while|if|return|int|void|char|float|double)\b|=)/;

function normalizeCodeLine(raw: string): string {
  let s = raw.replace(/[ \t]+/g, ' ').trim();
  s = s.replace(/\b(for|while|if|switch)\(/g, '$1 (');
  s = s.replace(/([^=!<>+\-*/%&|^])\s*=\s*(?!=)/g, '$1 = ');
  // 二元运算符两侧加空格（跳过 ->、++、-- 等）
  s = s.replace(/([A-Za-z0-9_\)\]])\s*(<=|>=|==|!=|<|>)\s*([A-Za-z0-9_\-(])/g, '$1 $2 $3');
  s = s.replace(/([A-Za-z0-9_\)\]])\s*(\+=|-=|\*=|\/=|%=)\s*([A-Za-z0-9_(])/g, '$1 $2 $3');
  s = s.replace(/\s*,\s*/g, ', ');
  s = s.replace(/\s*;\s*/g, '; ');
  s = s.replace(/\s+\)/g, ')');
  s = s.replace(/\)\{$/g, ') {');
  s = s.replace(/ {2,}/g, ' ');
  return s.trim();
}

/** 把一行里的 `for (...) stmt;` 拆成控制头 + 语句行（可处理多个连续无花括号循环）。 */
function splitControlLine(line: string): string[] {
  const res: string[] = [];
  let rest = line.trim();
  while (rest) {
    const m = /^(for|while|if)\s*\(/.exec(rest);
    if (!m) break;
    let depth = 0;
    let end = -1;
    for (let i = m[0].length - 1; i < rest.length; i++) {
      if (rest[i] === '(') depth++;
      else if (rest[i] === ')') {
        depth--;
        if (depth === 0) { end = i; break; }
      }
    }
    if (end === -1) break;
    const after = rest.slice(end + 1).trim();
    if (!after || after === '{') break;
    res.push(rest.slice(0, end + 1).trim());
    rest = after;
  }
  if (rest.trim()) res.push(rest.trim());
  return res;
}

/** 把一段 C 代码拆成多行并做基础缩进。 */
export function formatCode(raw: string): string {
  const lines: string[] = [];
  let cur = '';
  let paren = 0;
  const flush = () => {
    const t = cur.trim();
    cur = '';
    if (!t) return;
    for (const part of splitControlLine(t)) lines.push(part);
  };
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    if (ch === '\n' || ch === '\r') { flush(); continue; }
    if (paren === 0 && ch === '{') { cur += '{'; flush(); continue; }
    if (paren === 0 && ch === '}') { flush(); lines.push('}'); continue; }
    if (paren === 0 && ch === ';') { cur += ';'; flush(); continue; }
    cur += ch;
  }
  flush();

  const out: string[] = [];
  let brace = 0;
  let pending = 0;
  for (const part of lines) {
    const line = normalizeCodeLine(part);
    if (!line) continue;
    if (line.startsWith('}')) {
      brace = Math.max(0, brace - 1);
      out.push('  '.repeat(brace + pending) + line);
      continue;
    }
    const isControl =
      /^(?:for|while|if|else)\b/.test(line) &&
      !line.endsWith(';') &&
      !line.endsWith('{') &&
      !/\{.*\}/.test(line);
    const indent = brace + pending;
    out.push('  '.repeat(indent) + line);
    if (line.endsWith('{')) brace++;
    else if (isControl) pending++;
    else if (pending > 0) pending--;
  }
  return out.join('\n');
}

function isBlockCode(code: string): boolean {
  const t = code.trim();
  if (!t) return false;
  const semis = (t.match(/;/g) || []).length;
  const hasControl = /\b(?:for|while|if|else|return|int|void|char|float|double)\b/.test(t);
  const hasArrow = /->/.test(t);
  if (/\b(?:for|while|if)\s*\(/.test(t)) return true;
  if (semis >= 2) return true;
  if (/[{}]/.test(t) && (semis >= 1 || hasControl || hasArrow)) return true;
  if (/\n/.test(t) && (semis >= 1 || hasControl || hasArrow)) return true;
  return false;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function isCodeCandidate(text: string): boolean {
  if (!/[A-Za-z]/.test(text)) return false;
  if (!CODE_SIGNAL.test(text)) return false;
  // 纯数学/复杂度的写法留给原排版，例如 O(n log n)
  if (/^O\s*\(/.test(text.trim())) return false;
  return true;
}

function trimIsland(raw: string): { lead: string; code: string; trail: string } {
  let start = 0;
  let end = raw.length;
  while (start < end && /[ \t]/.test(raw[start])) start++;
  while (end > start && /[ \t]/.test(raw[end - 1])) end--;
  let code = raw.slice(start, end);
  let trail = raw.slice(end);
  // 英文句末标点不属于代码
  while (code.length && /[.,:?!]$/.test(code)) {
    trail = code.slice(-1) + trail;
    code = code.slice(0, -1);
  }
  return { lead: raw.slice(0, start), code, trail };
}

const ENTITY_RE = /&(?:[a-zA-Z][a-zA-Z0-9]*|#\d+|#x[0-9a-fA-F]+);/g;

/** 先把 HTML 实体（&lt; &gt; &amp; 等）藏成非 ASCII 占位符，避免被当成代码字符/被二次转义 */
function protectEntities(text: string): { text: string; restore: (s: string) => string } {
  const saved: string[] = [];
  const masked = text.replace(ENTITY_RE, (m) => {
    const i = saved.length;
    saved.push(m);
    return String.fromCharCode(0xe000 + (i % 6000));
  });
  return {
    text: masked,
    restore: (s: string) => s.replace(/[\ue000-\uf8ff]/g, (ch) => saved[ch.charCodeAt(0) - 0xe000] ?? ch),
  };
}

function replacePlainSegment(text: string): string {
  let out = '';
  let last = 0;
  ASCII_ISLAND.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = ASCII_ISLAND.exec(text))) {
    const raw = m[0];
    const { lead, code, trail } = trimIsland(raw);
    if (!code || !isCodeCandidate(code)) continue;
    const block = isBlockCode(code);
    if (!block) continue;
    const start = m.index + lead.length;
    const end = m.index + lead.length + code.length;
    out += text.slice(last, start);
    out = out.replace(/[ \t]+$/, '');
    out += `\n${formatCode(code)}\n`;
    last = end;
    // 代码块后紧跟的中文句读不单独占一行
    if (text[last] === '。' || text[last] === '，' || text[last] === '；') last++;
    // 跳过原岛尾部空格
    while (last < m.index + raw.length && /[ \t]/.test(text[last])) last++;
    void trail;
  }
  out += text.slice(last);
  return out;
}

/** 纯文本字段（题干、选项、解析、自习例题问答）排版 */
export function formatPlain(text: string): string {
  if (!text) return text;
  // 中文逗号分隔的连续赋值语句（如 q=p->next，p->next=q->next）视作同一段代码
  const normalized = text.replace(/([A-Za-z0-9_>\]\)])，(?=[A-Za-z_]\w*(?:->\w+)*\s*=)/g, '$1; ');
  const { text: masked, restore } = protectEntities(normalized);
  const formatted = replacePlainSegment(masked)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
  return restore(formatted);
}

function replaceHtmlSegment(text: string): string {
  const { text: masked, restore } = protectEntities(text);
  text = masked;
  let out = '';
  let last = 0;
  ASCII_ISLAND.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = ASCII_ISLAND.exec(text))) {
    const raw = m[0];
    const { lead, code, trail } = trimIsland(raw);
    if (!code || !isCodeCandidate(code)) continue;
    const block = isBlockCode(code);
    const start = m.index + lead.length;
    const end = m.index + lead.length + code.length;
    out += text.slice(last, start);
    if (block) {
      out = out.replace(/[ \t]+$/, '');
      out += `<code class="code-multi">${escapeHtml(formatCode(code))}</code>`;
      last = end;
      if (text[last] === '。' || text[last] === '，' || text[last] === '；') last++;
    } else {
      out += `<code>${escapeHtml(code)}</code>`;
      last = end;
      void trail;
    }
    while (last < m.index + raw.length && /[ \t]/.test(text[last])) {
      if (!block) out += text[last];
      last++;
    }
  }
  out += text.slice(last);
  return restore(out);
}

const SKIP_TAGS = new Set(['svg', 'pre', 'code', 'script', 'style', 'textarea']);

/** HTML 字段（自习精讲、知识卡）排版：正文中的多语句代码转成代码块，单表达式转成行内代码 */
export function formatHtml(html: string): string {
  if (!html) return html;
  const tokens = html.split(/(<[^>]+>)/g);
  let skipTag: string | null = null;
  let skipDepth = 0;
  const out: string[] = [];
  for (const token of tokens) {
    if (!token) continue;
    if (token.startsWith('<')) {
      const m = /^<\s*(\/?)\s*([a-zA-Z0-9-]+)/.exec(token);
      if (m) {
        const closing = m[1] === '/';
        const name = m[2].toLowerCase();
        if (skipTag) {
          if (name === skipTag) {
            skipDepth += closing ? -1 : (token.endsWith('/>') ? 0 : 1);
            if (skipDepth <= 0) { skipTag = null; skipDepth = 0; }
          }
        } else if (!closing && SKIP_TAGS.has(name) && !token.endsWith('/>')) {
          skipTag = name;
          skipDepth = 1;
        }
      }
      out.push(token);
    } else {
      out.push(skipTag ? token : replaceHtmlSegment(token));
    }
  }
  return out.join('');
}

function formatQuestion(q: Question): Question {
  return {
    ...q,
    q: formatPlain(q.q),
    options: q.options.map(formatPlain),
    explain: formatPlain(q.explain),
  };
}

/** 数据结构模块：知识卡正文 + 全部题目统一排版 */
export function formatDsModule(mod: Module): Module {
  const levels = {} as Record<keyof typeof mod.levels, Question[]>;
  for (const tier of Object.keys(mod.levels) as (keyof typeof mod.levels)[]) {
    levels[tier] = mod.levels[tier].map(formatQuestion);
  }
  return {
    ...mod,
    content: formatHtml(mod.content),
    mini: formatQuestion(mod.mini),
    levels,
  };
}

/** 数据结构自习精讲：所有正文/例题/自测字段统一排版 */
export function formatDsStudyEntry(entry: SelfStudyEntry): SelfStudyEntry {
  return {
    ...entry,
    overview: formatHtml(entry.overview),
    studySteps: entry.studySteps.map(formatPlain),
    sections: entry.sections.map((s) => ({
      ...s,
      detail: formatHtml(s.detail),
      example: s.example
        ? {
            q: formatPlain(s.example.q),
            steps: s.example.steps.map(formatHtml),
            answer: formatPlain(s.example.answer),
          }
        : undefined,
    })),
    keyPoints: entry.keyPoints.map(formatHtml),
    formulaBox: entry.formulaBox.map(formatHtml),
    pitfalls: entry.pitfalls.map((p) => ({ mistake: formatHtml(p.mistake), correct: formatHtml(p.correct) })),
    selfCheck: entry.selfCheck.map((c) => ({ q: formatPlain(c.q), a: formatHtml(c.a) })),
  };
}
