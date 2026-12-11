"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const letters = site.wordmark.split("");

export function Intro() {
  const [leaving, setLeaving] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeaving(true), 2150);
    const removeTimer = window.setTimeout(() => setDismissed(true), 2950);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={`intro${leaving ? " is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="intro__wipe" />
      <div className="intro__grain" />
      <div className="intro__inner">
        <div className="intro__meta">
          <span>Portfolio {site.year}</span>
          <span>{site.location}</span>
        </div>

        <div className="intro__letters">
          {letters.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className={`intro__letter${index === letters.length - 1 ? " intro__letter--red" : ""}`}
              style={{ "--i": index } as React.CSSProperties}
            >
              {letter}
            </span>
          ))}
          <span
            className="intro__letter intro__letter--red"
            style={{ "--i": letters.length } as React.CSSProperties}
          >
            .
          </span>
        </div>

        <div>
          <div className="intro__meta">
            <span>Web developer</span>
            <span>Loading experience</span>
          </div>
          <div className="intro__bar" />
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="intro__skip"
              tabIndex={-1}
              onClick={() => setDismissed(true)}
            >
              Skip intro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
