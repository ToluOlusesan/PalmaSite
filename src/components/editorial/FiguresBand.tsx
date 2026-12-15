import { figures } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/SectionHead";

/** Four plain facts, set large. Every number is one the changelog states. */
export function FiguresBand() {
  return (
    <section aria-labelledby="figures-title" className="bg-panel py-16 sm:py-24">
      <Shell wide>
        <Reveal className="max-w-[40rem]">
          <p className="kicker">Built for big boards</p>
          <h2 id="figures-title" className="display mt-4 text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.02] text-ink">
            Large boards stay fast.
          </h2>
          <p className="mt-5 max-w-[34rem] text-pretty text-[1rem] leading-[1.65] text-muted">
            Pictures show from small cached previews sized to the screen and sharpen as you zoom in.
            Your original files are never touched.
          </p>
        </Reveal>
        <dl className="mt-12 grid gap-x-8 gap-y-10 border-t border-line-2 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((f, i) => (
            <Reveal key={f.value} delay={i * 60}>
              <dt className="figure-value text-[clamp(2.8rem,5vw,4.2rem)] text-ink">{f.value}</dt>
              <dd className="mt-3 max-w-[16rem] text-pretty text-[0.92rem] leading-[1.55] text-muted">{f.label}</dd>
            </Reveal>
          ))}
        </dl>
      </Shell>
    </section>
  );
}
