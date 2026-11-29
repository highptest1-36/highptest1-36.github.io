"use client";

import { useState } from "react";
import { HiPhotograph } from "react-icons/hi";
import { awards } from "@/data/awards";
import Lightbox, { type Media } from "./Lightbox";
import { Section } from "./ui";

const MEDAL: Record<string, string> = {
  gold: "🥇",
  silver: "🥈",
  bronze: "🥉",
  finalist: "🏅",
  honor: "🎖️",
};

export default function Awards() {
  const [items, setItems] = useState<Media[]>([]);
  const [idx, setIdx] = useState<number | null>(null);
  const years = Array.from(new Set(awards.map((a) => a.year))).sort((a, b) => b - a);

  return (
    <Section id="awards" title="Honors & Awards" kicker="Competitions · Recognition" className="border-t border-line bg-surface-2/50">
      <div className="space-y-8">
        {years.map((y) => (
          <div key={y} className="grid gap-3 md:grid-cols-[80px_1fr]">
            <h3 className="font-serif text-xl font-semibold text-ink-3">{y}</h3>
            <ul className="space-y-3">
              {awards
                .filter((a) => a.year === y)
                .map((a) => (
                  <li key={a.title + a.event} className="card flex gap-4 p-4">
                    <span className="text-2xl leading-none" aria-hidden>
                      {MEDAL[a.level || "honor"]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className="text-[15.5px] font-semibold text-ink">{a.title}</p>
                        <span className="text-[12.5px] text-ink-3">{a.date}</span>
                      </div>
                      <p className="text-[14px] text-ink-2">
                        {a.event}
                        {a.organizer ? <span className="text-ink-3"> · {a.organizer}</span> : null}
                      </p>
                      {a.detail && <p className="mt-1 text-[13.5px] leading-6 text-ink-3">{a.detail}</p>}
                    </div>
                    {a.images && a.images.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setItems(a.images!.map((src) => ({ src, caption: `${a.title} — ${a.event}` })));
                          setIdx(0);
                        }}
                        className="hidden shrink-0 items-center gap-1 self-start rounded-md border border-line px-2 py-1 text-[12px] font-medium text-ink-3 hover:border-accent hover:text-accent sm:inline-flex"
                        aria-label={`View photos for ${a.title}`}
                      >
                        <HiPhotograph className="h-4 w-4" /> {a.images.length}
                      </button>
                    )}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <Lightbox items={items} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </Section>
  );
}
