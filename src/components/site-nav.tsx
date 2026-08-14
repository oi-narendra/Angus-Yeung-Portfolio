"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { portfolio } from "@/content/portfolio";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [onIce, setOnIce] = useState(false);
  const [open, setOpen] = useState(false);

  const links = portfolio.nav.filter((item) => {
    if (item.href === "#experience" && portfolio.experience.length === 0) {
      return false;
    }
    if (item.href === "#work" && portfolio.projects.length === 0) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-theme]"),
    );
    if (sections.length === 0) return;

    const ratios = new Map<HTMLElement, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target as HTMLElement, entry.intersectionRatio);
        }
        let best: HTMLElement | null = null;
        let bestRatio = 0;
        for (const section of sections) {
          const ratio = ratios.get(section) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = section;
          }
        }
        if (best) {
          setOnIce(best.getAttribute("data-nav-theme") === "ice");
        }
      },
      {
        rootMargin: "-56px 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;
  const light = solid && onIce;
  const headerTone = !solid
    ? "bg-transparent"
    : open
      ? light
        ? "border-b border-[var(--line-on-ice)] bg-[var(--ice)]"
        : "border-b border-[var(--hairline)] bg-[var(--navy)]"
      : light
        ? "nav-blur-ice border-b border-[var(--line-on-ice)]"
        : "nav-blur-dark border-b border-[var(--hairline)]";

  const ink = light ? "text-[var(--ink)]" : "text-[var(--ice)]";
  const muted = light
    ? "text-[var(--muted-on-ice)] hover:text-[var(--ink)]"
    : "text-[var(--fog)] hover:text-[var(--ice)]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300 ${headerTone}`}
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:h-[52px] sm:px-6">
        <Link
          href="/"
          className={`font-mono-draw text-[11px] ${ink}`}
          onClick={() => setOpen(false)}
        >
          AY
          <span className="hidden sm:inline"> · Yeung</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links
            .filter((item) => item.href !== "#contact")
            .map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[12px] font-medium tracking-wide ${muted}`}
              >
                {item.label}
              </a>
            ))}
          <a
            href="#contact"
            className={
              light
                ? "btn-ink px-4 py-1.5 text-[11px] font-semibold tracking-wide uppercase"
                : "btn-solid px-4 py-1.5 text-[11px] font-semibold tracking-wide uppercase"
            }
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className={`inline-flex h-11 min-w-11 items-center justify-center font-mono-draw text-[10px] md:hidden ${ink}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className={`flex min-h-[calc(100svh-3.5rem-env(safe-area-inset-top))] flex-col border-t px-5 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden ${
            light
              ? "border-[var(--line-on-ice)] bg-[var(--ice)]"
              : "border-[var(--hairline)] bg-[var(--navy)]"
          }`}
          aria-label="Mobile"
        >
          <ul className="flex flex-1 flex-col">
            {links
              .filter((item) => item.href !== "#contact")
              .map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`block py-4 font-display text-4xl ${ink}`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
          <a
            href="#contact"
            className={`${
              light ? "btn-ink" : "btn-solid"
            } inline-flex w-full items-center justify-center px-5 py-3.5 text-sm font-semibold`}
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </nav>
      ) : null}
    </header>
  );
}
