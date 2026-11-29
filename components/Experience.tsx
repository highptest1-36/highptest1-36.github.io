import { education, experience, talks, skills } from "@/data/experience";
import type { TimelineItem } from "@/data/types";
import { Section } from "./ui";

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {items.map((it) => (
        <li key={it.title + it.period} className="relative">
          <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-surface" />
          <p className="text-[12.5px] font-semibold uppercase tracking-wide text-ink-3">{it.period}</p>
          <p className="text-[15.5px] font-semibold text-ink">{it.title}</p>
          <p className="text-[14px] text-ink-2">
            {it.org}
            {it.location ? <span className="text-ink-3"> · {it.location}</span> : null}
          </p>
          {it.detail && (
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] leading-6 marker:text-ink-3">
              {it.detail.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience & Education" kicker="Background" className="border-t border-line">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Research & Work</h3>
          <Timeline items={experience} />
        </div>
        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Education</h3>
          <Timeline items={education} />

          <h3 className="mb-4 mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Talks & Service</h3>
          <ul className="space-y-2.5">
            {talks.map((t) => (
              <li key={t.title} className="grid grid-cols-[84px_1fr] gap-3 text-[14px] leading-6">
                <span className="font-semibold text-ink-3">{t.date}</span>
                <span>
                  <span className="font-medium text-ink">{t.title}</span>
                  <span className="text-ink-3"> - {t.venue}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="mb-4 mt-12 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Technical skills</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group} className="card px-4 py-3">
            <p className="text-[13px] font-semibold text-ink">{g.group}</p>
            <p className="mt-1 text-[14px] leading-6 text-ink-2">{g.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
