/** 阅读理解 / 完形填空材料区：按空行分段展示 */
export function PassageBlock({ label, text }: { label?: string; text: string }) {
  return (
    <div className="q-passage">
      {label && <div className="q-passage-label">{label}</div>}
      {text.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}
    </div>
  );
}
