import Image from "next/image";

/**
 * Chapter 01's plate. The 1.7 link cards are the one feature the reference
 * board (a project from before 1.7) doesn't show, so this rebuilds them in
 * markup instead: a link card captioned with its source, a video card with
 * its play button, and the frame "Bring in all images" makes from a post,
 * linked back to the card it came from — drawn in the app's dark theme so it
 * sits beside the real captures without looking like a different product.
 */
function SourceCaption({ site, mark }: { site: string; mark: string }) {
  return (
    <div className="flex items-center gap-1.5 border-t border-white/10 bg-[#1b1b1b] px-2.5 py-1.5 text-[10.5px] text-white/75 sm:text-[11.5px]">
      <span className="grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[4px] bg-white/90 text-[8px] font-semibold text-[#141414]">
        {mark}
      </span>
      <span className="truncate">{site}</span>
    </div>
  );
}

const pulled = ["/site/2.png", "/site/7.png", "/site/3.png", "/site/8.png", "/site/5.png", "/site/6.png"];

export function LinkCardsArt() {
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line-2 bg-[#141414] shadow-soft"
      role="img"
      aria-label="A dark Palma board: a Behance link card and a YouTube video card, each captioned with its site, and a masonry frame of six pictures brought in from the Behance post, linked back to its card"
    >
      {/* the board's dot grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden
      />

      {/* the link from the card to the frame it filled */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden>
        <path
          d="M45 19 C 50 19, 48 27, 53.5 27"
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="0.35"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Behance link card */}
      <div className="absolute left-[5%] top-[9%] w-[40%] overflow-hidden rounded-[6px] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
        <Image src="/site/1.png" alt="" width={720} height={405} sizes="20vw" className="block h-auto w-full" />
        <SourceCaption site="Behance" mark="Bē" />
      </div>

      {/* YouTube card with the play button */}
      <div className="absolute left-[9%] top-[56%] w-[34%] overflow-hidden rounded-[6px] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
        <div className="relative">
          <Image src="/site/4.png" alt="" width={720} height={405} sizes="18vw" className="block h-auto w-full" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-black/55 backdrop-blur-sm sm:h-11 sm:w-11">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 sm:h-5 sm:w-5" fill="white" aria-hidden>
                <path d="M8 5.5v13l10.5-6.5z" />
              </svg>
            </span>
          </span>
        </div>
        <SourceCaption site="YouTube" mark="▶" />
      </div>

      {/* the frame "Bring in all images" made from the post */}
      <div className="absolute left-[53.5%] top-[17%] w-[41.5%]">
        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-[5px] border border-white/10 bg-[#222] px-2 py-1 text-[10.5px] text-white/85 sm:text-[11.5px]">
          <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" aria-hidden />
          From the post
          <span className="text-white/45">6</span>
        </div>
        <div className="columns-2 gap-[3px] rounded-[4px] border border-[#8a8a8a]/70 bg-[#1c1c1c] p-[3px] pb-0">
          {pulled.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={720}
              height={405}
              sizes="10vw"
              className={`mb-[3px] block w-full break-inside-avoid object-cover ${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[16/10]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
