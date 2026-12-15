import type { Metadata } from "next";
import { canvasReleases } from "@/lib/content";
import { ReleaseHistory } from "@/components/product/WhatsNew";
import { Shell } from "@/components/ui/SectionHead";

export const metadata: Metadata = {
  title: "Palma Canvas changelog",
  description: "Every published Palma Canvas release, newest first: link cards, frame links, palettes, frames, Storyboard and the rest.",
  alternates: { canonical: "/canvas/changes" },
};

export default function CanvasChangesPage() {
  return (
    <div data-product="canvas" id="top" className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <Shell>
        <header className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">Palma Canvas</p>
          <h1 className="display mt-5 text-[clamp(2.8rem,6vw,4.6rem)] leading-[1] text-ink">Release notes</h1>
          <p className="mx-auto mt-5 max-w-[36rem] text-pretty text-[1.02rem] leading-[1.65] text-muted">
            What changed in each version since frames arrived in 1.4, written for the people using it.
          </p>
        </header>
        <div className="mt-16 border-t border-line pt-16 sm:mt-20 sm:pt-20">
          <ReleaseHistory releases={canvasReleases} />
        </div>
      </Shell>
    </div>
  );
}
