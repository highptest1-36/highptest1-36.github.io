import type { TimelineItem } from "./types";

export const experience: TimelineItem[] = [
  {
    period: "2026 - present",
    title: "Co-Founder & Project Lead (AI & Cloud)",
    org: "MiaCortex - Socratic AI tutor for learning Python",
    detail: ["Lead project execution for a 7-member team; built the AI tutor, mock-interview pipeline and Google Cloud infrastructure."],
  },
  {
    period: "Jan 2026 - May 2026",
    title: "On-the-Job Training (Internship)",
    org: "Viet Dynamic Joint Stock Company",
    location: "Ho Chi Minh City",
  },
  {
    period: "2025 - present",
    title: "Undergraduate Researcher",
    org: "Advised by Dr. Phu-Nguyen Le",
    detail: [
      "Real-time UAV perception and navigation: small-object detection, night-time adaptation and safe deep-RL flight (IEEE Access, CMC, RTIS 2025, TAIMMA 2027).",
      "Vision-based lane keeping with sliding mode control (EIDT 2025, CMC).",
      "Explainable AI for bearing-fault diagnosis and prognostics (IEEE Access; EIDT, SIMC, ATC 2026).",
      "Robust multimodal human action recognition under missing sensors (IASC).",
    ],
  },
  {
    period: "Mar 2025 - Apr 2025",
    title: "AI Developer - Virtual Assistant for FPT",
    org: "FPT University project",
    detail: ["Offline voice assistant on Jetson Orin Nano: speech recognition + RAG over university documents, with camera-based gesture/object recognition."],
  },
  {
    period: "2023 - present",
    title: "Autonomous Vehicle Developer",
    org: "Student racing teams - UIT Car Racing, HCMUTE × Fujikura",
    detail: ["Lane following, PID/sliding-mode control and obstacle avoidance; Unity simulation to Jetson Nano deployment."],
  },
  {
    period: "Jul 2024 - Nov 2024",
    title: "Academic Team Member",
    org: "Women Techmakers - Google Developer Group HCMC",
    detail: ["Mentored AI learners and designed exercises for Sudo Code 2024; supported DevFest 2024."],
  },
];

export const education: TimelineItem[] = [
  {
    period: "2023 - present",
    title: "B.Sc. in Artificial Intelligence",
    org: "FPT University, Ho Chi Minh City",
    detail: ["Honorable Student of the Trimester (“Sinh viên Giỏi”), Fall 2025.", "Google Developer Student Club member (2023-2024)."],
  },
];

export const talks = [
  { date: "Oct 2026", title: "Research 101 (invited speaker)", venue: "GDG on Campus FPT University HCMC" },
  { date: "Nov 2026", title: "Paper presentations", venue: "SIMC 2026 (HUB) · EIDT 2026 (PTIT)" },
  { date: "Nov 2025", title: "Paper presentations", venue: "EIDT 2025 (HCMC Open University) · RTIS 2025" },
  { date: "2024", title: "Mentor, Sudo Code 2024", venue: "GDG HCMC / Women Techmakers" },
];

export const skills = [
  { group: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "Ultralytics YOLO", "Vision Transformers", "LLMs & RAG", "LangChain"] },
  { group: "Computer vision & robotics", items: ["OpenCV", "Object detection", "Lane detection", "Sliding mode / PID control", "Unity simulation", "PX4 / Pixhawk"] },
  { group: "Edge & hardware", items: ["NVIDIA Jetson Nano / Orin Nano", "TensorRT", "Arduino", "Raspberry Pi"] },
  { group: "Engineering & cloud", items: ["Python", "FastAPI", "Next.js", "Docker", "Git", "Google Cloud (Vertex AI)", "Linux"] },
];
