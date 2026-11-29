// Core profile. Update SITE_URL after you create the GitHub Pages repository.
export const profile = {
  name: "Cao-Phuc Ha",
  shortName: "Cao-Phuc Ha",
  nameLocal: "Hà Cao Phúc",
  title: "AI Undergraduate Researcher",
  affiliation: "FPT University, Ho Chi Minh City",
  location: "Ho Chi Minh City, Vietnam",
  email: "caophucai@gmail.com",
  emailAcademic: "",
  photo: "/media/profile/avatar.jpg",
  // Put your up-to-date CV at /public/cv/Cao-Phuc_Ha_CV.pdf and set this to "/cv/Cao-Phuc_Ha_CV.pdf".
  cv: "/cv/Cao-Phuc_Ha_CV.pdf",
  // Set at build time by the deploy workflow (actions/configure-pages); fallback below.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://highptest1-36.github.io",
  ogImage: "/media/profile/avatar.jpg",
  lastUpdated: "November 2026",

  metaTitle: "AI Researcher · Computer Vision, UAVs & Autonomous Systems",
  metaDescription:
    "Cao-Phuc Ha (Hà Cao Phúc) — AI undergraduate researcher at FPT University working on efficient computer vision for UAVs, vision-based control for autonomous vehicles and explainable AI. 11 peer-reviewed papers incl. 2 Q1 journals; co-founder of MiaCortex.",
  keywords: [
    "Cao-Phuc Ha",
    "Hà Cao Phúc",
    "FPT University",
    "computer vision",
    "UAV small object detection",
    "autonomous vehicles",
    "edge AI",
    "Jetson",
    "explainable AI",
    "MiaCortex",
  ],

  announcement: "",

  bio: [
    "I am an undergraduate researcher in **Artificial Intelligence at FPT University, Ho Chi Minh City**. My work focuses on **efficient, real-world AI for autonomous systems** — small-object detection from UAV imagery, vision-based control for self-driving vehicles, and explainable models for predictive maintenance — with an emphasis on models that run in real time on embedded hardware such as NVIDIA Jetson.",
    "Under the guidance of **Dr. Phu-Nguyen Le**, I have co-authored **11 peer-reviewed papers** since 2025, including **two Q1 journal articles** (IEEE Access; Journal of King Saud University – Computer and Information Sciences), a journal article in Computers, Materials & Continua, and papers at Springer- and EAI-published international conferences.",
    "Beyond research, I build and compete: I have placed in national autonomous-car and AI competitions and hackathons, and I co-founded **MiaCortex**, a Socratic AI tutor that teaches Vietnamese students to think through code rather than copy answers.",
    "My path has not been a straight line — I paused university for a year to work as a content creator before returning with a much clearer sense of purpose. That story has been featured by VOV2, Một Thế Giới and Ngày Nay.",
  ],

  interests: [
    "Computer Vision",
    "Small-Object Detection (UAV)",
    "Autonomous Vehicles & Control",
    "Edge / Embedded AI",
    "Explainable AI",
    "Multimodal Learning",
    "Predictive Maintenance",
    "Remote Sensing for Agriculture",
  ],

  stats: [
    { label: "Papers", value: "11" },
    { label: "Q1 journals", value: "2" },
    { label: "Competition prizes", value: "8+" },
    { label: "Startup", value: "1" },
  ],

  links: [
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=4-UzGQwAAAAJ" },
    { label: "ORCID", href: "https://orcid.org/0009-0004-7024-5166" },
    { label: "ResearchGate", href: "https://www.researchgate.net/profile/Cao-Phuc-Ha" },
    { label: "GitHub", href: "https://github.com/highptest1-36" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/phucha04/" },
    { label: "Facebook", href: "https://www.facebook.com/ha.cao.phuc.2024/" },
    { label: "TikTok", href: "https://www.tiktok.com/@phuchacao" },
  ],

  contactNote:
    "I'm happy to hear about research collaborations, internships, project partnerships or speaking invitations. Email is the fastest way to reach me.",
};
