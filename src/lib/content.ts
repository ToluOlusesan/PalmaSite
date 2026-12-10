/**
 * Single source of truth for site copy. Components stay about layout;
 * the marketing lives here.
 *
 * The shape mirrors the brand: one `family` (Palmaboard) with two `products`
 * hanging off it. Anything true of both apps lives at the family level and is
 * written once — the local-first promise, the maker, the socials — so the two
 * product pages can never drift into telling different stories about the same
 * thing.
 */

export type ProductId = "canvas" | "note";

/* ------------------------------------------------------------------ family */

export const family = {
  name: "Palmaboard",
  domain: "palmaboard.com",
  maker: "Tolu Olusesan",
  /** Said in the nav, the OG card and the hero. Keep them agreeing. */
  tagline: "Tools for references and writing.",
  year: new Date().getFullYear(),
  /** The maker's portfolio. */
  portfolioUrl: "https://olusesantolu.com",
};

/* ---------------------------------------------------------------- products */

export type ProductStatus = "available" | "coming-soon";

/**
 * A display headline, rendered `lead` → `accent` → `tail`. The three fields
 * keep the copy flexible without changing the product page's single
 * voice.
 *
 * `typed` is the same sentence cut into segments, for the product whose
 * headline writes itself in. `"\n"` is a line break. Only PalmaNote sets it:
 * a typing animation is an argument about the product, and on an app for
 * looking at pictures it would just be decoration.
 */
export type Headline = {
  lead: string;
  accent: string;
  tail: string;
  typed?: { text: string }[];
};

export type Product = {
  id: ProductId;
  /** Full name, as written in prose and titles. */
  name: string;
  /** What the nav switcher says — the name minus the family prefix. */
  short: string;
  href: string;
  /** One line, sentence case, no full stop. Shown under the name on a tile. */
  kicker: string;
  /** The product page's display headline. */
  headline: Headline;
  /** The paragraph under the headline. */
  lede: string;
  /** One sentence for the family tile. Shorter than the lede. */
  blurb: string;
  /** The *installer's* status. A product can have no installer and still be usable — see `webUrl`. */
  status: ProductStatus;
  /** Shown as the version label next to the download. */
  version?: string;
  /** A stable "latest release" permalink, so it never needs touching. */
  downloadUrl?: string;
  /**
   * The same app, built for a browser, at a permalink of its own.
   *
   * Not a demo and not a cut-down preview: it is the identical source with
   * IndexedDB where the desktop build has SQLite, so it is a real way to use
   * the thing rather than a way to look at it. Where a product has one it is
   * offered first, because an app you can be inside in one press beats an
   * installer you have to trust with an unsigned certificate.
   */
  webUrl?: string;
  /** A PDF guide served straight from /public. */
  guideUrl?: string;
  /** What the status chip says. */
  chip: string;
};

export const products: Record<ProductId, Product> = {
  canvas: {
    id: "canvas",
    name: "Palma Canvas",
    short: "Canvas",
    href: "/canvas",
    kicker: "For visual thinking",
    headline: {
      lead: "All your references,",
      accent: "in one place",
      tail: ".",
    },
    lede:
      "Drop in images, video, screenshots and links. Move them around until you can see what belongs together. Frame the strongest references into directions, build a storyboard, or share the board as it stands.",
    blurb:
      "Keep images, video, screenshots and links together while you work out the visual direction. Move them around until you can see what belongs, then frame the strongest references into directions or a storyboard.",
    status: "available",
    version: "1.5.1",
    downloadUrl:
      "https://github.com/ToluOlusesan/PalmaStudio/releases/latest/download/Palma-Setup.exe",
    guideUrl: "/Palma-User-Guide.pdf",
    chip: "Windows · Free to use · No account",
  },
  note: {
    id: "note",
    name: "PalmaNote",
    short: "Note",
    href: "/note",
    kicker: "For thinking in words",
    headline: {
      lead: "A writing app that",
      accent: "does just that",
      tail: ".",
      typed: [{ text: "A writing app that" }, { text: "\n" }, { text: "does just that." }],
    },
    lede:
      "A writing app for notes, plans and drafts. Start writing, arrange the page as you go, and keep related thoughts together.",
    blurb:
      "A simple writing app for notes, plans and drafts.",
    status: "available",
    version: "0.3.2",
    /**
     * The same shape as Canvas's, and stable for the same reason: the release
     * carries an asset under this exact name every time, so shipping a build
     * never means editing this file.
     */
    downloadUrl:
      "https://github.com/ToluOlusesan/palmanote/releases/latest/download/PalmaNote-Setup.exe",
    /**
     * This site's own address, not the one the build is published at — see the
     * proxy in next.config.ts. The trailing slash is required: the app's paths
     * are relative, so without it the assets resolve one directory too high.
     */
    webUrl: "https://palmaboard.com/note/app/",
    chip: "Windows or your browser · Free to use · No account",
  },
};

