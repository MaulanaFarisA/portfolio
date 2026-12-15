"use client";

/**
 * PlayDeck — all interactive behaviour for the /play page.
 *
 * Ported from the approved sandbox (.omo/scratch/play-mockup.html) into a
 * single client component that mounts once and drives the static markup
 * rendered by src/app/play/page.tsx:
 *
 *   - builds the 14 deck cards + spotlight card + 14 set-grid cards
 *   - DRAW / RESET / meter / FULL SET
 *   - deck click: stacked -> deal, dealt -> focus, focused -> flip
 *   - spotlight: pointer tilt + flip
 *   - focus mode: backdrop, X CLOSE, Esc, empty-stage click
 *   - resize: recompute fan geometry, reposition the close button
 *
 * The card back photo is injected lazily (data-photo attribute) so the
 * 7.5 MB of photos are only fetched when a card is actually flipped.
 */

import { useEffect } from "react";
import {
  BACK_POS,
  CARDS,
  CARD_PHOTO,
  ICONS,
  TIER_LABEL,
  TOTAL_CARDS,
  tierColor,
  tierTint,
  type PlayCardData,
} from "@/content/play";

export function PlayDeck() {
  useEffect(() => {
    const deckStage = document.getElementById("deckStage");
    const drawBtn = document.getElementById("drawBtn") as HTMLButtonElement | null;
    const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement | null;
    const deckHint = document.getElementById("deckHint");
    const meter = document.getElementById("meter");
    const meterCount = document.getElementById("meterCount");
    const fullSet = document.getElementById("fullSet");
    const setGrid = document.getElementById("setGrid");
    const tiltWrap = document.getElementById("tiltWrap");
    const carouselNav = document.getElementById("carNav");
    const carPrev = document.getElementById("carPrev") as HTMLButtonElement | null;
    const carNext = document.getElementById("carNext") as HTMLButtonElement | null;
    const carDots = document.getElementById("carDots");
    if (!deckStage || !drawBtn || !resetBtn || !deckHint || !meter || !meterCount || !fullSet || !setGrid || !tiltWrap || !carouselNav) {
      return;
    }

    /* .play root: the backdrop, close button, and burst particles live inside
       it because the stylesheet is scoped under .play. Captured here (after
       the null guard) so closures keep the non-null type. */
    const playRoot = deckStage.closest(".play") || document.body;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let collected = 0;

    /* ---------- string builders (mirror the sandbox) ---------- */
    function svgFromGrid(rows: string[], c1?: string, c2?: string): string {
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

    function buildCard(card: PlayCardData, withStats: boolean): HTMLButtonElement {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "card";
      el.dataset.id = card.id;
      el.dataset.tier = card.tier;
      el.setAttribute("aria-label", card.name + ", " + card.tier + " card");
      el.setAttribute("aria-pressed", "false");

      const tcol = tierColor(card.tier);
      const ttl = tierTint(card.tier);

      let statsHtml = "";
      if (withStats) {
        statsHtml = card.stats
          .map((s) => {
            const label = s[0], val = s[1];
            let pips = "";
            for (let p = 1; p <= 10; p++) pips += '<span class="pip' + (p <= val ? " on" : "") + '"></span>';
            return '<div class="stat"><span class="lbl">' + label + '</span><span class="pips">' + pips + "</span></div>";
          })
          .join("");
      }

      const iconSvg = svgFromGrid(ICONS[card.icon], tcol, "var(--t2)");
      const diamondSvg = svgFromGrid(ICONS.diamond, tcol, "var(--t2)");
      const nameCls = card.name.length > 22 ? "c-name longname" : "c-name";
      const backStats = card.stats.map((s) => s[0].toUpperCase() + " " + s[1]).join(" / ");

      const holoHtml = '<span class="holo" aria-hidden="true"></span>';

      /* back photo: <id>-card.jpg -> <id>.jpg -> no-photo-back. The photo is
         injected lazily on first flip via data-photo to avoid fetching all
         14 photos on page load. Only some cards ship a dedicated crop, so the
         fallback chain must stay silent about the ones that do not exist. */
      const photoSrc = CARD_PHOTO[card.id] || "";

      el.innerHTML =
        '<span class="card-shell" style="--tier:' + tcol + ";--tier-tint:" + ttl + '">' +
          '<span class="card-inner">' +
            '<span class="face front">' +
              '<span class="c-head">' +
                '<span class="tier-badge">' + TIER_LABEL[card.tier] + "</span>" +
                '<span class="serial">No. ' + card.serial + "/014</span>" +
              "</span>" +
              '<span class="c-art">' + iconSvg + holoHtml + "</span>" +
              '<span class="' + nameCls + '">' + card.name + "</span>" +
              '<span class="c-sub">' + card.sub + "</span>" +
              '<span class="c-stats">' + statsHtml + "</span>" +
              '<span class="c-foot">' +
                '<span class="org">' + card.org + "</span>" +
                '<span class="yr">MFA\u00B7' + card.ty + "</span>" +
              "</span>" +
            "</span>" +
            '<span class="face back">' +
              '<span class="back-dither"></span>' +
              '<span class="back-inner">' +
                '<span class="mono-brand">M.F.A.G.</span>' +
                '<span class="suits">' + diamondSvg + "</span>" +
                '<span class="coll">\u2605 COLLECTIBLE DECK</span>' +
                '<span class="back-stats">' + backStats + "</span>" +
              "</span>" +
            "</span>" +
          "</span>" +
        "</span>";

      el.dataset.photo = photoSrc;
      el.dataset.photoFallback = photoSrc ? "/play/" + card.id + ".jpg" : "";
      el.dataset.photoPos = BACK_POS[card.id] || "50% 50%";

      /* pointer tracking: sets --mx / --my (0-1) on the card for every card */
      let raf = 0, px = 0.5, py = 0.5;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        px = (e.clientX - r.left) / r.width;
        py = (e.clientY - r.top) / r.height;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty("--mx", px.toFixed(4));
          el.style.setProperty("--my", py.toFixed(4));
        });
      });
      el.addEventListener("mouseleave", () => {
        el.style.setProperty("--mx", "0.5");
        el.style.setProperty("--my", "0.5");
      });

      el.addEventListener("click", (ev) => {
        if (el.dataset.deck === "1") {
          if (el.classList.contains("stacked")) { deal(); return; }
          if (!focusedCard) focusCard(el);
          else if (focusedCard === el) flipCard(el, ev);
          return;
        }
        flipCard(el, ev);
      });

      return el;
    }

    /* ---------- lazy back-photo injection ---------- */
    function ensureBackPhoto(el: HTMLElement) {
      if (el.dataset.photoLoaded === "1") return;
      el.dataset.photoLoaded = "1";
      const back = el.querySelector(".face.back");
      if (!back) return;
      /* no artwork for this card: skip the request entirely and let the
         dithered back show through instead of logging a 404. */
      if (!el.dataset.photo) {
        back.classList.add("no-photo-back");
        return;
      }
      const img = document.createElement("img");
      img.className = "back-photo";
      img.alt = "";
      img.style.objectPosition = el.dataset.photoPos || "50% 50%";
      img.src = el.dataset.photo || "";
      const fallback = el.dataset.photoFallback || "";
      img.addEventListener("error", () => {
        if (!img.dataset.fb) {
          img.dataset.fb = "1";
          img.src = fallback;
        } else {
          img.parentElement?.classList.add("no-photo-back");
          img.remove();
        }
      });
      back.insertBefore(img, back.firstChild);
    }

    /* ---------- impact FX ----------
       Dramatic hit on flip: pixel burst scaled by tier, an expanding
       shockwave ring, and (legendary only) a full-screen flash + heavier
       deck shake. All of it is skipped under prefers-reduced-motion. */
    const TIER_POWER: Record<string, { n: number; dist: number; wave: boolean; flash: boolean }> = {
      legendary: { n: 26, dist: 130, wave: true, flash: true },
      epic: { n: 18, dist: 100, wave: true, flash: false },
      rare: { n: 14, dist: 80, wave: true, flash: false },
      common: { n: 10, dist: 62, wave: false, flash: false },
    };

    function burst(x: number, y: number, color: string, power: { n: number; dist: number }) {
      if (reduceMotion) return;
      for (let i = 0; i < power.n; i++) {
        const ang = (i / power.n) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const dist = power.dist * (0.55 + Math.random() * 0.75);
        const bx = Math.cos(ang) * dist;
        const by = Math.sin(ang) * dist;
        const s = document.createElement("span");
        s.className = "pixel-burst";
        s.style.left = x + "px";
        s.style.top = y + "px";
        s.style.background = color;
        s.style.setProperty("--bx", bx.toFixed(1) + "px");
        s.style.setProperty("--by", by.toFixed(1) + "px");
        playRoot.appendChild(s);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => s.classList.add("go"));
        });
        setTimeout(() => s.remove(), 600);
      }
    }

    function shockwave(x: number, y: number, color: string) {
      if (reduceMotion) return;
      const w = document.createElement("span");
      w.className = "shockwave";
      w.style.left = x + "px";
      w.style.top = y + "px";
      w.style.setProperty("--sw-color", color);
      playRoot.appendChild(w);
      setTimeout(() => w.remove(), 460);
    }

    function screenFlash(color: string) {
      if (reduceMotion) return;
      const f = document.createElement("span");
      f.className = "screen-flash";
      f.style.setProperty("--sw-color", color);
      playRoot.appendChild(f);
      setTimeout(() => f.remove(), 380);
    }

    function impact(ev: MouseEvent, el: HTMLElement, tier: string) {
      if (reduceMotion) return;
      const r = el.getBoundingClientRect();
      /* use the pointer position when the event carries one; the programmatic
         focus test passes 0,0 so fall back to the card centre. */
      const x = ev && ev.clientX ? ev.clientX : r.left + r.width / 2;
      const y = ev && ev.clientY ? ev.clientY : r.top + r.height / 2;
      const key = (tier || "common") as PlayCardData["tier"];
      const color = tierColor(key);
      const power = TIER_POWER[key] || TIER_POWER.common;

      burst(x, y, color, power);
      if (power.wave) shockwave(x, y, color);
      if (power.flash) screenFlash(color);

      el.classList.add("shake");
      setTimeout(() => el.classList.remove("shake"), 300);

      /* the whole stage kicks on every tier (legendary hardest), so the hit
         always reads as an impact instead of a small local jiggle. */
      const stage = el.closest(".deck-stage") || document.querySelector(".spot");
      if (stage) {
        stage.classList.remove("deck-shake");
        void (stage as HTMLElement).offsetWidth; /* restart the animation */
        stage.classList.add("deck-shake");
        setTimeout(() => stage.classList.remove("deck-shake"), tier === "legendary" ? 220 : 170);
      }
      /* legendary also nudges the whole page for a heavier, more dramatic hit */
      if (tier === "legendary" && playRoot.classList) {
        playRoot.classList.remove("play-kick");
        void (playRoot as HTMLElement).offsetWidth;
        playRoot.classList.add("play-kick");
        setTimeout(() => playRoot.classList.remove("play-kick"), 320);
      }
    }

    /* ---------- deck build ---------- */
    const deckCards: HTMLButtonElement[] = [];
    CARDS.forEach((card, i) => {
      const el = buildCard(card, true);
      el.dataset.deck = "1";
      el.inert = true;
      el.classList.add("stacked");
      el.style.setProperty("--i", String(i));
      el.style.setProperty("--z", String(40 - i));
      deckStage.appendChild(el);
      deckCards.push(el);
    });

    /* meter pips */
    for (let i = 0; i < TOTAL_CARDS; i++) {
      const d = document.createElement("span");
      d.className = "mp";
      meter.appendChild(d);
    }

    function updateMeter() {
      const pips = meter!.querySelectorAll(".mp");
      pips.forEach((p, i) => p.classList.toggle("filled", i < collected));
      meterCount!.textContent = collected + "/" + TOTAL_CARDS;
      if (collected >= TOTAL_CARDS) fullSet!.classList.add("on");
      else fullSet!.classList.remove("on");
    }

    /* ---------- fan geometry ----------
       Card size is read from the DOM instead of hardcoded, because the
       stylesheet shrinks cards below 640px. A hardcoded desktop half-width
       made the outer cards overflow the viewport on phones. */
    const ROT_MAX = 6.5 * 2.8;
    const FAN_STEP_MAX = 86;
    const FAN_GUTTER = 12;
    function cardHalfSize() {
      const el = deckCards[0] as HTMLElement | undefined;
      if (!el) return { hw: 115, hh: 161 };
      const w = el.offsetWidth || 230;
      return { hw: w / 2, hh: (w * 322) / 230 / 2 };
    }
    function outerHalfExtent() {
      const { hw, hh } = cardHalfSize();
      const t = (ROT_MAX * Math.PI) / 180;
      return hw * Math.cos(t) + hh * Math.sin(t);
    }
    function fanStep() {
      const w = deckStage!.clientWidth || 1200;
      const step = (w - 2 * outerHalfExtent() - 2 * FAN_GUTTER) / 13;
      /* never let the minimum step push cards past the stage edge: on a
         phone the available width can be smaller than 13 * 24. */
      const maxStepThatFits = Math.max(0, (w - 2 * outerHalfExtent() - 2 * FAN_GUTTER) / 13);
      return Math.max(0, Math.min(FAN_STEP_MAX, Math.min(step, maxStepThatFits)));
    }
    function fanGeometry(i: number, step: number) {
      const o = i - 6.5;
      return {
        tx: o * step,
        rot: o * 2.8,
        ty: Math.pow(Math.abs(o), 1.2) * 12,
        zi: 40 - Math.round(Math.abs(o)),
      };
    }
    /* The fan arcs downward, so the outer cards hang below the stage box.
       Reserve exactly that much room, otherwise the cards overlap whatever
       comes next (the RESET button and the meter) at mid widths. Computed
       from the geometry rather than measured, because the cards are still
       animating when the deal starts. */
    const FAN_SCALE = 0.88;
    function reserveFanDroop() {
      if (!deckStage) return;
      if (isCarousel()) { deckStage.style.marginBottom = ""; return; }
      const { hw, hh } = cardHalfSize();
      const step = fanStep();
      let lowest = 0;
      for (let i = 0; i < deckCards.length; i++) {
        const g = fanGeometry(i, step);
        const t = (Math.abs(g.rot) * Math.PI) / 180;
        const halfDown = hh * Math.cos(t) + hw * Math.sin(t);
        lowest = Math.max(lowest, g.ty + halfDown * FAN_SCALE);
      }
      /* stage is 50% tall around its centre; anything past the lower half
         hangs outside the box */
      const droop = Math.max(0, Math.ceil(lowest - deckStage.clientHeight / 2));
      deckStage.style.marginBottom = 18 + droop + "px";
    }

    function repositionFan() {
      if (isCarousel()) { layoutCarousel(carouselIdx); return; }
      const step = fanStep();
      deckCards.forEach((el, i) => {
        el.style.transition = "none";
        const g = fanGeometry(i, step);
        el.style.setProperty("--tx", g.tx + "px");
        el.style.setProperty("--rot", g.rot + "deg");
        el.style.setProperty("--ty", g.ty + "px");
        el.style.setProperty("--zi", String(g.zi));
        el.style.transitionDelay = "0ms";
      });
      requestAnimationFrame(() => {
        deckCards.forEach((el) => { el.style.transition = ""; });
        reserveFanDroop();
      });
    }

    /* Phones show one card at a time with swipe and arrow-key navigation. */
    const CAROUSEL_MQ = "(max-width: 480px)";
    let carouselIdx = 0;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragDx = 0;
    let dragLocked: "none" | "x" | "y" = "none";

    function isCarousel() {
      return window.matchMedia(CAROUSEL_MQ).matches;
    }

    function carouselStep() {
      const w = deckStage!.clientWidth || 360;
      /* keep roughly 30px of each neighbour visible so the swipe affordance
         is obvious without crowding the active card */
      return Math.max(120, Math.min(w * 0.74, w - 64));
    }

    function layoutCarousel(active: number, drag = 0) {
      const step = carouselStep();
      deckCards.forEach((el, i) => {
        const d = i - active;
        const abs = Math.abs(d);
        const x = d * step + drag;
        const scale = abs === 0 ? 1 : abs === 1 ? 0.8 : 0.66;
        const rot = abs === 0 ? 0 : d > 0 ? 4 : -4;
        const ty = abs === 0 ? 0 : 14;
        el.style.setProperty("--tx", x + "px");
        el.style.setProperty("--rot", rot + "deg");
        el.style.setProperty("--ty", ty + "px");
        el.style.setProperty("--zi", String(60 - abs));
        el.style.setProperty("--fan-scale", String(scale));
        el.style.setProperty("--car-op", abs > 2 ? "0" : abs === 0 ? "1" : "0.55");
      });
      deckStage!.classList.add("is-carousel");
    }

    function carouselGo(next: number) {
      const moveFocus = deckStage!.contains(document.activeElement);
      const moveDot = carDots?.contains(document.activeElement);
      carouselIdx = Math.max(0, Math.min(TOTAL_CARDS - 1, next));
      layoutCarousel(carouselIdx);
      syncCarousel();
      if (moveFocus) deckCards[carouselIdx].focus({ preventScroll: true });
      if (moveDot) carDots?.querySelector<HTMLButtonElement>(".on")?.focus({ preventScroll: true });
    }

    function syncCarousel() {
      const dealt = deckCards[0].classList.contains("dealt");
      deckCards.forEach((card, i) => { card.inert = !dealt || i !== carouselIdx; });
      carDots?.querySelectorAll<HTMLButtonElement>(".car-dot").forEach((d, i) => {
        d.tabIndex = i === carouselIdx ? 0 : -1;
        d.classList.toggle("on", i === carouselIdx);
        d.setAttribute("aria-current", String(i === carouselIdx));
      });
      const lbl = document.getElementById("carCount");
      if (lbl) lbl.textContent = carouselIdx + 1 + " / " + TOTAL_CARDS;
    }

    /* ---------- focus mode ----------
       The backdrop and close button live inside the .play root (the CSS is
       scoped under .play); position:fixed keeps them viewport-anchored. */
    let focusedCard: HTMLButtonElement | null = null;
    const focusBackdrop = document.createElement("div");
    focusBackdrop.className = "focus-backdrop";
    focusBackdrop.setAttribute("aria-hidden", "true");
    playRoot.appendChild(focusBackdrop);
    const focusClose = document.createElement("button");
    focusClose.type = "button";
    focusClose.hidden = true;
    focusClose.className = "focus-close";
    focusClose.textContent = "X CLOSE";
    playRoot.appendChild(focusClose);

    function deckCenterX() {
      const r = deckStage!.getBoundingClientRect();
      return r.left + r.width / 2;
    }
    function positionFocusClose() {
      if (!focusedCard) return;
      const r = focusedCard.getBoundingClientRect();
      focusClose.style.left = Math.round(r.left + r.width / 2 - focusClose.offsetWidth / 2) + "px";
      focusClose.style.top = Math.max(8, Math.round(r.top - focusClose.offsetHeight - 8)) + "px";
    }
    function focusCard(el: HTMLButtonElement) {
      focusedCard = el;
      el.focus({ preventScroll: true });
      focusClose.hidden = false;
      const cx = deckCenterX();
      deckCards.forEach((other) => {
        if (other === el) return;
        const r = other.getBoundingClientRect();
        const sign = r.left + r.width / 2 < cx ? -1 : 1;
        other.style.setProperty("--fx", sign * 60 + "px");
      });
      deckStage!.classList.add("fan-blurred");
      el.classList.add("focused");
      el.addEventListener("transitionend", positionFocusClose, { once: true });
      focusBackdrop.classList.add("on");
      requestAnimationFrame(() => {
        if (focusedCard !== el) return;
        focusClose.classList.add("on");
        positionFocusClose();
      });
    }
    function flipCard(el: HTMLButtonElement, ev: MouseEvent) {
      impact(ev, el, el.dataset.tier || "common");
      const flipped = el.classList.toggle("is-flipped");
      el.setAttribute("aria-pressed", String(flipped));
      if (!flipped) return;
      ensureBackPhoto(el);
      if (el.dataset.deck && !el.dataset.seen) {
        el.dataset.seen = "1";
        collected++;
        updateMeter();
      }
    }
    function closeFocus() {
      if (!focusedCard) return;
      focusedCard.classList.remove("focused");
      focusedCard.focus({ preventScroll: true });
      focusedCard = null;
      deckStage!.classList.remove("fan-blurred");
      deckCards.forEach((el) => el.style.removeProperty("--fx"));
      focusBackdrop.classList.remove("on");
      focusClose.classList.remove("on");
      focusClose.hidden = true;
    }

    function deal() {
      if (deckStage!.querySelector(".card.dealt")) return;
      closeFocus();
      const carousel = isCarousel();
      const step = carousel ? 0 : fanStep();
      if (carousel) layoutCarousel(carouselIdx);
      deckCards.forEach((el, i) => {
        if (carousel) {
          el.style.transitionDelay = Math.min(i, 6) * 45 + "ms";
        } else {
          const g = fanGeometry(i, step);
          el.style.setProperty("--tx", g.tx + "px");
          el.style.setProperty("--rot", g.rot + "deg");
          el.style.setProperty("--ty", g.ty + "px");
          el.style.setProperty("--zi", String(g.zi));
          el.style.transitionDelay = i * 90 + "ms";
          el.style.setProperty("--fdelay", i * 0.35 + "s");
        }
        el.inert = false;
        el.classList.remove("stacked");
        el.classList.add("dealt");
        if (!carousel) {
          setTimeout(() => {
            if (el.classList.contains("dealt")) el.classList.add("float");
          }, 900 + i * 90);
        }
      });
      if (carousel) syncCarousel();
      drawBtn!.hidden = true;
      deckHint!.hidden = true;
      resetBtn!.hidden = false;
      carouselNav!.hidden = !carousel;
      reserveFanDroop();
      deckCards[carousel ? carouselIdx : 0].focus({ preventScroll: true });
    }

    function reset() {
      closeFocus();
      deckCards.forEach((el, i) => {
        el.classList.remove("float");
        el.style.transitionDelay = (TOTAL_CARDS - 1 - i) * 35 + "ms";
        el.classList.remove("dealt");
        el.classList.add("stacked");
        el.classList.remove("is-flipped");
        el.inert = true;
        el.setAttribute("aria-pressed", "false");
        delete el.dataset.seen;
        el.style.setProperty("--z", String(40 - i));
      });
      collected = 0;
      updateMeter();
      resetBtn!.hidden = true;
      drawBtn!.hidden = false;
      drawBtn!.focus({ preventScroll: true });
      deckHint!.hidden = false;
      deckStage!.style.marginBottom = "";

      /* Restore the mount state, mirroring onResize(). Without this, deal then
         reset on a phone leaves `is-carousel` on and carouselNav visible over an
         undealt pile. */
      carouselIdx = 0;
      carouselNav!.hidden = true;
      if (isCarousel()) {
        layoutCarousel(0);
        syncCarousel();
      } else {
        deckStage!.classList.remove("is-carousel", "is-dragging");
      }

      /* layoutCarousel() writes --car-op itself (line 449) and play.css applies
         `opacity: var(--car-op, 1)`, so this MUST run after it: clearing first
         would be overwritten back to 0.55. */
      deckCards.forEach((el) => {
        el.style.removeProperty("--car-op");
        el.style.removeProperty("--fan-scale");
      });
    }

    /* ---------- spotlight (legendary) ---------- */
    const legendary = buildCard(CARDS[0], true);
    tiltWrap.appendChild(legendary);

    const frontFace = legendary.querySelector(".c-art");
    if (frontFace) {
      const foil = document.createElement("span");
      foil.className = "foil";
      frontFace.insertBefore(foil, frontFace.firstChild);
    }

    tiltWrap.addEventListener("mousemove", (e) => {
      const r = tiltWrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * 10;
      const ry = (x - 0.5) * 14;
      const shell = legendary.querySelector(".card-shell");
      if (shell) {
        (shell as HTMLElement).style.setProperty("--rx", rx.toFixed(2) + "deg");
        (shell as HTMLElement).style.setProperty("--ry", ry.toFixed(2) + "deg");
      }
    });
    tiltWrap.addEventListener("mouseleave", () => {
      const shell = legendary.querySelector(".card-shell");
      if (shell) {
        (shell as HTMLElement).style.setProperty("--rx", "0deg");
        (shell as HTMLElement).style.setProperty("--ry", "0deg");
      }
    });

    /* ---------- set grid ---------- */
    CARDS.forEach((card) => {
      const item = document.createElement("div");
      const read = document.createElement("button");
      read.type = "button";
      read.className = "read-story";
      read.textContent = "Read story →";
      read.setAttribute("aria-label", "Read story about " + card.name);
      read.dataset.story = card.id;
      item.append(buildCard(card, true), read);
      setGrid.appendChild(item);
    });

    /* ---------- wiring ---------- */
    focusBackdrop.addEventListener("click", closeFocus);
    focusClose.addEventListener("click", closeFocus);
    deckStage.addEventListener("click", (e) => {
      if (focusedCard && e.target === deckStage) closeFocus();
      else if (!focusedCard && deckStage.querySelector(".card.stacked")) deal();
    });

    /* swipe: horizontal drag moves the carousel, vertical drag is left to the
       browser so the page still scrolls normally on a phone. */
    deckStage.addEventListener("pointerdown", (e) => {
      if (!isCarousel() || focusedCard) return;
      if (!deckStage!.querySelector(".card.dealt")) return;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragDx = 0;
      dragLocked = "none";
    });
    deckStage.addEventListener("pointermove", (e) => {
      if (!isCarousel() || focusedCard) return;
      if (dragStartX === 0 && dragStartY === 0) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (dragLocked === "none") {
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          dragLocked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
          if (dragLocked === "x") deckStage!.classList.add("is-dragging");
        }
      }
      if (dragLocked !== "x") return;
      dragDx = dx;
      layoutCarousel(carouselIdx, dx);
    });
    function endDrag() {
      if (!isCarousel()) return;
      deckStage!.classList.remove("is-dragging");
      const moved = dragDx;
      dragStartX = 0;
      dragStartY = 0;
      dragDx = 0;
      if (dragLocked === "x") {
        const threshold = Math.min(90, carouselStep() * 0.3);
        if (moved <= -threshold) carouselGo(carouselIdx + 1);
        else if (moved >= threshold) carouselGo(carouselIdx - 1);
        else layoutCarousel(carouselIdx);
      }
      dragLocked = "none";
    }
    deckStage.addEventListener("pointerup", endDrag);
    deckStage.addEventListener("pointercancel", endDrag);
    deckStage.addEventListener("pointerleave", endDrag);

    function onKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") closeFocus();
      if (focusedCard && e.key === "Tab") {
        e.preventDefault();
        const next = document.activeElement === focusedCard ? focusClose : focusedCard;
        next.focus({ preventScroll: true });
        return;
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (!isCarousel() || focusedCard || carouselNav!.hidden || e.defaultPrevented) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const bounds = deckStage!.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      e.preventDefault();
      carouselGo(carouselIdx + (e.key === "ArrowRight" ? 1 : -1));
    }
    function onResize() {
      positionFocusClose();
      if (focusedCard && deckStage!.classList.contains("is-carousel") === isCarousel()) return;
      closeFocus();
      const dealt = deckStage!.querySelector(".card.dealt");
      if (!dealt) {
        deckStage!.classList.toggle("is-carousel", isCarousel());
        return;
      }
      /* crossing the carousel breakpoint swaps modes: drop the carousel class and
         its per-card opacity before the fan geometry takes over again. */
      if (!isCarousel()) {
        deckStage!.classList.remove("is-carousel", "is-dragging");
        deckCards.forEach((el) => {
          el.inert = false;
          el.style.removeProperty("--car-op");
          el.style.removeProperty("--fan-scale");
        });
        carouselNav!.hidden = true;
      } else {
        carouselNav!.hidden = false;
        syncCarousel();
      }
      /* the droop reserve only applies to the fan; clear it before the
         carousel re-lays out, otherwise the leftover gap pushes the nav down */
      if (isCarousel()) deckStage!.style.marginBottom = "";
      repositionFan();
    }
    document.addEventListener("keydown", onKeydown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", positionFocusClose, { passive: true });
    drawBtn.addEventListener("click", deal);
    resetBtn.addEventListener("click", reset);
    const prevCard = () => carouselGo(carouselIdx - 1);
    const nextCard = () => carouselGo(carouselIdx + 1);
    carPrev?.addEventListener("click", prevCard);
    carNext?.addEventListener("click", nextCard);

    /* build the dot row once the total is known */
    if (carDots) {
      for (let i = 0; i < TOTAL_CARDS; i++) {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "car-dot";
        d.setAttribute("aria-label", "Go to card " + (i + 1));
        d.addEventListener("click", () => carouselGo(i));
        carDots.appendChild(d);
      }
    }
    updateMeter();

    /* `is-carousel` is otherwise only added inside layoutCarousel()/deal(), so a
       cold phone load rendered the 150px fallback from play.css. This sits after
       the carousel declarations and before the query-param block so ?autodeal
       and ?focus still win. Do not hoist it above `let carouselIdx`.
       layoutCarousel() also writes --car-op, which play.css turns into opacity;
       the undealt pile must be fully opaque, so clear it exactly as reset() does. */
    if (isCarousel()) {
      layoutCarousel(carouselIdx);
      syncCarousel();
      deckCards.forEach((el) => el.style.removeProperty("--car-op"));
    }

    /* test affordances (mirrors the approved sandbox):
       ?autodeal=1 deals on load; ?focus=<cardId> deals + focuses + flips
       that card; ?theme=light forces the light theme for screenshots. */
    const qp = new URLSearchParams(window.location.search);
    if (qp.get("theme") === "light") {
      document.documentElement.dataset.theme = "light";
    }
    if (qp.get("autodeal") === "1") deal();
    const focusId = qp.get("focus");
    if (focusId) {
      deal();
      const target = deckCards.find((el) => el.dataset.id === focusId);
      if (target) {
        if (isCarousel()) carouselGo(deckCards.indexOf(target));
        focusCard(target);
        flipCard(target, { clientX: 0, clientY: 0 } as MouseEvent);
      }
    }

    return () => {
      document.removeEventListener("keydown", onKeydown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", positionFocusClose);
      drawBtn.removeEventListener("click", deal);
      resetBtn.removeEventListener("click", reset);
      carPrev?.removeEventListener("click", prevCard);
      carNext?.removeEventListener("click", nextCard);
      carDots?.replaceChildren();
      focusBackdrop.remove();
      focusClose.remove();
      deckStage.innerHTML = "";
      tiltWrap.innerHTML = "";
      setGrid.innerHTML = "";
      meter.innerHTML = "";
    };
  }, []);

  return null;
}
