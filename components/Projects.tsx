"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, type Project } from "@/lib/site";
import { ProjectDialog } from "@/components/ProjectDialog";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Star } from "@/components/icons";

function BrowserFrame({
  children,
  url,
  className = "",
  invert = false,
}: {
  children: React.ReactNode;
  url: string;
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={`project__browser ${className}`}>
      <div className="project__browser-bar">
        <div className="project__browser-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="project__browser-url">{url}</div>
        <span
          className={`eyebrow-mono hidden text-[0.45rem] sm:block ${
            invert ? "text-ink/35" : "text-paper/30"
          }`}
        >
          Live preview
        </span>
      </div>
      {children}
    </div>
  );
}

function MediaButton({
  project,
  onOpen,
  label,
  children,
}: {
  project: Project;
  onOpen: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${label} — open ${project.name} case study`}
      className="project__media group block w-full cursor-pointer text-left"
    >
      {children}
      <span className="project__view" aria-hidden="true">
        <span>
          View project
          <ArrowUpRight />
        </span>
      </span>
    </button>
  );
}

function PrabhasShowcase({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -bottom-5 -left-5 h-full w-full border border-red/50"
      />
      <div aria-hidden="true" className="absolute -left-8 -top-8 hidden h-20 w-20 bg-red sm:block" />
      <div className="relative">
        <MediaButton project={project} onOpen={onOpen} label="Prabhas Kitchen preview">
          <BrowserFrame url="prabhaskitchen.com" className="relative rotate-[-1.2deg]">
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>
          </BrowserFrame>
        </MediaButton>
      </div>
    </div>
  );
}

function OozzyShowcase({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const mobile = project.gallery[1];

  return (
    <div className="relative pr-0 sm:pr-8">
      <div aria-hidden="true" className="absolute -right-2 top-10 hidden h-[85%] w-[60%] rounded-full bg-red/10 sm:block" />
      <MediaButton project={project} onOpen={onOpen} label="Oozzy Desserts preview">
        <BrowserFrame
          url="oozzydesserts.com"
          className="relative rotate-[0.8deg]"
          invert
        >
          <div className="relative aspect-[16/11] overflow-hidden">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top"
            />
          </div>
        </BrowserFrame>
      </MediaButton>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${project.name} mobile case study`}
        className="phone-frame absolute -bottom-12 left-4 w-[24%] max-w-[150px] cursor-pointer sm:-left-6 sm:w-[22%]"
      >
        <div className="relative aspect-[430/1400]">
          <Image
            src={mobile.src}
            alt={mobile.alt}
            fill
            sizes="150px"
            className="object-cover object-top"
          />
        </div>
      </button>
    </div>
  );
}

