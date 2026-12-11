import { site, skillGroups } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Star } from "@/components/icons";

export function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container-wide py-20 sm:py-28">
        <Reveal className="reveal flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="eyebrow-mono text-[0.6rem] text-red">03</span>
            <span className="eyebrow text-[0.64rem] text-ink/70">Skills</span>
          </div>
          <span className="eyebrow-mono text-[0.56rem] text-ink/45">
            The toolkit
          </span>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="reveal">
                <h2 className="display text-[clamp(3.2rem,7.6vw,6.8rem)] leading-[0.84]">
                  The
                  <br />
                  <span className="serif text-red">toolkit.</span>
                </h2>
              </Reveal>

              <Reveal className="reveal mt-8 max-w-[40ch]" delay={0.08}>
                <p className="text-[0.98rem] leading-[1.75] text-ink/70">
                  The tools I reach for most. No percentage bars — just a
                  working stack I use to design, build and ship real projects.
                </p>
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline eyebrow mt-6 inline-flex text-[0.6rem] text-ink/70"
                >
                  Download résumé
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </Reveal>

              <Reveal className="reveal mt-10 hidden border-t border-ink/15 pt-6 lg:block" delay={0.16}>
                <div className="flex items-start gap-3">
                  <Star className="mt-0.5 h-3 w-3 shrink-0 text-red" />
                  <p className="text-[0.82rem] leading-relaxed text-ink/55">
                    My approach: learn the constraint, sketch the system, build
                    the real thing, then refine it in the browser.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            {skillGroups.map((group, groupIndex) => (
              <Reveal
                key={group.title}
                className="reveal"
                delay={0.06 + groupIndex * 0.06}
              >
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <h3 className="eyebrow text-[0.6rem] text-ink/45">
                    {group.title}
                  </h3>
                  <span className="eyebrow-mono text-[0.5rem] text-ink/30">
                    {group.index}
                  </span>
                </div>

                <div className="mb-10 sm:mb-12">
                  {group.items.map((item, itemIndex) => (
                    <div
                      key={item}
                      className="skill-row"
                    >
                      <span className="skill-row__name">{item}</span>
                      <span className="skill-row__meta">
                        <span className="skill-row__index">
                          {String(itemIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="hidden sm:inline">/</span>
                        <span className="hidden sm:inline">{group.title}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}

            <Reveal className="reveal mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6" delay={0.2}>
              <span className="eyebrow-mono text-[0.52rem] text-ink/40">
                Always learning — currently sharpening the full-stack side.
              </span>
              <a
                href="#work"
                className="link-underline eyebrow text-[0.58rem] text-ink/70"
              >
                See it in the work
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
