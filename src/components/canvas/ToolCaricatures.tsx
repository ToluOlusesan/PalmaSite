import type { CSSProperties, SVGProps } from "react";
import type { ToolId } from "@/lib/content";
import { CanvasMarkPaths } from "@/components/marks/CanvasMark";

/* High-fidelity, monochrome caricatures of the Palma app performing each tool's
   action — each framed as a miniature of the real window (sidebar, breadcrumb
   bar, tabs, toolbar) at the app's natural 16:9 proportions, so the chrome stays
   small and the canvas fills. Iconography is the real Phosphor set (paths
   inlined). Motion lives in the tc-* classes in globals.css. */

const INK = "#0a0a0a";
const CARD = "#e5e5e5";
const CANVAS = "#f2f2f2";
const SIDEBAR = "#f7f7f7";
const BAR = "#ffffff";

const W = 480;
const H = 270; // 16:9
const SBW = 60; // sidebar width
const CX0 = SBW; // content left edge
const CW = W - SBW; // content width

const SERIF = { fontFamily: "var(--font-serif)" } as CSSProperties;

/* Phosphor (regular, plus two fill) icon paths, 256×256, inlined. */
const IC = {
  plus:
    "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z",
  cursor:
    "M168,132.69,214.08,115l.33-.13A16,16,0,0,0,213,85.07L52.92,32.8A15.95,15.95,0,0,0,32.8,52.92L85.07,213a15.82,15.82,0,0,0,14.41,11l.78,0a15.84,15.84,0,0,0,14.61-9.59l.13-.33L132.69,168,184,219.31a16,16,0,0,0,22.63,0l12.68-12.68a16,16,0,0,0,0-22.63ZM195.31,208,144,156.69a16,16,0,0,0-26,4.93c0,.11-.09.22-.13.32l-17.65,46L48,48l159.85,52.2-45.95,17.64-.32.13a16,16,0,0,0-4.93,26h0L208,195.31Z",
  hand:
    "M188,48a27.75,27.75,0,0,0-12,2.71V44a28,28,0,0,0-54.65-8.6A28,28,0,0,0,80,60v64l-3.82-6.13a28,28,0,0,0-48.6,27.82c16,33.77,28.93,57.72,43.72,72.69C86.24,233.54,103.2,240,128,240a88.1,88.1,0,0,0,88-88V76A28,28,0,0,0,188,48Zm12,104a72.08,72.08,0,0,1-72,72c-20.38,0-33.51-4.88-45.33-16.85C69.44,193.74,57.26,171,41.9,138.58a6.36,6.36,0,0,0-.3-.58,12,12,0,0,1,20.79-12,1.76,1.76,0,0,0,.14.23l18.67,30A8,8,0,0,0,96,152V60a12,12,0,0,1,24,0v60a8,8,0,0,0,16,0V44a12,12,0,0,1,24,0v76a8,8,0,0,0,16,0V76a12,12,0,0,1,24,0Z",
  image:
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z",
  video:
    "M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z",
  pencil:
    "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z",
  chat:
    "M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z",
  chatFill:
    "M232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Z",
  playFill:
    "M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z",
  code:
    "M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z",
  quotes:
    "M100,56H40A16,16,0,0,0,24,72v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,100,56Zm0,80H40V72h60ZM216,56H156a16,16,0,0,0-16,16v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,216,56Zm0,80H156V72h60Z",
  list:
    "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z",
  h1:
    "M152,56V176a8,8,0,0,1-16,0V124H48v52a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0v52h88V56a8,8,0,0,1,16,0Zm75.77,49a8,8,0,0,0-8.21.39l-24,16a8,8,0,1,0,8.88,13.32L216,127V208a8,8,0,0,0,16,0V112A8,8,0,0,0,227.77,105Z",
  h2:
    "M152,56V176a8,8,0,0,1-16,0V124H48v52a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0v52h88V56a8,8,0,0,1,16,0Zm88,144H208l33.55-44.74a32,32,0,1,0-55.73-29.93,8,8,0,1,0,15.08,5.34,16.28,16.28,0,0,1,2.32-4.3,16,16,0,1,1,25.54,19.27L185.6,203.2A8,8,0,0,0,192,216h48a8,8,0,0,0,0-16Z",
  bold:
    "M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z",
  italic:
    "M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z",
  strike:
    "M224,128a8,8,0,0,1-8,8H175.93c9.19,7.11,16.07,17.2,16.07,32,0,13.34-7,25.7-19.75,34.79C160.33,211.31,144.61,216,128,216s-32.33-4.69-44.25-13.21C71,193.7,64,181.34,64,168a8,8,0,0,1,16,0c0,17.35,22,32,48,32s48-14.65,48-32c0-14.85-10.54-23.58-38.77-32H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM76.33,104a8,8,0,0,0,7.61-10.49A17.3,17.3,0,0,1,83.11,88c0-18.24,19.3-32,44.89-32,18.84,0,34.16,7.42,41,19.85a8,8,0,0,0,14-7.7C173.33,50.52,152.77,40,128,40,93.29,40,67.11,60.63,67.11,88a33.73,33.73,0,0,0,1.62,10.49A8,8,0,0,0,76.33,104Z",
  squares:
    "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z",
  stack:
    "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z",
  crosshair:
    "M128,20a108,108,0,1,0,108,108A108.12,108.12,0,0,0,128,20Zm8,199.63V184a8,8,0,0,0-16,0v35.63A92.19,92.19,0,0,1,36.37,136H72a8,8,0,0,0,0-16H36.37A92.19,92.19,0,0,1,120,36.37V72a8,8,0,0,0,16,0V36.37A92.19,92.19,0,0,1,219.63,120H184a8,8,0,0,0,0,16h35.63A92.19,92.19,0,0,1,136,219.63Z",
} as const;

