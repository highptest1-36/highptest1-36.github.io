import { news } from "@/data/news";
import { Rich, Section } from "./ui";

export default function News() {
  return (
    <Section id="news" title="News" kicker="Latest updates">
      <ul className="max-h-[26rem] space-y-0 overflow-y-auto pr-2">
        {news.map((n, i) => (
          <li key={i} className="grid grid-cols-[92px_1fr] gap-4 border-b border-line py-3 last:border-0 sm:grid-cols-[110px_1fr]">
            <span className="pt-0.5 text-[13px] font-semibold tabular-nums text-ink-3">{n.date}</span>
            <p className="text-[15px] leading-6">
              {n.highlight && <span className="mr-1.5">🎉</span>}
              <Rich text={n.text} />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
