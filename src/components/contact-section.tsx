"use client";

import { FormEvent, useState } from "react";

import { Reveal } from "@/components/reveal";
import { portfolio } from "@/content/portfolio";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Enquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`,
    );
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  return (
    <section
      id="contact"
      data-nav-theme="dark"
      className="section-navy scroll-mt-[calc(3.5rem+env(safe-area-inset-top))] border-t border-[var(--hairline)]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <Reveal>
          <p className="font-mono-draw text-[10px] text-[var(--signal)]">
            Contact
          </p>
          <h2 className="font-display mt-4 text-4xl font-semibold leading-[0.95] text-[var(--ice)] sm:text-5xl md:text-6xl">
            {portfolio.contact.headline}
          </h2>
          <p className="mt-5 text-base text-[var(--fog)] sm:text-lg">
            {portfolio.contact.supporting}
          </p>
          <div className="mt-10 space-y-3">
            <a
              href={`mailto:${portfolio.email}`}
              className="btn-solid inline-flex px-7 py-3.5 text-sm font-semibold"
            >
              {portfolio.contact.cta}
            </a>
            <p className="break-all text-sm text-[var(--fog)]">
              {portfolio.email}
            </p>
            <a
              href={portfolio.phoneHref}
              className="block py-1 text-sm text-[var(--ice)] hover:text-[var(--signal)]"
            >
              {portfolio.phone}
            </a>
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block py-1 text-sm text-[var(--ice)] hover:text-[var(--signal)]"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <form onSubmit={onSubmit} className="space-y-8">
            <div>
              <label
                htmlFor="name"
                className="font-mono-draw text-[10px] text-[var(--fog)]"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="mt-3 w-full border-0 border-b border-[var(--hairline)] bg-transparent px-0 py-3.5 text-base text-[var(--ice)] outline-none transition focus:border-[var(--signal)]"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="font-mono-draw text-[10px] text-[var(--fog)]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-3 w-full border-0 border-b border-[var(--hairline)] bg-transparent px-0 py-3.5 text-base text-[var(--ice)] outline-none transition focus:border-[var(--signal)]"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="font-mono-draw text-[10px] text-[var(--fog)]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-3 w-full resize-y border-0 border-b border-[var(--hairline)] bg-transparent px-0 py-3.5 text-base text-[var(--ice)] outline-none transition focus:border-[var(--signal)]"
              />
            </div>
            <button
              type="submit"
              className="btn-solid px-7 py-3.5 text-sm font-semibold"
            >
              Send
            </button>
            {status === "ready" ? (
              <p className="text-sm text-[var(--fog)]">Opening mail…</p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
