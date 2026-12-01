import { HiMail, HiAcademicCap, HiDownload } from "react-icons/hi";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { SOCIAL_ICONS } from "./socialIcons";
import { Section } from "./ui";

export default function Contact() {
  return (
    <Section id="contact" title="Contact" kicker="Let's collaborate" className="border-t border-line">
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5 text-[15px] leading-7">
          <p>{profile.contactNote}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 dark:text-slate-900"
            >
              <HiMail className="h-4 w-4" /> {profile.email}
            </a>
            {profile.cv && (
              <a
                href={asset(profile.cv)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink-2 hover:border-accent hover:text-accent"
              >
                <HiDownload className="h-4 w-4" /> Curriculum Vitae
              </a>
            )}
          </div>
          {profile.emailAcademic && (
            <p className="flex items-center gap-2">
              <HiAcademicCap className="h-5 w-5 text-accent" />
              <a className="link" href={`mailto:${profile.emailAcademic}`}>
                {profile.emailAcademic}
              </a>
            </p>
          )}
          <p className="text-[13.5px] text-ink-3">Based in {profile.location}.</p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {profile.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.label];
            return (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex items-center gap-2.5 whitespace-nowrap px-3 py-3 text-[14px] font-medium text-ink-2 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {Icon && <Icon className="h-5 w-5 shrink-0" />}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
