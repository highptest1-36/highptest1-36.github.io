"use client";

import { useState } from "react";
import { HiExternalLink } from "react-icons/hi";
import { press, gallery } from "@/data/press";
import { asset } from "@/lib/asset";
import Lightbox from "./Lightbox";
import { Section } from "./ui";

export default function Press() {
  const [idx, setIdx] = useState<number | null>(null);
  return (
    <Section id="press" title="In the Media & Activities" kicker="Press coverage" className="border-t border-line bg-surface-2/50">
      <ul className="grid gap-3 md:grid-cols-2">
        {press.map((p) => (
          <li key={p.url}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full flex-col p-4 transition-colors hover:border-accent/50"
            >
              <span className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-wide text-ink-3">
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
