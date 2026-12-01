import { FaGithub, FaLinkedin, FaOrcid, FaResearchgate, FaFacebook, FaTiktok } from "react-icons/fa";
import { SiGooglescholar } from "react-icons/si";

// Icon for each entry in profile.links (matched by label).
export const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Google Scholar": SiGooglescholar,
  ORCID: FaOrcid,
  ResearchGate: FaResearchgate,
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Facebook: FaFacebook,
  TikTok: FaTiktok,
};
