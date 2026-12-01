/**
 * Teks dengan markup ringan → elemen React (tanpa dangerouslySetInnerHTML).
 *   **penting**  → <strong>
 *   *samaran*    → <em>
 *   `perintah`   → <code>
 */
const TOKEN = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`/g;

export default function Rich({ text }) {
  const src = String(text ?? "");
  const out = [];
  let last = 0;
  let key = 0;
  let m;

  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={key++}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<em key={key++}>{m[2]}</em>);
    else out.push(<code key={key++}>{m[3]}</code>);
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push(src.slice(last));

  return <>{out}</>;
}
