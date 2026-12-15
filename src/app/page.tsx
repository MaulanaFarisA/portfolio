import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { JsonLd, ogImage, personJsonLd, webSiteJsonLd } from "@/components/JsonLd";
import { projects } from "@/content/projects";
import { HeroScene } from "@/components/HeroScene";
import { HeroSceneMotion } from "@/components/HeroSceneMotion";
import type { Metadata } from "next";

/** §8.2 Home meta + §8.3 Person/WebSite JSON-LD. */
export const metadata: Metadata = {
  title: "Maulana Faris Al Ghifari - Computer Science Student at UGM",
  description: "Maulana Faris Al Ghifari - Computer Science student at UGM, building web products end-to-end. Intern at Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo.",
  alternates: { canonical: "https://maulana.app/" },
  openGraph: {
    title: "Maulana Faris Al Ghifari - Computer Science Student at UGM",
    description: "Maulana Faris Al Ghifari - Computer Science student at UGM, building web products end-to-end. Intern at Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo.",
    url: "https://maulana.app/",
    locale: "en_US",
    type: "website",
    images: [{ url: ogImage(), width: 1200, height: 630 }],
  },
};

/**
 * Home page (§6.2 hero + featured work §5.4).
 *
 * The <h1> is the LCP element: server-rendered real text, never animated
 * (§6.2, §7.2, §8.5). Subhead and CTAs fade/slide in at 400ms steps(4),
 * staggered 60ms — via CSS `animation-delay` on transform/opacity only.
 */
const roles = [
  { label: "Web Developer", icon: "M2 1h1v1H2zM1 2h1v1H1zM0 3h1v1H0zM1 4h1v1H1zM2 5h1v1H2zM5 1h1v1H5zM6 2h1v1H6zM7 3h1v1H7zM6 4h1v1H6zM5 5h1v1H5z" },
  { label: "Event Management", icon: "M1 0h1v2H1zM6 0h1v2H6zM0 2h8v1H0zM0 3h1v4H0zM7 3h1v4H7zM0 7h8v1H0zM3 4h2v1H3zM3 5h2v1H3z" },
  { label: "Public Speaking", icon: "M3 0h2v1H3zM3 1h2v3H3zM2 4h4v1H2zM3 5h2v1H3zM2 6h4v1H2z" },
  { label: "Cybersecurity", icon: "M3 0h2v1H3zM2 1h4v1H2zM2 2h4v1H2zM2 3h4v1H2zM3 4h2v1H3zM3 5h2v1H3z" },
  { label: "Team Lead", icon: "M1 1h2v2H1zM0 3h4v2H0zM5 1h2v1H5zM4 3h3v2H4z" },
] as const;

