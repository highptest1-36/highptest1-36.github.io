"use client";

import { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";
import Lightbox, { type Media } from "./Lightbox";
import { Section } from "./ui";

export default function Projects() {
  const [media, setMedia] = useState<Media[]>([]);
  const [idx, setIdx] = useState<number | null>(null);

  const open = (items: Media[], i = 0) => {
    setMedia(items);
    setIdx(i);
  };

  return (
    <Section id="research" title="Research & Engineering Projects" kicker="From papers to working systems" className="border-t border-line bg-surface-2/50">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => {
          const videos: Media[] = (p.videos || []).map((v) => ({ src: v.src, caption: `${p.title} - ${v.label}`, kind: "video" }));
          return (
            <article key={p.title} className="card flex flex-col overflow-hidden">
              <button
                type="button"
                onClick={() => (videos.length ? open(videos) : p.image && open([{ src: p.image, caption: p.title }]))}
                className="group relative aspect-[16/9] overflow-hidden bg-surface-2"
                aria-label={videos.length ? `Play demo videos for ${p.title}` : `View image for ${p.title}`}
              >
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(p.image)}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <span className="flex h-full w-full items-end bg-gradient-to-br from-accent/25 via-accent/5 to-transparent p-6 text-left">
                    <span className="max-w-[90%] font-serif text-2xl font-semibold leading-snug text-ink/75">
                      {p.tech.slice(0, 3).join(" · ")}
                    </span>
                  </span>
                )}
                {p.tag && (
                  <span className="absolute left-3 top-3 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-semibold text-white">{p.tag}</span>
                )}
                {videos.length > 0 && (
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-slate-900 shadow">
                    <FaPlay className="h-2.5 w-2.5" /> {videos.length} demo{videos.length > 1 ? "s" : ""}
                  </span>
                )}
              </button>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[17px] font-semibold leading-snug text-ink">{p.title}</h3>
                  {p.period && <span className="shrink-0 text-[12px] text-ink-3">{p.period}</span>}
                </div>
                <p className="mt-2 text-[14.5px] leading-6">{p.summary}</p>
                {p.highlights && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] leading-6 marker:text-accent">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded bg-surface-2 px-2 py-0.5 text-[12px] text-ink-3 ring-1 ring-inset ring-line">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.links && p.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-3 text-[13px] font-medium">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                          {l.label} →
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <Lightbox items={media} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </Section>
  );
}
