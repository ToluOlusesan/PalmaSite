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
  /**
   * Said in the home hero, the nav's title and the OG card. Keep them agreeing.
   * A placeholder until the name and line are settled — this is the only place
   * it is written, so swapping it is a one-line change.
   */
  tagline: "A quiet place to art-direct.",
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
  /** Release channel, said beside the version where it applies. */
  channel?: "beta";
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
    kicker: "For art direction",
    headline: {
      lead: "An infinite board for",
      accent: "art direction",
      tail: ".",
    },
    lede:
      "Collect images, video and links on one board. Sort them into frames, link them, pick colours from them, and export the board as a PNG or PDF.",
    blurb:
      "A board for art direction. Pull in references from anywhere, sort them into frames, and export a board you can send.",
    status: "available",
    version: "1.7.0",
    channel: "beta",
    downloadUrl:
      "https://github.com/ToluOlusesan/PalmaStudio/releases/latest/download/Palma-Setup.exe",
    guideUrl: "/Palma-User-Guide.pdf",
    chip: "Windows · Free · No account",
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

/** Names a caricature scene in ToolCaricatures.tsx. Only "storyboard" is
 *  drawn on the 1.7 site; the board itself is shown by real captures. */
export type ToolId = "dump" | "focus" | "storyboard" | "export";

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
  channel?: "beta";
  headline: string;
  groups: { kind: ReleaseGroupKind; items: string[] }[];
};