export default function Home() {
  const homeProjects = projects.filter(project => project.featured).slice(0, 2);

  return (
    <div className="home">
      <JsonLd data={personJsonLd()} />
      <JsonLd data={webSiteJsonLd()} />
      {/* ── Hero (§6.2) ─────────────────────────────────────────────── */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <HeroScene />
        <HeroSceneMotion />
        <div className="home-hero__inner">
          <div className="home-hero__eyebrow">
            <span className="home-hero__sprite" aria-hidden="true" />
            <p className="home-hero__kicker">{"Web Developer"}</p>
          </div>
          <h1 id="home-hero-title" className="home-hero__title">
            {"Maulana Faris Al Ghifari"}
          </h1>
          <p className="home-hero__subhead">
            I study Computer Science at UGM. I like building things for the web and figuring out how they break.
          </p>
          <div className="home-hero__ctas">
            <Link href="/work" prefetch={false} className="neo-pixel-btn">
              View Work
            </Link>
            <a href="/resume.pdf" download className="neo-pixel-btn neo-pixel-btn--secondary">
              Download CV ↓
            </a>
          </div>
        </div>
      </section>

      {/* ── Intro (W17): face + pitch + role badges — the hook before work ── */}
      <section className="home-intro" aria-labelledby="home-intro-title">
        <div className="home-intro__card">
          <div className="home-intro__avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/avatar.jpg"
              alt="Portrait of Maulana Faris Al Ghifari"
              width={176}
              height={176}
            />
          </div>
          <div className="home-intro__body">
            <h2 id="home-intro-title" className="home-intro__title">
              {"Hi, I’m Faris."}
            </h2>
            <p className="home-intro__text">
              {"I lead a team of six students rebuilding Kulon Progo’s tourism platform. I’m looking for an internship in software engineering, web development or cybersecurity."}
            </p>
          </div>
        </div>
        <ul className="home-intro__roles" aria-label="What I do">
          {roles.map((role) => (
            <li key={role.label} className="home-intro__role">
              <svg
                width="16"
                height="16"
                viewBox="0 0 8 8"
                fill="currentColor"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <path d={role.icon} />
              </svg>
              {role.label}
            </li>
          ))}
        </ul>
      </section>

      {/* ── Selected work ── */}
      <section className="home-work" aria-labelledby="home-work-title">
        <div className="home-section-head">
          <h2 id="home-work-title" className="home-section-title">
            Selected Work
          </h2>
          <Link href="/work" prefetch={false} className="home-section-link">
            All projects →
          </Link>
        </div>
        <ProjectGrid projects={homeProjects} />
      </section>

      {/* Routes to the rest of the site, as a hand of five cards. The home page
          already presents projects as cards directly above, so this section earns
          its weight by previewing what each destination actually contains. */}
      <section className="home-explore" aria-labelledby="home-explore-title">
        <div className="home-section-head">
          <h2 id="home-explore-title" className="home-section-title">
            Pick a card
          </h2>
        </div>
        <p className="home-explore__sub">The stories behind my campus work are in Play.</p>
        <ul className="hand">
          <li className="hand__slot">
            <Link href="/work" prefetch={false} className="hand-card">
              <span className="hand-card__top">
                <span className="hand-card__name">Work</span>
                <span className="hand-card__go" aria-hidden="true">
                  &rarr;
                </span>
              </span>
              <span className="hand-card__art" aria-hidden="true">
                <span className="hand-work">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="hand-work__plate" src="/work/astar.jpg" alt="A Star Shop storefront" width={104} height={66} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="hand-work__plate" src="/work/buku-tahu.jpg" alt="Buku Tahu bookkeeping app" width={104} height={66} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="hand-work__plate" src="/work/malpres.jpg" alt="MALPRES 2025 site" width={104} height={66} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="hand-work__plate" src="/work/apecx-cover.jpg" alt="APECX 2026 platform" width={104} height={66} loading="lazy" decoding="async" />
                  <span className="hand-work__tag">
                    4 <i>projects</i>
                  </span>
                </span>
              </span>
              <span className="hand-card__foot">
                <span className="hand-card__hint">4 projects</span>
              </span>
            </Link>
          </li>

          <li className="hand__slot">
            <Link href="/play" prefetch={false} className="hand-card">
              <span className="hand-card__top">
                <span className="hand-card__name">Play</span>
                <span className="hand-card__go" aria-hidden="true">
                  &rarr;
                </span>
              </span>
              <span className="hand-card__art" aria-hidden="true">
                <span className="hand-play">
                  <span className="hand-play__vail">Read my stories</span>
                  <span className="hand-play__deck">
                    <span className="hand-play__card">
                      <span className="hand-play__rank">07</span>
                      <span className="hand-play__pip">&#9829;</span>
                    </span>
                    <span className="hand-play__card">
                      <span className="hand-play__rank">03</span>
                      <span className="hand-play__pip">&#9830;</span>
                    </span>
                    <span className="hand-play__card">
                      <span className="hand-play__rank">11</span>
                      <span className="hand-play__pip">&#9827;</span>
                    </span>
                    <span className="hand-play__card hand-play__card--top">
                      <span className="hand-play__rank">01</span>
                      <span className="hand-play__pip">&#9824;</span>
                    </span>
                  </span>
                </span>
              </span>
              <span className="hand-card__foot">
                <span className="hand-card__hint">14 cards</span>
              </span>
            </Link>
          </li>

          <li className="hand__slot">
            <Link href="/stack" prefetch={false} className="hand-card">
              <span className="hand-card__top">
                <span className="hand-card__name">Stack</span>
                <span className="hand-card__go" aria-hidden="true">
                  &rarr;
                </span>
              </span>
              <span className="hand-card__art" aria-hidden="true">
                <span className="hand-stack">
                  <span className="hand-stack__bar">
                    <span className="hand-stack__dot hand-stack__dot--r" />
                    <span className="hand-stack__dot hand-stack__dot--a" />
                    <span className="hand-stack__dot hand-stack__dot--g" />
                  </span>
                  <span className="hand-stack__rows">
                    <span className="hand-stack__row">
                      <span className="hand-stack__row-dot" />
                      <span className="hand-stack__row-name">TypeScript</span>
                    </span>
                    <span className="hand-stack__row">
                      <span className="hand-stack__row-dot" />
                      <span className="hand-stack__row-name">React</span>
                    </span>
                    <span className="hand-stack__row">
                      <span className="hand-stack__row-dot" />
                      <span className="hand-stack__row-name">Postgres</span>
                    </span>
                    <span className="hand-stack__row">
                      <span className="hand-stack__row-dot" />
                      <span className="hand-stack__row-name">Docker</span>
                    </span>
                  </span>
                </span>
              </span>
              <span className="hand-card__foot">
                <span className="hand-card__hint">16 tools</span>
              </span>
            </Link>
          </li>

          <li className="hand__slot">
            <Link href="/about" prefetch={false} className="hand-card">
              <span className="hand-card__top">
                <span className="hand-card__name">About</span>
                <span className="hand-card__go" aria-hidden="true">
                  &rarr;
                </span>
              </span>
              <span className="hand-card__art" aria-hidden="true">
                <span className="hand-about">
                  <span className="hand-about__top">
                    <span className="hand-about__pic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/avatar.jpg" alt="Portrait of Maulana Faris Al Ghifari" width={46} height={46} loading="lazy" decoding="async" />
                    </span>
                    <span className="hand-about__meta">
                      <span className="hand-about__name">Maulana Faris</span>
                      <span className="hand-about__role">CS &middot; UGM</span>
                    </span>
                  </span>
                  <span className="hand-about__stats">
                    <span className="hand-about__stat">
                      <b>4</b>
                      <span>shipped</span>
                    </span>
                    <span className="hand-about__stat">
                      <b>6</b>
                      <span>team size</span>
                    </span>
                    <span className="hand-about__stat">
                      <b>13</b>
                      <span>events</span>
                    </span>
                  </span>
                </span>
              </span>
              <span className="hand-card__foot">
                <span className="hand-card__hint">Open profile</span>
              </span>
            </Link>
          </li>

          <li className="hand__slot">
            <Link href="/contact" prefetch={false} className="hand-card">
              <span className="hand-card__top">
                <span className="hand-card__name">Contact</span>
                <span className="hand-card__go" aria-hidden="true">
                  &rarr;
                </span>
              </span>
              <span className="hand-card__art" aria-hidden="true">
                <span className="hand-contact">
                  <span className="hand-contact__top" />
                  <span className="hand-contact__body">
                    <span className="hand-contact__addr">maulanafarisalghifari&#64;gmail.com</span>
                    <span className="hand-contact__btn">Get in touch</span>
                  </span>
                </span>
              </span>
              <span className="hand-card__foot">
                <span className="hand-card__hint">Say hi</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>

      {/* ── Bio ────────────────────────── */}
      <section className="home-bio" aria-labelledby="home-bio-title">
        <h2 id="home-bio-title" className="home-section-title">
          About
        </h2>
        <div className="story-columns">
          <div className="bio-story">
            <h3>Campus and community</h3>
            <p>
              In my first semester at UGM, I joined OmahTI’s cybersecurity division.
              I trained with the team and competed in capture-the-flag events.
              These days, I’m one of the seniors helping new members get started.
              I’ve also co-written two cybersecurity modules for IndoCEISS and
              taught some of that material to students and working professionals.
            </p>
            <p>
              I also lead Event Activation at OmahTI. My role looks a little
              different at each of the 13 programs we’ve run. At JOINTS UGM,
              I hosted sessions on stage. For our new members’ first project,
              I worked with HR to bring 107 students together in 12 teams.
            </p>
          </div>
          <div className="bio-story">
            <h3>What I’ve built</h3>
            <p>
              How do you show what each person actually did on a group project?
              For one of my courses, I built TRACE. Teammates can share their work,
              attach evidence and vouch for each other’s contributions. Each person
              keeps their own records.
            </p>
            <p>
              For my software engineering capstone, I had to learn how a hospital
              claim works. My team and I built the OpenIMIS Learning Sandbox so
              students could follow a simulated claim through the system and see
              what happens behind each screen.
            </p>
            <p>
              As a Bakti BCA scholarship recipient, I worked with a shop owner
              in Wirobrajan on a community service project. The owner kept track
              of sales and unpaid bills on paper and from memory. That’s how
              Buku Tahu began.
            </p>
          </div>
        </div>
        <Link href="/about" prefetch={false} className="home-section-link">
          More about me →
        </Link>
      </section>

      {/* ── Contact CTA (§6.7) ──────────────────────────────────────── */}
      <section className="home-contact" aria-labelledby="home-contact-title">
        <h2 id="home-contact-title" className="home-section-title">
          Get in touch
        </h2>
        <p className="home-contact__text">Have an internship in mind or a question about a project? I’d love to hear from you.</p>
        <Link href="/contact" prefetch={false} className="neo-pixel-btn">
          Contact me →
        </Link>
      </section>
    </div>
  );
}
