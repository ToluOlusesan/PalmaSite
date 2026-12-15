import { canvasReleases, family } from "@/lib/content";
import { CaricatureDefs } from "@/components/canvas/ToolCaricatures";
import { CanvasHero } from "@/components/editorial/CanvasHero";
import { SurfacesBand } from "@/components/editorial/SurfacesBand";
import { ChapterIndex, ChapterList } from "@/components/editorial/Chapters";
import { FiguresBand } from "@/components/editorial/FiguresBand";
import { ReleaseSpotlight } from "@/components/editorial/ReleaseSpotlight";
import { SharedPrinciples } from "@/components/family/SharedPrinciples";
import { ProductGet, SiblingBand } from "@/components/product/ProductGet";
import { products } from "@/lib/content";

/**
 * The home page leads with Canvas — the art-direction board is what Palma is
 * now — and keeps PalmaNote as a smaller slot at the foot. Two chapters run
 * in full (the two the real board shows best), the rest are indexed into the
 * /canvas tour, so the home page stays a page and not a second copy of it.
 */
export default function Home() {
  return (
    <div data-product="canvas">
      <CaricatureDefs />
      <CanvasHero
        headline={family.tagline}
        lede="Palma Canvas is a free moodboard app for Windows. Pull in references from anywhere, sort them into frames, and export a board you can send."
      />
      <SurfacesBand />
      <ChapterList ids={["frame", "colour"]} />
      <ChapterIndex />
      <FiguresBand />
      <ReleaseSpotlight release={canvasReleases[0]} historyHref="/canvas/changes" />
      <SharedPrinciples />
      <ProductGet product={products.canvas} />
      <SiblingBand current="canvas" />
    </div>
  );
}
