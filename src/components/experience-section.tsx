import { Reveal } from "@/components/reveal";
import { portfolio } from "@/content/portfolio";

export function ExperienceSection() {
  if (portfolio.experience.length === 0) return null;

  return (
    <section
      id="experience"
      data-nav-theme="ice"
      className="section-ice scroll-mt-[calc(3.5rem+env(safe-area-inset-top))]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono-draw text-[10px] text-[var(--muted-on-ice)]">
            Appointment
          </p>
          <h2 className="font-display mt-4 max-w-xl text-4xl font-semibold leading-[0.95] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
            The record,
            <span className="text-[var(--muted-on-ice)]"> held.</span>
          </h2>
        </Reveal>

        <ol className="mt-14 space-y-6">
          {portfolio.experience.map((item, index) => (
            <li key={item.id}>
              <Reveal
                delay={index < 4 ? ((index + 1) as 1 | 2 | 3 | 4) : undefined}
              >
                <article className="border border-[var(--line-on-ice)]">
                  <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--line-on-ice)] px-5 py-4 sm:px-6">
                    <p className="font-mono-draw text-[10px] text-[var(--muted-on-ice)]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="font-mono-draw text-[10px] text-[var(--ink)]">
                      {item.dates}
                    </p>
                  </header>
                  <div className="px-5 py-8 sm:px-6">
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[var(--muted-on-ice)]">
                      {item.company}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted-on-ice)]">
                      {item.summary}
                    </p>
                    {item.highlights.length > 0 ? (
                      <ul className="mt-6 space-y-3">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="grid grid-cols-[0.6rem_1fr] gap-3 text-sm leading-relaxed text-[var(--ink)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 bg-[var(--signal)]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
