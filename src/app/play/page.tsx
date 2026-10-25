import type { Metadata } from "next";
import { ogImage } from "@/components/JsonLd";
import { PlayDeck } from "@/components/play/PlayDeck";
import { PlayStory } from "@/components/play/PlayStory";
import "./play.css";

/**
 * /play — collectible card deck page.
 *
 * Ported from the approved sandbox (.omo/scratch/play-mockup.html).
 * The page is a server component rendering the static section markup; the
 * interactive behaviour lives in two client components:
 *   - PlayDeck  : deck stack/deal/focus/flip, meter, spotlight tilt, set grid
 *   - PlayStory : story pages with PREV / NEXT + arrow-key navigation
 */
export const metadata: Metadata = {
  title: "Play - Maulana Faris Al Ghifari",
  description:
    "A collectible card deck of the parts of my life that don't fit in a repo: 14 cards, 4 tiers, every card opens into a story.",
  alternates: { canonical: "https://maulana.app/play" },
  openGraph: {
    title: "Play - Maulana Faris Al Ghifari",
    description:
      "A collectible card deck of the parts of my life that don't fit in a repo: 14 cards, 4 tiers, every card opens into a story.",
    url: "https://maulana.app/play",
    locale: "en_US",
    type: "website",
    images: [{ url: ogImage(), width: 1200, height: 630 }],
  },
};

