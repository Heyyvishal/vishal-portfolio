import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Compass, Star } from "@/components/icons";

const facts = [
  { label: "Based in", value: "Chennai, India" },
  { label: "Education", value: "B.Tech CSE — Big Data Analytics" },
  { label: "University", value: "SRM IST, Ramapuram" },
  { label: "CGPA", value: "8.16 / 10" },
];

const focus = [
  "Web development",
  "Full-stack",
  "UI & interaction",
  "Responsive design",
];

export function About() {
  return (
    <section id="about" className="about">
      <div className="torn-top" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,120 L0,64 L42,48 L86,66 L132,34 L184,58 L240,26 L292,52 L346,30 L404,60 L466,36 L524,62 L584,32 L644,54 L708,22 L776,50 L834,30 L896,58 L958,34 L1018,60 L1080,28 L1140,52 L1200,32 L1262,58 L1322,36 L1382,60 L1440,42 L1440,120 Z"
            fill="#f3efe6"
          />
          <path
            d="M0,64 L42,48 L86,66 L132,34 L184,58 L240,26 L292,52 L346,30 L404,60 L466,36 L524,62 L584,32 L644,54 L708,22 L776,50 L834,30 L896,58 L958,34 L1018,60 L1080,28 L1140,52 L1200,32 L1262,58 L1322,36 L1382,60 L1440,42"
            fill="none"
            stroke="#e5231b"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="container-wide pb-20 pt-12 sm:pb-28 sm:pt-16">
        <Reveal className="reveal flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="eyebrow-mono text-[0.6rem] text-red">02</span>
            <span className="eyebrow text-[0.64rem] text-ink/70">
              About
            </span>
          </div>
          <span className="eyebrow-mono text-[0.56rem] text-ink/45">
            The person behind the pixels
          </span>
        </Reveal>

        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal className="reveal">
              <h2 className="display text-[clamp(3.1rem,8.4vw,7.6rem)] leading-[0.84]">
                I build for
                <br />
                the web —
                <br />
                <span className="serif text-red">with intention.</span>
              </h2>
            </Reveal>

            <Reveal className="reveal mt-10 grid max-w-[58ch] gap-5 text-[0.98rem] leading-[1.75] text-ink/75 sm:mt-12 sm:text-[1.05rem]" delay={0.08}>
              <p>
                I&apos;m Vishal, a Chennai-based web developer and designer. I
                care about the details that make a site feel alive: type that
                commands a room, layouts with a point of view, and interactions
                that reward attention without getting in the way.
              </p>
              <p>
                I work across the stack — designing and building marketing
                sites, dashboards and full-stack applications. When I&apos;m
                not shipping, I&apos;m studying how the best products earn a
                second look.
              </p>
            </Reveal>

            <Reveal className="reveal mt-9 flex flex-wrap items-center gap-3" delay={0.12}>
              <a href="#contact" className="btn btn--dark">
                Work with me
                <ArrowUpRight className="btn__arrow" />
              </a>
              <a
                href="#work"
                className="link-underline eyebrow text-[0.62rem] text-ink/70"
              >
                See selected work
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </Reveal>

            <Reveal className="reveal mt-12 border-t border-ink/15 pt-8" delay={0.16}>
              <p className="eyebrow-mono mb-4 text-[0.55rem] text-ink/45">
                Focus
              </p>
              <div className="about__stack">
                {focus.map((item) => (
                  <span key={item} className="about__chip">
                    <span className="h-1 w-1 rounded-full bg-red" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <Reveal className="reveal relative mx-auto w-full max-w-[430px]" delay={0.1}>
              <div className="absolute -left-5 top-16 h-[80%] w-[90%] rounded-full bg-red/90 sm:-left-8" />
              <div className="about__arch relative overflow-hidden border-[3px] border-ink">
                <div className="relative aspect-[4/5.1]">
                  <Image
                    src="/images/profile-2026.jpg"
                    alt="Vishal S in Chennai"
                    fill
                    sizes="(max-width: 1024px) 90vw, 35vw"
                    className="object-cover object-[50%_25%] grayscale-[0.2]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <p className="eyebrow-mono text-[0.5rem] text-paper/65">
                        Vishal S
                      </p>
                      <p className="serif mt-1 text-[1.1rem] italic text-paper">
                        Web developer, Chennai
                      </p>
                    </div>
                    <Compass className="spin-slow h-9 w-9 text-paper/80" />
                  </div>
                </div>
              </div>
              <div className="absolute -right-3 -top-4 flex h-24 w-24 rotate-[8deg] flex-col items-center justify-center gap-1 bg-ink text-paper sm:-right-6 sm:h-28 sm:w-28">
                <Star className="h-3 w-3 text-red" />
                <span className="display text-[1.5rem] leading-none">
                  8.16
                </span>
                <span className="eyebrow-mono text-[0.4rem] text-paper/50">
                  CGPA / 10
                </span>
              </div>
            </Reveal>

            <Reveal className="reveal relative z-10 mt-10 grid grid-cols-2 gap-px overflow-hidden border border-ink/15 bg-ink/15" delay={0.18}>
              {facts.map((fact) => (
                <div key={fact.label} className="bg-paper p-4 sm:p-5">
                  <p className="eyebrow-mono text-[0.5rem] text-ink/45">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-[0.78rem] font-medium leading-snug text-ink/85">
                    {fact.value}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