export const productList: Product[] = [products.canvas, products.note];

/* ----------------------------------------------------------------- socials */

/** Icon keys map to the inline brand SVGs in SiteFooter.tsx. */
export type SocialId = "instagram" | "x" | "behance" | "linkedin";

export type Social = {
  id: SocialId;
  label: string;
  href: string;
};

export const socials: Social[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/sesan.3d/",
  },
  { id: "x", label: "X", href: "https://x.com/olusesan__tolu" },
  {
    id: "behance",
    label: "Behance",
    href: "https://www.behance.net/olusesanvictor",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/olusesan-tolulope-870203287/",
  },
];

/* ----------------------------------------------------------- the comparison
   The one question a family page has to answer. Rows are written so the two
   columns are genuinely different answers, never the same claim in two
   voices — a compare table where both columns say "fast and local" teaches
   nobody anything. */

export type CompareRow = {
  label: string;
  canvas: string;
  note: string;
};

export const compare: CompareRow[] = [
  {
    label: "Reach for it when",
    canvas: "You need to see what a project should look, feel or become",
    note: "You need to think through what it should say, do or become",
  },
  {
    label: "The unit of work",
    canvas: "A freeform board — infinite, zoomable and spatial",
    note: "A linked page — focused, structured and easy to rearrange",
  },
  {
    label: "What it holds",
    canvas: "Images, video, screenshots, notes, colour swatches, frames",
    note: "Text blocks, headings, tasks, stickies, links between pages — Word documents, and PDFs to read beside them",
  },
  {
    label: "You leave with",
    canvas: "A visual direction, moodboard, storyboard or process brief",
    note: "A clearer thought, plan, draft or list — as a page, a Word file or a PDF",
  },
  {
    label: "Where it keeps things",
    canvas: "A project folder on your disk that you can open and inspect",
    note: "A library file on your disk — or local browser storage on the web",
  },
];

/* -------------------------------------------------- what both apps promise */

export type PrincipleIcon = "hard-drive" | "cloud-off" | "infinity" | "user";

export type Principle = {
  icon: PrincipleIcon;
  title: string;
  body: string;
};

/** True of both apps, so it is stated once and shown on every page. */
export const principles: Principle[] = [
  {
    icon: "hard-drive",
    title: "Files you can find",
    body: "Canvas saves projects in a folder you choose. PalmaNote keeps your writing in a local library file, or in this browser when you use the web app.",
  },
  {
    icon: "cloud-off",
    title: "No account to set up",
    body: "Open either app and begin. There is no login to get through before you can put something down.",
  },
  {
    icon: "infinity",
    title: "Free to use",
    body: "There is no subscription and no paid tier to unlock the useful parts. I built these tools for my own work and keep them small on purpose.",
  },
  {
    icon: "user",
    title: "Made by someone who uses them",
    body: "I'm a designer too. These apps change when a real project shows me where the friction is.",
  },
];

/* ------------------------------------------------------- Canvas: the story
   One band of animated caricatures, not two. A second grid of the same shape
   read as a repeat of the first, and it was drawings of an app that exists —
   CloseUpBand shows real crops of the real screenshot instead. */

/** Names a caricature scene in ToolCaricatures.tsx. */
export type ToolId = "dump" | "focus" | "storyboard" | "export";

export type Step = {
  id: ToolId;
  n: string;
  title: string;
  blurb: string;
};

export const steps: Step[] = [
  {
    id: "dump",
    n: "01",
    title: "Collect without organising first",
    blurb:
      "Drop images, video and screenshots onto an infinite board. Start messy; give the project structure only when the pattern begins to appear.",
  },
  {
    id: "focus",
    n: "02",
    title: "Find the thread in frames",
    blurb:
      "Frame the strongest references into named directions — colour, type, material, motion, composition, or whatever the project needs — and save each one’s colours as a palette.",
  },
  {
    id: "storyboard",
    n: "03",
    title: "Build the sequence",
    blurb:
      "When order matters, send references into Storyboard. Each panel can carry an action, camera move and duration.",
  },
  {
    id: "export",
    n: "04",
    title: "Share the thinking",
    blurb:
      "Export a PNG or PDF, light or dark — the board as it stands, or a process brief with your notes.",
  },
];

