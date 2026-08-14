import { AirportDrawing, MetroDrawing } from "@/components/programme-drawings";
import { Reveal } from "@/components/reveal";
import { portfolio } from "@/content/portfolio";

export function WorkSection() {
  if (portfolio.projects.length === 0) return null;

  return (
    <section
      id="work"
      data-nav-theme="dark"
      className="section-navy scroll-mt-[calc(3.5rem+env(safe-area-inset-top))] border-t border-[var(--hairline)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono-draw text-[10px] text-[var(--signal)]">
            Selected programmes
          </p>
          <h2 className="font-display mt-4 max-w-xl text-4xl font-semibold leading-[0.95] text-[var(--ice)] sm:text-5xl lg:text-6xl">
            Where the traces
            <span className="text-[var(--fog)]"> ran.</span>
          </h2>
        </Reveal>

        <ul className="mt-14">
          {portfolio.projects.map((project, index) => (
            <li
              key={project.id}
              className="work-row border-t border-[var(--hairline)] last:border-b"
            >
              <Reveal
                delay={index < 4 ? ((index + 1) as 1 | 2 | 3 | 4) : undefined}
              >
                <article className="grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-14">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-mono-draw text-[10px] text-[var(--signal)]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="font-mono-draw text-[10px] text-[var(--fog)]">
                        {project.context}
                      </p>
                    </div>
                    <h3 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--ice)] sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--fog)]">
                      {project.line}
                    </p>
                    {project.outcome ? (
                      <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-[var(--ice)]">
                        {project.outcome}
                      </p>
                    ) : null}
                    {project.tags.length > 0 ? (
                      <p className="mt-6 font-mono-draw text-[10px] text-[var(--fog)]">
                        {project.tags.join("  ·  ")}
                      </p>
                    ) : null}
                  </div>
                  <div className="aspect-[420/220] border border-[var(--hairline)] p-4 text-[var(--signal)] sm:p-6">
                    {project.drawing === "metro" ? (
                      <MetroDrawing />
                    ) : (
                      <AirportDrawing />
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
