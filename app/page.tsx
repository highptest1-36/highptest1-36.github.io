import SiteNav from "@/components/SiteNav";
import Intro from "@/components/Intro";
import News from "@/components/News";
import Publications from "@/components/Publications";
import Projects from "@/components/Projects";
import Startup from "@/components/Startup";
import Awards from "@/components/Awards";
import Experience from "@/components/Experience";
import Press from "@/components/Press";
import Contact from "@/components/Contact";
import VisitCounter from "@/components/VisitCounter";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Intro />
        <News />
        <Publications />
        <Projects />
        <Startup />
        <Awards />
        <Experience />
        <Press />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-[13px] text-ink-3">
        <p>
          © {new Date().getFullYear()} {profile.displayName} · Last updated {profile.lastUpdated}
        </p>
        <VisitCounter />
      </footer>
    </>
  );
}
