"use client";

import { useState } from "react";
import { FaPlay, FaExternalLinkAlt } from "react-icons/fa";
import { startup } from "@/data/startup";
import { asset } from "@/lib/asset";
import Lightbox, { type Media } from "./Lightbox";
import { Section } from "./ui";

export default function Startup() {
  const s = startup;
  const gallery: Media[] = s.screens.map((x) => ({ src: x.src, caption: x.caption }));
  const [items, setItems] = useState<Media[]>([]);
  const [idx, setIdx] = useState<number | null>(null);

  return (
    <Section id="startup" title="Startup - MiaCortex" kicker="Entrepreneurship" className="border-t border-line">
      <div className="card overflow-hidden">
        {/* Header band */}
        <div className="flex flex-col gap-5 border-b border-line bg-gradient-to-br from-accent/10 via-transparent to-transparent p-6 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(s.logo)} alt="MiaCortex logo" className="h-20 w-20 rounded-2xl bg-slate-950 object-contain p-1 ring-1 ring-line" />
          <div className="flex-1">
            <h3 className="font-serif text-2xl font-semibold text-ink">{s.name}</h3>
            <p className="text-[15px] italic text-ink-2">“{s.slogan}”</p>
            <p className="mt-1 text-[13px] text-ink-3">
              {s.role} · {s.period}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {s.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-semibold ${
                  i === 0 ? "bg-accent text-white dark:text-slate-900" : "border border-line text-ink-2 hover:border-accent hover:text-accent"
                }`}
              >
                {l.label} <FaExternalLinkAlt className="h-2.5 w-2.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 p-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-[15px] leading-7">{s.pitch}</p>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Product</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-6 marker:text-accent">
              {s.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">My contribution</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-6 marker:text-accent">
              {s.contribution.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Stack</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {s.stack.map((t) => (
                <span key={t} className="rounded bg-surface-2 px-2 py-0.5 text-[12px] text-ink-3 ring-1 ring-inset ring-line">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <dl className="grid grid-cols-2 gap-3">
              {s.metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-line bg-surface-2/60 px-4 py-3">
                  <dd className="font-serif text-2xl font-semibold text-ink">{m.value}</dd>
                  <dt className="text-[12px] leading-snug text-ink-3">{m.label}</dt>
                </div>
              ))}
            </dl>

            {s.video && (
              <button
                type="button"
                onClick={() => {
                  setItems([{ src: s.video!.src, caption: s.video!.caption, kind: "video" }]);
                  setIdx(0);
                }}
                className="group relative mt-4 block aspect-video w-full overflow-hidden rounded-lg ring-1 ring-line"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(s.video.poster)} alt="MiaCortex video" loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/50 via-transparent to-transparent pb-4 transition-colors group-hover:from-black/60">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[13px] font-semibold text-slate-900 shadow">
                    <FaPlay className="h-3 w-3" /> {s.video.label}
                  </span>
                </span>
              </button>
            )}

            <div className="mt-3 grid grid-cols-3 gap-2">
              {gallery.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => {
                    setItems(gallery);
                    setIdx(i);
                  }}
                  className="aspect-[16/10] overflow-hidden rounded-md ring-1 ring-line"
                  aria-label={g.caption}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(g.src)} alt={g.caption} loading="lazy" className="h-full w-full object-cover object-top transition-transform hover:scale-105" />
                </button>
              ))}
            </div>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Milestones</h4>
            <ul className="mt-2 space-y-2">
              {s.milestones.map((m) => (
                <li key={m.text} className="grid grid-cols-[72px_1fr] gap-3 text-[14px] leading-6">
                  <span className="font-semibold text-ink-3">{m.date}</span>
                  <span>{m.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {s.team.length > 0 && (
          <div className="border-t border-line p-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">
              Founding team <span className="font-normal normal-case tracking-normal">· {s.team.length} members</span>
            </h4>
            {s.orgChart && (
              <button
                type="button"
                onClick={() => {
                  setItems([{ src: s.orgChart, caption: "MiaCortex - organisation chart" }]);
                  setIdx(0);
                }}
                className="mt-3 block w-full overflow-hidden rounded-lg bg-white ring-1 ring-line transition-shadow hover:shadow-md"
                aria-label="View MiaCortex organisation chart"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(s.orgChart)} alt="MiaCortex organisation chart" loading="lazy" className="h-auto w-full" />
              </button>
            )}
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {s.team.map((m) => (
                <li
                  key={m.name}
                  className={`rounded-lg border px-4 py-3 ${m.me ? "border-accent/50 bg-accent/5" : "border-line bg-surface-2/60"}`}
                >
                  <p className="text-[14.5px] font-semibold text-ink">{m.name}</p>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-accent">{m.role}</p>
                  <p className="mt-1 text-[13px] leading-5 text-ink-3">{m.focus}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <Lightbox items={items} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </Section>
  );
}
