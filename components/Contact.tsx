import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/icons";

const socials = [
  { label: "GitHub", href: site.github, handle: "@Heyyvishal" },
  { label: "LinkedIn", href: site.linkedin, handle: "Vishal S" },
  { label: "WhatsApp", href: site.whatsapp, handle: site.phoneDisplay },
] as const;

export function Contact() {
  const mailSubject = encodeURIComponent("Project enquiry — Vishal S");

  return (
    <section id="contact" className="contact">
      <div
        aria-hidden="true"
        className="contact__glow -right-40 top-10 h-[36rem] w-[36rem] opacity-70"
      />
      <div
        aria-hidden="true"
        className="contact__glow -left-52 bottom-0 h-[30rem] w-[30rem] opacity-30"
      />

      <div className="container-wide relative pb-20 pt-20 sm:pb-24 sm:pt-28">
        <Reveal className="reveal flex flex-wrap items-center justify-between gap-4 border-b border-paper/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="eyebrow-mono text-[0.6rem] text-red">04</span>
            <span className="eyebrow text-[0.64rem] text-paper/70">
              Contact
            </span>
          </div>
          <span className="eyebrow-mono flex items-center gap-2 text-[0.56rem] text-paper/45">
            <span className="pulse-dot" />
            {site.availability}
          </span>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="reveal lg:col-span-8">
            <h2 className="contact__headline display">
              Let&apos;s build
              <br />
              <span className="text-red">something.</span>
            </h2>
          </Reveal>

          <Reveal className="reveal lg:col-span-4 lg:pb-2" delay={0.1}>
            <p className="max-w-[34ch] text-[0.98rem] leading-[1.7] text-paper/60">
              Have a project in mind, a role to fill, or just want to say hello?
              My inbox is open.
            </p>
            <a
              href={`mailto:${site.email}?subject=${mailSubject}`}
              className="btn btn--red mt-6"
            >
              Email me
              <ArrowUpRight className="btn__arrow" />
            </a>
          </Reveal>
        </div>

        <Reveal className="reveal mt-14 border-y border-paper/15 sm:mt-20" delay={0.05}>
          <a
            href={`mailto:${site.email}?subject=${mailSubject}`}
            className="group flex items-center justify-between gap-5 py-7 sm:py-9"
          >
            <span className="contact__email transition-colors duration-300 group-hover:text-red">
              {site.email}
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-paper/25 transition-all duration-300 group-hover:border-red group-hover:bg-red sm:h-16 sm:w-16">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-5 sm:w-5" />
            </span>
          </a>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <Reveal className="reveal lg:col-span-4" delay={0.06}>
            <p className="eyebrow-mono mb-3 text-[0.5rem] text-paper/35">
              Direct
            </p>
            <a href={site.phoneHref} className="link-underline text-[1.05rem]">
              {site.phoneDisplay}
            </a>
            <p className="mt-2 text-[0.78rem] text-paper/40">
              Call or message, IST
            </p>
          </Reveal>

          <Reveal className="reveal lg:col-span-4" delay={0.1}>
            <p className="eyebrow-mono mb-3 text-[0.5rem] text-paper/35">
              Based in
            </p>
            <p className="text-[1.05rem]">{site.location}</p>
            <p className="mt-2 text-[0.78rem] text-paper/40">
              Working with clients remotely
            </p>
          </Reveal>

          <Reveal className="reveal sm:col-span-2 lg:col-span-4" delay={0.14}>
            <p className="eyebrow-mono mb-3 text-[0.5rem] text-paper/35">
              Elsewhere
            </p>
            <div className="flex flex-col gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-paper/10 pb-2 text-[0.85rem] text-paper/70 transition-colors hover:text-paper"
                >
                  <span>{social.label}</span>
                  <span className="flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.08em] text-paper/35 transition-colors group-hover:text-red">
                    {social.handle}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
