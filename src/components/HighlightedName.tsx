interface Props {
  name: string;
  query: string;
}

/**
 * Bolds/colors the characters in `name` that also appear, in order, in
 * `query` — a lightweight stand-in for true diff-based highlighting that's
 * enough to visually show "why this matched" for fuzzy/phonetic hits.
 */
export default function HighlightedName({ name, query }: Props) {
  if (!query.trim()) return <>{name}</>;

  const q = query.toLowerCase();
  let qi = 0;
  const parts: { char: string; hit: boolean }[] = [];

  for (const char of name) {
    const lower = char.toLowerCase();
    if (qi < q.length && lower === q[qi]) {
      parts.push({ char, hit: true });
      qi += 1;
    } else {
      parts.push({ char, hit: false });
    }
  }

  return (
    <>
      {parts.map((p, i) =>
        p.hit ? (
          <mark key={i} className="hit">
            {p.char}
          </mark>
        ) : (
          <span key={i}>{p.char}</span>
        )
      )}
    </>
  );
}