/** A Phosphor glyph placed with its top-left at (x, y), drawn at `size` px. */
function PIcon({
  d,
  x,
  y,
  size,
  op = 0.6,
  fill = INK,
}: {
  d: string;
  x: number;
  y: number;
  size: number;
  op?: number;
  fill?: string;
}) {
  return <path d={d} transform={`translate(${x} ${y}) scale(${size / 256})`} fill={fill} fillOpacity={op} />;
}

/* `width`/`height` alongside the viewBox, then `h-auto w-full` to override
   them. The attributes are never what renders — CSS wins — but they give the
   element intrinsic dimensions, so the card reserves its 16:9 box before the
   stylesheet lands instead of collapsing to the 300×150 default. */
const svgProps = {
  viewBox: `0 0 ${W} ${H}`,
  width: W,
  height: H,
  className: "h-auto w-full text-ink",
  role: "img" as const,
} satisfies SVGProps<SVGSVGElement>;

type GProps = SVGProps<SVGGElement> & { style?: CSSProperties };

/* =============================================================== app chrome */

function Sidebar() {
  return (
    <g>
      <rect x="0" y="0" width={SBW} height={H} fill={SIDEBAR} />
      <line x1={SBW} y1="0" x2={SBW} y2={H} stroke={INK} strokeOpacity="0.08" />

      {/* brand */}
      <g transform="translate(7 5) scale(0.0103)" fill={INK} aria-hidden>
        <CanvasMarkPaths />
      </g>
      <text x={21} y={13} fontSize="7.5" fill={INK} style={SERIF}>Palma</text>
      <path d="M55 7 l-2.4 3 l2.4 3" fill="none" stroke={INK} strokeOpacity="0.28" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* nav */}
      <PIcon d={IC.squares} x={8} y={28} size={6.4} op={0.5} />
      <text x="18" y="33.2" fontSize="5.2" fill={INK} fillOpacity="0.62">Projects</text>
      <PIcon d={IC.stack} x={8} y={41} size={6.4} op={0.5} />
      <text x="18" y="46.2" fontSize="5.2" fill={INK} fillOpacity="0.62">Library</text>

      <text x="8" y="64" fontSize="4.3" fontWeight="600" letterSpacing="0.6" fill={INK} fillOpacity="0.38">ALL PROJECTS</text>
      <rect x="4" y="69" width={SBW - 8} height="11" rx="3" fill={INK} fillOpacity="0.06" />
      <rect x="8" y="71.8" width="5" height="5" rx="1.8" fill="#f59e0b" />
      <text x="17" y="76.2" fontSize="5.2" fill={INK} fillOpacity="0.95">On my Way</text>
      <rect x="8" y="85" width="5" height="5" rx="1.8" fill="#dc2626" />
      <text x="17" y="89.4" fontSize="5.2" fill={INK} fillOpacity="0.62">Random 3D…</text>
      <rect x="8" y="98.2" width="5" height="5" rx="1.4" fill="none" stroke={INK} strokeOpacity="0.32" strokeWidth="0.8" />
      <text x="17" y="102.6" fontSize="5.2" fill={INK} fillOpacity="0.62">Inbox</text>

      {/* new project — centred both ways inside its pill (dominant-baseline
          keeps the label optically centred rather than sitting a hair high) */}
      <rect x="6" y="247" width={SBW - 12} height="15" rx="4" fill={INK} />
      <text x={6 + (SBW - 12) / 2} y="254.5" fontSize="5" fontWeight="500" textAnchor="middle" dominantBaseline="central" fill={CANVAS}>+ New project</text>
    </g>
  );
}

