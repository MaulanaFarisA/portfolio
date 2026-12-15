import type { Metadata } from "next";
import { ogImage } from "@/components/JsonLd";
import { PlayDeck } from "@/components/play/PlayDeck";
import { PlayStory } from "@/components/play/PlayStory";
import "./play.css";

/**
 * /play — collectible card deck page.
 *
 * Ported from the approved sandbox (.omo/scratch/play-mockup.html).
 * The page is a server component rendering the section markup; the
 * interactive behaviour lives in two client components:
 *   - PlayDeck  : deck stack/deal/focus/flip, meter, spotlight tilt, set grid
 *   - PlayStory : interactive story reader and photo viewer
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
            Fourteen moments from my life at UGM, from a room full of new students
            to a tofu shop in Wirobrajan.
          </p>
          <div className="rule"></div>

          <div className="deck-stage" id="deckStage" role="group" aria-label="Card deck"></div>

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
            <span className="car-count" id="carCount" aria-live="polite">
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
            <a href="#storyReader" className="btn ghost">Read stories ↓</a>
          </div>
          <p className="deck-hint" id="deckHint">
            Select the deck to deal the cards.
          </p>

          <div className="meter">
            <span className="meter-lbl">Flipped</span>
            <div className="pips-m" id="meter" aria-hidden="true"></div>
            <span className="count" id="meterCount" role="status">0/14</span>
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
              Select a card to inspect it. Select it again to flip it.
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
            Thirteen programs in one term. Here’s the card behind my year with OmahTI.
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
                Flip the card to see the team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="storySection" aria-labelledby="storyHeading">
        <div className="wrap">
          <div className="story-heading">
            <h2 className="pixel-title" id="storyHeading">The Story</h2>
            <a href="#deckSection" className="backlink">&larr; Back to deck</a>
          </div>
          <PlayStory />
        </div>
      </section>

      {/* ===== 4. ALL 14 CARDS ===== */}
      <section id="setSection">
        <div className="wrap">
          <p className="kicker">Full Set</p>
          <h2 className="pixel-title">All 14 Cards</h2>
          <p className="lede">
            Flip a card or go straight to its story.
          </p>
          <div className="rule"></div>
          <div className="set-grid" id="setGrid"></div>
        </div>
      </section>

      <PlayDeck />
    </div>
  );
}
