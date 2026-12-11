import { capabilities } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Star } from "@/components/icons";

export function Capabilities() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[38rem] w-[38rem] rounded-full bg-red/10 blur-[100px]"
      />

      <div className="container-wide relative py-20 sm:py-28">
        <Reveal className="reveal flex flex-wrap items-center justify-between gap-4 border-b border-paper/10 pb-5">
          <div className="flex items-center gap-3">
            <Star className="h-2.5 w-2.5 text-red" />
            <span className="eyebrow text-[0.64rem] text-paper/70">
              Capabilities
            </span>
          </div>
          <span className="eyebrow-mono text-[0.56rem] text-paper/40">
            What I bring to a brief
          </span>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="reveal">
                <h2 className="display text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.84]">
                  Built
                  <br />
                  to solve
                  <span className="text-red">.</span>
                </h2>
              </Reveal>

              <Reveal className="reveal mt-8 max-w-[36ch]" delay={0.08}>
                <p className="text-[0.96rem] leading-[1.75] text-paper/60">
                  From a single landing page to a data-backed application, I
                  take a brief from first sketch to a working, responsive
                  build.
                </p>
              </Reveal>

              <Reveal className="reveal mt-9" delay={0.14}>
                <a href="#contact" className="btn btn--red">
                  Start a project
                  <ArrowUpRight className="btn__arrow" />
                </a>
              </Reveal>

              <Reveal className="reveal mt-10 hidden items-center gap-3 border-t border-paper/10 pt-6 lg:flex" delay={0.2}>
                <Star className="h-3 w-3 shrink-0 text-red" />
                <span className="eyebrow-mono text-[0.5rem] text-paper/35">
                  Design and development, end-to-end
                </span>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            {capabilities.map((capability, index) => (
              <Reveal
                key={capability.number}
                className="reveal"
                delay={0.04 + index * 0.04}
              >
                <div className="capability group">
                  <div className="pt-1">
                    <span className="eyebrow-mono text-[0.55rem] text-red">
                      {capability.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="capability__title">
                      {capability.title}
                    </h3>
                    <p className="capability__desc mt-3">
                      {capability.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
