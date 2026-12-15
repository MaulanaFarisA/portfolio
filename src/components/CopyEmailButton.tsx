"use client";

import { useEffect, useRef, useState } from "react";

const CONTACT_EMAIL = "maulanafarisalghifari@gmail.com";

export function CopyEmailButton() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copyEmail() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copied = true;
    } catch {
      // Fallback for non-secure contexts / browsers without async clipboard
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      document.body.appendChild(textarea);
      const previous = document.activeElement;
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        textarea.remove();
        if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
      }
    }

    setStatus(copied ? "copied" : "failed");
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <>
      <button type="button" onClick={copyEmail} className="neo-pixel-btn neo-pixel-btn--sm">
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className={status === "failed" ? "contact-note" : "sr-only"}>
        {status === "copied" && "Email address copied."}
        {status === "failed" && "Couldn’t copy. Select the email address and copy it manually."}
      </span>
    </>
  );
}
