"use client";

/**
 * PlayStory — story pages for all 14 cards.
 *
 * PREV / NEXT walks serial order 001 -> 014 (wraps around); arrow keys work
 * while the story section is in view. Renders badge, title, meta, pixel
 * scene, 3-slot photo strip, story text, optional link, and number boxes.
 *
 * Photos live in public/play/ and are referenced as /play/<id>.jpg; the
 * per-photo object-position keeps faces centred (values measured and tuned
 * in the sandbox).
 */

import { useEffect } from "react";
import {
  ICONS,
  STORY_CAPTIONS,
  STORY_ORDER,
  STORY_POS,
  STORY_TEXT,
  TIER_LABEL,
  tierColor,
} from "@/content/play";

export function PlayStory() {
  useEffect(() => {
    const badge = document.getElementById("storyBadge");
    const title = document.getElementById("storyTitle");
    const meta = document.getElementById("storyMeta");
    const text = document.getElementById("storyText");
    const linkEl = document.getElementById("storyLink");
    const scene = document.getElementById("storyScene");
    const photos = document.getElementById("storyPhotos");
    const numbers = document.getElementById("storyNumbers");
    const count = document.getElementById("storyCount");
    const prevBtn = document.getElementById("storyPrev");
    const nextBtn = document.getElementById("storyNext");
    const section = document.getElementById("storySection");
    if (!badge || !title || !meta || !text || !linkEl || !scene || !photos || !numbers || !count || !prevBtn || !nextBtn || !section) {
      return;
    }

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

    let storyIdx = 0;

    function storyPhotoStrip(id: string) {
      let html = "";
      STORY_CAPTIONS.forEach((cap, i) => {
        const file = id + (i === 0 ? "" : "-" + (i + 1)) + ".jpg";
        const src = "/play/" + file;
        const pos = STORY_POS[file.replace(".jpg", "")] || "50% 50%";
        html +=
          '<div class="slot"><div class="ph-box">' +
          '<img src="' + src + '" alt="" loading="lazy" decoding="async" style="object-position:' + pos + '" ' +
          "onerror=\"this.parentElement.classList.add('no-photo'); this.remove();\" />" +
          '<span class="ph-ph">' + file.toUpperCase() + "</span>" +
          "</div>" +
          '<div class="cap">' + cap + " &middot; " + file + "</div></div>";
      });
      photos!.innerHTML = html;
    }

    function renderStory(i: number) {
      const len = STORY_ORDER.length;
      storyIdx = ((i % len) + len) % len;
      const card = STORY_ORDER[storyIdx];
      const s = STORY_TEXT[card.id] || { meta: card.org, text: card.sub, numbers: [] };

      badge!.innerHTML = TIER_LABEL[card.tier] + " &middot; No. " + card.serial + "/014";
      title!.textContent = card.name;
      meta!.textContent = s.meta;
      text!.textContent = s.text;

      if (s.link) {
        linkEl!.hidden = false;
        linkEl!.innerHTML =
          '<a class="story-link" href="' + s.link.href + '" target="_blank" rel="noopener">' + s.link.label + "</a>";
      } else {
        linkEl!.hidden = true;
        linkEl!.innerHTML = "";
      }

      scene!.style.setProperty("--scene-fill", tierColor(card.tier));
      scene!.innerHTML = svgFromGrid(ICONS[card.icon], "var(--amber)", "var(--t2)");

      let nh = "";
      s.numbers.forEach((n) => {
        nh += '<div class="num-box"><div class="n">' + n[0] + '</div><div class="k">' + n[1] + "</div></div>";
      });
      numbers!.innerHTML = nh;

      storyPhotoStrip(card.id);
      count!.textContent = card.serial + " / 014";
    }

    function onPrev() { renderStory(storyIdx - 1); }
    function onNext() { renderStory(storyIdx + 1); }

    function onKeydown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const r = section!.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.4) {
        renderStory(storyIdx + (e.key === "ArrowRight" ? 1 : -1));
      }
    }

    prevBtn.addEventListener("click", onPrev);
    nextBtn.addEventListener("click", onNext);
    document.addEventListener("keydown", onKeydown);

    /* test affordance: ?story=N opens story N (0-based) directly */
    const qp = new URLSearchParams(window.location.search);
    const storyQ = parseInt(qp.get("story") || "0", 10);
    renderStory(isNaN(storyQ) ? 0 : storyQ);

    return () => {
      prevBtn.removeEventListener("click", onPrev);
      nextBtn.removeEventListener("click", onNext);
      document.removeEventListener("keydown", onKeydown);
    };
  }, []);

  return null;
}
