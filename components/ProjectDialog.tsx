"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site, type Project } from "@/lib/site";
import { ArrowUpRight, CloseIcon, Star } from "@/components/icons";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose, project]);

  if (!project) return null;

  const mailSubject = encodeURIComponent(`Project enquiry — ${project.name} style`);

  return (
    <dialog
      ref={dialogRef}
      className="dialog dialog__scroll"
      aria-labelledby="case-study-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-ink/10 bg-paper/95 px-5 py-3.5 backdrop-blur sm:px-8">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-red" />
          <span className="eyebrow-mono text-[0.55rem] text-ink/60">
            Case study {project.number} / 03
          </span>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="group flex items-center gap-2 border border-ink/15 px-3 py-2 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          aria-label="Close case study"
        >
          <span className="eyebrow-mono text-[0.52rem]">Close</span>
          <CloseIcon className="h-3 w-3" />
        </button>
      </div>

      <div className="px-5 pb-14 pt-8 sm:px-8 sm:pt-10 md:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow-mono mb-4 flex items-center gap-2 text-[0.55rem] text-red">
              <Star className="h-2.5 w-2.5" />
              {project.category} — {project.year}
            </p>
            <h2
              id="case-study-title"
              className="display text-[clamp(3rem,8.4vw,7rem)] leading-[0.82]"
            >
              {project.nameLines.map((line, index) => (
                <span key={line} className="block">
                  {index === project.nameLines.length - 1 ? (
                    <span className="text-red">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow-mono mb-3 text-[0.52rem] text-ink/40">
              Built with
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="border border-ink/15 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-ink/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-ink/10 bg-ink/5 sm:mt-10">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(max-width: 1180px) 100vw, 1180px"
            className="object-cover object-top"
            priority
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-mono mb-4 text-[0.52rem] text-ink/40">
              The brief
            </p>
            <p className="text-[1.02rem] leading-[1.75] text-ink/75 sm:text-[1.08rem]">
              {project.description}
            </p>

            <div className="mt-9 border-t border-ink/15 pt-6">
              <p className="eyebrow-mono mb-4 text-[0.52rem] text-ink/40">
                What I focused on
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-ink/75"
                  >
                    <span className="mt-[1px] text-red" aria-hidden="true">
                      +
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-ink/15 p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                <div>
                  <p className="eyebrow-mono text-[0.48rem] text-ink/40">
                    Project
                  </p>
                  <p className="mt-1.5 text-[0.82rem] font-medium text-ink/80">
                    {project.name}
                  </p>
                </div>
                <div>
                  <p className="eyebrow-mono text-[0.48rem] text-ink/40">
                    Year
                  </p>
                  <p className="mt-1.5 text-[0.82rem] font-medium text-ink/80">
                    {project.year}
                  </p>
                </div>
                <div>
                  <p className="eyebrow-mono text-[0.48rem] text-ink/40">
                    Type
                  </p>
                  <p className="mt-1.5 text-[0.82rem] font-medium text-ink/80">
                    {project.category}
                  </p>
                </div>
                <div>
                  <p className="eyebrow-mono text-[0.48rem] text-ink/40">
                    Role
                  </p>
                  <p className="mt-1.5 text-[0.82rem] font-medium text-ink/80">
                    Design &amp; development
                  </p>
                </div>
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/10 pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--dark min-h-[40px] px-4 py-2 text-[0.56rem]"
                    >
                      Visit live site
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--dark min-h-[40px] px-4 py-2 text-[0.56rem]"
                    >
                      View code
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 bg-ink p-5 text-paper sm:p-6">
              <p className="eyebrow-mono mb-3 text-[0.48rem] text-paper/40">
                Want a closer look?
              </p>
              <p className="text-[0.85rem] leading-relaxed text-paper/70">
                Happy to walk you through the design decisions and the build.
              </p>
              <a
                href={`mailto:${site.email}?subject=${mailSubject}`}
                className="link-underline eyebrow mt-4 inline-flex text-[0.56rem] text-paper"
              >
                Ask for a walkthrough
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {project.gallery.length > 0 && (
          <div className="mt-12">
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-ink/15 pb-4">
              <p className="eyebrow-mono text-[0.52rem] text-ink/40">
                From the project
              </p>
              <p className="eyebrow-mono text-[0.48rem] text-ink/35">
                {project.gallery.length}{" "}
                {project.gallery.length === 1 ? "view" : "views"}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.gallery.map((image) => (
                <div
                  key={image.src}
                  className="overflow-hidden border border-ink/10 bg-ink/5"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 640px) 100vw, 560px"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-ink/15 pt-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow-mono text-[0.5rem] text-ink/40">
              Like what you see?
            </p>
            <p className="serif mt-1 text-[1.4rem] italic text-ink/70">
              Let&apos;s build yours.
            </p>
          </div>
          <a
            href={`mailto:${site.email}?subject=${mailSubject}`}
            className="btn btn--dark"
          >
            Start a project
            <ArrowUpRight className="btn__arrow" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
