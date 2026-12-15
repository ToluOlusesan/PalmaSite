import Link from "next/link";
import type { ReleaseGroupKind, ReleaseNote } from "@/lib/content";
import { ArrowGlyph } from "@/components/ui/Action";
import { Reveal } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/SectionHead";

const label: Record<ReleaseGroupKind, string> = { new: "New", refined: "Refined", fixed: "Fixed" };

/**
 * The newest release: version and channel on the left,
 * the changes in ruled columns on the right, and a way into the full record.
 */
export function ReleaseSpotlight({ release: r, historyHref }: { release: ReleaseNote; historyHref: string }) {
  return (
    <section id="whats-new" aria-labelledby="whats-new-title" className="scroll-mt-24 py-16 sm:py-24">
      <Shell wide>
        <div className="grid gap-10 border-t border-line-2 pt-4 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="kicker">What&rsquo;s new</p>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="figure-value text-[clamp(3.2rem,6vw,4.8rem)] text-ink">{r.version}</span>
              {r.channel ? (
                <span className="rounded-full border border-line-2 px-2.5 py-0.5 text-[12px] font-medium text-muted">
                  {r.channel}
                </span>
              ) : null}
            </p>
            <p className="mt-2 text-[13px] text-faint">{r.date}</p>
            <h2 id="whats-new-title" className="display mt-6 text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.08] text-ink">
              {r.headline}
            </h2>
            <Link
              href={historyHref}
              className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              Every release <ArrowGlyph className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
          <div className={`grid gap-10 lg:col-span-8 ${r.groups.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {r.groups.map((g, gi) => (
              <Reveal key={g.kind} delay={gi * 80}>
                <h3 className="kicker text-ink">{label[g.kind]}</h3>
                <ul className="mt-4 border-t border-line">
                  {g.items.map((it) => (
                    <li key={it} className="border-b border-line py-3.5 text-pretty text-[0.93rem] leading-[1.6] text-muted">
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </Shell>
    </section>
  );
}
