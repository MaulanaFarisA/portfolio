/**
 * /play — collectible card deck data.
 *
 * Ported from the approved sandbox (.omo/scratch/play-mockup.html).
 * Every number is traceable to public/cv-full.html; the Bakti story links
 * the UGM official news feature. Serial order = CARDS order (001..014).
 */

export type Tier = "legendary" | "epic" | "rare" | "common";

export interface PlayCardData {
  id: string;
  name: string;
  tier: Tier;
  org: string;
  serial: string;
  icon: string;
  sub: string;
  stats: [string, number][];
  ty: string;
}

export const CARDS: PlayCardData[] = [
  { id: "event",     name: "Event Activation Lead",  tier: "legendary", org: "OmahTI UGM",              serial: "001", icon: "stage",
    sub: "Steering committee across 13 programs",
    stats: [["Lead", 10], ["Coordinate", 9], ["Plan", 10]], ty: "15" },
  { id: "bakti",     name: "Bakti BCA 2026 Awardee", tier: "legendary", org: "PT Bank Central Asia Tbk", serial: "002", icon: "trophy",
    sub: "National scholarship - selected from 700 students / 20 universities",
    stats: [["Award", 10], ["National", 10], ["Program", 9]], ty: "26" },
  { id: "kominfo",   name: "Kominfo & Dinas Pariwisata Kulon Progo", tier: "epic", org: "Government Internship", serial: "003", icon: "building",
    sub: "Intern (Team Leader) - Pesona Kulon Progo platform",
    stats: [["Lead", 8], ["Stakeholder", 8], ["Plan", 7]], ty: "24" },
  { id: "pionir",    name: "Pionir Gadjah Mada 2025", tier: "epic", org: "Co-Facilitator",            serial: "004", icon: "flag",
    sub: "UGM freshmen orientation - co-facilitated a plenary group",
    stats: [["Facilitate", 9], ["Engage", 9], ["Guide", 8]], ty: "25" },
  { id: "gdgoc",     name: "GDGoC UGM Activation",   tier: "epic", org: "Core Team 2025/2026",       serial: "005", icon: "people",
    sub: "12+ community events with Google Developer Groups",
    stats: [["Engage", 9], ["Support", 8], ["Comms", 9]], ty: "25" },
  { id: "malaka",    name: "Malaka Project UGM",     tier: "epic", org: "Crowd Control & Security",  serial: "006", icon: "shield2",
    sub: "Event security & crowd operations",
    stats: [["Security", 8], ["Coordinate", 9], ["Teamwork", 9]], ty: "24" },
  { id: "external",  name: "OmahTI External Affairs", tier: "rare", org: "Junior Staff",             serial: "007", icon: "briefcase",
    sub: "Partnerships & external networking",
    stats: [["Partner", 8], ["Pitch", 8], ["Network", 9]], ty: "23" },
  { id: "omahcyber", name: "OmahTI Cybersecurity",   tier: "rare", org: "Junior to Senior Staff",    serial: "008", icon: "lock",
    sub: "2-year security track",
    stats: [["Security", 9], ["Growth", 9], ["Teamwork", 8]], ty: "24" },
  { id: "komatik",   name: "KOMATIK Cybersecurity",  tier: "rare", org: "KOMATIK UGM (Asgama)",      serial: "009", icon: "eye",
    sub: "Junior Staff - inter-org security community",
    stats: [["Security", 8], ["Community", 8], ["Learn", 9]], ty: "23" },
  { id: "academy25", name: "OmahTI Academy 2025",    tier: "rare", org: "Sub-Coordinator of Activities", serial: "010", icon: "book",
    sub: "Public IT bootcamp - 500+ cumulative participants",
    stats: [["Ops", 9], ["Coordinate", 9], ["Plan", 8]], ty: "25" },
  { id: "academy26", name: "OmahTI Academy 2026",    tier: "rare", org: "Steering Committee",        serial: "011", icon: "cap",
    sub: "300+ participants bootcamp",
    stats: [["Steer", 9], ["Ops", 8], ["Comms", 8]], ty: "26" },
  { id: "speaking",  name: "Public Speaking",        tier: "common", org: "Campus & Community",     serial: "012", icon: "mic",
    sub: "JOINTS UGM & community stages",
    stats: [["Stage", 8], ["Explain", 9], ["Presence", 8]], ty: "23" },
  { id: "community", name: "Community Building",     tier: "common", org: "OmahTI UGM",             serial: "013", icon: "heart",
    sub: "Inbound/Outbound onboarding - 107 members",
    stats: [["Empathy", 9], ["Connect", 9], ["Organize", 8]], ty: "24" },
  { id: "cyber",     name: "Cyber Teaching",         tier: "common", org: "IndoCEISS",              serial: "014", icon: "shield",
    sub: "Courseware co-author - 2 modules, 58 pages",
    stats: [["Teach", 8], ["Write", 9], ["Security", 8]], ty: "24" },
];