/* ---------------------------------------------------------------- releases
   Newest first; the section features the top entry. Keep items short and
   human — this is a changelog a designer reads, not a commit log.

   Two products have one now, so neither gets the bare name: `WhatsNew` takes
   the entry it renders as a prop rather than reaching for a module-level
   `releases` that quietly means Canvas. */

export type ReleaseGroupKind = "new" | "refined" | "fixed";

export type ReleaseNote = {
  version: string;
  date: string;
  headline: string;
  groups: { kind: ReleaseGroupKind; items: string[] }[];
};

export const canvasReleases: ReleaseNote[] = [
  {
    version: "1.5.1",
    date: "December 2026",
    headline: "Palettes from your pictures, labels, and tools in a dock.",
    groups: [
      {
        kind: "new",
        items: [
          "Select a picture or a frame and its palette appears under it. Click a colour to save it as a swatch, collected in a palette frame beside the source.",
          "An eyedropper in the dock (or press I) samples any colour on screen into a swatch.",
          "Labels: double-click the board for bare text with no card. Drag a handle to size the text.",
          "Break a link by dragging either end off onto empty board, or Alt-click it.",
          "Rearrange pictures inside a frame by dragging them, or drag them out to free them.",
        ],
      },
      {
        kind: "refined",
        items: [
          "The board’s tools float in a dock along its bottom edge, and the sidebar lists every project.",
          "Notes come in paper, ink and six marker colours, and their text scales when you drag a corner.",
          "Frames are easier to see, resize from their own edges, and right-click menus spring open from the cursor.",
          "Pinch zoom is much faster, and clips Chromium can’t play are converted on the spot.",
          "Comments and the side-by-side Compare view are gone: every existing comment became a note, so nothing was lost.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Exports draw the board as it looks again — frames, links, labels and clips included.",
        ],
      },
    ],
  },
  {
    version: "1.4.1",
    date: "November 2026",
    headline: "Pick any colour for a frame.",
    groups: [
      {
        kind: "new",
        items: [
          "Click a frame’s colour dot, or the palette button in its toolbar, to choose from ten swatches or a custom colour.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Dragging is calmer: items no longer pull towards each other’s edges, and still settle neatly onto the grid.",
        ],
      },
    ],
  },
  {
    version: "1.4.0",
    date: "November 2026",
    headline: "Frame directions, connect them, compare them.",
    groups: [
      {
        kind: "new",
        items: [
          "Frames: select references and press Ctrl G to frame them, then choose a free, grid, masonry or row layout.",
          "Compare two frames side by side, each with its palette, and duplicate a frame as a new direction.",
          "Drop a connector on empty board to grow a linked note.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Connectors are now curves, elbows or straight lines you can bend, label, dash and reconnect.",
          "Focus is now part of the board: existing Focus zones move onto it once, as named frames.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Video scrubbing works, and large files stream instead of loading whole.",
        ],
      },
    ],
  },
  {
    version: "1.3.4",
    date: "September 2026",
    headline: "Resize a selection together.",
    groups: [
      {
        kind: "refined",
        items: [
          "Reset size now restores every selected reference in one action.",
          "Resize a selection together while keeping each item’s proportions and spacing in step.",
        ],
      },
    ],
  },
  {
    version: "1.3.3",
    date: "September 2026",
    headline: "A calmer canvas, with a faster Library.",
    groups: [
      {
        kind: "refined",
        items: [
          "Note text stays easier to read when you zoom out on the canvas.",
          "The Library mounts only the references near your current scroll position, keeping large collections responsive.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Reset size is available from an item's context menu, including for notes.",
        ],
      },
    ],
  },
  {
    version: "1.3.2",
    date: "September 2026",
    headline: "Color direction and sharper video captures.",
    groups: [
      {
        kind: "new",
        items: [
          "Paste links as reference cards, with a thumbnail when the source provides one.",
          "Focus draws a distinct color palette from all the references you have placed, so you can read the project's color vibe at a glance.",
        ],
      },
      {
        kind: "refined",
        items: ["Video controls stay comfortable to use when a large clip is viewed at a smaller canvas zoom."],
      },
      {
        kind: "fixed",
        items: ["Captured video frames now stay sharp when enlarged on the board. Existing captures use their saved full-resolution frame when it is available."],
      },
    ],
  },
  {
    version: "1.3.1",
    date: "September 2026",
    headline: "A quicker way to inspect the references on your board.",
    groups: [
      {
        kind: "new",
        items: [
          "Paste a link straight onto the Dump Board: it lands immediately as a reference card and upgrades to a thumbnail when the source provides one.",
          "Double-click any image on the Dump Board or inside a Focus zone to open it full-size.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Focus now shows one shared, averaged color from the references you have placed — without a separate palette workflow.",
          "Canvas and Library previews now share the same quiet, view-only presentation.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Close a preview with its backdrop, the close button or Escape without disturbing the canvas beneath it.",
        ],
      },
    ],
  },
  {
    version: "1.3.0",
    date: "August 2026",
    headline: "Storyboards, frame-accurate GIFs and full-resolution saves.",
    groups: [
      {
        kind: "new",
        items: [
          "Storyboard turns references into an ordered sequence of panels. Press Ctrl B and each selected reference lands at the end.",
          "GIFs now play on the board with pause and scrubbing. Stop on the exact frame you need and place it back on the board as a still.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Resize without distortion, Ctrl-drag to crop, then reposition the image inside its frame.",
          "Six resize handles keep the opposite edge fixed, making it easier to align one card with another.",
          "Zoom now runs from 10% to 800%, with shortcuts for fit, selection and actual size.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Images saved from Pinterest and other websites now arrive at full resolution, and previously unreliable clips save correctly.",
          "Ctrl 0 and Ctrl +/− now zoom the board instead of the interface. Ctrl-scroll can no longer leave the app at the wrong scale.",
        ],
      },
    ],
  },
  {
    version: "1.1.6",
    date: "July 2026",
    headline: "More control over Focus, notes and imported references.",
    groups: [
      {
        kind: "new",
        items: [
          "Notes can now hold checklists, so small tasks stay beside the work.",
          "Choose exactly which Focus zones appear in an export.",
          "Focus exports can use one zone per PDF page, including pinned notes and comments, in light or dark.",
          "Pin a note to a Focus zone from its button or by dragging the note onto it.",
          "Preview project images from the Trash before restoring or removing them.",
          "Copy and paste from the canvas menu, including screenshots from the clipboard.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Sending a reference to Focus now gives the card a clearer visual confirmation.",
          "Connectors are curved and easier to read in dark mode.",
          "Focus-zone comments can be recoloured and resized.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Images dragged from a browser are now saved into the project instead of a temporary folder.",
          "On-canvas controls stay crisp and correctly sized at every zoom level.",
          "Long notes scroll correctly, and the Library remains responsive with larger projects.",
        ],
      },
    ],
  },
];

