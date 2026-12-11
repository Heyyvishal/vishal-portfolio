"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight, Star } from "@/components/icons";

export function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;

      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(0, ${y * 0.055}px, 0)`;
      }
      if (circleRef.current) {
        circleRef.current.style.transform = `translate3d(0, ${y * 0.11}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div className="container-wide relative flex flex-1 flex-col justify-center">
        <div
          className="enter flex flex-wrap items-center justify-between gap-4 border-b border-paper/10 pb-5"
          style={{ "--delay": "1.9s" } as React.CSSProperties}
        >
          <div className="flex items-center gap-3">
            <span className="pulse-dot" />
            <span className="eyebrow-mono text-[0.58rem] text-paper/60">
              {site.availability}
            </span>
          </div>
          <div className="hidden items-center gap-6 sm:flex">
            <span className="eyebrow-mono text-[0.58rem] text-paper/40">
              Portfolio / {site.year}
            </span>
            <span className="eyebrow-mono text-[0.58rem] text-paper/40">
              {site.location}
            </span>
          </div>
        </div>

        <div className="relative mt-8 sm:mt-10 lg:mt-12">
          <div
            ref={circleRef}
            className="hero__circle parallax right-[-10vw] top-[-14vh] hidden h-[42vw] w-[42vw] lg:block"
          />

          <div className="relative z-10">
            <p
              className="enter eyebrow mb-5 flex items-center gap-3 text-red"
              style={{ "--delay": "2s" } as React.CSSProperties}
            >
              <Star className="h-3 w-3" />
              Vishal S — Web developer &amp; designer
            </p>

            <h1 className="hero__title display max-w-[11ch] sm:max-w-none">
              <span className="hero__line">
                <span
                  className="enter block"
                  style={{ "--delay": "2.02s" } as React.CSSProperties}
                >
                  Developer
                </span>
              </span>
              <span className="hero__line">
                <span
                  className="enter flex flex-wrap items-baseline gap-x-5"
                  style={{ "--delay": "2.12s" } as React.CSSProperties}
                >
                  <span className="outline-text text-paper">Portfolio</span>
                  <span className="serif hidden text-[0.22em] normal-case italic tracking-normal text-paper/55 xl:inline">
                    est. Chennai, {site.year}
                  </span>
                </span>
              </span>
            </h1>
          </div>

          <div className="relative mt-10 lg:mt-0">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 xl:col-span-6">
                <div
                  className="enter max-w-[42ch]"
                  style={{ "--delay": "2.2s" } as React.CSSProperties}
                >
                  <p className="text-balance text-[1.02rem] leading-[1.7] text-paper/75 sm:text-[1.12rem]">
                    I design and build fast, expressive websites and web
                    applications — turning ideas into interfaces that feel as
                    good as they work.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a href="#work" className="btn btn--red">
                      Explore my work
                      <ArrowDown className="btn__arrow h-3.5 w-3.5" />
                    </a>
                    <a href="#contact" className="btn btn--ghost">
                      Get in touch
                      <ArrowUpRight className="btn__arrow" />
                    </a>
                  </div>
                </div>

                <div
                  className="enter mt-10 hidden border-t border-paper/10 pt-5 sm:flex sm:items-center sm:justify-between lg:max-w-[85%]"
                  style={{ "--delay": "2.3s" } as React.CSSProperties}
                >
                  <span className="eyebrow-mono text-[0.56rem] text-paper/40">
                    Design engineering
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 mx-5 bg-paper/10" />
                  <span className="eyebrow-mono text-[0.56rem] text-paper/40">
                    Full-stack
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 mx-5 bg-paper/10" />
                  <span className="eyebrow-mono text-[0.56rem] text-paper/40">
                    Chennai, IN
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 xl:col-span-6" />
            </div>

            <div
              ref={portraitRef}
              className="parallax relative z-20 mx-auto mt-12 w-[82%] max-w-[330px] sm:max-w-[380px] lg:absolute lg:right-[2%] lg:top-[-14vh] lg:mt-0 lg:w-[27vw] lg:max-w-[420px]"
            >
              <div className="enter-scale relative rotate-[1.5deg]" style={{ "--delay": "2.05s" } as React.CSSProperties}>
                <div className="absolute inset-0 translate-x-4 translate-y-4 border border-red/60" />
                <div className="hero__portrait relative border border-paper/20 bg-ink p-2.5">
                  <div className="relative aspect-[3/4.15] overflow-hidden">
                    <Image
                      src="/images/profile-2026.jpg"
                      alt="Portrait of Vishal S"
                      fill
                      preload
                      sizes="(max-width: 1024px) 82vw, 27vw"
                      className="object-cover object-[50%_28%] grayscale-[0.15]"
                    />
                    <div className="hero__portrait-noise" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                      <div>
                        <p className="eyebrow-mono text-[0.5rem] text-paper/55">
                          Vishal S
                        </p>
                        <p className="eyebrow-mono mt-1 text-[0.5rem] text-paper/40">
                          Chennai, IN
                        </p>
                      </div>
                      <span className="display text-[1.4rem] leading-none text-red">
                        {site.year}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-6 top-8 grid h-24 w-24 -rotate-[10deg] place-items-center rounded-full bg-red text-center sm:-left-10 sm:h-28 sm:w-28">
                  <div>
                    <p className="eyebrow-mono text-[0.42rem] leading-[1.6] text-white/80">
                      Open to
                    </p>
                    <p className="display text-[0.95rem] leading-none text-white">
                      Work
                    </p>
                    <p className="eyebrow-mono mt-1 text-[0.4rem] text-white/70">
                      {site.year}
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-4 flex items-center gap-2 border border-paper/15 bg-ink px-4 py-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-red" />
                  <span className="eyebrow-mono text-[0.5rem] text-paper/70">
                    Web developer
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="enter mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-paper/10 pt-6 sm:mt-16 lg:mt-20"
          style={{ "--delay": "2.4s" } as React.CSSProperties}
        >
          <a
            href="#about"
            className="group flex items-center gap-4 text-paper/50 transition-colors hover:text-paper"
          >
            <span className="hero__scroll block" aria-hidden="true" />
            <span className="eyebrow-mono text-[0.55rem]">
              Scroll to explore
            </span>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            <span className="eyebrow-mono text-[0.55rem] text-paper/40">
              Freelance web developer
            </span>
            <span className="serif text-[1.35rem] italic text-red">
              Building with intention.
            </span>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <span className="eyebrow-mono text-[0.55rem] text-paper/40">
              Based in
            </span>
            <span className="eyebrow-mono text-[0.55rem] text-paper/75">
              Chennai
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