export const TOTAL_CARDS = CARDS.length; /* 14 */

export const TIER_LABEL: Record<Tier, string> = {
  legendary: "\u2605 LEGENDARY",
  epic: "\u2726 EPIC",
  rare: "\u25C6 RARE",
  common: "\u25CF COMMON",
};

export function tierColor(t: Tier): string {
  return t === "legendary" ? "var(--tier-legendary)"
    : t === "epic" ? "var(--tier-epic)"
    : t === "rare" ? "var(--tier-rare)"
    : "var(--tier-common)";
}

export function tierTint(t: Tier): string {
  return t === "legendary" ? "var(--tint-legendary)"
    : t === "epic" ? "var(--tint-epic)"
    : t === "rare" ? "var(--tint-rare)"
    : "var(--tint-common)";
}

/* ============================================================
   16x16 pixel icon grids. "1" = tier color, "2" = secondary, "." = empty.
   ============================================================ */
export const ICONS: Record<string, string[]> = {
  stage: [
    "................",
    ".......11.......",
    "......1111......",
    ".....111111.....",
    "....11111111....",
    "...1111111111...",
    "..111111111111..",
    ".11111111111111.",
    ".22222222222222.",
    "...111....111...",
    "...111....111...",
    "...111....111...",
    "...111....111...",
    "..111111111111..",
    ".22222222222222.",
    "1111111111111111",
  ],
  cap: [
    "................",
    "................",
    ".......11.......",
    "......1111......",
    ".....111111.....",
    "....11111111....",
    "...1111111111...",
    "..111111111111..",
    ".11111111111111.",
    "........1111....",
    "........2222....",
    "........2222....",
    "......11111111..",
    "......11111111..",
    "................",
    "................",
  ],
  book: [
    "................",
    "................",
    ".1111.....1111..",
    "..1111...1111...",
    "..11111.11111...",
    "..11111111111...",
    "..11111111111...",
    "..11111111111...",
    "..111.111.111...",
    "..111.111.111...",
    "..111.111.111...",
    "..111.111.111...",
    "..222.222.222...",
    "................",
    "................",
    "................",
  ],
  people: [
    "................",
    "....11....11....",
    "...1111..1111...",
    "...1111..1111...",
    "....11....11....",
    "................",
    "..111111111111..",
    ".11111111111111.",
    ".11111111111111.",
    ".11122..22..111.",
    ".111...... ...11",
    ".111....... .11.",
    "..11.........11.",
    ".2222.......2222",
    ".2222.......2222",
    "................",
  ],
  building: [
    "................",
    ".......11.......",
    "......1111......",
    ".....111111.....",
    "....11111111....",
    "...1111111111...",
    "..111111111111..",
    "..1.1.1.1.1.1...",
    "..1.1.1.1.1.1...",
    "..1.1.1.1.1.1...",
    "..1.1.1.1.1.1...",
    "..1.1.1.1.1.1...",
    ".11111111111111.",
    ".22222222222222.",
    "2222222222222222",
    "................",
  ],
  shield: [
    "................",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..112222222211..",
    "..111222222111..",
    "..111122221111..",
    "...1112222111...",
    "...11122111111..",
    "....11111111....",
    ".....111111.....",
    "......1111......",
    ".......11.......",
    "................",
    "................",
    "................",
  ],
  shield2: [
    "................",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..111122111111..",
    "..111122111111..",
    "..111122111111..",
    "...1112211111...",
    "....11111111....",
    ".....111111.....",
    "......1111......",
    ".......11.......",
    "................",
    "................",
  ],
  mic: [
    "................",
    ".....111111.....",
    "....11111111....",
    "....11111111....",
    "....11111111....",
    "....11111111....",
    "....11111111....",
    "....11111111....",
    ".....111111.....",
    ".......11.......",
    ".......11.......",
    ".......11.......",
    ".....111111.....",
    "....22222222....",
    "...2222222222...",
    "................",
  ],
  heart: [
    "................",
    "................",
    "..1111..1111....",
    ".111111111111...",
    "11111111111111..",
    "11111111111111..",
    "11111111111111..",
    "11111111111111..",
    ".111111111111...",
    "..1111111111....",
    "...11111111.....",
    "....111111......",
    ".....1111.......",
    "......11........",
    "................",
    "................",
  ],
  diamond: [
    "................",
    ".......11.......",
    "......1111......",
    ".....111111.....",
    "....11111111....",
    "...1111111111...",
    "..111111111111..",
    ".11111111111111.",
    "..111222221111..",
    "....11222211....",
    ".....112211.....",
    "......1111......",
    ".......11.......",
    "................",
    "................",
    "................",
  ],
  flag: [
    "................",
    "..1111..........",
    "..1111111.......",
    "..111111111.....",
    "..111111111111..",
    "..1111111111....",
    "..111111........",
    "..1111..........",
    "..11............",
    "..11............",
    "..11............",
    "..11............",
    "..11............",
    "..11............",
    ".2222...........",
    "................",
  ],
  lock: [
    "................",
    "......1111......",
    ".....11..11.....",
    ".....11..11.....",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..11111..11111..",
    "..11111..11111..",
    "..111111111111..",
    "..111111111111..",
    "..222222222222..",
    "................",
    "................",
    "................",
    "................",
  ],
  briefcase: [
    "................",
    "......1111......",
    "......1..1......",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..222222222222..",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..111111111111..",
    "..222222222222..",
    "................",
    "................",
    "................",
    "................",
  ],
  eye: [
    "................",
    "................",
    ".....111111.....",
    "...1111111111...",
    "..1111....1111..",
    ".1111..11..1111.",
    ".111..1111..111.",
    ".111..1111..111.",
    ".1111..11..1111.",
    "..1111....1111..",
    "...1111111111...",
    ".....111111.....",
    "................",
    "................",
    "................",
    "................",
  ],
  trophy: [
    "................",
    "..............1.",
    ".111111111111.1.",
    ".1111111111111..",
    ".11111111111111.",
    ".11111111111111.",
    "..111111111111..",
    "..111111111111..",
    "...1111111111...",
    "....11111111....",
    "......1111......",
    "......1111......",
    ".....111111.....",
    "...2222222222...",
    ".22222222222222.",
    "2222222222222222",
  ],
};