function QasrShowcase({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full border border-paper/20" />
      <div aria-hidden="true" className="absolute -left-4 bottom-10 h-24 w-24 rounded-full bg-red sm:-left-6" />
      <div className="relative">
        <MediaButton project={project} onOpen={onOpen} label="Qasr Mandi preview">
          <div className="relative overflow-hidden border border-paper/15">
            <div className="relative aspect-[4/3]">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="eyebrow-mono border border-paper/25 px-2.5 py-1 text-[0.45rem] text-paper/70">
                    Chennai / IN
                  </span>
                  <Star className="h-4 w-4 text-red" />
                </div>
                <div>
                  <p className="eyebrow-mono mb-2 text-[0.48rem] text-paper/55">
                    Website &amp; brand experience
                  </p>
                  <p className="display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.82] text-paper">
                    Qasr
                    <br />
                    <span className="text-red">Mandi</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MediaButton>

        <div className="mt-4 grid grid-cols-2 gap-4">
          {project.gallery.slice(1, 3).map((image) => (
            <div
              key={image.src}
              className="relative aspect-[4/3] overflow-hidden border border-paper/10"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 40vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
  index,
}: {
  project: Project;
  onOpen: () => void;
  index: number;
}) {
  const isCream = project.tone === "cream";
  const isQasr = project.id === "qasr-mandi";

  return (
    <article
      id={project.id}
      className={`project ${isCream ? "project--cream" : ""}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="container-wide">
        <Reveal className="reveal grid gap-6 border-b border-current/10 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="flex items-start gap-4 sm:gap-6 lg:col-span-9">
            <span className="project__number shrink-0">{project.number}</span>
            <div>
              <p className="eyebrow-mono mb-3 flex items-center gap-2 text-[0.55rem] text-red">
                <span className="h-1 w-1 rounded-full bg-red" />
                {project.category}
              </p>
              <h3
                id={`${project.id}-title`}
                className="project__title display"
              >
                {project.nameLines.map((line, lineIndex) => (
                  <span key={line} className="block">
                    {lineIndex === project.nameLines.length - 1 ? (
                      <span className="red">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h3>
            </div>
          </div>

          <div className="flex items-end justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-end lg:justify-end">
            <div className="text-left lg:text-right">
              <p className="eyebrow-mono text-[0.5rem] opacity-40">Year</p>
              <p className="mt-1 font-mono text-[0.75rem] opacity-75">{project.year}</p>
            </div>
            <button
              type="button"
              onClick={onOpen}
              className={`btn ${isCream ? "btn--dark" : "btn--ghost"} hidden min-h-[44px] px-5 text-[0.6rem] sm:inline-flex`}
            >
              View project
              <ArrowUpRight className="btn__arrow" />
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="reveal lg:col-span-7" delay={0.05}>
            {isQasr ? (
              <QasrShowcase project={project} onOpen={onOpen} />
            ) : isCream ? (
              <OozzyShowcase project={project} onOpen={onOpen} />
            ) : (
              <PrabhasShowcase project={project} onOpen={onOpen} />
            )}
          </Reveal>

          <Reveal className="reveal lg:col-span-5 lg:pt-4" delay={0.12}>
            <p className="max-w-[42ch] text-[1rem] leading-[1.7] opacity-75 sm:text-[1.06rem]">
              {project.summary}
            </p>

            <ul className="mt-8 space-y-3 border-t border-current/10 pt-6">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[0.85rem] leading-snug opacity-80"
                >
                  <span className="mt-[1px] text-red" aria-hidden="true">
                    +
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="border border-current/20 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] opacity-70"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-current/10 pt-6">
              <span className="eyebrow-mono text-[0.52rem] opacity-40">
                {String(index + 1).padStart(2, "0")} / 03 — Case study
              </span>
              <button
                type="button"
                onClick={onOpen}
                className="link-underline eyebrow text-[0.58rem]"
              >
                View project
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="work" className="projects">
      <div className="container-wide pt-20 sm:pt-28">
        <Reveal className="reveal flex flex-wrap items-center justify-between gap-4 border-b border-paper/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="eyebrow-mono text-[0.6rem] text-red">01</span>
            <span className="eyebrow text-[0.64rem] text-paper/70">
              Selected work
            </span>
          </div>
          <span className="eyebrow-mono text-[0.56rem] text-paper/40">
            2025 — {`2026`}
          </span>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="reveal lg:col-span-7">
            <h2 className="display text-[clamp(3.4rem,9.4vw,8.8rem)] leading-[0.82]">
              Three sample
              <br />
              builds<span className="text-red">.</span>
            </h2>
          </Reveal>

          <Reveal className="reveal lg:col-span-5 lg:pb-2" delay={0.1}>
            <p className="max-w-[38ch] text-[0.98rem] leading-[1.7] text-paper/65">
              Real restaurants, real briefs. Each project was designed and
              built end-to-end — from the first layout to the last responsive
              breakpoint.
            </p>
            <p className="eyebrow-mono mt-5 flex items-center gap-2 text-[0.55rem] text-paper/35">
              <span className="h-1 w-1 rounded-full bg-red" />
              Open a project for the full case study
            </p>
          </Reveal>
        </div>
      </div>

      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          onOpen={() => setOpenIndex(index)}
        />
      ))}

      <div className="container-wide pb-20 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 pt-6">
          <span className="eyebrow-mono text-[0.55rem] text-paper/35">
            Selected work — {projects.length} projects
          </span>
          <a
            href="#contact"
            className="link-underline eyebrow text-[0.6rem] text-paper/70"
          >
            Have something in mind?
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      <ProjectDialog
        project={openIndex === null ? null : projects[openIndex]}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}
