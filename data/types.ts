// Shared content types. Edit files in /data to update the site — no UI code changes needed.

export type LinkItem = { label: string; href: string };

export type NewsItem = {
  date: string; // e.g. "Nov 2026"
  text: string; // supports **bold** markup
  highlight?: boolean;
};

export type Publication = {
  title: string;
  authors: string[]; // the site owner's name is auto-bolded
  venue: string; // full venue name
  venueShort: string; // badge text, e.g. "IEEE Access"
  type: "journal" | "conference";
  year: number;
  status: "Published" | "Accepted" | "In press";
  rank?: string; // e.g. "Q1", "Q2", "Scopus"
  publisher?: string; // e.g. "Springer LNNS"
  location?: string;
  note?: string; // e.g. "Best Paper Award"
  topics?: string[];
  links?: LinkItem[];
};

export type Project = {
  title: string;
  period?: string;
  summary: string;
  highlights?: string[];
  tech: string[];
  image: string; // "" renders a typographic cover
  videos?: { src: string; label: string }[];
  links?: LinkItem[];
  tag?: string;
};

export type Award = {
  title: string;
  event: string;
  organizer?: string;
  date: string;
  year: number;
  detail?: string;
  level?: "gold" | "silver" | "bronze" | "finalist" | "honor";
  images?: string[];
};

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  location?: string;
  detail?: string[];
  logo?: string;
};

export type PressItem = {
  title: string;
  outlet: string;
  date: string;
  url: string;
  lang: "VI" | "EN";
};

export type GalleryItem = { src: string; caption: string };