/* ============================================================
   svgFromGrid — run-length rect merge (string version, mirrors the
   sandbox; used for the story scene + story re-render).
   ============================================================ */
export function svgFromGrid(rows: string[], c1?: string, c2?: string): string {
  const h = rows.length;
  const w = rows[0].length;
  let rects = "";
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === ".") { x++; continue; }
      let runEnd = x + 1;
      while (runEnd < row.length && row[runEnd] === ch) runEnd++;
      const isAcc = ch === "2";
      const fill = isAcc ? (c2 || "var(--t2)") : (c1 || "var(--tier)");
      const cls = isAcc ? ' class="acc"' : "";
      rects += '<rect x="' + x + '" y="' + y + '" width="' + (runEnd - x) + '" height="1" fill="' + fill + '"' + cls + "/>";
      x = runEnd;
    }
  }
  return '<svg viewBox="0 0 ' + w + " " + h + '" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + rects + "</svg>";
}

/* ============================================================
   Crop anchors. Measured from the real photos; values computed for
   each box aspect (card back = 230x322 portrait, story strip = 16:10)
   and visually tuned so faces stay centred and uncropped.
   ============================================================ */
export const BACK_POS: Record<string, string> = {
  event: "50% 100%", bakti: "50% 78%", kominfo: "50% 50%", pionir: "47% 50%",
  gdgoc: "50% 0%", malaka: "50% 50%", external: "50% 3%", omahcyber: "50% 36%",
};

export const STORY_POS: Record<string, string> = {
  "event": "50% 100%", "event-2": "50% 53%", "event-3": "50% 25%",
  "bakti": "50% 50%", "bakti-2": "50% 38%", "bakti-3": "50% 75%",
  "kominfo": "50% 80%", "kominfo-2": "50% 25%", "kominfo-3": "50% 48%",
  "pionir": "30% 50%", "pionir-2": "50% 47%", "pionir-3": "50% 62%",
  "gdgoc": "50% 5%", "gdgoc-2": "50% 4%", "gdgoc-3": "50% 69%",
  "malaka": "50% 40%", "malaka-2": "50% 50%", "malaka-3": "50% 53%",
  "external": "50% 60%", "external-2": "50% 82%", "external-3": "50% 60%",
  "omahcyber": "50% 45%", "omahcyber-2": "50% 47%", "omahcyber-3": "50% 48%",
};

