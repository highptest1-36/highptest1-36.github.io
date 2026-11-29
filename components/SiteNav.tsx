"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { HiMenu, HiX, HiSun, HiMoon } from "react-icons/hi";
import { profile } from "@/data/profile";

const NAV = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "publications", label: "Publications" },
  { id: "research", label: "Research" },
  { id: "startup", label: "Startup" },
  { id: "awards", label: "Awards" },
  { id: "experience", label: "Experience" },
  { id: "press", label: "Media" },
  { id: "contact", label: "Contact" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#about" className="font-serif text-lg font-semibold text-ink">
          {profile.shortName}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active === n.id ? "text-accent" : "text-ink-3 hover:text-ink"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            aria-label="Toggle dark mode"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-md p-2 text-ink-3 hover:bg-surface-2 hover:text-ink"
          >
            {mounted && resolvedTheme === "dark" ? <HiSun className="h-5 w-5" /> : <HiMoon className="h-5 w-5" />}
          </button>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 text-ink-3 hover:bg-surface-2 lg:hidden"
          >
            {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <ul className="grid grid-cols-3 gap-1 border-t border-line px-5 py-3 lg:hidden">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2 text-sm text-ink-2 hover:bg-surface-2"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
