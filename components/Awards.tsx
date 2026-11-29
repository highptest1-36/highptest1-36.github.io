"use client";

import { useState } from "react";
import { HiPhotograph } from "react-icons/hi";
import { awards, certificates } from "@/data/awards";
import { asset } from "@/lib/asset";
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

      {certificates.length > 0 && (
        <div id="certificates" className="mt-14 scroll-mt-24">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">
            Certificates <span className="font-normal normal-case tracking-normal">· {certificates.length}</span>
          </h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {certificates.map((c, i) => (
              <li key={c.image + c.title}>
                <button
                  type="button"
                  onClick={() => {
                    setItems(certificates.map((x) => ({ src: x.image, caption: `${x.title} — ${x.issuer} (${x.date})` })));
                    setIdx(i);
                  }}
                  className="card group flex h-full w-full flex-col overflow-hidden text-left transition-colors hover:border-accent/50"
                  aria-label={`View certificate: ${c.title}`}
                >
                  <span className="block aspect-[4/3] w-full overflow-hidden bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset(c.image)}
                      alt={`Certificate — ${c.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col border-t border-line px-3 py-2.5">
                    <span className="text-[13px] font-semibold leading-snug text-ink group-hover:text-accent">{c.title}</span>
                    <span className="mt-0.5 text-[11.5px] leading-snug text-ink-3">
                      {c.issuer} · {c.date}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Lightbox items={items} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </Section>
  );
}
