import { portfolio } from "@/content/portfolio";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-nav-theme="dark"
      className="border-t border-[var(--hairline)] bg-[var(--navy)]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-10">
        <div>
          <p className="font-mono-draw text-[10px] text-[var(--ice)]">
            {portfolio.fullName}
          </p>
          <p className="mt-2 text-xs text-[var(--fog)]">{portfolio.tagline}</p>
        </div>
        <p className="font-mono-draw text-[9px] text-[var(--fog)]">
          © {year} · All rights reserved
        </p>
      </div>
    </footer>
  );
}
