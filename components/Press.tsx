"use client";

import { useState } from "react";
import { HiExternalLink } from "react-icons/hi";
import { press, gallery } from "@/data/press";
import { asset } from "@/lib/asset";
import Lightbox from "./Lightbox";
import { Section } from "./ui";

const shortOutlet = (o: string) => o.split(" — ")[0].split(" · ")[0];

export default function Press() {
  const [idx, setIdx] = useState<number | null>(null);
  const featured = press.filter((p) => p.featured);
  const groups: { label: string; items: typeof press }[] = [
    { label: "More news coverage", items: press.filter((p) => !p.featured && p.kind === "news") },
    { label: "University news", items: press.filter((p) => p.kind === "university") },
    { label: "Social media features", items: press.filter((p) => p.kind === "social") },
  ].filter((g) => g.items.length > 0);

  return (
    <Section id="press" title="In the Media" kicker={`Press coverage · ${press.length} articles`} className="border-t border-line bg-surface-2/50">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <li key={p.url}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
            >
              <span className="font-serif text-xl font-semibold text-accent">{shortOutlet(p.outlet)}</span>
              <span className="text-[12px] text-ink-3">
                {p.outlet.includes(" — ") ? p.outlet.split(" — ")[1] + " · " : ""}
                {p.date}
              </span>
              <span className="mt-3 flex-1 text-[15px] font-medium leading-snug text-ink group-hover:text-accent">“{p.title}”</span>
              <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-ink-3 group-hover:text-accent">
                Read article <HiExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      {groups.map((g) => (
        <div key={g.label} className="mt-10">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">{g.label}</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {g.items.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full flex-col p-4 transition-colors hover:border-accent/50"
                >
                  <span className="flex items-center justify-between gap-2 text-[12px] font-semibold uppercase tracking-wide text-ink-3">
                    <span>
                      {p.outlet} · {p.date}
                    </span>
                    <span className="rounded bg-surface-2 px-1.5 py-0.5 text-[10px] ring-1 ring-line">{p.lang}</span>
                  </span>
                  <span className="mt-1.5 text-[14.5px] font-medium leading-snug text-ink group-hover:text-accent">
                    {p.title} <HiExternalLink className="inline h-3.5 w-3.5 opacity-60" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {gallery.length > 0 && (
        <>
          <h3 className="mb-4 mt-12 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Moments</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <button
                key={g.src}
                type="button"
                onClick={() => setIdx(i)}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-line"
                aria-label={g.caption}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(g.src)} alt={g.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2.5 pb-2 pt-6 text-left text-[12px] font-medium leading-tight text-white">
                  {g.caption}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      <Lightbox items={gallery} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </Section>
  );
}
