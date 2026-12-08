/** Endless horizontal ticker. The list is rendered twice so the loop is seamless. */
export function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {items.map((item) => (
              <li key={item}>
                <span className="marquee-dot" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
