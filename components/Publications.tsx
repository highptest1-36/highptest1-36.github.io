"use client";

import { useMemo, useState } from "react";
import { publications, ownerAliases, scholarUrl } from "@/data/publications";
import type { Publication } from "@/data/types";
import { Chip, Section } from "./ui";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "journal", label: "Journals" },
  { key: "conference", label: "Conferences" },
] as const;

function Authors({ authors }: { authors: string[] }) {
  if (authors.length === 0)
    return (
      <span>
        <strong className="font-semibold text-ink underline decoration-accent/40 underline-offset-2">{ownerAliases[0]}</strong>
        <span className="text-ink-3"> and co-authors (full author list in the proceedings)</span>
      </span>
    );
  return (
    <>
      {authors.map((a, i) => {
        const mine = ownerAliases.includes(a.replace(/[*†]/g, "").trim());
        return (
          <span key={i}>
            {mine ? <strong className="font-semibold text-ink underline decoration-accent/40 underline-offset-2">{a}</strong> : a}
            {i < authors.length - 1 ? ", " : ""}
          </span>
        );
      })}
    </>
  );
}

function PubItem({ p, n }: { p: Publication; n: number }) {
  return (
    <li className="grid gap-3 border-b border-line py-5 last:border-0 sm:grid-cols-[132px_1fr]">
      <div className="flex flex-row flex-wrap items-start gap-1.5 sm:flex-col">
        <span
          className={`inline-block w-full max-w-[132px] rounded-md px-2 py-1 text-center text-[11px] font-bold leading-tight text-white ${
            p.type === "journal" ? "bg-accent dark:text-slate-900" : "bg-slate-600 dark:bg-slate-400 dark:text-slate-900"
          }`}
        >
          {p.venueShort}
        </span>
        <div className="flex flex-wrap gap-1">
          {p.rank && <Chip tone="gold">{p.rank}</Chip>}
          <Chip tone={p.status === "Published" ? "green" : "accent"}>{p.status}</Chip>
        </div>
      </div>
      <div>
        <p className="text-[15.5px] font-semibold leading-snug text-ink">
          <span className="mr-1 font-normal text-ink-3">[{n}]</span>
          {p.title}
        </p>
        <p className="mt-1 text-[14px] text-ink-2">
          <Authors authors={p.authors} />
        </p>
        <p className="mt-0.5 text-[14px] italic text-ink-3">
          {p.venue}
          {p.publisher ? ` · ${p.publisher}` : ""}
          {p.location ? ` · ${p.location}` : ""}, {p.year}
        </p>
        {(p.note || p.links?.length) && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {p.note && <Chip tone="gold">🏆 {p.note}</Chip>}
            {p.links?.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-line px-2 py-0.5 text-[12px] font-medium text-ink-2 hover:border-accent hover:text-accent"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export default function Publications() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const list = useMemo(
    () => publications.filter((p) => filter === "all" || p.type === filter),
    [filter],
  );
  const counts = {
    all: publications.length,
    journal: publications.filter((p) => p.type === "journal").length,
    conference: publications.filter((p) => p.type === "conference").length,
  };

  return (
    <Section id="publications" title="Publications" kicker="Peer-reviewed research" className="border-t border-line">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-line bg-surface-2 p-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                filter === f.key ? "bg-surface text-ink shadow-sm" : "text-ink-3 hover:text-ink"
              }`}
            >
              {f.label} <span className="text-ink-3">({counts[f.key]})</span>
            </button>
          ))}
        </div>
        <p className="text-[13px] text-ink-3">
          <strong className="text-ink">Bold</strong> = me. See also{" "}
          <a className="link" href={scholarUrl} target="_blank" rel="noopener noreferrer">
            Google Scholar
          </a>
          .
        </p>
      </div>
      <ol>
        {list.map((p) => (
          <PubItem key={p.title} p={p} n={publications.indexOf(p) + 1} />
        ))}
      </ol>
    </Section>
  );
}
