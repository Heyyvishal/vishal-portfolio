import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowUpRight } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden bg-ink px-6 text-paper">
      <div className="grain" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-red/25 blur-[120px]"
      />
      <div className="relative z-10 w-full max-w-3xl">
        <p className="eyebrow-mono mb-5 text-[0.6rem] text-red">
          404 — Page not found
        </p>
        <h1 className="display text-[clamp(4rem,16vw,11rem)] leading-[0.8]">
          Off the
          <br />
          <span className="text-red">grid.</span>
        </h1>
        <p className="mt-6 max-w-[40ch] text-[0.95rem] leading-relaxed text-paper/60">
          This page doesn&apos;t exist — but the work does. Head back to the
          portfolio or get in touch.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn--red">
            Back to portfolio
            <ArrowUpRight className="btn__arrow" />
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn--ghost">
            Email me
            <ArrowUpRight className="btn__arrow" />
          </a>
        </div>
      </div>
    </main>
  );
}
