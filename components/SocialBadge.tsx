import { FaGithub } from "react-icons/fa";
import { asset } from "@/lib/asset";

// Colour logo for each entry in profile.links (matched by label).
// Image badges live in /public/media/icons; the rest are drawn in the brand colour.
const BADGES: Record<string, { img?: string; color?: string; text?: boolean; Icon?: React.ComponentType<{ className?: string }> }> = {
  "Google Scholar": { img: "/media/icons/scholar.png" },
  ORCID: { img: "/media/icons/orcid.png" },
  ResearchGate: { color: "#00CCBB", text: true },
  GitHub: { color: "#181717", Icon: FaGithub },
  LinkedIn: { img: "/media/icons/linkedin.png" },
  Facebook: { img: "/media/icons/facebook.png" },
  TikTok: { img: "/media/icons/tiktok.png" },
};

export default function SocialBadge({ label, size = 28 }: { label: string; size?: number }) {
  const b = BADGES[label];
  const box = { width: size, height: size };
  if (b?.img) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(b.img)} alt="" aria-hidden width={size} height={size} style={box} className="shrink-0 rounded-full dark:ring-1 dark:ring-white/15" />;
  }
  if (b?.text) {
    // ResearchGate wordmark: "R" with a superscript "G"
    return (
      <span
        aria-hidden
        style={{ ...box, backgroundColor: b.color, fontSize: size * 0.42 }}
        className="flex shrink-0 items-center justify-center rounded-full font-bold leading-none text-white dark:ring-1 dark:ring-white/15"
      >
        R<span style={{ fontSize: "0.62em", transform: "translateY(-0.45em)" }}>G</span>
      </span>
    );
  }
  if (b?.Icon) {
    const Icon = b.Icon;
    return (
      <span aria-hidden style={{ ...box, backgroundColor: b.color }} className="grid shrink-0 place-items-center rounded-full text-white dark:ring-1 dark:ring-white/15">
        <Icon className="h-[55%] w-[55%]" />
      </span>
    );
  }
  return (
    <span aria-hidden style={box} className="grid shrink-0 place-items-center rounded-full bg-accent text-[11px] font-bold text-white">
      {label.slice(0, 2)}
    </span>
  );
}
