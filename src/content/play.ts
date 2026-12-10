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
    text: "Led Event Activation end-to-end for 13 programs in one term (incl. First Gathering, Inbound-Outbound, OmahTI Academy 2026, Webcraft & Data Royale, JOINTS UGM, Female's Day, Sertijab), serving as steering committee across all 13 from planning through execution.",
    numbers: [["13", "Programs led"], ["107", "Members onboarded"], ["12", "Project teams"], ["300+", "Academy 2026"]],
  },
  bakti: {
    meta: "PT Bank Central Asia Tbk \u00B7 Nov 2025 - Dec 2026 \u00B7 Awardee, Tim Endurance",
    text: "Selected as a Bakti BCA 2026 awardee from 700 students across 20 universities nationwide. With Tim Endurance (10 awardees), delivered a community service project in Wirobrajan, Yogyakarta: turning a tofu SME's liquid waste into liquid organic fertilizer, digitizing its bookkeeping, and boosting its digital presence. The project was covered by UGM's official news.",
    link: { href: "https://ugm.ac.id/id/berita/gandeng-pelaku-umkm-mahasiswa-ugm-sulap-limbah-tahu-jadi-pupuk-organik-cair/", label: "UGM News \u2192 Mahasiswa UGM sulap limbah tahu jadi pupuk organik cair" },
    numbers: [["700", "Students nationwide"], ["20", "Universities"], ["10", "Endurance members"], ["1", "UGM news feature"]],
  },
  kominfo: {
    meta: "Kominfo & Dinas Pariwisata Kulon Progo \u00B7 Aug 2026 - Present \u00B7 Intern (Team Leader)",
    text: "Leading a 6-person student team rebuilding \"Pesona Kulon Progo\", the regency's tourism trip platform, both website and mobile app. Own the team's delivery: requirements analysis, workstream planning, and coordination with Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo as government stakeholders.",
    numbers: [["6", "Team members"], ["2", "Govt stakeholders"], ["2", "Deliverables"], ["1", "Platform"]],
  },
  pionir: {
    meta: "Pionir Gadjah Mada 2025 \u00B7 Mar 2025 - Aug 2025 \u00B7 Co-Facilitator",
    text: "Co-facilitated a 49-student class through Pionir Gadjah Mada, UGM's week-long orientation for 10,000+ incoming students. Taught daily sessions, led group mentoring, and ran class operations end-to-end after completing 6 months of structured facilitation training.",
    numbers: [["49", "Students co-led"], ["10K+", "Incoming students"], ["6", "Months training"], ["1", "Plenary group"]],
  },
  gdgoc: {
    meta: "Google Developer Group on Campus UGM \u00B7 Oct 2025 - Jun 2026 \u00B7 Core Team, Activation",
    text: "Part of the Activation team behind GDGoC UGM's chapter events: study jams, workshops, and tech talks. 12+ events between Nov 2025 and Jun 2026, including the cybersecurity-focused Positive Hack Camp. Coordinated participant engagement and event operations with speakers and the GDG community.",
    numbers: [["12+", "Chapter events"], ["8", "Months active"], ["3", "Event formats"], ["1", "Positive Hack Camp"]],
  },
  malaka: {
    meta: "Malaka Project UGM \u00B7 Oct 2024 \u00B7 Crowd Control & Security",
    text: "Crowd control and security staff for \"Malaka Goes To Campus\" at Grha Sabha Pramana, a national talk event. Managed crowd flow, access points, and on-site safety coordination for 2,000+ attendees.",
    numbers: [["2K+", "Attendees"], ["1", "National talk"], ["3", "Ops areas"], ["1", "Main venue"]],
  },
  external: {
    meta: "OmahTI UGM \u00B7 Jan 2025 - Dec 2025 \u00B7 Junior Staff, External Affairs",
    text: "Handled external relations for OmahTI's 2024/2025 cabinet: secured media partners with the Business Manager division and organized cross-organizational activities like study visits, joint events, and external workshops. Also wrote MC scripts and supported on-stage coordination with Content & Design.",
    numbers: [["12", "Months active"], ["3", "Cross-org formats"], ["4", "Content outputs"], ["1", "Cabinet term"]],
  },
  omahcyber: {
    meta: "OmahTI UGM \u00B7 Dec 2024 - Present \u00B7 Cybersecurity Staff (Junior to Senior)",
    text: "Joined OmahTI's cybersecurity division as junior staff in Dec 2024 and earned a promotion to senior staff. Competed in CTF competitions, completed security training programs with the division, and now mentor junior staff on security fundamentals.",
    numbers: [["2", "Years active"], ["1", "Promotion"], ["2", "CTF + training"]],
  },
  komatik: {
    meta: "KOMATIK UGM (Asgama) \u00B7 Dec 2024 - Dec 2025 \u00B7 Junior Staff",
    text: "Member of KOMATIK UGM's cybersecurity division (Asgama, Aliansi Siber Gadjah Mada). Completed security training, joined CTF competitions, and reached the initial qualification round in GEMASTIK preparation with the team.",
    numbers: [["1", "Year active"], ["1", "GEMASTIK round"], ["2", "Training + CTF"]],
  },
  academy25: {
    meta: "OmahTI Academy 2025 \u00B7 Mar 2025 - Jul 2025 \u00B7 Sub-coordinator of Activities",
    text: "Sub-coordinator (Kegiatan) of OmahTI Academy 2025, OmahTI's public IT bootcamp. Coordinated program operations across mentors, participants, and divisions during the activity phase. The program reached 500+ cumulative participants and 20+ industry connections.",
    numbers: [["500+", "Participants"], ["20+", "Industry links"], ["5", "Months run"], ["1", "Bootcamp"]],
  },
  academy26: {
    meta: "OmahTI Academy 2026 \u00B7 Jun 2026 - Aug 2026 \u00B7 Steering Committee",
    text: "Steering committee for OmahTI Academy 2026: 300+ participants across a 5-week run (29 Jun - 2 Aug 2026). Oversaw classes, mentors, and day-to-day operations.",
    numbers: [["300+", "Participants"], ["5", "Weeks run"], ["1", "Bootcamp"], ["1", "Committee"]],
  },
  speaking: {
    meta: "Campus & Community \u00B7 2023 - Present \u00B7 Stages & MC",
    text: "Public speaking across JOINTS UGM and community stages, plus MC scripts and on-stage coordination for OmahTI events.",
    numbers: [["1", "JOINTS UGM"], ["2+", "Stage types"], ["1", "MC role"]],
  },
  community: {
    meta: "OmahTI UGM \u00B7 2024 - 2025 \u00B7 Inbound/Outbound with HR",
    text: "Delivered the org-wide Inbound/Outbound onboarding with HR: 107 members onboarded into 12 project teams solving 6 real-world briefs.",
    numbers: [["107", "Members onboarded"], ["12", "Project teams"], ["6", "Real-world briefs"], ["1", "Onboarding program"]],
  },
  cyber: {
    meta: "IndoCEISS \u00B7 Jun 2026 - Jul 2026 \u00B7 Courseware Co-Author",
    text: "Co-authored two cybersecurity training modules (58 pages total) for IndoCEISS Certified Online Training 2026 under faculty advisor Dr. Kabul Kurniawan: an 11-page hands-on guide (offensive vs. defensive, CIA triad, phishing, malware analysis, pentest stages, forensics on TryHackMe / CyberDefenders / LetsDefend) and a 47-page advanced module (pentest methodology, SOC/SIEM, UU PDP/GDPR, AI in cybersecurity). Co-delivered the sessions to students and working professionals.",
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