function TopBar() {
  return (
    <g>
      <rect x={CX0} y="0" width={CW} height="18" fill={BAR} />
      <line x1={CX0} y1="18" x2={W} y2="18" stroke={INK} strokeOpacity="0.07" />
      <text x={CX0 + 10} y="11.8" fontSize="5.6" fill={INK} fillOpacity="0.4">Projects ›</text>
      <text x={CX0 + 38} y="12.1" fontSize="6.6" fill={INK} style={SERIF}>On my Way</text>
      <text x="440" y="11.8" fontSize="5" textAnchor="end" fill={INK} fillOpacity="0.42">✓ Saved</text>
      <rect x="446" y="4.2" width="28" height="9.6" rx="4.8" fill="none" stroke={INK} strokeOpacity="0.18" strokeWidth="0.8" />
      <text x="460" y="11" fontSize="5" textAnchor="middle" fill={INK} fillOpacity="0.7">Export</text>
    </g>
  );
}

type TabId = "dump" | "focus" | "storyboard" | "scratchpad";

/* The app's three project views since 1.4: Board, Storyboard, Notes. The old
   scenes that still pass "focus" simply get no highlighted tab. */
const TAB_DEFS: Partial<Record<TabId, { x: number; label: string; w: number }>> = {
  dump: { x: CX0 + 10, label: "Board", w: 18 },
  storyboard: { x: CX0 + 37, label: "Storyboard", w: 35 },
  scratchpad: { x: CX0 + 81, label: "Notes", w: 19 },
};

function Tabs({ active }: { active: TabId }) {
  return (
    <g>
      <rect x={CX0} y="18" width={CW} height="15" fill={BAR} />
      <line x1={CX0} y1="33" x2={W} y2="33" stroke={INK} strokeOpacity="0.07" />
      {(Object.keys(TAB_DEFS) as Array<keyof typeof TAB_DEFS>).map((k) => {
        const t = TAB_DEFS[k];
        if (!t) return null;
        const on = k === active;
        return (
          <g key={k}>
            <text x={t.x} y="28.4" fontSize="5.6" fontWeight={on ? 600 : 400} fill={INK} fillOpacity={on ? 1 : 0.4}>
              {t.label}
            </text>
            {on && <rect x={t.x - 1} y="32" width={t.w} height="1.6" fill={INK} />}
          </g>
        );
      })}
    </g>
  );
}

function ContentCanvas({ top }: { top: number }) {
  return (
    <>
      <rect x={CX0} y={top} width={CW} height={H - top} fill={CANVAS} />
      <rect x={CX0} y={top} width={CW} height={H - top} fill="url(#tc-dots)" />
    </>
  );
}

export function CaricatureDefs() {
  return (
    <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
      <defs>
        <pattern id="tc-dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill={INK} fillOpacity="0.05" />
        </pattern>
        {/* The diagonal hatch the app fills an empty storyboard panel with. */}
        <pattern id="tc-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="6" fill={INK} fillOpacity="0.05" />
        </pattern>
      </defs>
    </svg>
  );
}

/* ---------------------------------------------------------- 4 Storyboard */
/* A miniature of the real Storyboard: the module's own toolbar (panel count,
   runtime, the FRAME and SIZE segmented controls, Add panel), then the
   reflowing grid of fixed-aspect panels — each numbered, each carrying its
   action, camera move and duration, with an empty hatched slot waiting at the
   end. The fifth panel drops into place on a loop: that is exactly what Ctrl B
   does, since a shot sent from the Board lands as the next in sequence. */

