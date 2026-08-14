import { HeroDrawing } from "@/components/hero-drawing";
import { portfolio } from "@/content/portfolio";

export function Hero() {
  return (
    <section
      data-nav-theme="dark"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--navy)]"
    >
      <div className="hero-mesh pointer-events-none absolute inset-0" />
      <div className="grain" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] lg:block">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[var(--navy)]/20 to-[var(--navy)]" />
        <HeroDrawing />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-8 pt-28 sm:px-6 sm:pb-10 lg:justify-center lg:pb-24 lg:pt-32">
        <p className="animate-fade-up font-mono-draw inline-flex items-center gap-2 text-[10px] text-[var(--fog-strong)] sm:text-[11px]">
          <span className="live-pip" aria-hidden />
          <span>{portfolio.company}</span>
          <span className="text-[var(--hairline-strong)]">/</span>
          <span>{portfolio.location}</span>
        </p>

        <p className="animate-fade-up animation-delay-100 mt-6 font-mono-draw text-[11px] text-[var(--signal)]">
          {portfolio.name}
        </p>
        <h1 className="animate-fade-up animation-delay-200 font-display mt-1 max-w-[10ch] text-[clamp(3.4rem,11vw,7.5rem)] font-extrabold leading-[0.86] text-[var(--ice)]">
          {portfolio.lastName}
        </h1>

        <p className="animate-fade-up animation-delay-300 mt-8 max-w-lg text-lg font-medium leading-snug tracking-tight text-[var(--ice)] sm:text-2xl">
          {portfolio.role}
        </p>
        <p className="animate-fade-up animation-delay-400 mt-3 max-w-sm text-base leading-relaxed text-[var(--fog-strong)] sm:text-lg">
          {portfolio.tagline}
        </p>

        <div className="animate-fade-up animation-delay-500 mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {portfolio.heroCtas.map((cta) => (
            <a
              key={cta.href}
              href={cta.href}
              className={
                cta.primary
                  ? "btn-solid px-7 py-3.5 text-center text-[13px] font-semibold tracking-wide"
                  : "btn-line px-7 py-3.5 text-center text-[13px] font-semibold tracking-wide"
              }
            >
              {cta.label}
            </a>
          ))}
        </div>

        <div className="mt-12 border border-[var(--hairline)] p-3 text-[var(--signal)] lg:hidden">
          <HeroDrawing />
        </div>
      </div>

      <div className="relative z-10 border-t border-[var(--hairline)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 font-mono-draw text-[9px] text-[var(--fog)] sm:px-6 sm:text-[10px]">
          <span>PZ-04</span>
          <span className="hidden sm:inline">Metro · Airport · Data</span>
          <span className="text-[var(--signal)]">Online</span>
        </div>
      </div>
    </section>
  );
}
