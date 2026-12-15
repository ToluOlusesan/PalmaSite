import { surfaces } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/SectionHead";

/**
 * The project's four surfaces, named the way the app names them. Continues
 * the hero's ink band, so the screenshot and the vocabulary for reading it
 * arrive together.
 */
export function SurfacesBand() {
  return (
    <section aria-label="What a project holds" className="ink-band">
      <Shell wide className="pb-16 sm:pb-24">
        <div className="h-px bg-white/10" />
        <ul className="grid gap-x-8 gap-y-9 pt-10 sm:grid-cols-2 sm:pt-12 lg:grid-cols-4">
          {surfaces.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 60}>
              <h2 className="display text-[1.75rem] leading-none">{s.name}</h2>
              <p className="mt-3 max-w-[17rem] text-pretty text-[0.94rem] leading-[1.55] text-white/60">
                {s.line}
              </p>
            </Reveal>
          ))}
        </ul>
      </Shell>
    </section>
  );
}