const SB_PW = 124; // panel frame width
const SB_PH = 70; // 16:9 of the above
const SB_COLS = [72, 210, 348];
const SB_ROWS = [58, 156];

/** One segmented-control chip from the Storyboard toolbar. */
function SbChip({ x, w, label, on = false }: { x: number; w: number; label: string; on?: boolean }) {
  return (
    <g>
      <rect x={x} y="36.6" width={w} height="8.8" rx="2.6" fill={INK} fillOpacity={on ? 1 : 0} />
      <text
        x={x + w / 2}
        y="41"
        fontSize="4.2"
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={on ? 500 : 400}
        fill={on ? CANVAS : INK}
        fillOpacity={on ? 1 : 0.55}
      >
        {label}
      </text>
    </g>
  );
}

/** The Storyboard's own toolbar row, sitting where the Board's tools do. */
function StoryboardToolbar() {
  // Frame chips are laid out left to right; widths track the label lengths so
  // the row reads as the real control rather than evenly-cut boxes.
  const frames: Array<[string, number]> = [
    ["16:9", 16],
    ["2.39:1", 21],
    ["4:3", 13],
    ["1:1", 11],
    ["4:5", 13],
    ["9:16", 16],
  ];
  let fx = 235;
  const frameChips = frames.map(([label, w], i) => {
    const el = <SbChip key={label} x={fx} w={w} label={label} on={i === 0} />;
    fx += w + 2;
    return el;
  });
  const sizes: Array<[string, number]> = [
    ["S", 9],
    ["M", 9],
    ["L", 9],
  ];
  let sx = 365;
  const sizeChips = sizes.map(([label, w], i) => {
    const el = <SbChip key={label} x={sx} w={w} label={label} on={i === 1} />;
    sx += w + 2;
    return el;
  });

  return (
    <g>
      <rect x={CX0} y="33" width={CW} height="15" fill={BAR} />
      <line x1={CX0} y1="48" x2={W} y2="48" stroke={INK} strokeOpacity="0.07" />

      {/* count · runtime */}
      <text x={CX0 + 10} y="42.6" fontSize="5" fill={INK} fillOpacity="0.42">
        6 panels
      </text>
      <line x1={CX0 + 45} y1="37" x2={CX0 + 45} y2="44" stroke={INK} strokeOpacity="0.12" />
      <text x={CX0 + 51} y="42.6" fontSize="5" fill={INK} fillOpacity="0.72">
        0:12.5
      </text>

      {/* FRAME — the board-wide panel shape */}
      <text x="214" y="42.4" fontSize="4" letterSpacing="0.5" fill={INK} fillOpacity="0.36">
        FRAME
      </text>
      <rect x="233" y="35.6" width="104" height="10.8" rx="3.4" fill={INK} fillOpacity="0.04" />
      {frameChips}

      <line x1="343" y1="37" x2="343" y2="44" stroke={INK} strokeOpacity="0.12" />

      {/* SIZE — panels are sized together, never one at a time */}
      <text x="349" y="42.4" fontSize="4" letterSpacing="0.5" fill={INK} fillOpacity="0.36">
        SIZE
      </text>
      <rect x="363" y="35.6" width="35" height="10.8" rx="3.4" fill={INK} fillOpacity="0.04" />
      {sizeChips}

      <line x1="404" y1="37" x2="404" y2="44" stroke={INK} strokeOpacity="0.12" />
      <PIcon d={IC.plus} x={410} y={38} size={6} op={0.5} />
      <text x="418" y="42.6" fontSize="5" fill={INK} fillOpacity="0.62">
        Add panel
      </text>
    </g>
  );
}

