import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteNav } from "@/components/shell/SiteNav";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { family } from "@/lib/content";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
});

// The editorial display face for Canvas headlines (SIL OFL, bundled like
// Inter so the build never reaches for the network).
// Resolve the canonical site URL from the build environment so social
// previews resolve to the right domain (og:image must be absolute). Vercel
// exposes the production domain as `VERCEL_PROJECT_PRODUCTION_URL` and the
// per-deployment host as `VERCEL_URL`. Set `NEXT_PUBLIC_SITE_URL` to pin a
// custom domain (e.g. https://palmaboard.com) once it's live.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://palmaboard.com");

const DESCRIPTION =
  "Palma Canvas is a free, local-first board for art direction: pull references in from Behance, Instagram, Pinterest and the rest, sort them into frames, read their palette and export the board as it looks. Plus PalmaNote for writing. No account or subscription.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // The family page says the family's name; every product page appends it,
    // so a shared tab or search result always shows which house it belongs to.
    default: `${family.name}: ${family.tagline.replace(/\.$/, "")}`,
    template: `%s · ${family.name}`,
  },
  description: DESCRIPTION,
  applicationName: family.name,
  keywords: [
    "Palmaboard",
    "Palma Canvas",
    "PalmaNote",
    "offline moodboard app",
    "art direction",
    "moodboarding",
    "Behance",
    "Pinterest board alternative",
    "storyboard app",
    "moodboard",
    "reference board",
    "visual direction",
    "designers",
    "graphic design",
    "product design",
    "interior design",
    "UI design",
    "note taking",
    "motion design",
    "3D design",
    "local-first",
    "creative workspace",
    "Tolu Olusesan",
  ],
  authors: [{ name: family.maker }],
  creator: family.maker,
  // OG/Twitter images come from the file-convention `opengraph-image.png` /
  // `twitter-image.png` in this folder (with matching `.alt.txt`), so they stay
  // the single source of truth — no `images` array needed here.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: family.name,
    title: `${family.name}: ${family.tagline}`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${family.name}: ${family.tagline}`,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={inter.variable}
    >
      <body className="antialiased">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[14px] focus:text-paper"
        >
          Skip to content
        </a>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