export default function Play() {
  return (
    <div className="play">
      {/* ===== 1. THE DECK ===== */}
      <section id="deckSection">
        <div className="wrap">
          <p className="kicker">Side Quests</p>
          <h1 className="pixel-title">The Deck</h1>
          <p className="lede">
            Everyone has a hand. Here&apos;s mine, 14 cards from the parts of my
            life that don&apos;t fit in a repo.
          </p>
          <div className="rule"></div>

          <div className="deck-stage" id="deckStage" aria-label="Card deck stage"></div>

          <div className="car-nav" id="carNav" hidden>
            <button
              className="car-btn"
              id="carPrev"
              type="button"
              aria-label="Previous card"
            >
              &#8592;
            </button>
            <div className="car-dots" id="carDots"></div>
            <span className="car-count" id="carCount">
              1 / 14
            </span>
            <button
              className="car-btn"
              id="carNext"
              type="button"
              aria-label="Next card"
            >
              &#8594;
            </button>
          </div>

          <div className="deck-controls">
            <button className="btn" id="drawBtn" type="button">
              &#9660; DRAW 14 CARDS
            </button>
            <button className="btn ghost" id="resetBtn" type="button" hidden>
              RESET DECK
            </button>
          </div>
          <p className="deck-hint" id="deckHint">
            click the deck or press DRAW to deal
          </p>

          <div className="meter">
            <span className="meter-lbl">Flipped</span>
            <div className="pips-m" id="meter" aria-label="Cards flipped"></div>
            <span className="count" id="meterCount">0/14</span>
            <span id="fullSet">FULL SET!</span>
          </div>

          <div className="legend">
            <span className="li">
              <span
                className="sw"
                style={{
                  background: "var(--tier-legendary)",
                  borderColor: "var(--tier-legendary)",
                }}
              ></span>
              Legendary
            </span>
            <span className="li">
              <span
                className="sw"
                style={{
                  background: "var(--tier-epic)",
                  borderColor: "var(--tier-epic)",
                }}
              ></span>
              EPIC
            </span>
            <span className="li">
              <span
                className="sw"
                style={{
                  background: "var(--tier-rare)",
                  borderColor: "var(--tier-rare)",
                }}
              ></span>
              Rare
            </span>
            <span className="li">
              <span
                className="sw"
                style={{
                  background: "var(--tier-common)",
                  borderColor: "var(--tier-common)",
                }}
              ></span>
              Common
            </span>
            <span className="hint">
              click a card to inspect it, click again to flip, Esc to close
            </span>
          </div>
        </div>
      </section>

      {/* ===== 2. THE LEGENDARY ONE ===== */}
      <section id="legendarySection">
        <div className="wrap">
          <p className="kicker">The Legendary One</p>
          <h2 className="pixel-title">Spotlight</h2>
          <p className="lede">
            One card in the set is the headline act. Move your pointer over it,
            then click to flip.
          </p>
          <div className="rule"></div>

          <div className="spot">
            <div
              className="tilt-wrap"
              id="tiltWrap"
              aria-label="Legendary card spotlight"
            ></div>
            <div className="spot-copy">
              <p className="kicker">No. 001 / 014 &middot; Legendary tier</p>
              <div className="card-name">Event Activation Lead</div>
              <p className="meta">
                OmahTI UGM &middot; Dec 2025 - Present &middot; Steering
                Committee
              </p>
              <p className="hint">
                Move your pointer over the card to tilt it, then click to flip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. STORY PAGE PREVIEW ===== */}
      <section id="storySection">
        <div className="wrap">
          <p className="kicker">Story Page Preview</p>
          <h2 className="pixel-title">The Story</h2>
          <p className="lede">
            Every card opens into a full story page. PREV / NEXT walks all 14.
          </p>
          <div className="rule"></div>

          <div className="story">
            <div className="story-topbar">
              <a className="backlink" href="#deckSection" style={{ textDecoration: "none" }}>
                &larr; back to deck
              </a>
              <span className="sep">/</span>
              <span className="badge" id="storyBadge">
                &#9733; LEGENDARY &middot; No. 001/014
              </span>
            </div>
            <div className="story-body">
              <h1 className="pixel" id="storyTitle">
                Event Activation Lead
              </h1>
              <p className="story-meta" id="storyMeta">
                OmahTI UGM &middot; Dec 2025 - Present &middot; Steering
                Committee
              </p>

              <div
                className="story-scene"
                id="storyScene"
                aria-label="Pixel stage scene"
              ></div>

              <div
                className="story-photos"
                id="storyPhotos"
                aria-label="Activity photos"
              ></div>

              <h3>The Story</h3>
              <p id="storyText">
                Led Event Activation end-to-end for 13 programs in one term
                (incl. First Gathering, Inbound-Outbound, OmahTI Academy 2026,
                Webcraft &amp; Data Royale, JOINTS UGM, Female&apos;s Day,
                Sertijab), serving as steering committee across all 13 from
                planning through execution.
              </p>
              <p id="storyLink" style={{ marginTop: 10 }} hidden></p>

              <h3 style={{ marginTop: 26 }}>By The Numbers</h3>
              <div className="numbers" id="storyNumbers">
                <div className="num-box">
                  <div className="n">13</div>
                  <div className="k">Programs led</div>
                </div>
                <div className="num-box">
                  <div className="n">107</div>
                  <div className="k">Members onboarded</div>
                </div>
                <div className="num-box">
                  <div className="n">12</div>
                  <div className="k">Project teams</div>
                </div>
                <div className="num-box">
                  <div className="n">300+</div>
                  <div className="k">Academy 2026</div>
                </div>
              </div>

              <div className="story-nav">
                <button className="btn ghost" type="button" id="storyPrev">
                  &#8592; PREV
                </button>
                <button className="btn ghost" type="button" id="storyNext">
                  NEXT &#8594;
                </button>
                <span className="story-count" id="storyCount">
                  001 / 014
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. ALL 14 CARDS ===== */}
      <section id="setSection">
        <div className="wrap">
          <p className="kicker">Full Set</p>
          <h2 className="pixel-title">All 14 Cards</h2>
          <p className="lede">
            The complete set as a grid. Click any card to flip it to its back.
          </p>
          <div className="rule"></div>
          <div className="set-grid" id="setGrid"></div>
        </div>
      </section>

      <PlayDeck />
      <PlayStory />
    </div>
  );
}
