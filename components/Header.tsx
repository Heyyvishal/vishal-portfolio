"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { ArrowUpRight } from "@/components/icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const sections = ["work", "about", "skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="container-wide">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <a
            href="#top"
            className="group flex items-baseline gap-1.5"
            aria-label={`${site.name} — back to top`}
            onClick={() => setOpen(false)}
          >
            <span className="display text-[1.55rem] leading-none tracking-[0.01em]">
              {site.wordmark}
            </span>
            <span className="mb-[2px] block h-2 w-2 rounded-full bg-red" />
            <span className="eyebrow-mono ml-2 hidden text-[0.52rem] text-grey sm:inline">
              Web developer
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link eyebrow text-[0.62rem]"
                data-active={active === link.href.slice(1)}
              >
                <span className="nav-link__index">{link.index}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="btn btn--ghost min-h-[42px] px-5 py-2 text-[0.64rem]"
            >
              Let&apos;s talk
              <ArrowUpRight />
            </a>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="eyebrow text-[0.58rem] text-paper/70">
              {open ? "Close" : "Menu"}
            </span>
            <span className="relative block h-8 w-8">
              <span
                className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-paper transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[3px]"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-paper transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[3px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-[76px] z-[60] flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-8 pt-8 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline justify-between border-b border-paper/10 py-5"
                style={{ animationDelay: `${80 + index * 60}ms` }}
              >
                <span className="display text-[2.8rem] leading-none tracking-[0.01em]">
                  {link.label}
                </span>
                <span className="eyebrow-mono text-red">{link.index}</span>
              </a>
            ))}
          </nav>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-3">
              <span className="pulse-dot" />
              <span className="eyebrow-mono text-[0.6rem] text-paper/60">
                {site.availability}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${site.email}`}
                className="link-underline w-fit text-sm text-paper"
              >
                {site.email}
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="link-underline w-fit text-sm text-paper"
              >
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-underline w-fit text-sm text-paper"
              >
                LinkedIn
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn--red w-full"
            >
              Start a project
              <ArrowUpRight />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
