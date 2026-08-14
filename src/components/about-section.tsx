import { Reveal } from "@/components/reveal";
import { portfolio } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      data-nav-theme="ice"
      className="section-ice scroll-mt-[calc(3.5rem+env(safe-area-inset-top))]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-32">
        <Reveal>
          <p className="font-mono-draw text-[10px] text-[var(--muted-on-ice)]">
            Practice
          </p>
          <h2 className="font-display mt-4 text-4xl font-semibold leading-[0.95] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
            {portfolio.about.headline}
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--muted-on-ice)] sm:text-lg">
            {portfolio.about.body}
          </p>
        </Reveal>

        <Reveal delay={2}>
          <dl className="border border-[var(--line-on-ice)]">
            {portfolio.about.meta.map((line, index) => {
              const [label, value] = line.includes("·")
                ? [
                    line.split("·")[0].trim(),
                    line.split("·").slice(1).join("·").trim(),
                  ]
                : ["Note", line];
              return (
                <div
                  key={line}
                  className={`grid grid-cols-[7.5rem_1fr] gap-4 px-5 py-4 sm:px-6 ${
                    index < portfolio.about.meta.length - 1
                      ? "border-b border-[var(--line-on-ice)]"
                      : ""
                  }`}
                >
                  <dt className="font-mono-draw text-[10px] text-[var(--muted-on-ice)]">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--ink)]">
                    {value}
                  </dd>
                </div>
              );
            })}
          </dl>

          {portfolio.skills.length > 0 ? (
            <ul
              className="mt-6 columns-1 gap-x-8 text-sm text-[var(--ink)] sm:columns-2"
              aria-label="Tools"
            >
              {portfolio.skills.map((skill) => (
                <li
                  key={skill}
                  className="border-b border-[var(--line-on-ice)] py-2.5"
                >
                  {skill}
                </li>
              ))}
            </ul>
          ) : null}

          {portfolio.certifications.length > 0 ? (
            <ul
              className="mt-8 space-y-2 font-mono-draw text-[10px] text-[var(--muted-on-ice)]"
              aria-label="Certifications"
            >
              {portfolio.certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}

          {portfolio.languages.length > 0 ? (
            <p className="mt-6 font-mono-draw text-[10px] text-[var(--muted-on-ice)]">
              {portfolio.languages.join("  ·  ")}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
