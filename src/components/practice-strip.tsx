import { Reveal } from "@/components/reveal";
import { portfolio } from "@/content/portfolio";

export function PracticeStrip() {
  return (
    <section
      data-nav-theme="dark"
      className="section-navy border-t border-[var(--hairline)]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-0 px-5 sm:px-6 md:grid-cols-4">
        <h2 className="sr-only">How the data is handled</h2>
        {portfolio.chain.map((item, index) => (
          <Reveal
            key={item.code}
            delay={index < 4 ? ((index + 1) as 1 | 2 | 3 | 4) : undefined}
          >
            <article
              className={`py-8 md:py-10 ${
                index < portfolio.chain.length - 1
                  ? "border-b border-[var(--hairline)] md:border-b-0 md:border-r"
                  : ""
              } ${index === 0 ? "" : "md:pl-8"}`}
            >
              <p className="font-mono-draw text-[10px] text-[var(--signal)]">
                {item.code}
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[var(--ice)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--fog)]">{item.note}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
