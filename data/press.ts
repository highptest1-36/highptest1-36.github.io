import type { GalleryItem, PressItem } from "./types";

export const press: PressItem[] = [
  {
    title: "Khát vọng chinh phục tri thức của hai sinh viên xuất sắc",
    outlet: "VOV2",
    date: "Nov 11, 2026",
    url: "https://vov2.vov.vn/giao-duc-dao-tao/khat-vong-chinh-phuc-tri-thuc-cua-hai-sinh-vien-xuat-sac-61560.vov2",
    lang: "VI",
  },
  {
    title: "Bỏ học đại học làm streamer, chàng sinh viên trở lại giảng đường với 10 công trình nghiên cứu quốc tế",
    outlet: "Một Thế Giới",
    date: "Nov 3, 2026",
    url: "https://1thegioi.vn/bo-hoc-dai-hoc-lam-streamer-chang-sinh-vien-tro-lai-giang-duong-voi-10-cong-trinh-nghien-cuu-quoc-te-260877.html",
    lang: "VI",
  },
  {
    title: "Từ gap year để theo đuổi truyền thông sáng tạo đến 10 công bố khoa học quốc tế của nam sinh FPTU",
    outlet: "Ngày Nay",
    date: "Oct 24, 2026",
    url: "https://ngaynay.vn/tu-gap-year-de-theo-duoi-truyen-thong-sang-tao-den-10-cong-bo-khoa-hoc-quoc-te-cua-nam-sinh-fptu-post177494.html",
    lang: "VI",
  },
  {
    title: "Hà Cao Phúc: Sinh viên Trường Đại học FPT ghi dấu ấn với 10 công bố khoa học trong chưa đầy một năm",
    outlet: "FPT University HCMC",
    date: "2026",
    url: "https://daihoc.fpt.edu.vn/hcm/cao-ha-phuc-sinh-vien-truong-dai-hoc-fpt-ghi-dau-an-voi-10-cong-bo-khoa-hoc-trong-chua-day-mot-nam/",
    lang: "VI",
  },
  {
    title: "Sinh viên Trường Đại học FPT đạt công bố Q1 — Tạp chí IEEE Access với nghiên cứu về Trí tuệ nhân tạo",
    outlet: "FPT University HCMC",
    date: "2026",
    url: "https://daihoc.fpt.edu.vn/hcm/sinh-vien-truong-dai-hoc-fpt-dat-cong-bo-q1-tap-chi-ieee-access-voi-nghien-cuu-ve-tri-tue-nhan-tao/",
    lang: "VI",
  },
  {
    title: "Sinh viên ngành Trí tuệ nhân tạo FPTU ghi dấu ấn nghiên cứu nổi bật trong học kỳ Spring 2026",
    outlet: "FPT University HCMC",
    date: "2026",
    url: "https://daihoc.fpt.edu.vn/hcm/sinh-vien-nganh-tri-tue-nhan-tao-fptu-ghi-dau-an-nghien-cuu-noi-bat-trong-hoc-ky-spring-2026/",
    lang: "VI",
  },
  {
    title: "HSU Vibe Coding Talents 2025 — Đấu trường trí tuệ của thế hệ lập trình viên AI",
    outlet: "Hoa Sen University",
    date: "Oct 14, 2025",
    url: "https://www.hoasen.edu.vn/hsu-vibe-coding-talents-2025-dau-truong-tri-tue-cua-the-he-lap-trinh-vien-ai/",
    lang: "VI",
  },
];

const G = "/media/gallery/";

export const gallery: GalleryItem[] = [
  { src: G + "gdg_research101.jpg", caption: "Speaker — “Research 101”, GDG on Campus FPTU (2026)" },
  { src: G + "eidt_2026.jpg", caption: "EIDT 2026 — PTIT, Hanoi" },
  { src: G + "icise_2026.jpg", caption: "ATC 2026 — ICISE, Quy Nhon" },
  { src: G + "rtis_2025.jpg", caption: "RTIS 2025 — with Dr. Phu-Nguyen Le" },
  { src: G + "ute_2025.jpg", caption: "3rd Prize — HCMUTE × Fujikura 2025" },
  { src: G + "rmit_2025.jpg", caption: "NAB Innovation Award — RMIT Hackathon 2025" },
  { src: G + "hsu_2025.jpg", caption: "2nd Prize — HSU Vibe Coding Talents 2025" },
  { src: G + "swin_2026.jpg", caption: "Pitching at Swin Hackathon 2026" },
  { src: G + "oai_2025.jpg", caption: "Olympiad in AI HCMC 2025" },
  { src: G + "capstone_2024.jpg", caption: "Outstanding Paper — Global Capstone Conference 2024" },
  { src: G + "sudocode_2024.jpg", caption: "Mentor — Sudo Code 2024 (GDG HCMC)" },
  { src: G + "io_extended.jpg", caption: "Google I/O Extended HCMC" },
];
