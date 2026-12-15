"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type TouchEvent } from "react";
import {
  ICONS,
  STORY_CAPTIONS,
  STORY_ORDER,
  STORY_POS,
  STORY_TEXT,
  TIER_LABEL,
  tierColor,
} from "@/content/play";

const total = STORY_ORDER.length;
const totalLabel = String(total).padStart(3, "0");

function wrap(index: number) {
  return ((index % total) + total) % total;
}

function StoryPhotos({ id, name }: { id: string; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState<string>();
  const [failed, setFailed] = useState<string[]>([]);
  const photos = STORY_CAPTIONS.map((_, i) => i ? `${id}-${i + 1}` : id)
    .filter(file => file in STORY_POS && !failed.includes(file));

  if (!photos.length) return null;

  return (
    <>
      <div className="story-photos" id="storyPhotos">
        {photos.map((file, index) => (
          <button
            type="button"
            key={file}
            aria-label={`Enlarge photo ${index + 1} of ${photos.length} · ${name}`}
            aria-haspopup="dialog"
            onClick={() => {
              setExpanded(file);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={`/play/${file}.jpg`}
              alt=""
              fill
              unoptimized
              style={{ objectPosition: STORY_POS[file] }}
              onError={() => setFailed(previous => [...previous, file])}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="story-viewer"
        onClose={() => setExpanded(undefined)}
        aria-label={name}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button type="button" className="btn ghost" onClick={() => dialog.current?.close()}>
          Close ×
        </button>
        {expanded && (
          <Image src={`/play/${expanded}.jpg`} alt={name} width={1600} height={1200} unoptimized />
        )}
      </dialog>
    </>
  );
}

export function PlayStory() {
  const [index, setIndex] = useState(0);
  const reader = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const navigating = useRef(false);
  const card = STORY_ORDER[index];
  const story = STORY_TEXT[card.id];

  function moveBy(step: number) {
    navigating.current = true;
    setIndex(current => wrap(current + step));
  }

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const initial = parseInt(query.get("story") || "0", 10);
    if (Number.isFinite(initial)) setIndex(wrap(initial));

    function onKeydown(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable], dialog")) return;

      const bounds = reader.current?.getBoundingClientRect();
      if (!bounds) return;
      const visible = Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);
      if (visible < Math.min(bounds.height, window.innerHeight) * 0.4) return;
      event.preventDefault();
      moveBy(event.key === "ArrowRight" ? 1 : -1);
    }

    const grid = document.getElementById("setGrid");
    function readStory(event: MouseEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      const id = event.target.dataset.story;
      const selected = STORY_ORDER.findIndex(item => item.id === id);
      if (selected < 0) return;
      setIndex(selected);
      reader.current?.focus({ preventScroll: true });
      reader.current?.scrollIntoView({ block: "start" });
    }

    grid?.addEventListener("click", readStory);
    document.addEventListener("keydown", onKeydown);
    return () => {
      grid?.removeEventListener("click", readStory);
      document.removeEventListener("keydown", onKeydown);
    };
  }, []);

  // Realign only when a new story would start above the viewport or end below it.
  useLayoutEffect(() => {
    const element = reader.current;
    if (!navigating.current || !element) return;
    navigating.current = false;
    const bounds = element.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(element).scrollMarginTop);
    if (bounds.top < top || bounds.bottom > window.innerHeight) {
      element.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [index]);

  function onSwipe(event: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      moveBy(dx < 0 ? 1 : -1);
    }
  }

  return (
    <article id="storyReader" tabIndex={-1} ref={reader} className="story" aria-labelledby="storyTitle" aria-roledescription="carousel">
      <div className="story-nav" role="group" aria-label="Story navigation">
        <button className="btn ghost" type="button" id="storyPrev" aria-label="Previous story" onClick={() => moveBy(-1)}>
          ← Prev
        </button>
        <label className="story-picker">
          <span id="storyCount" aria-hidden="true">{card.serial} / {totalLabel} ▾</span>
          <select
            aria-label="Jump to story"
            value={index}
            onChange={event => {
              navigating.current = true;
              setIndex(Number(event.target.value));
            }}
          >
            {STORY_ORDER.map((item, i) => (
              <option key={item.id} value={i}>{item.serial} · {item.name}</option>
            ))}
          </select>
        </label>
        <button className="btn" type="button" id="storyNext" aria-label="Next story" onClick={() => moveBy(1)}>
          Next →
        </button>
        <div className="story-progress" aria-hidden="true">
          {STORY_ORDER.map((item, i) => <span key={item.id} className={i === index ? "current" : undefined} />)}
        </div>
      </div>

      <div
        className="story-body"
        onTouchStart={event => {
          const first = event.touches[0];
          touch.current = event.touches.length === 1 && !reader.current?.querySelector("dialog[open]")
            ? { x: first.clientX, y: first.clientY }
            : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={onSwipe}
      >
        <header className="story-header">
          <svg className="story-scene" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            {ICONS[card.icon].map((row, y) => Array.from(row, (pixel, x) => pixel !== "." && (
              <rect key={x} x={x} y={y} width="1" height="1" fill={pixel === "2" ? "var(--t2)" : tierColor(card.tier)} />
            )))}
          </svg>
          <h3 className="pixel" id="storyTitle" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Story {index + 1} of {total}. </span>{card.name}
          </h3>
          <span className="story-tier">{TIER_LABEL[card.tier]}</span>
          <p className="story-meta">{story.meta}</p>
        </header>

        <StoryPhotos key={card.id} id={card.id} name={card.name} />

        <div className="story-details">
          <div>
            <h4>The Story</h4>
            <p id="storyText">{story.text}</p>
            {story.link && (
              <a className="story-link" href={story.link.href} target="_blank" rel="noopener">
                {story.link.label}
              </a>
            )}
          </div>
          <div>
            <h4>By the numbers</h4>
            <dl className="numbers" id="storyNumbers">
              {story.numbers.map(([value, label]) => (
                <div className="num-box" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
}