/** A single storyboard panel: numbered fixed-aspect frame + its three fields. */
function SbPanel({
  x,
  y,
  n,
  src,
  action,
  camera,
  duration,
  empty = false,
  ...g
}: {
  x: number;
  y: number;
  n: string;
  src?: string;
  action: string;
  camera?: string;
  duration: string;
  empty?: boolean;
} & GProps) {
  const pat = `tc-sb-${n}`;
  return (
    <g {...g}>
      {src && (
        <pattern id={pat} patternUnits="userSpaceOnUse" x={x} y={y} width={SB_PW} height={SB_PH}>
          <image href={src} x={0} y={0} width={SB_PW} height={SB_PH} preserveAspectRatio="xMidYMid slice" />
        </pattern>
      )}
      <rect
        x={x}
        y={y}
        width={SB_PW}
        height={SB_PH}
        rx="3"
        fill={empty ? "url(#tc-hatch)" : src ? `url(#${pat})` : CARD}
        stroke={INK}
        strokeOpacity={empty ? 0.14 : 0.12}
        strokeDasharray={empty ? "3 2.5" : undefined}
      />

      {empty ? (
        <text
          x={x + SB_PW / 2}
          y={y + SB_PH / 2}
          fontSize="4.4"
          letterSpacing="0.8"
          textAnchor="middle"
          dominantBaseline="central"
          fill={INK}
          fillOpacity="0.3"
        >
          EMPTY
        </text>
      ) : null}

      {/* shot number — always on, the way the app draws it */}
      <rect x={x + 4} y={y + 4} width="13" height="7.6" rx="2" fill={INK} fillOpacity="0.66" />
      <text x={x + 10.5} y={y + 7.9} fontSize="4.4" textAnchor="middle" dominantBaseline="central" fill={CANVAS}>
        {n}
      </text>

      {/* action · camera · duration */}
      <text x={x + 1} y={y + SB_PH + 9} fontSize="4.7" fontWeight="500" fill={INK} fillOpacity={empty ? 0.28 : 0.88}>
        {action}
      </text>
      {camera && (
        <text x={x + 1} y={y + SB_PH + 16.5} fontSize="4.4" fill={INK} fillOpacity="0.44">
          {camera}
        </text>
      )}
      <text x={x + 1} y={y + SB_PH + 24} fontSize="4.4" fill={INK} fillOpacity="0.5">
        {duration}
      </text>
    </g>
  );
}

function StoryboardScene() {
  return (
    <svg {...svgProps} aria-label="References arranged as a numbered sequence of shots on the Palma storyboard">
      <Sidebar />
      <ContentCanvas top={48} />
      <TopBar />
      <Tabs active="storyboard" />
      <StoryboardToolbar />

      <SbPanel
        x={SB_COLS[0]}
        y={SB_ROWS[0]}
        n="01"
        src="/site/1.png"
        action="Shot 1"
        camera="slow push in"
        duration="3.5 s"
      />
      <SbPanel
        x={SB_COLS[1]}
        y={SB_ROWS[0]}
        n="02"
        src="/site/2.png"
        action="Shot 2"
        camera="static"
        duration="2.0 s"
      />
      <SbPanel
        x={SB_COLS[2]}
        y={SB_ROWS[0]}
        n="03"
        src="/site/3.png"
        action="Shot 3"
        camera="pan left"
        duration="1.5 s"
      />
      <SbPanel
        x={SB_COLS[0]}
        y={SB_ROWS[1]}
        n="04"
        src="/site/4.png"
        action="Shot 4"
        camera="whip pan"
        duration="2.0 s"
      />

      {/* the incoming shot — Ctrl B on the Board lands it as the next
          panel, so it drops into the slot rather than fading in place */}
      <SbPanel
        x={SB_COLS[1]}
        y={SB_ROWS[1]}
        n="05"
        src="/site/5.png"
        action="Shot 5"
        camera="hold"
        duration="3.0 s"
        className="tc-fx tc-slot"
      />

      {/* and the empty slot waiting after it */}
      <SbPanel x={SB_COLS[2]} y={SB_ROWS[1]} n="06" action="Action…" duration="2.0 s" empty />
    </svg>
  );
}

// Only the Storyboard is still drawn: the Board, palette and export are shown
// as real screenshots now.
const scenes: Partial<Record<ToolId, () => React.ReactElement>> = {
  storyboard: StoryboardScene,
};

export function ToolCaricature({ id }: { id: ToolId }) {
  const Scene = scenes[id];
  if (!Scene) return null;
  return (
    <div className="tc absolute inset-0">
      <Scene />
    </div>
  );
}
