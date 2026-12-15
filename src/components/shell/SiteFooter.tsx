"use client";

import type { ReactElement } from "react";
import { usePathname } from "next/navigation";
import { family, products, socials, type SocialId } from "@/lib/content";
import { CanvasMark } from "@/components/marks/CanvasMark";
import { NoteMark } from "@/components/marks/NoteMark";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const socialIcons: Record<SocialId, () => ReactElement> = {
  instagram: InstagramIcon,
  x: XIcon,
  behance: BehanceIcon,
  linkedin: LinkedInIcon,
};

/**
 * One footer for the whole family. It opens with the reach-out block rather
 * than a sitemap because there is no support desk behind this — mail goes
 * straight to the person who wrote the apps, and saying so is the useful
 * thing to lead with.
 */
export function SiteFooter() {
  // The watermark belongs to whichever app you are reading about — the page
  // signs off with the mark it spent the last five sections describing.
  const pathname = usePathname();
  const Watermark = pathname.startsWith("/note") ? NoteMark : CanvasMark;

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-[70rem] flex-col items-center px-6 py-14 sm:px-10 sm:py-16">
        <div className="flex items-center gap-3 text-[15px] text-ink">
          <a
            href={family.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Tolu Olusesan’s portfolio"
            className="pressable h-10 w-10 shrink-0 overflow-hidden rounded-full border border-line"
          >
            <img src="/images/tolu-headshot.jpg" alt="Tolu Olusesan" className="h-full w-full object-cover object-[50%_42%]" />
          </a>
          <p>
            Follow what I&rsquo;m making below, or see more of my work at{" "}
            <a
              href={family.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 transition-colors hover:decoration-ink"
            >
              olusesantolu.com
            </a>
          </p>
        </div>

        <div className="mt-5 flex items-center gap-4">
          {socials.map(({ id, label, href }) => {
            const Icon = socialIcons[id];
            return (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Icon />
              </a>
            );
          })}
        </div>

        <Watermark
          aria-hidden
          className="mt-14 h-24 w-auto text-ink/[0.07] sm:mt-16 sm:h-36"
          title=""
        />

        <nav
          className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
          aria-label="Footer"
        >
          <a
            href={products.canvas.guideUrl}
            target="_blank"
            rel="noopener"
            className="text-[13.5px] text-muted transition-colors hover:text-ink"
          >
            Canvas guide
          </a>
          <a href="/canvas/changes" className="text-[13.5px] text-muted transition-colors hover:text-ink">
            Canvas changelog
          </a>
          <a href="/note/changes" className="text-[13.5px] text-muted transition-colors hover:text-ink">
            PalmaNote changelog
          </a>
        </nav>

        <p className="mt-8 text-center text-[12.5px] text-faint">
          © {family.year} {family.maker} · Made independently · No tracking on this site
        </p>
      </div>
    </footer>
  );
}
