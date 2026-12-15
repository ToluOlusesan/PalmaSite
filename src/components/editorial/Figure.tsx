import Image from "next/image";
import type { ReactNode } from "react";

/**
 * A captured screen: a hairline edge, a generous radius, an optional caption. The screenshots are
 * the app's dark theme, so the frame edge is a light hairline on purpose —
 * against paper it reads as the screen's own bezel, on the ink band it is the
 * only thing separating the capture from the band.
 */
export function Figure({
  src,
  width,
  height,
  alt,
  caption,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 60vw",
  className = "",
  tone = "paper",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: ReactNode;
  priority?: boolean;
  sizes?: string;
  className?: string;
  tone?: "paper" | "ink";
}) {
  return (
    <figure className={className}>
      <div
        className={`overflow-hidden rounded-[18px] border bg-[#141414] ${
          tone === "ink" ? "border-white/10" : "border-line-2 shadow-soft"
        }`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="block h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="figure-caption mt-3 text-pretty">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
