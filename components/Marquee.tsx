import { marqueeWords } from "@/lib/site";
import { Star } from "@/components/icons";

export function Marquee() {
  const items = [...marqueeWords, ...marqueeWords];

  return (
    <div className="marquee relative overflow-hidden border-y border-ink/20 bg-red py-4 text-ink sm:py-5">
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {items.map((word, index) => (
              <span
                key={`${copy}-${word}-${index}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="display px-5 text-[1.5rem] leading-none tracking-[0.01em] sm:px-7 sm:text-[2rem]">
                  {word}
                </span>
                <Star className="h-3.5 w-3.5 shrink-0 text-ink/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">
        Web development, interfaces, full-stack engineering and responsive design.
      </span>
    </div>
  );
}
