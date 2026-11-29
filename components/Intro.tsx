import { HiMail, HiDownload, HiLocationMarker } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaOrcid, FaResearchgate, FaFacebook, FaTiktok } from "react-icons/fa";
import { SiGooglescholar } from "react-icons/si";
import { profile } from "@/data/profile";
import { press } from "@/data/press";
import { asset } from "@/lib/asset";
import { Rich } from "./ui";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Google Scholar": SiGooglescholar,
  ORCID: FaOrcid,
  ResearchGate: FaResearchgate,
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Facebook: FaFacebook,
  TikTok: FaTiktok,
};

const featuredIn = press.filter((p) => p.featured);

export default function Intro() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line bg-surface-2/60">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-[260px_1fr] md:py-20">
        {/* Profile card */}
        <aside className="flex flex-col items-center text-center md:items-start md:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(profile.photo)}
            alt={profile.displayName}
            width={220}
            height={220}
            className="h-52 w-52 rounded-2xl object-cover shadow-sm ring-1 ring-line"
          />
          <h1 className="mt-5 font-serif text-[1.7rem] font-semibold leading-tight text-ink">{profile.displayName}</h1>
          <p className="text-sm text-ink-3">{profile.nameLocal}</p>
          <p className="mt-2 text-sm font-medium text-ink-2">{profile.title}</p>
          <p className="text-sm text-ink-3">{profile.affiliation}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-ink-3">
            <HiLocationMarker className="h-3.5 w-3.5" /> {profile.location}
          </p>

          <a href={`mailto:${profile.email}`} className="mt-3 flex items-center gap-1.5 text-sm text-accent hover:underline">
            <HiMail className="h-4 w-4" /> {profile.email}
          </a>

          <div className="mt-4 flex flex-wrap justify-center gap-1 md:justify-start">
            {profile.links.map((l) => {
              const Icon = ICONS[l.label];
              return (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l.label}
                  title={l.label}
                  className="rounded-lg border border-line bg-surface p-[7px] text-ink-3 transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : l.label}
                </a>
              );
            })}
          </div>

          {profile.cv && (
            <a
              href={asset(profile.cv)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 dark:text-slate-900"
            >
              <HiDownload className="h-4 w-4" /> Curriculum Vitae
            </a>
          )}
        </aside>

        {/* Bio */}
        <div>
          {profile.announcement && (
            <div className="mb-6 rounded-lg border border-accent/25 bg-accent/5 px-4 py-3 text-sm text-ink-2">
              <Rich text={profile.announcement} />
            </div>
          )}
          <div className="space-y-4 text-[15.5px] leading-7">
            {profile.bio.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
          {profile.bioVi && (
            <p lang="vi" className="mt-4 border-l-2 border-accent/40 pl-3 text-[14px] leading-6 text-ink-3">
              {profile.bioVi}
            </p>
          )}

          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Research interests</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.interests.map((it) => (
              <span key={it} className="rounded-full border border-line bg-surface px-3 py-1 text-[13px] text-ink-2">
                {it}
              </span>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="card px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-ink-3">{s.label}</dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>

          {featuredIn.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">Featured in</h3>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {featuredIn.map((p) => (
                  <li key={p.url}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-[17px] font-semibold text-ink-2 transition-colors hover:text-accent"
                    >
                      {p.outlet.split(" - ")[0]}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#press" className="text-[13px] font-medium text-accent hover:underline">
                    All {press.length} articles →
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
