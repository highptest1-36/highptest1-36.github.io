// Core profile. Update SITE_URL after you create the GitHub Pages repository.
export const profile = {
  name: "Cao-Phuc Ha", // name used on publications, Scholar and ORCID - keep unchanged
  englishName: "Felix",
  displayName: "Cao-Phuc (Felix) Ha",
  shortName: "Cao-Phuc (Felix) Ha",
  nameLocal: "Hà Cao Phúc",
  // Other spellings people search for - used in search-engine metadata.
  alternateNames: ["Felix Ha", "Felix Cao-Phuc Ha", "Cao-Phuc (Felix) Ha", "Felix Hà Cao Phúc", "Hà Cao Phúc", "Ha Cao Phuc", "Cao Phuc Ha", "Phuc Ha Cao", "Phúc Hà Cao", "C.-P. Ha", "PhucHC"],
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
  lastUpdated: "December 2026",

  metaTitle: "AI Researcher · Computer Vision, UAVs & Autonomous Systems",
  metaDescription:
    "Cao-Phuc (Felix) Ha · Hà Cao Phúc - AI undergraduate researcher at FPT University HCMC working on efficient computer vision for UAVs, vision-based control for autonomous vehicles and explainable AI. 22 peer-reviewed papers incl. 3 Q1 journals; co-founder of MiaCortex; featured by VietNamNet, Tiền Phong and VOV2.",
  keywords: [
    "Cao-Phuc Ha",
    "Felix Ha",
    "Felix Ha AI researcher",
    "Felix Ha FPT University",
    "Hà Cao Phúc",
    "Ha Cao Phuc",
    "Hà Cao Phúc FPT",
    "Hà Cao Phúc Đại học FPT",
    "Hà Cao Phúc streamer",
    "Hà Cao Phúc nghiên cứu AI",
    "Cao-Phuc Ha FPT University",
    "Cao-Phuc Ha VN-YOLO",
    "VN-YOLO",
    "FPT University AI research",
    "computer vision",
    "UAV small object detection",
    "autonomous vehicles",
    "sliding mode control lane keeping",
    "edge AI",
    "NVIDIA Jetson",
    "explainable AI",
    "MiaCortex",
    "Phu-Nguyen Le",
  ],

  // Short Vietnamese introduction (shown on the page, helps Vietnamese search).
  bioVi:
    "Hà Cao Phúc (tên tiếng Anh: Felix) là sinh viên nghiên cứu ngành Trí tuệ nhân tạo tại Trường Đại học FPT TP. Hồ Chí Minh, hướng nghiên cứu thị giác máy tính cho UAV, xe tự hành và AI có thể giải thích. Phúc là tác giả/đồng tác giả 22 công bố khoa học quốc tế (6 bài tạp chí, trong đó 3 bài Q1), đạt nhiều giải thưởng AI và xe tự hành, và là đồng sáng lập startup giáo dục MiaCortex.",

  // Search-engine ownership verification. Paste only the content="..." value.
  // Google Search Console → HTML tag;  Bing Webmaster Tools → HTML meta tag.
  googleSiteVerification: "",
  bingSiteVerification: "",

  announcement: "",

  bio: [
    "I'm Cao-Phuc Ha, or simply **Felix**, an undergraduate researcher in **Artificial Intelligence at FPT University, Ho Chi Minh City**. My work focuses on **efficient, real-world AI for autonomous systems** - small-object detection from UAV imagery, vision-based control for self-driving vehicles, and explainable models for predictive maintenance - with an emphasis on models that run in real time on embedded hardware such as NVIDIA Jetson.",
    "Under the guidance of **Dr. Phu-Nguyen Le**, I have co-authored **22 peer-reviewed papers** since 2025, including **six journal articles** - three in Q1 venues (two in IEEE Access, one in Journal of King Saud University - Computer and Information Sciences), two in Computers, Materials & Continua and one in Intelligent Automation & Soft Computing.",
    "Beyond research, I build and compete: I have placed in national autonomous-car and AI competitions and hackathons, and I co-founded **MiaCortex**, a Socratic AI tutor that teaches Vietnamese students to think through code rather than copy answers.",
    "My path has not been a straight line - I paused university for a year to work as a content creator before returning with a much clearer sense of purpose. That story has been featured by VietNamNet, Tiền Phong, VOV2, Một Thế Giới, Ngày Nay and Ybox.",
  ],

  interests: [
    "Computer Vision",
    "Small-Object Detection (UAV)",
    "Autonomous Vehicles & Control",
    "Edge / Embedded AI",
    "Explainable AI",
    "Multimodal Learning",
    "Reinforcement Learning for UAVs",
    "Predictive Maintenance",
    "Remote Sensing for Agriculture",
  ],

  stats: [
    { label: "Papers", value: "22" },
    { label: "Q1 journals", value: "3" },
    { label: "Honors & awards", value: "16" },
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
