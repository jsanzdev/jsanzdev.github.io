export interface App {
  slug: string;
  number: string;
  name: string;
  type: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  siteLabel: string;
  url: string;
  appUrl?: string;
  theme: "quack" | "clink" | "punch" | "glide" | "quacky";
}

export const apps: App[] = [
  {
    slug: "quacknotes",
    number: "01",
    name: "QuackNotes",
    type: "Notes · Mac, iPhone, iPad & Android",
    description: "Fast, file-based notes for Mac, iPhone, iPad, and Android. Write in Markdown or code, sketch with Apple Pencil, and keep every note as a real file—no account or lock-in.",
    features: ["Plain-text files", "Paper & Apple Pencil", "No account"],
    image: "/assets/apps/quacknotes.webp",
    imageAlt: "QuackNotes on Mac with the Markdown editor and rendered preview side by side",
    imageWidth: 2000,
    imageHeight: 1250,
    siteLabel: "quacknotes.app",
    url: "https://quacknotes.app",
    theme: "quack",
  },
  {
    slug: "clink-clink",
    number: "02",
    name: "Clink Clink",
    type: "Budgeting · Apple platforms",
    description: "A budget forecast and cash-flow planner for iPhone, iPad, Mac, and Vision Pro. Project your balance, plan debt payoff, and test scenarios with no bank login or subscription.",
    features: ["12-month forecast", "Debt & scenarios", "iCloud sync"],
    image: "/assets/apps/clinkclink.webp",
    imageAlt: "Clink Clink budget forecast dashboard on Mac",
    imageWidth: 1440,
    imageHeight: 1001,
    siteLabel: "clinkclink.app",
    url: "https://clinkclink.app",
    theme: "clink",
  },
  {
    slug: "punchboard",
    number: "03",
    name: "Punchboard",
    type: "Time & pay · Desktop, web & Android",
    description: "A free, open-source time card for desktop, browser, and Android. Punch in and out, type sessions naturally, and turn hours, vacation, and overtime into a payslip estimate.",
    features: ["Punch clock & quick entry", "Pay estimates", "Free & open source"],
    image: "/assets/apps/punchboard.webp",
    imageAlt: "Punchboard dashboard with a running punch clock, hours, pay estimates, and monthly time card",
    imageWidth: 2720,
    imageHeight: 3038,
    siteLabel: "quackbyte.dev/punchboard",
    url: "https://quackbyte.dev/punchboard/",
    appUrl: "https://quackbyte.dev/punchboard/app/",
    theme: "punch",
  },
  {
    slug: "glide",
    number: "04",
    name: "Glide",
    type: "Window management · Mac & Windows",
    description: "A scrolling and tiling window manager for Mac and Windows. Arrange windows in keyboard-driven columns, switch to tiled layouts, and keep every workspace under control.",
    features: ["Scrolling & tiled layouts", "Keyboard-first", "Free & open source"],
    image: "/assets/apps/glide.webp",
    imageAlt: "Glide on Windows tiling a terminal, Punchboard, and QuackNotes in columns, with an orange ring around the focused window",
    imageWidth: 2000,
    imageHeight: 1250,
    siteLabel: "quackbyte.dev/glide",
    url: "https://quackbyte.dev/glide/",
    theme: "glide",
  },
  {
    slug: "quacky",
    number: "05",
    name: "Quacky",
    type: "Invoicing · Mac, Windows & Linux",
    description: "Private invoicing for freelancers in Spain. Create invoices, record expenses from receipts, and track Modelo 303 and 130 figures on Mac, Windows, and Linux.",
    features: ["Invoices & expenses", "Modelo 303 & 130", "Local, offline data"],
    image: "/assets/apps/quacky.webp",
    imageAlt: "Quacky dashboard showing quarterly IVA, invoiced totals, outstanding payments, and upcoming invoices",
    imageWidth: 2560,
    imageHeight: 1568,
    siteLabel: "usequacky.app",
    url: "https://usequacky.app/",
    theme: "quacky",
  },
];
