import { splitBold } from "@/lib/asset";

export function Section({
  id,
  title,
  kicker,
  children,
  className = "",
}: {
  id: string;
  title: string;
  kicker?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 md:py-16 ${className}`}>
      <div className="mx-auto max-w-5xl px-5">
        <header className="mb-8">
          {kicker && (
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{kicker}</p>
          )}
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink md:text-[2.1rem]">{title}</h2>
          <div className="mt-3 h-px w-16 bg-accent/60" />
        </header>
        {children}
      </div>
    </section>
  );
}

export function Rich({ text }: { text: string }) {
  return (
    <>
      {splitBold(text).map((p, i) =>
        p.bold ? (
          <strong key={i} className="font-semibold text-ink">
            {p.text}
          </strong>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

export function Chip({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "accent" | "gold" | "green" }) {
  const tones = {
    muted: "bg-surface-2 text-ink-2 ring-line",
    accent: "bg-accent/10 text-accent ring-accent/25",
    gold: "bg-amber-500/10 text-amber-700 ring-amber-500/30 dark:text-amber-300",
    green: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
  } as const;
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${tones[tone]}`}>
      {children}
    </span>
  );
}
