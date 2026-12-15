"use client";

import { Sparkles, Wand2, Wrench, type LucideIcon } from "lucide-react";
import { type PointerEvent } from "react";
import { type ReleaseGroupKind, type ReleaseNote } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead, Shell } from "@/components/ui/SectionHead";

const meta: Record<ReleaseGroupKind, { label: string; icon: LucideIcon }> = {
  new: { label: "New", icon: Sparkles },
  refined: { label: "Refined", icon: Wand2 },
  fixed: { label: "Fixed", icon: Wrench },
};

function followCardEdge(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--release-edge-x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--release-edge-y", `${event.clientY - box.top}px`);
}

/**
 * One release, grouped into New / Refined / Fixed.
 *
 * The three groups used to be told apart by colour — a blue, a pink and a
 * green icon tile. They are told apart by icon and label now, because Canvas's
 * whole visual argument is that the app brings no colour of its own to a
 * screen full of somebody else's photographs, and a decorative hue in the
 * chrome quietly contradicts the screenshots two sections up.
 *
 * The entry arrives as a prop, and the component moved out of `canvas/` when
 * PalmaNote shipped an installer of its own: a band that reached for a
 * module-level `releases` would have meant one product's changelog wearing the
 * generic name, and the second product copying the component to get its own.
 */
export function WhatsNew({
  release: r,
  releases,
  limit = 4,
  title = "Latest changes",
  changelogHref,
}: {
  release?: ReleaseNote;
  releases?: ReleaseNote[];
  limit?: number;
  title?: string;
  changelogHref?: string;
}) {
  if (!r && !releases?.length) return null;

  if (releases?.length) {
    const recent = releases
      .flatMap((entry) => entry.groups.flatMap((group) =>
        group.items.map((text) => ({ kind: group.kind, text, version: entry.version }))
      ))
      .slice(0, limit);

    return (
      <section id="whats-new" className="scroll-mt-24 py-16 sm:py-24">
        <Shell>
          <SectionHead title={<>{title}</>}>
            A few recent improvements to Palma Canvas.
          </SectionHead>
          <div className="mx-auto mt-10 grid max-w-[60rem] gap-3 sm:mt-12 sm:grid-cols-2">
            {recent.map((update, index) => {
              const m = meta[update.kind];
              const Icon = m.icon;
              return (
                <Reveal
                  key={`${update.version}-${update.kind}-${update.text}`}
                  delay={index * 55}
                  className="release-card flex items-start gap-4 rounded-xl border border-line bg-panel p-5 transition-colors duration-300 hover:border-line-2 sm:p-6"
                  onPointerMove={followCardEdge}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-paper text-ink">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <div className="mb-1.5 flex items-center gap-2 text-[11px] text-faint">
                      <span className="font-medium text-muted">{m.label}</span>
                      <span aria-hidden>·</span>
                      <span>v{update.version}</span>
                    </div>
                    <p className="text-[0.92rem] leading-[1.55] text-muted">{update.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Shell>
      </section>
    );
  }

  if (!r) return null;

  return (
    <section id="whats-new" className="scroll-mt-24 py-16 sm:py-24">
      <Shell>
        <SectionHead
          title={<>{title}</>}
        >
          {r.headline}
        </SectionHead>

        <div
          className={`mx-auto mt-12 grid gap-4 sm:mt-14 ${
            r.groups.length === 2 ? "max-w-[44rem] lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {r.groups.map((g, gi) => {
            const m = meta[g.kind];
            const Icon = m.icon;
            return (
              <Reveal
                key={g.kind}
                delay={gi * 70}
                className="release-card flex flex-col rounded-2xl border border-line bg-panel p-7 transition-colors duration-300 hover:border-line-2"
                onPointerMove={followCardEdge}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-paper text-ink">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-6 text-[1.075rem] font-semibold tracking-[-0.012em] text-ink">
                  {m.label}
                </h3>
                <ul className="mt-3.5 flex flex-col gap-2.5">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="flex gap-2.5 text-[0.92rem] leading-[1.55] text-muted"
                    >
                      <span
                        className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-line-2"
                        aria-hidden
                      />
                      <span className="text-pretty">{it}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
        {changelogHref && (
          <p className="mx-auto mt-8 text-center text-[14px] text-muted">
            <a
              href={changelogHref}
              className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              Read the full PalmaNote changelog
            </a>
          </p>
        )}
      </Shell>
    </section>
  );
}

/** The complete release history, used by the dedicated changelog route. */
export function ReleaseHistory({ releases }: { releases: ReleaseNote[] }) {
  return (
    <div className="space-y-16 sm:space-y-20">
      {releases.map((r) => (
        <article key={r.version} aria-labelledby={`release-${r.version}`}>
          <div className="mx-auto max-w-[44rem] text-center">
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.12em] text-faint">
              {r.version}
              {r.channel ? ` · ${r.channel}` : ""} · {r.date}
            </p>
            <h2 id={`release-${r.version}`} className="text-balance text-[clamp(1.5rem,3vw,2.1rem)] font-semibold tracking-[-0.03em] text-ink">
              {r.headline}
            </h2>
          </div>
          <div className={`mx-auto mt-8 grid gap-4 ${r.groups.length === 2 ? "max-w-[44rem] lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            {r.groups.map((g, gi) => {
              const m = meta[g.kind];
              const Icon = m.icon;
              return (
                <Reveal
                  key={`${r.version}-${g.kind}`}
                  delay={gi * 70}
                  className="release-card flex flex-col rounded-2xl border border-line bg-panel p-7 transition-colors duration-300 hover:border-line-2"
                  onPointerMove={followCardEdge}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-paper text-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="mt-6 text-[1.075rem] font-semibold tracking-[-0.012em] text-ink">
                    {m.label}
                  </h3>
                  <ul className="mt-3.5 flex flex-col gap-2.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-[0.92rem] leading-[1.55] text-muted">
                        <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-line-2" aria-hidden />
                        <span className="text-pretty">{it}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}
