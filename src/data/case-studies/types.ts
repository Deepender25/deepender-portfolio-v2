/**
 * Schema for the long-form case studies at /work/:slug.
 *
 * Each project has one file in this folder exporting a `CaseStudy` as its
 * default export. Everything is plain data: the article page renders it,
 * and the SEO build reuses the same words for metadata and the
 * no-JavaScript fallback, so search engines read what people read.
 *
 * Writing rules for every case study:
 * - Describe what the project is, what it does and what it can do. Do not
 *   explain exactly how it is implemented (no thresholds, prompts, internal
 *   numbers or step-by-step algorithms).
 * - Every fact, number and claim must come from the project's own sources
 *   (code, README, report, live site). Nothing invented.
 * - Never use em dashes or en dashes. Use a comma, a colon or a hyphen.
 */

/** Icons a diagram may use, by lucide-react name (only these are bundled) */
export const ICON_NAMES = [
  'AppWindow', 'AudioLines', 'Bell', 'Bot', 'Brain', 'BookOpen', 'Boxes', 'Calendar', 'CalendarCheck', 'Camera',
  'CirclePause', 'Clipboard', 'ClipboardList', 'Clock', 'Cloud', 'Cpu', 'Database', 'Download', 'Ear', 'Eye',
  'EyeOff', 'FileLock', 'FileText', 'Film', 'Fingerprint', 'Folder', 'Gauge', 'GitBranch', 'Github', 'Globe',
  'GraduationCap', 'Hand', 'HardDrive', 'HeartHandshake', 'Image', 'Keyboard', 'Languages', 'Laptop', 'Layers',
  'LayoutDashboard', 'Link', 'ListChecks', 'Lock', 'LogOut', 'Mail', 'MessageSquare', 'Mic', 'MicOff', 'Monitor',
  'MousePointer2', 'Move', 'Newspaper', 'Palette', 'PenTool', 'Phone', 'Play', 'Presentation', 'Puzzle', 'Rocket',
  'Rss', 'ScanFace', 'Scissors', 'Search', 'Send', 'Server', 'Settings', 'Share2', 'Shield', 'ShieldCheck',
  'Smartphone', 'Sparkles', 'Store', 'Table', 'Target', 'Timer', 'Type', 'Upload', 'User', 'UserCheck', 'Users',
  'UserX', 'Video', 'VolumeX', 'Webcam', 'Workflow', 'Zap', 'Hash', 'Pin', 'Clapperboard', 'Wifi', 'WifiOff',
  'KeyRound', 'PanelTop', 'Grip', 'ScanText', 'MessagesSquare', 'Waypoints', 'Network', 'ChartLine', 'Activity',
  'Repeat', 'Inbox', 'Archive', 'Pencil', 'StickyNote', 'Paperclip', 'Captions', 'Music', 'Speech', 'Highlighter',
  'Shapes', 'Plus', 'Lightbulb', 'Map', 'Building2', 'School', 'Vote', 'CloudUpload',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

/** One step, card or part in a diagram */
export interface DiagramItem {
  icon?: IconName;
  /** Small label above the title, e.g. a phase ("Capture", "Process") */
  phase?: string;
  title: string;
  text: string;
  /** Highlight this item in the article's accent colour */
  accent?: boolean;
}

/** A box in a flow chart */
export interface FlowBox {
  title: string;
  sub?: string;
  /** 'accent' for the outcome or the key step */
  tone?: 'plain' | 'accent';
}

/** A row in a flow chart: one box, or several boxes side by side (parallel paths, 2 to 3) */
export type FlowRow = FlowBox | { fan: FlowBox[]; label?: string };

/**
 * Diagram kinds. Pick whichever explains the idea best:
 * - timeline: ordered stages of a journey or workflow (4 to 8 steps), alternating left/right
 * - grid: capability or feature cards (4 to 9 items)
 * - flow: a vertical flow chart from an input to an outcome, with optional parallel branches
 * - loop: a cycle that repeats (3 to 5 steps), with optional side branches ("If X, then Y")
 * - layers: architecture in 2 to 4 layers, each with 2 to 3 parts
 * Every diagram has a one-sentence `caption` describing it for screen readers.
 */
export type CaseStudyDiagram =
  | { type: 'timeline'; caption: string; steps: DiagramItem[] }
  | { type: 'grid'; caption: string; items: DiagramItem[]; columns?: 2 | 3 | 4 }
  | { type: 'flow'; caption: string; rows: FlowRow[] }
  | { type: 'loop'; caption: string; steps: DiagramItem[]; returnLabel?: string; branches?: DiagramItem[] }
  | { type: 'layers'; caption: string; layers: { label: string; parts: DiagramItem[] }[] };

export interface CaseStudySection {
  /** URL fragment, kebab-case, unique in the article */
  id: string;
  /** Short label for the contents list (1 to 3 words) */
  nav: string;
  /** Small label above the heading */
  eyebrow: string;
  /** The section heading: a short sentence, ending with a full stop */
  title: string;
  paragraphs?: string[];
  diagram?: CaseStudyDiagram;
  /** Bulleted points under the text or diagram */
  points?: string[];
  /** Headline numbers. Only figures that the sources state. */
  stats?: { value: string; label: string }[];
  /** Tech stack, grouped */
  stack?: { group: string; items: string[] }[];
  /** Small print under the section, e.g. how numbers were measured */
  note?: string;
}

export interface CaseStudy {
  /** Page title before " | Deepender Yadav", at most 45 characters */
  seoTitle: string;
  /** Meta description, 140 to 158 characters */
  seoDescription: string;
  /** 10 to 18 search keywords */
  keywords: string[];
  /** Year the work was made, from the sources */
  year: string;
  /** Accent colour (hex), readable on a near-black background */
  accent: string;
  /** Background behind the cover video or image, if the default black does not suit it */
  coverBackground?: string;
  /** One line under the title */
  tagline: string;
  /** Two to four sentences: what it is and what it does */
  summary: string;
  /** Exactly four short facts, e.g. Type, Year, Status, Platform */
  facts: { label: string; value: string }[];
  /** Shown as a pill in the header when the code is not fully public */
  sourceNote?: string;
  /** Only for projects with a full-length demo (`demo` in portfolio.json) */
  video?: {
    /** Heading above the player, e.g. "One introduction, start to finish." */
    heading?: string;
    title: string;
    caption: string;
    /** Shown on the play button, e.g. "8:23" */
    length: string;
    /** ISO 8601, for structured data */
    isoDuration: string;
    uploadDate: string;
    chapters: { at: number; label: string }[];
  };
  sections: CaseStudySection[];
}
