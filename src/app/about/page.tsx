import type { Metadata } from "next";
import { Divider } from "@/components/Divider";
import { JsonLd, ogImage, personJsonLd } from "@/components/JsonLd";
import { StatusBadge } from "@/components/StatusBadge";
import { StoryPanel } from "@/components/StoryPanel";
import { StoryPanelMotion } from "@/components/StoryPanelMotion";

/** §8.2 About meta + §8.3 Person JSON-LD. */
export const metadata: Metadata = {
  title: "About Maulana Faris Al Ghifari - UGM Computer Science",
  description: "About Maulana Faris Al Ghifari - Computer Science student at UGM, intern at Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo.",
  alternates: { canonical: "https://maulana.app/about" },
  openGraph: {
    title: "About Maulana Faris Al Ghifari - UGM Computer Science",
    description: "About Maulana Faris Al Ghifari - Computer Science student at UGM, intern at Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo.",
    url: "https://maulana.app/about",
    locale: "en_US",
    type: "website",
    images: [{ url: ogImage(), width: 1200, height: 630 }],
  },
};

/**
 * About page (§6.5).
 *
 * Structure: avatar image + bio + skill grid + timeline.
 *
 * Skill chips are non-interactive text (no fake links). The timeline is a
 * semantic `<ol>` (§6.5 accessibility).
 */
const skills = [
  "Web Development",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Supabase",
  "Cybersecurity",
  "Git",
] as const;

const timeline = [
  {
    year: "2024",
    text: "Started studying Computer Science at UGM and joined OmahTI’s cybersecurity division. Placed first in the opening round of Data Royale DIKE and second overall.",
  },
  {
    year: "2025",
    text: "Joined UGM’s Software Engineering and Data Research Lab. At OmahTI, I helped run the Academy and co-built a QR scoring system for Jemparingan, a form of traditional Javanese archery.",
  },
  {
    year: "2026",
    text: "Received the Bakti BCA scholarship, built parts of the APECX competition site and led Event Activation at OmahTI across 13 programs.",
  },
  {
    year: "NOW",
    text: "Interning at Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo, leading the Pesona Kulon Progo platform team. Open to internships.",
  },
] as const;

export default function About() {
  return (
    <div className="about">
      <JsonLd data={personJsonLd("https://maulana.app/about")} />
      <header className="page-head">
        <p className="page-kicker">{"Web Developer"}</p>
        <h1 className="page-title">About</h1>
      </header>

      {/* ── Avatar + bio (§6.5) ─────────────────────────────────────── */}
      <section className="about-intro" aria-labelledby="about-intro-title">
        <div
          className="about-avatar dither-surface"
          data-testid="about-avatar"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.jpg" alt="Portrait of Maulana Faris Al Ghifari" />
        </div>

        <h2 id="about-intro-title" className="about-intro__name">
          Maulana Faris Al Ghifari
        </h2>
        <p className="about-intro__text" data-testid="about-bio">
          I’m Faris. I study Computer Science at Universitas Gadjah Mada in
          Yogyakarta. I joined OmahTI’s cybersecurity division in December 2024,
          a few months into my first year. I’m still there.
        </p>
      </section>

      <div className="about-stories story-columns">
        <section className="bio-story" aria-labelledby="about-community-title">
          <h2 id="about-community-title">Learning with others</h2>
          <p>
            As a junior, I trained with the team and competed in capture-the-flag
            events. Now I help teach the fundamentals to new members. I’ve also
            co-written two training modules for IndoCEISS, including a hands-on
            guide. Writing that guide meant slowing down and explaining steps
            I’d started taking for granted.
          </p>
          <p>
            I’ve been part of OmahTI Academy twice. In 2025, I helped mentors
            and participants get from one session to the next. A year later, as
            Event Activation lead, I was on the steering committee figuring out
            how to fit the classes and mentors into five weeks for over 300 people.
          </p>
          <p>
            In 2026, our Bakti BCA scholarship team worked with a tofu producer
            in Wirobrajan on a community service project. My part was the
            bookkeeping app, Buku Tahu. A board of tofu makes 169 pieces, and
            a pack holds ten. If someone buys a board and a few loose pieces,
            the owner can enter exactly that and let the app do the math.
          </p>
        </section>
        <section className="bio-story" aria-labelledby="about-projects-title">
          <h2 id="about-projects-title">From coursework to Kulon Progo</h2>
          <p>
            In May 2026, I connected our team’s Single-System Web App to Supabase
            and set up the environment for our store’s APIs. A few months later,
            I tried a different approach to storing data in TRACE. Each teammate
            keeps their project contributions in a personal data store called a
            Solid Pod and chooses who can see them.
          </p>
          <p>
            My capstone at UGM’s RPLD/SENADA lab took me into health informatics.
            We built 19 screens for the OpenIMIS Learning Sandbox, including
            simulations of Mobile JKN and P-Care. I also wrote a Python tool
            to flag unusual claims for review.
          </p>
          <p>
            Today I’m interning with Kominfo and Dinas Pariwisata in Kulon Progo.
            I lead a team of six rebuilding the region’s tourism website and app.
            Right now, we’re looking at how people use the existing platform
            and working with both offices to decide what needs to change.
          </p>
        </section>
      </div>

      <Divider variant="dither" className="about-divider" />

      {/* ── Skill grid — non-interactive text chips ─────────────────── */}
      <section className="about-skills" aria-labelledby="about-skills-title">
        <h2 id="about-skills-title" className="home-section-title">
          Skills
        </h2>
        <ul className="about-skill-grid" data-testid="about-skill-grid">
          {skills.map((skill) => (
            <li key={skill} className="about-skill-chip">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <Divider variant="dither" className="about-divider" />

      {/* ── Timeline — semantic <ol> (§6.5) ─────────────────────────── */}
      <section className="about-timeline" aria-labelledby="about-timeline-title">
        <h2 id="about-timeline-title" className="home-section-title">
          Timeline
        </h2>
        <ol className="about-timeline__list" data-testid="about-timeline">
          {timeline.map((entry) => (
            <li key={entry.year} className="about-timeline__item">
              <span className="about-timeline__year">{entry.year}</span>
              <span className="about-timeline__text">{entry.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <Divider variant="dither" className="about-divider" />

      {/* Story panel: the terminal — where the work actually happens. */}
      <StoryPanelMotion />
      <StoryPanel
        scene="terminal"
        label="Where it happens"
        caption="This is my corner of the house. There’s usually coffee next to the keyboard and a project open on the screen."
      />

      {/* ── Status footnote ─────────────────────────────────────────── */}
      <section className="about-status" aria-label="Status">
        <StatusBadge status="online" label="OPEN TO INTERNSHIPS" />
      </section>
    </div>
  );
}