/* ============================================================
   Story pages: all 14 cards. PREV / NEXT walks serial order 001 -> 014.
   Text + numbers traceable to public/cv-full.html; the Bakti story links
   the UGM official news feature.
   ============================================================ */
export interface StoryEntry {
  meta: string;
  text: string;
  numbers: [string, string][];
  link?: { href: string; label: string };
}

export const STORY_TEXT: Record<string, StoryEntry> = {
  event: {
    meta: "OmahTI UGM \u00B7 Dec 2025 - Present \u00B7 Steering Committee",
    text: "A gathering for new members and a bootcamp for hundreds of students take very different kinds of planning. I led Event Activation at OmahTI and sat on the steering committee for all 13 programs, working with HR, PR, design and eight technical divisions from the first planning meeting to event day.",
    numbers: [["13", "Programs led"], ["107", "Members onboarded"], ["12", "Project teams"], ["300+", "Academy 2026"]],
  },
  bakti: {
    meta: "PT Bank Central Asia Tbk \u00B7 Nov 2025 - Dec 2026 \u00B7 Awardee, Tim Endurance",
    text: "Ten of us on Team Endurance worked with a tofu producer in Wirobrajan as part of our Bakti BCA scholarship. We turned liquid waste into organic fertilizer, helped the shop get online and digitized its books. My part was Buku Tahu, the app the owner uses to record the day’s sales.",
    link: { href: "https://ugm.ac.id/id/berita/gandeng-pelaku-umkm-mahasiswa-ugm-sulap-limbah-tahu-jadi-pupuk-organik-cair/", label: "UGM News \u2192 Mahasiswa UGM sulap limbah tahu jadi pupuk organik cair" },
    numbers: [["700", "Students nationwide"], ["20", "Universities"], ["10", "Endurance members"], ["1", "UGM news feature"]],
  },
  kominfo: {
    meta: "Kominfo & Dinas Pariwisata Kulon Progo \u00B7 Aug 2026 - Present \u00B7 Intern (Team Leader)",
    text: "When we started rebuilding Pesona Kulon Progo, our team had two products to plan and two government offices to work with. I lead our six-person team. I work with Kominfo and Dinas Pariwisata to turn their requirements into a plan for both the website and the app.",
    numbers: [["6", "Team members"], ["2", "Govt stakeholders"], ["2", "Deliverables"], ["1", "Platform"]],
  },
  pionir: {
    meta: "Pionir Gadjah Mada 2025 \u00B7 Mar 2025 - Aug 2025 \u00B7 Co-Facilitator",
    text: "More than 10,000 new students arrived for Pionir Gadjah Mada. For me, that enormous week came down to one class of 49. After six months of facilitator training, I co-led their daily sessions and small-group mentoring.",
    numbers: [["49", "Students co-led"], ["10K+", "Incoming students"], ["6", "Months training"], ["1", "Plenary group"]],
  },
  gdgoc: {
    meta: "Google Developer Group on Campus UGM \u00B7 Oct 2025 - Jun 2026 \u00B7 Core Team, Activation",
    text: "At GDGoC UGM, I worked on the part of a tech talk that happens around the speaker. I coordinated with guests, helped participants get involved and kept sessions moving across more than a dozen events, including Positive Hack Camp.",
    numbers: [["12+", "Chapter events"], ["8", "Months active"], ["3", "Event formats"], ["1", "Positive Hack Camp"]],
  },
  malaka: {
    meta: "Malaka Project UGM \u00B7 Oct 2024 \u00B7 Crowd Control & Security",
    text: "At Malaka Goes To Campus, more than 2,000 people came to Grha Sabha Pramana for a talk. My view of the event was from the entrances, where I worked with the security team to manage access and keep the crowd moving.",
    numbers: [["2K+", "Attendees"], ["1", "National talk"], ["3", "Ops areas"], ["1", "Main venue"]],
  },
  external: {
    meta: "OmahTI UGM \u00B7 Jan 2025 - Dec 2025 \u00B7 Junior Staff, External Affairs",
    text: "My work ranged from reaching out to media partners to writing scripts for the MC. In OmahTI’s External Affairs team, I helped organize study visits, joint events and workshops with other organizations.",
    numbers: [["12", "Months active"], ["3", "Cross-org formats"], ["4", "Content outputs"], ["1", "Cabinet term"]],
  },
  omahcyber: {
    meta: "OmahTI UGM \u00B7 Dec 2024 - Present \u00B7 Cybersecurity Staff (Junior to Senior)",
    text: "I joined OmahTI Cybersecurity as a junior in December 2024. I trained with the division and competed in capture-the-flag events. I’ve since become a senior, helping the next group of juniors work through the fundamentals.",
    numbers: [["2", "Years active"], ["1", "Promotion"], ["2", "CTF + training"]],
  },
  komatik: {
    meta: "KOMATIK UGM (Asgama) \u00B7 Dec 2024 - Dec 2025 \u00B7 Junior Staff",
    text: "With Asgama, KOMATIK UGM’s cybersecurity team, I spent a year training and competing in capture-the-flag events. Our preparation for GEMASTIK took us to the first qualifying round.",
    numbers: [["1", "Year active"], ["1", "GEMASTIK round"], ["2", "Training + CTF"]],
  },
  academy25: {
    meta: "OmahTI Academy 2025 \u00B7 Mar 2025 - Jul 2025 \u00B7 Sub-coordinator of Activities",
    text: "More than 500 people joined OmahTI Academy in 2025. As the activities sub-coordinator, I worked with mentors, participants and the teams behind the bootcamp to keep the program running from session to session.",
    numbers: [["500+", "Participants"], ["20+", "Industry links"], ["5", "Months run"], ["1", "Bootcamp"]],
  },
  academy26: {
    meta: "OmahTI Academy 2026 \u00B7 Jun 2026 - Aug 2026 \u00B7 Steering Committee",
    text: "A year after helping run the daily activities, I came back to OmahTI Academy on the steering committee. This time I helped coordinate classes and mentors across a five-week program for more than 300 participants.",
    numbers: [["300+", "Participants"], ["5", "Weeks run"], ["1", "Bootcamp"], ["1", "Committee"]],
  },
  speaking: {
    meta: "Campus & Community \u00B7 2023 - Present \u00B7 Stages & MC",
    text: "I’ve worked on both sides of the microphone at campus events. I write MC scripts, coordinate with the crew and host sessions on stage, including at JOINTS UGM.",
    numbers: [["1", "JOINTS UGM"], ["2+", "Stage types"], ["1", "MC role"]],
  },
  community: {
    meta: "OmahTI UGM \u00B7 2024 - 2025 \u00B7 Inbound/Outbound with HR",
    text: "At OmahTI’s Inbound and Outbound program, 107 new members had six real project briefs to tackle. I worked with HR to help them get started in 12 teams.",
    numbers: [["107", "Members onboarded"], ["12", "Project teams"], ["6", "Real-world briefs"], ["1", "Onboarding program"]],
  },
  cyber: {
    meta: "IndoCEISS \u00B7 Jun 2026 - Jul 2026 \u00B7 Courseware Co-Author",
    text: "For IndoCEISS, I co-wrote two cybersecurity modules with guidance from Dr. Kabul Kurniawan. One was an 11-page hands-on guide. The other covered 47 pages of advanced topics, from security operations to data privacy. I also helped teach the material to students and working professionals.",
    numbers: [["2", "Modules"], ["58", "Pages total"], ["11", "Guide pages"], ["47", "Advanced pages"]],
  },
};

/** Stories in serial order (001 -> 014). */
export const STORY_ORDER = CARDS.slice().sort(
  (a, b) => parseInt(a.serial, 10) - parseInt(b.serial, 10),
);

/**
 * Card-back artwork. `event` and `bakti` ship a dedicated portrait crop; the
 * rest reuse their story photo, cropped by the browser through BACK_POS. Ids
 * absent from this map keep the dithered back, so the deck never 404s.
 */
export const CARD_PHOTO: Record<string, string> = {
  event: "/play/event-card.jpg",
  bakti: "/play/bakti-card.jpg",
  kominfo: "/play/kominfo.jpg",
  pionir: "/play/pionir.jpg",
  gdgoc: "/play/gdgoc.jpg",
  malaka: "/play/malaka.jpg",
  external: "/play/external.jpg",
  omahcyber: "/play/omahcyber.jpg",
};

export const STORY_CAPTIONS = ["Main", "Photo 2", "Photo 3"];
