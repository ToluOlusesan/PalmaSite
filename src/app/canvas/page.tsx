import type { Metadata } from "next";
import { canvasReleases, products } from "@/lib/content";
import { CaricatureDefs } from "@/components/canvas/ToolCaricatures";
import { CanvasHero } from "@/components/editorial/CanvasHero";
import { SurfacesBand } from "@/components/editorial/SurfacesBand";
import { ChapterList } from "@/components/editorial/Chapters";
import { FiguresBand } from "@/components/editorial/FiguresBand";
import { ReleaseSpotlight } from "@/components/editorial/ReleaseSpotlight";
import { Figure } from "@/components/editorial/Figure";
import { SharedPrinciples } from "@/components/family/SharedPrinciples";
import { ProductGet, SiblingBand } from "@/components/product/ProductGet";
import { Reveal } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/SectionHead";

const p = products.canvas;
const TITLE = `${p.name} — a free, local-first board for art direction`;

export const metadata: Metadata = {
  title: TITLE,
  description: p.lede,
  openGraph: { title: TITLE, description: p.lede },
  twitter: { title: TITLE, description: p.lede },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: p.name,
  applicationCategory: "DesignApplication",
  operatingSystem: "Windows",
  softwareVersion: p.version,
  description: p.lede,
  url: "https://palmaboard.com/canvas",
  downloadUrl: p.downloadUrl,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

/** Every project is a folder: the dashboard, captured from the same install. */
function ProjectsBand() {
  return (
    <section aria-labelledby="projects-title" className="py-14 sm:py-20">
      <Shell wide>
        <Reveal>
          <div className="grid gap-8 border-t border-line-2 pt-4 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="kicker">Projects</p>
              <h2 id="projects-title" className="display mt-6 text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.02] text-ink">
                Each project is a folder on your disk.
              </h2>
              <p className="mt-5 max-w-[26rem] text-pretty text-[1rem] leading-[1.65] text-muted">
                Choose a folder for each project. Palma saves its pictures, clips and board there, and the
                projects page shows each one with a cover made from its board. Deleted projects go to Trash
                until you restore or remove them.
              </p>
            </div>
            <div className="lg:col-span-8">
              <Figure
                src="/site/projects-1.7.jpg"
                width={2880}
                height={1730}
                caption="The projects shelf, each cover drawn from its own board."
                alt="Palma's Projects view in dark mode: a grid of project covers, each a miniature of that project's board, with names such as Visual Library, Finance Explorations and Flood Town"
              />
            </div>
          </div>
        </Reveal>
      </Shell>
    </section>
  );
}

export default function CanvasPage() {
  return (
    <div data-product="canvas">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <CaricatureDefs />
      <CanvasHero
        headline={
          <>
            {p.headline.lead} {p.headline.accent}
            {p.headline.tail}
          </>
        }
        lede={p.lede}
      />
      <SurfacesBand />
      <ChapterList />
      <ProjectsBand />
      <FiguresBand />
      <ReleaseSpotlight release={canvasReleases[0]} historyHref="/canvas/changes" />
      <SharedPrinciples />
      <ProductGet product={p} />
      <SiblingBand current="canvas" />
    </div>
  );
}
