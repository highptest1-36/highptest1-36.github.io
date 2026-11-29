import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import { buildJsonLd, site } from "@/lib/seo";

const sans = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin", "vietnamese"], variable: "--font-serif", display: "swap" });

const description = profile.metaDescription;
const brand = `${profile.displayName} · ${profile.nameLocal}`;
const fullTitle = `${brand} - ${profile.metaTitle}`;
const ogImage = `${site}${profile.ogImage}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${site}/`),
  title: fullTitle,
  description,
  keywords: profile.keywords,
  authors: [{ name: profile.name, url: `${site}/` }],
  creator: profile.name,
  alternates: { canonical: `${site}/`, types: { "text/plain": `${site}/llms.txt` } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    ...(profile.googleSiteVerification ? { google: profile.googleSiteVerification } : {}),
    ...(profile.bingSiteVerification ? { other: { "msvalidate.01": profile.bingSiteVerification } } : {}),
  },
  openGraph: {
    title: fullTitle,
    description,
    url: `${site}/`,
    siteName: brand,
    type: "profile",
    firstName: "Phúc",
    lastName: "Hà",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    images: [{ url: ogImage, alt: brand }],
  },
  twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
};

const jsonLd = buildJsonLd();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
