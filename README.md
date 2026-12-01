# Cao-Phuc Ha — Academic Portfolio

Personal academic homepage of **Cao-Phuc Ha (Hà Cao Phúc)**, AI undergraduate researcher at FPT University.
Static site built with Next.js 14 + Tailwind CSS, exported to plain HTML and hosted on GitHub Pages.

Sections: About · News · Publications · Research projects · Startup (MiaCortex) · Honors & Awards · Experience & Education · Press & Moments · Contact.

---

## Cập nhật nội dung (không cần sửa giao diện)

Toàn bộ nội dung nằm trong thư mục [`data/`](data/):

| File | Nội dung |
|---|---|
| `data/profile.ts` | Tên, chức danh, bio, link (Scholar, ORCID…), thông báo đầu trang, link CV, `siteUrl` |
| `data/news.ts` | Tin mới — thêm dòng mới lên **đầu** mảng. `**chữ đậm**` được hỗ trợ |
| `data/publications.ts` | Bài báo — tên bạn tự in đậm. Thêm `links: [{ label: "DOI", href: "..." }]` khi bài có DOI/PDF |
| `data/projects.ts` | Dự án nghiên cứu, ảnh, video demo |
| `data/startup.ts` | MiaCortex |
| `data/awards.ts` | Giải thưởng (tự nhóm theo năm) |
| `data/experience.ts` | Kinh nghiệm, học vấn, talk, kỹ năng |
| `data/press.ts` | Báo chí + ảnh hoạt động (gallery) |

Ảnh/video đặt trong `public/media/...` và tham chiếu bằng đường dẫn bắt đầu bằng `/media/...`.
Nên nén trước khi thêm: ảnh ≤ 1600px (JPG ~80%), video 720p H.264, mỗi file < 10 MB.

## Chạy thử trên máy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # xuất site tĩnh ra thư mục out/
```

## Deploy (GitHub Pages)

Site chạy tại **https://highptest1-36.github.io**, host miễn phí trên GitHub Pages từ repo `highptest1-36/highptest1-36.github.io`. Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) tự build và deploy mỗi lần push lên `main`. Repo → **Settings → Pages → Source: GitHub Actions**.

Workflow tự đọc địa chỉ site từ cài đặt Pages (`actions/configure-pages`), nên khi đổi tên repo hay thêm tên miền **không cần sửa code** đường dẫn. Các repo khác có Pages vẫn chạy ở `https://highptest1-36.github.io/<tên-repo>`.

### Chuyển sang tên miền riêng sau này (vd `phuchc.space` hoặc `me.phuchc.space`)

1. Tạo file `public/CNAME` chứa tên miền; sửa link trong header `cv/cv.html` rồi chạy `python cv/build_cv.py`.
2. DNS tại Hostinger:
   - Tên miền con `me`: thêm `CNAME me → highptest1-36.github.io`.
   - Tên miền gốc `@`: 4 bản ghi A → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (thay cho IP server cũ). Giữ nguyên các bản ghi `manager`.
3. Repo → Settings → Pages → Custom domain: nhập tên miền → Save → tick **Enforce HTTPS**.
4. Push lên `main`.

## SEO & tìm kiếm (Google, Bing, ChatGPT, Perplexity…)

Site tự sinh từ dữ liệu trong `data/`:

- Thẻ meta, Open Graph và dữ liệu cấu trúc **schema.org** (`Person`, `ProfilePage`, `ScholarlyArticle`, `NewsArticle`) — giúp Google hiểu các tên `Hà Cao Phúc` / `Cao-Phuc Ha` / `Ha Cao Phuc` là cùng một người.
- `/sitemap.xml`, `/robots.txt` (cho phép mọi bot, kể cả bot AI) và `/llms.txt` (bản tóm tắt cho trợ lý AI).

Việc cần làm một lần để được lập chỉ mục nhanh:

1. **Google Search Console** → thêm property dạng *URL prefix* `https://highptest1-36.github.io/` → chọn xác minh bằng *HTML tag* → copy giá trị `content="..."` vào `googleSiteVerification` trong `data/profile.ts` → push → bấm Verify → mục *Sitemaps* gửi `sitemap.xml` → *URL Inspection* → *Request indexing*.
2. **Bing Webmaster Tools** (nguồn cho ChatGPT Search, Copilot): có thể *Import from Google Search Console*, hoặc dán mã vào `bingSiteVerification`.
3. Gắn link site vào mọi hồ sơ: Google Scholar (Homepage), ORCID (Websites), ResearchGate, LinkedIn, GitHub profile, bio TikTok/Facebook, website MiaCortex. Liên kết hai chiều giúp Google nối các hồ sơ thành một người.

## Ghi chú

- `repo_achievement/`, `image/`, `video/` là tư liệu gốc, **không** được đưa lên GitHub (xem `.gitignore`) vì chứa giấy tờ cá nhân (mã số sinh viên, email chấp nhận bài…).
- Bộ đếm lượt truy cập ở chân trang dùng dịch vụ miễn phí [Abacus](https://abacus.jasoncameron.dev) (`components/VisitCounter.tsx`): mỗi phiên trình duyệt tính 1 lượt, không tính khi chạy ở máy (localhost). Xem số hiện tại: https://abacus.jasoncameron.dev/get/pf-7k2m9q/visits
