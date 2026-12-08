/** Endless horizontal ticker. The list is rendered twice so the loop is seamless. */
export function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div
      className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-7 whitespace-nowrap pr-7 font-mono text-[clamp(34px,5vw,64px)] font-bold tracking-[-0.04em] text-white"
              >
                <span className="size-3.5 rotate-45 rounded bg-amber" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
