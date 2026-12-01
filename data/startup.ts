// MiaCortex - student startup (FPT University EXE201). Figures are public-safe and dated.
export const startup = {
  // Founding team (public on miacortex.com/team). `me` marks the site owner.
  team: [
    { name: "Nguyễn Vũ Minh Ánh", role: "Founder & CEO", focus: "Founded MiaCortex; product vision and the Socratic teaching method" },
    { name: "Hà Cao Phúc", role: "Co-Founder · Project Lead · AI & Cloud", focus: "Project coordination and roadmap, the AI tutor and server infrastructure", me: true },
    { name: "Lê Hoàng Minh", role: "CTO", focus: "Product engineering and technical quality, website and SEO" },
    { name: "Lê Ngọc Thương", role: "CPO", focus: "User experience, lesson content and user interviews" },
    { name: "Nguyễn Anh Tường Vy", role: "CMO", focus: "Customer acquisition, content, community and brand" },
    { name: "Trần Tấn Phát", role: "CFO", focus: "Finance, budgeting, metrics and revenue" },
    { name: "Phan Đức Hưng", role: "COO", focus: "Operations, direct sales and customer care" },
  ] as { name: string; role: string; focus: string; me?: boolean }[],
  mentor: "Dr. Phan Thị Diệu Hà, FPT University",
  name: "MiaCortex",
  slogan: "Ask the right question. Find your own answer.",
  role: "Co-Founder · Project Lead (AI & Cloud)",
  period: "2026 - present",
  logo: "/media/startup/logo.jpg",
  links: [
    { label: "miacortex.com", href: "https://miacortex.com" },
    { label: "TikTok", href: "https://www.tiktok.com/@miacortex_learning" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61594662837078" },
  ],
  pitch:
    "MiaCortex is a Vietnamese-language platform for learning Python and algorithms with a Socratic AI tutor. Instead of handing out solutions, the tutor “Mia” asks guiding questions and gives pseudocode-level hints, so learners build problem-solving skills rather than copy answers. In our validation survey of 62 IT students, 94% reported struggling when self-studying algorithms and 87% were willing to try a tutor that teaches thinking instead of answers.",
  features: [
    "Socratic AI tutor that never reveals the full solution - guiding questions, hints and “why is my code wrong?” feedback",
    "In-browser Python IDE (Pyodide/WebAssembly) with auto-grading and a step-by-step variable visualiser",
    "220+ Vietnamese exercises organised into 9 learning paths, plus XP, streaks and leaderboards",
    "AI mock interview: CV scoring, voice or text interview, and a scored feedback report",
    "Weekly Cup - free online coding contests with prizes, graded by Judge0",
  ],
  contribution: [
    "Lead the 7-member founding team's project execution: planning, milestones, mentor and course check-ins",
    "Designed and built the AI layer - Socratic tutor prompting, code hints, CV scoring and the mock-interview pipeline (LLM + speech-to-text / text-to-speech)",
    "Own cloud infrastructure and deployment on Google Cloud (Docker), funded by the Google for Startups Cloud Program",
  ],
  stack: ["Next.js", "React", "Tailwind", "Monaco", "Pyodide", "Prisma", "Gemini 2.5 Flash-Lite", "Google Cloud TTS/STT", "Judge0", "Docker", "Google Cloud"],
  metrics: [
    { value: "Live", label: "in production since Apr 2026" },
    { value: "220+", label: "Vietnamese Python / DSA exercises" },
    { value: "12", label: "paying Pro customers (Oct 2026)" },
    { value: "$2,000", label: "Google for Startups Cloud credits" },
    { value: "10.3K", label: "fanpage views in 30 days (+276%)" },
    { value: "Top 15", label: "StartUp DECIC 2026 (HaUI)" },
  ],
  video: {
    src: "/media/startup/miacortex_tvc.mp4",
    poster: "/media/startup/tvc_poster.jpg",
    label: "Watch the 60-second TVC",
    caption: "MiaCortex brand TVC (Vietnamese, with subtitles)",
  },
  screens: [
    { src: "/media/startup/tutor.jpg", caption: "Socratic AI tutor “Mia” guiding a learner on Two Sum" },
    { src: "/media/startup/ide.jpg", caption: "In-browser Python IDE with auto-grading" },
    { src: "/media/startup/interview.jpg", caption: "AI mock interview" },
    { src: "/media/startup/home.jpg", caption: "Landing page - miacortex.com" },
    { src: "/media/startup/contest.jpg", caption: "Weekly Cup coding contest" },
    { src: "/media/startup/dashboard.jpg", caption: "Learner dashboard with XP and streaks" },
  ],
  milestones: [
    { date: "Apr 2026", text: "Platform launched at miacortex.com (web + installable PWA)" },
    { date: "Jun 2026", text: "Customer-discovery survey with 62 IT students validates the problem" },
    { date: "2026", text: "Accepted into the Google for Startups Cloud Program (US$2,000 credits)" },
    { date: "2026", text: "Top 15 - StartUp DECIC 2026, Hanoi University of Industry" },
    { date: "Oct 2026", text: "First revenue: 12 Pro subscribers; MVP milestone completed (EXE201)" },
    { date: "Oct 2026", text: "Launched Weekly Cup, a free recurring coding contest" },
  ],
};
