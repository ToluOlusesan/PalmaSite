import Link from "next/link";
import type { ReactNode } from "react";
import { products } from "@/lib/content";
import { ActionLink, ArrowGlyph, DownloadGlyph } from "@/components/ui/Action";
import { Reveal } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/SectionHead";
import { Figure } from "./Figure";

const p = products.canvas;

/** "1.7.0 beta" — the version as the site says it everywhere. */
export function canvasVersionLabel() {
  return `${p.version}${p.channel ? ` ${p.channel}` : ""}`;
}

/**
 * The Canvas hero, shared by the home page and /canvas.
 *
 * Centered type on white, then the real board on a near-black band that starts
 * a third of the way up the screenshot, so the dark app reads as one surface
 * with the band instead of a dark rectangle floating on white.
 */
export function CanvasHero({ headline, lede }: { headline: ReactNode; lede: ReactNode }) {
  return (
    <header id="top" className="relative">
      <Shell wide className="pt-32 text-center sm:pt-40">
        <Reveal>
          <p className="kicker inline-flex items-center gap-2.5">
            {p.name}
            <span className="rounded-full border border-line-2 px-2.5 py-0.5 text-[12px] font-medium tracking-normal text-muted">
              {canvasVersionLabel()}
            </span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="display mx-auto mt-5 max-w-[14ch] text-[clamp(3rem,8.4vw,6.6rem)] leading-[1] text-ink">
            {headline}
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mx-auto mt-7 max-w-[36rem] text-pretty text-[1.15rem] leading-[1.55] text-muted sm:text-[1.25rem]">
            {lede}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            <ActionLink href={p.downloadUrl} variant="solid">
              <DownloadGlyph />
              Download for Windows
            </ActionLink>
            <ActionLink href={p.guideUrl} target="_blank" rel="noopener" variant="outline">
              Read the guide
            </ActionLink>
          </div>
          <p className="mt-5 text-[13px] text-faint">
            {p.chip} ·{" "}
            <Link
              href="/canvas/changes"
              className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              What&rsquo;s new in {p.version?.replace(/\.0$/, "")}
              <ArrowGlyph className="h-3 w-3" />
            </Link>
          </p>
        </Reveal>
      </Shell>

      <div className="relative mt-16 sm:mt-24">
        <div className="ink-band absolute inset-x-0 bottom-0 top-[30%]" aria-hidden />
        <Shell wide className="relative pb-16 sm:pb-24">
          <Reveal delay={220}>
            <Figure
              src="/site/board-1.7.jpg"
              width={2880}
              height={1730}
              priority
              tone="ink"
              sizes="(max-width: 1240px) 100vw, 1216px"
              alt="Palma Canvas 1.7 in dark mode: a board called Visual Library with named frames of 3D references — Data and Chips, Visualization, Living Data — a bare label reading Neura Link with an arrow to a note, and links between frames"
            />
          </Reveal>
        </Shell>
      </div>
    </header>
  );
}
