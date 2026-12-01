// Structured data (schema.org JSON-LD) and plain-text summaries for search engines and AI assistants.
// Everything is generated from /data, so it stays in sync with the visible page.
import { profile } from "@/data/profile";
import { publications } from "@/data/publications";
import { awards, certificates } from "@/data/awards";
import { press } from "@/data/press";
import { startup } from "@/data/startup";
import { experience, education } from "@/data/experience";

const strip = (s: string) => s.replace(/\*\*/g, "");
// GitHub Pages may report an http:// URL before HTTPS is enforced; always publish https.
export const site = profile.siteUrl.replace(/^http:\/\//, "https://").replace(/\/$/, "");
const personId = `${site}/#person`;
const shortOutlet = (o: string) => o.split(" - ")[0].split(" · ")[0];
const miacortexUrl = "https://miacortex.com";

export function buildJsonLd() {
  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    nickname: profile.englishName,
    alternateName: profile.alternateNames,
    givenName: "Phúc",
    additionalName: "Cao",
    familyName: "Hà",
    url: `${site}/`,
    image: `${site}${profile.photo}`,
    email: `mailto:${profile.email}`,
    jobTitle: profile.title,
    description: profile.metaDescription,
    nationality: { "@type": "Country", name: "Vietnam" },
    homeLocation: { "@type": "Place", name: profile.location },
    affiliation: { "@type": "CollegeOrUniversity", name: "FPT University", url: "https://daihoc.fpt.edu.vn" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "FPT University" },
    knowsAbout: profile.interests,
    knowsLanguage: ["vi", "en"],
    award: awards.map((a) => `${a.title} - ${a.event} (${a.year})`),
    sameAs: profile.links.map((l) => l.href),
    subjectOf: press.map((p) => ({
      "@type": p.kind === "social" ? "SocialMediaPosting" : "NewsArticle",
      headline: p.title,
      url: p.url,
      inLanguage: p.lang === "EN" ? "en" : "vi",
      ...(p.isoDate ? { datePublished: p.isoDate } : {}),
      publisher: { "@type": "Organization", name: shortOutlet(p.outlet) },
      about: { "@id": personId },
    })),
  };

  const articles = publications.map((p) => ({
    "@type": "ScholarlyArticle",
    headline: p.title,
    name: p.title,
    datePublished: String(p.year),
    author: p.authors
      .filter((a) => a !== "…" && a !== "et al.")
      .map((a) => (a === profile.name ? { "@id": personId } : { "@type": "Person", name: a })),
    isPartOf: { "@type": p.type === "journal" ? "Periodical" : "Event", name: p.venue },
    ...(p.publisher ? { publisher: { "@type": "Organization", name: p.publisher } } : {}),
    ...(p.topics ? { keywords: p.topics.join(", ") } : {}),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        url: `${site}/`,
        name: `${profile.displayName} · ${profile.nameLocal}`,
        inLanguage: ["en", "vi"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${site}/#profilepage`,
        url: `${site}/`,
        name: `${profile.displayName} · ${profile.nameLocal} - ${profile.metaTitle}`,
        isPartOf: { "@id": `${site}/#website` },
        mainEntity: { "@id": personId },
        dateModified: new Date().toISOString().slice(0, 10),
      },
      person,
      {
        "@type": "Organization",
        name: startup.name,
        url: miacortexUrl,
        slogan: startup.slogan,
        founder: startup.team
          .filter((m) => /founder/i.test(m.role))
          .map((m) => (m.me ? { "@id": personId } : { "@type": "Person", name: m.name, jobTitle: m.role })),
        member: startup.team.filter((m) => !/founder/i.test(m.role)).map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role })),
        sameAs: startup.links.map((l) => l.href),
      },
      ...articles,
    ],
  };
}

// https://llmstxt.org - a concise, factual Markdown summary for AI assistants and answer engines.
export function buildLlmsTxt() {
  const L: string[] = [];
  L.push(`# ${profile.displayName} · ${profile.nameLocal}`, "");
  L.push(`> ${profile.metaDescription}`, "");
  L.push(`Also written as: ${profile.alternateNames.join(", ")}.`, "");
  L.push("## About", "");
  profile.bio.forEach((b) => L.push(strip(b), ""));
  L.push(profile.bioVi, "");
  L.push("## Roles and education", "");
  experience.forEach((e) => L.push(`- ${e.title}, ${e.org} (${e.period})`));
  education.forEach((e) => L.push(`- ${e.title}, ${e.org} (${e.period})`));
  L.push("", "## Research interests", "", profile.interests.join(", "), "");
  L.push("## Publications", "");
  publications.forEach((p) =>
    L.push(
      `- ${p.title}. ${p.authors.join(", ")}. ${p.venue}${p.publisher ? ` (${p.publisher})` : ""}, ${p.year}. ${p.status}${p.rank ? ` · ${p.rank}` : ""}.`
    )
  );
  L.push("", "## Honors and awards", "");
  awards.forEach((a) => L.push(`- ${a.title} - ${a.event}${a.organizer ? `, ${a.organizer}` : ""} (${a.date})`));
  L.push("", "## Certificates", "");
  certificates.forEach((c) => L.push(`- ${c.title} - ${c.issuer} (${c.date})`));
  L.push("", `## Startup: ${startup.name}`, "", `${startup.role}. ${strip(startup.pitch)}`, "");
  L.push(`Founding team: ${startup.team.map((m) => `${m.name} (${m.role})`).join("; ")}. Mentor: ${startup.mentor}.`, "");
  startup.links.forEach((l) => L.push(`- ${l.label}: ${l.href}`));
  L.push("", "## Press coverage", "");
  press.forEach((p) => L.push(`- [${p.title}](${p.url}) - ${p.outlet}, ${p.date}`));
  L.push("", "## Links", "");
  L.push(`- Website: ${site}/`, `- CV (PDF): ${site}${profile.cv}`, `- Email: ${profile.email}`);
  profile.links.forEach((l) => L.push(`- ${l.label}: ${l.href}`));
  L.push("");
  return L.join("\n");
}
