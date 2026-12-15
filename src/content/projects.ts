/**
 * Project content model.
 *
 * Human text is stored directly on each project.
 */

export interface Project {
  /** URL segment: /work/<slug> */
  slug: string;
  /** Project title - also the card link accessible name. */
  title: string;
  role: string;
  year: string;
  /** One technology per entry. */
  stack: string[];
  /** Live or repo URL, `""` when none. */
  link: string;
  /** Thumbnail source, `""` renders the placeholder tile. */
  image: string;
  imageAlt: string;
  archived?: boolean;
  overview: string;
  problem: string;
  /** Optional (§6.4 #3). */
  constraints: string;
  decision: string;
  solution: string;
  /** Required; no outcome, no publish (§6.4). */
  outcome: string;
  /** Optional (§6.4 #8). */
  reflection: string;
  /** Short description shown on the card (§6.3). */
  description: string;
  /** Tags shown in the card tag row (§6.3). */
  tags: string[];
  /** Featured projects lead the home page and the work index (§5.4). */
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "buku-tahu",
    title: "Buku Tahu",
    role: "Web Developer, Bakti BCA Endurance Team",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PWA", "Vitest"],
    link: "https://umkm-tahu.vercel.app",
    image: "/work/buku-tahu.jpg",
    imageAlt: "Buku Tahu home screen with a preview of daily sales in rupiah.",
    overview:
      "A board of tofu makes 169 pieces. A pack holds ten. Those two numbers shaped the bookkeeping app I built for a shop in Wirobrajan, Yogyakarta.",
    problem:
      "The shop kept track of sales and unpaid bills on paper and from memory. Our Bakti BCA Endurance team started with a spreadsheet. The owner needed something easy to use on a phone, in Indonesian, throughout the day.",
    constraints:
      "I was the only developer. I had May and June 2026 to build the app alongside my university coursework.",
    decision:
      "I let the owner enter a sale in the same units customers order. The ledger handles the conversion, so the owner can record a board and a few loose pieces without stopping to do the arithmetic.",
    solution:
      "I built an installable Next.js app with a daily view of sales, expenses and profit. The owner can also check who still owes money. I used Supabase for sign-in and storage, and wrote Vitest tests for the calculations.",
    outcome:
      "The shop now uses Buku Tahu for its bookkeeping. UGM also covered our team’s wider community project, which included turning liquid tofu waste into organic fertilizer.",
    reflection:
      "Getting the units right mattered more to the daily routine than adding another feature. If I came back to this project, I’d start with saving transactions when the signal drops.",
    description:
      "I built a bookkeeping app for a tofu shop in Yogyakarta. It tracks sales by the board, pack or piece.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    featured: true,
  },
  {
    slug: "apecx-2026",
    title: "APECX 2026 Web Platform",
    role: "IT Developer",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Docker", "Git"],
    link: "https://github.com/apecxugm/apecx2026",
    image: "/work/apecx-cover.jpg",
    imageAlt: "APECX 2026 competition homepage with the headline Where Every Field Powers the Future.",
    overview:
      "At APECX, a first-time competitor and a returning sponsor arrive at the same homepage with very different questions. I built the navigation for competitors and the invitation for sponsors.",
    problem:
      "SPE UGM’s Asia-Pacific competition had categories, deadlines and past editions to explore. On a phone, the navigation had to make room for all of them.",
    constraints: "",
    decision:
      "Several of us were building pages at once. I kept the navigation, About Us section, sponsor invitation and archive gallery in separate components so teammates could review each change independently.",
    solution:
      "I built the responsive sections in Next.js and TypeScript. We used Docker for local development, reviewed each other’s pull requests and worked through merge conflicts as the release approached.",
    outcome:
      "The platform supported the 2026 competition, which drew more than 490 registered teams across the Asia-Pacific region.",
    reflection: "",
    description:
      "I built the navigation, sponsor invitation and archive gallery for a competition with over 490 registered teams.",
    tags: ["Next.js", "TypeScript", "Docker"],
    featured: true,
  },
  {
    slug: "malpres-2025",
    title: "MALPRES 2025 Web Platform",
    role: "IT Developer",
    year: "2025",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    link: "",
    image: "/work/malpres.jpg",
    archived: true,
    imageAlt: "Archived homepage for Malam Apresiasi MIPA 2025 with the event countdown.",
    overview:
      "Before MALPRES, students needed to know what was happening each day. After the lights went down, they came back for photos. I built the two pages that served those moments.",
    problem:
      "Malam Apresiasi MIPA brought students from across the faculty together at Gelanggang Inovasi dan Kreativitas UGM. Finding a schedule or a photo meant looking through scattered social posts.",
    constraints:
      "Voting ran from 27 October to 4 November 2025, followed by the event on 18 and 19 November. Most visitors would be checking the site on their phones.",
    decision:
      "We gave the schedule and gallery their own URLs. A committee member could share a direct link to the rundown, and we could update the gallery independently of voting and ticketing.",
    solution:
      "I built the day-by-day activity layouts at /kegiatan and the responsive photo grid at /galeri. The rest of the IT committee handled ticketing, nominations and voting.",
    outcome:
      "Students used the site during voting and on both event days. The platform supported 349 nominees across ten categories.",
    reflection:
      "Working on an event site taught me to think about what a page is for after the event ends. The schedule had a deadline. The gallery had a much longer life.",
    description: "I built the schedule and photo gallery for FMIPA UGM’s 2025 awards night.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "astar",
    title: "A Star Shop",
    role: "Web Developer",
    year: "2026",
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Vercel"],
    link: "https://web-astar.vercel.app/",
    image: "/work/astar.jpg",
    imageAlt: "A Star Shop clothing catalog showing prices in rupiah and stock availability.",
    overview:
      "I wanted someone looking at a hoodie to be able to check the price and quantity, then go straight back to comparing it with the jacket beside it.",
    problem:
      "The shop needed to connect each order to a customer account. Browsing the collection could happen before that.",
    constraints: "",
    decision:
      "I put product details in a dialog so closing it returns shoppers to the same spot in the catalog. The site asks them to sign in when they place an order.",
    solution:
      "I built the catalog and cart with React and Next.js, using Supabase for accounts. Stock labels show which items are sold out, and the detail view gives the available quantity.",
    outcome:
      "The live shop lists eight items across hoodies, T-shirts, jackets and pants, with prices in rupiah and an account-based ordering flow.",
    reflection: "",
    description: "I built a clothing store where shoppers can browse, check stock and fill a cart before signing in.",
    tags: ["Next.js", "E-commerce", "Vercel"],
    featured: false,
  },
];

/** Site-level copy used by the empty work state (§5.4, §11.2). */
export const EMPTY_WORK_MESSAGE = "No published work yet. New projects land here soon.";

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** §6.4: a case study with no Outcome section must not be published. */
export function isPublishable(project: Project | undefined): project is Project {
  return !!project && project.outcome.trim().length > 0;
}