export const noteReleases: ReleaseNote[] = [
  {
    version: "0.3.2",
    date: "December 2026",
    headline: "Read a PDF beside the page, and page view on real paper.",
    groups: [
      {
        kind: "new",
        items: [
          "PDFs open in a column beside the page you’re writing. Drag the edge to resize, or expand it to read over the whole window — your place is kept.",
          "Drop a PDF anywhere on the window to open it. PDFs you’ve read lately are in the File menu, and the web version reads PDFs too.",
          "Choose A4 or Letter in Settings. Page view, Word documents and PDF exports all use that paper, so the screen matches what prints.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Page view moves a line that would cross the end of a page to the top of the next, and scales the page to fit a smaller window instead of squeezing it.",
          "Faster typing in page view, and a lighter start-up.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Text no longer runs across page breaks after switching pages.",
          "Ctrl+Shift+H highlights selected words, or opens History when nothing is selected — it used to do both.",
        ],
      },
    ],
  },
  {
    version: "0.3.0",
    date: "November 2026",
    headline: "Word documents, PDF export, and a calmer, rounder window.",
    groups: [
      {
        kind: "new",
        items: [
          "Open a Word document with Ctrl+O and save it back with Ctrl+S — formatting, lists, tables and pictures come with it.",
          "Underline, text colour, text size and alignment, from the bar that appears when you select words.",
          "Export a PDF straight to a file, laid out exactly as the page looks — no print dialog.",
          "Page view (Ctrl+Alt+P) shows the page as a sheet of paper, with where each page will end.",
          "Double-click a .docx, PDF or markdown file to open it in PalmaNote.",
        ],
      },
      {
        kind: "refined",
        items: [
          "A File menu holds New, Open, Save, Import and Export. History sits with the page, and the theme is a simple choice in Settings.",
          "Rounder buttons and fields, softer shadows, and springy motion throughout — menus, tabs, the sidebar and the notes rail glide instead of jumping.",
          "New page now sits at the top of the sidebar, and Export has moved to Ctrl+Shift+S.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Dragging list items works, including to-dos and nested bullets, with a line showing where each will land.",
          "Dragged tabs land exactly where you drop them.",
          "The word count keeps up as you type, and first-time users see the welcome tour again.",
        ],
      },
    ],
  },
  {
    version: "0.2.5",
    date: "September 2026",
    headline: "A clearer workspace, with calmer motion and safer clean-up.",
    groups: [
      {
        kind: "new",
        items: [
          "Trash now opens as a focused modal, so restoring or permanently removing pages never interrupts the page you were writing.",
          "Commented text carries the same small coloured note marker as its linked sticky, making the connection visible at a glance.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Active tabs are easier to distinguish, the brand blue stays consistent in light and dark mode, and tab reordering now shifts neighbouring tabs like a browser.",
          "Small controls respond more deliberately: tabs, buttons, modals and cards now use the same restrained motion language, with reduced-motion support intact.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Showing the notes rail again restores the existing note instead of creating a duplicate.",
        ],
      },
    ],
  },
  {
    version: "0.2.4",
    date: "September 2026",
    headline: "A semi-visual overhaul for a clearer, calmer writing window.",
    groups: [
      {
        kind: "new",
        items: [
          "Sticky notes now have a reserved rail beside the page. When it is hidden, the notes control restores what is already there instead of making another note.",
        ],
      },
      {
        kind: "refined",
        items: [
          "The writing window has a semi-visual overhaul: softer rounded controls, clearer hierarchy and stronger light-mode contrast across the sidebar, tabs, page controls and Settings.",
          "Formatting is cleaner at every width, with headings and list styles gathered into one compact menu and a clearer blue New Page action in the sidebar.",
        ],
      },
    ],
  },
  {
    version: "0.2.2",
    date: "September 2026",
    headline: "Lists that can hold the next layer of a thought.",
    groups: [
      {
        kind: "new",
        items: [
          "Nested lists let you group related items beneath a single list heading, then collapse the group when you only need its name.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Reorder list blocks directly from their block handle.",
          "The tracker uses shorter, clearer labels, and the guide navigation follows the section you are reading.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "The nested-list control now sits at the right edge instead of overlapping the block handle.",
        ],
      },
    ],
  },
  {
    version: "0.2.1",
    date: "August 2026",
    headline: "A title bar that is easier to grab.",
    groups: [
      {
        kind: "fixed",
        items: [
          "Drag the window from almost anywhere along its top edge, including the space above the sidebar.",
          "The draggable area stays clear even with several page tabs open.",
          "The first-run tour no longer prevents the window from moving.",
        ],
      },
    ],
  },
  {
    version: "0.2.0",
    date: "August 2026",
    headline:
      "The Windows app, a clearer first run and comments that stay with the words.",
    groups: [
      {
        kind: "new",
        items: [
          "PalmaNote for Windows arrives in a 2.8 MB installer and keeps the whole library in one file on disk.",
          "The first launch walks through the real window — sidebar, tabs, page and notes rail — before opening the guide.",
          "Comments now attach to selected words instead of replacing them.",
          "Hide the notes rail with Ctrl+Shift+Space and restore it from the page bar, which also shows the note count.",
        ],
      },
      {
        kind: "refined",
        items: [
          "The launch field now clearly asks for a project name.",
          "Word exports start with the current page name and can be renamed before saving.",
          "The notes switch now sits in the page bar beside the page’s other controls.",
        ],
      },
      {
        kind: "fixed",
        items: [
          "Word export now works correctly in the browser build.",
          "Keyboard-selected text now offers cut and copy in the context menu.",
        ],
      },
    ],
  },
];

/* ---------------------------------------------------------- Note: the story
   Three captions that sit under the window shot, then the deeper sections.
   Kept parallel in shape to Canvas's `steps` so the two product pages read as
   siblings rather than two eras of the same site. */

export type NoteFeature = {
  n: string;
  title: string;
  blurb: string;
};

export const noteCaptions: NoteFeature[] = [
  {
    n: "01",
    title: "Pages connect as your thinking grows",
    blurb:
      "Type @ to link another page. Rename it later and every reference follows.",
  },
  {
    n: "02",
    title: "Move the structure, not the sentence",
    blurb:
      "Drag a block from the margin or move it with the keyboard when the order changes.",
  },
  {
    n: "03",
    title: "Keep the side thought on the side",
    blurb:
      "Park a sticky in the notes rail. It stays beside the page without entering the export or word count.",
  },
];