export const canvasReleases: ReleaseNote[] = [
  {
    version: "1.7.0",
    date: "December 2026",
    channel: "beta",
    headline: "Links that know where they’re from, and videos that play on the board.",
    groups: [
      {
        kind: "new",
        items: [
          "Paste a Behance, Instagram, Pinterest, ArtStation, Dribbble, YouTube, Vimeo or TikTok link and the card names the site and the author. Hover it for the title and the day you saved it.",
          "YouTube, Vimeo, Instagram Reels, TikTok and Loom cards play right on the card. ✕ goes back to the still.",
          "Bring in all images: right-click a link card to pull every picture from that post at the biggest size the site serves (Behance up to 3840px, ArtStation at 4K, Pinterest originals) into a masonry frame named after the post. One undo removes the lot.",
          "Refresh preview fetches a card’s picture and details again, and upgrades link cards made before 1.7.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Behance, ArtStation and public Instagram posts now get their real picture instead of a placeholder card.",
          "The preview cache is capped at 1.5 GB, and previews nobody is waiting for any more are skipped.",
          "If a site’s first answer is a consent or bot-check page, the card quietly tries again.",
        ],
      },
    ],
  },
  {
    version: "1.6.0",
    date: "December 2026",
    channel: "beta",
    headline: "Link whole frames, and big boards that stay quick.",
    groups: [
      {
        kind: "new",
        items: [
          "Link whole frames: drag a frame’s link dot onto a picture, a note or another frame. Frame links follow the outline as it moves and show in exports.",
        ],
      },
      {
        kind: "refined",
        items: [
          "Big images no longer freeze the Board or the Library: pictures show from cached previews sized to the screen, and sharpen as you zoom in. Your files are untouched.",
          "Zooming a busy board is much lighter — on a 300-card board a zoom step went from about 80ms of work to about 10ms.",
          "The Library opens faster and fills while it scans, and leaving a big project is quick.",
        ],
      },
    ],
  },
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
          "Frames replace the separate view for directions: existing zones move onto the board once, as named frames.",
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

/* ------------------------------------------------- Canvas: the editorial
   The 1.7 site tells Canvas as five chapters, in the order a project moves:
   collect, frame, colour, sequence, share. Each chapter points at a real
   capture from a working board (the "Visual Library" project) wherever the
   app can show it, so the page is evidence rather than illustration. */

export type ChapterArt =
  | { kind: "shot"; src: string; width: number; height: number; alt: string }
  | { kind: "links" }
  | { kind: "storyboard" };

export type Chapter = {
  id: string;
  n: string;
  /** Which part of the app it lives in — the product's own names. */
  where: string;
  title: string;
  body: string;
  points: string[];
  art: ChapterArt;
  caption: string;
};

export const chapters: Chapter[] = [
  {
    id: "collect",
    n: "01",
    where: "Board",
    title: "Collect references from anywhere.",
    body: "Drop in images, video, GIFs and screenshots, or paste a link. A link becomes a card that shows the site and the author, so you always know where a reference came from.",
    points: [
      "Behance, Instagram, Pinterest, ArtStation, Dribbble, YouTube, Vimeo and TikTok cards show the site and the author.",
      "Videos from YouTube, Vimeo, Reels, TikTok and Loom play on the card, where the reference sits.",
      "Bring in all images pulls every picture from a post, at full size, into a frame named after it.",
    ],
    art: { kind: "links" },
    caption: "Link cards name their source. Video cards play in place.",
  },
  {
    id: "frame",
    n: "02",
    where: "Board",
    title: "Sort them into frames.",
    body: "Select references and press Ctrl G to put them in a frame. Name it, give it a colour, and lay it out as a row, a grid or masonry. Draw links between cards and frames to show which go together.",
    points: [
      "Row, Grid, Masonry or free layouts, and frames that resize from their own edges.",
      "Links curve, bend, take a label, and attach to a whole frame’s outline.",
      "Labels for bare type on the board, notes in paper, ink and six marker colours.",
    ],
    art: {
      kind: "shot",
      src: "/site/frames-1.7.jpg",
      width: 1760,
      height: 760,
      alt: "Two frames on a dark Palma board, a five-picture frame linked by a labelled connector and a twelve-picture masonry frame called Data and Chips",
    },
    caption: "Two frames and a labelled link, from the Visual Library board.",
  },
  {
    id: "colour",
    n: "03",
    where: "Board",
    title: "Pick colours from your references.",
    body: "Select a picture or a frame and its palette appears underneath. Click a colour to save it as a swatch. Swatches go into a palette frame next to the picture, with the hex under each.",
    points: [
      "A frame’s palette combines every picture inside it.",
      "The eyedropper in the dock (press I) samples any pixel on screen, inside Palma or not.",
      "Double-click a swatch to copy its hex.",
    ],
    art: {
      kind: "shot",
      src: "/site/palette-1.7.jpg",
      width: 1320,
      height: 980,
      alt: "A selected masonry frame of blue and violet chip renders, with the frame toolbar above it and a row of six palette colours below",
    },
    caption: "A selected frame with its palette underneath.",
  },
  {
    id: "sequence",
    n: "04",
    where: "Storyboard · Notes",
    title: "Build a storyboard.",
    body: "Select references and press Ctrl B to send them to Storyboard. Each one becomes the next panel, in the project’s aspect ratio, with fields for the action, the camera move and the duration.",
    points: [
      "16:9, 2.39:1, 4:3, 1:1, 4:5 or 9:16, set once for every panel.",
      "The running time adds up in the header as you go.",
      "Notes keeps the written brief beside the board, in the same project.",
    ],
    art: { kind: "storyboard" },
    caption: "Storyboard: numbered panels with an action, a camera move and a duration.",
  },
  {
    id: "share",
    n: "05",
    where: "Export",
    title: "Export the board.",
    body: "Export the whole board or a single frame as a PNG or PDF, at 1× or 2×, in light or dark. Frames, labels, links and swatches are drawn exactly as they sit on the board.",
    points: [
      "A Process Brief gathers your Storyboard, your Notes and the whole board into one PDF.",
      "Light or dark output, whatever theme you work in.",
      "Every project is a folder on your disk that you can open and back up.",
    ],
    art: {
      kind: "shot",
      src: "/site/export-1.7.jpg",
      width: 900,
      height: 800,
      alt: "Palma’s Export dialog: export the Board as PNG or PDF, at 1× or 2×, with a light or dark output theme",
    },
    caption: "Export the board, a frame or a Process Brief.",
  },
];

/** The project's surfaces, in the app's own words. */
export const surfaces: { name: string; line: string }[] = [
  { name: "Board", line: "The infinite canvas: references, frames, links, labels, notes and swatches." },
  { name: "Storyboard", line: "Panels in sequence, with an action, camera move and duration for each." },
  { name: "Notes", line: "The written brief, kept in the same project as the pictures." },
  { name: "Library", line: "Every project’s assets on one shelf, searchable, across the whole app." },
];

/** Figures worth stating plainly. Each comes from the changelog. */
export const figures: { value: string; label: string }[] = [
  { value: "~10 ms", label: "of work per zoom step on a 300-card board, down from ~80 ms in 1.5" },
  { value: "3840 px", label: "Behance images brought in at full size; ArtStation at 4K" },
  { value: "1 folder", label: "per project on your own disk — no upload, no account" },
  { value: "0", label: "subscriptions or paid tiers" },
];
