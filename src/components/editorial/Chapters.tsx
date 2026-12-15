import Link from "next/link";
import { chapters, type Chapter } from "@/lib/content";
import { ArrowGlyph } from "@/components/ui/Action";
import { Reveal } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/SectionHead";
import { ToolCaricature } from "@/components/canvas/ToolCaricatures";
import { Figure } from "./Figure";
import { LinkCardsArt } from "./LinkCardsArt";

function ChapterArt({ c }: { c: Chapter }) {
  if (c.art.kind === "shot") {
    return (
      <Figure
        src={c.art.src}
        width={c.art.width}
        height={c.art.height}
        alt={c.art.alt}
        caption={c.caption}
      />
    );
  }
  return (
    <figure>
      {c.art.kind === "links" ? (
        <LinkCardsArt />
      ) : (
        <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] border border-line-2 bg-paper shadow-soft">
          <ToolCaricature id="storyboard" />
        </div>
      )}
      <figcaption className="figure-caption mt-3 text-pretty">{c.caption}</figcaption>
    </figure>
  );
}

/**
 * One chapter: where it happens, a plain headline, a paragraph, then the
 * specifics as a short list. Text and picture swap sides chapter to chapter so
 * a long page keeps a rhythm.
 */
export function ChapterSection({ c, index }: { c: Chapter; index: number }) {
  const flip = index % 2 === 1;
  return (
    <section id={c.id} className="scroll-mt-24 py-14 sm:py-20" aria-labelledby={`${c.id}-title`}>
      <Shell wide>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
            <p className="kicker">{c.where}</p>
            <h2 id={`${c.id}-title`} className="display mt-3 text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.04] text-ink">
              {c.title}
            </h2>
            <p className="mt-6 max-w-[30rem] text-pretty text-[1.02rem] leading-[1.65] text-muted">{c.body}</p>
            <ul className="mt-8 max-w-[30rem] border-t border-line">
              {c.points.map((pt) => (
                <li key={pt} className="flex gap-3 border-b border-line py-3.5 text-[0.93rem] leading-[1.55] text-strong">
                  <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-ink/40" />
                  <span className="text-pretty">{pt}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
            <ChapterArt c={c} />
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}

export function ChapterList({ ids }: { ids?: string[] }) {
  const list = ids ? chapters.filter((c) => ids.includes(c.id)) : chapters;
  return (
    <>
      {list.map((c, i) => (
        <ChapterSection key={c.id} c={c} index={i} />
      ))}
    </>
  );
}

/**
 * The contents page: all five chapters as ruled rows that lead into /canvas.
 * Used on the home page, which shows two chapters in full and indexes the rest.
 */
export function ChapterIndex() {
  return (
    <section aria-labelledby="contents-title" className="py-14 sm:py-20">
      <Shell wide>
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-t border-line-2 pt-4">
            <h2 id="contents-title" className="kicker text-ink">
              Contents
            </h2>
            <Link href="/canvas" className="kicker inline-flex items-center gap-1.5 transition-colors hover:text-ink">
              The full tour <ArrowGlyph className="h-3 w-3" />
            </Link>
          </div>
        </Reveal>
        <ol className="mt-4">
          {chapters.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 50}>
              <Link
                href={`/canvas#${c.id}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-line py-5 sm:grid-cols-[4rem_1fr_12rem_auto] sm:py-6"
              >
                <span className="text-[13px] tabular-nums text-faint">{c.n}</span>
                <span className="display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] text-ink transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0">
                  {c.title}
                </span>
                <span className="hidden text-[14px] text-faint sm:block">{c.where}</span>
                <ArrowGlyph className="text-faint transition-colors group-hover:text-ink" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </Shell>
    </section>
  );
}
