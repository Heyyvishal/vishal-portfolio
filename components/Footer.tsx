import { navLinks, site } from "@/lib/site";
import { ArrowUpRight } from "@/components/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-paper/10 bg-ink">
      <div className="container-wide pb-8 pt-12 sm:pt-16">
        <div className="flex flex-col gap-8 border-b border-paper/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow-mono mb-3 text-[0.52rem] text-paper/35">
              Chennai, India — {site.year}
            </p>
            <p className="display text-[clamp(2.6rem,6vw,5rem)] leading-[0.85]">
              Vishal
              <span className="text-red">.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-x-12 gap-y-6">
            <nav aria-label="Footer" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="footer-link eyebrow text-[0.58rem]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-2">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="footer-link eyebrow inline-flex items-center gap-2 text-[0.58rem]"
              >
                GitHub
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-link eyebrow inline-flex items-center gap-2 text-[0.58rem]"
              >
                LinkedIn
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-link eyebrow inline-flex items-center gap-2 text-[0.58rem]"
              >
                Résumé
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            </div>

            <a
              href={`mailto:${site.email}`}
              className="footer-link eyebrow inline-flex items-center gap-2 text-[0.58rem]"
            >
              {site.email}
              <ArrowUpRight className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-6 pt-6 sm:flex-row sm:items-center">
          <p className="eyebrow-mono text-[0.5rem] uppercase tracking-[0.12em] text-paper/30">
            © {site.year} Vishal S. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <p className="eyebrow-mono text-[0.5rem] text-paper/30">
              Designed &amp; built by Vishal S
            </p>
            <a
              href="#top"
              className="footer-link eyebrow-mono inline-flex items-center gap-2 text-[0.5rem]"
            >
              Back to top
              <ArrowUpRight className="h-2.5 w-2.5 -rotate-45" />
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-2"
      >
        <p className="display -mb-[2vw] whitespace-nowrap text-center text-[22vw] leading-[0.72] text-paper/[0.055]">
          VISHAL S
        </p>
      </div>
    </footer>
  );
}
