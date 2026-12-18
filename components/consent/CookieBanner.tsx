"use client";

import { useEffect, useId, useRef, useState } from "react";
import posthog from "posthog-js";
import { applyConsent, readConsent, type ConsentMode } from "@/lib/consent";

type Status = ConsentMode | "loading";

export function CookieBanner() {
  const [status, setStatus] = useState<Status>("loading");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    const read = () => {
      if (!posthog.__loaded) return;
      const next = readConsent();
      setStatus(next);
      setOpen(next === "pending");
    };

    if (posthog.__loaded) {
      read();
      return;
    }
    const started = Date.now();
    const id = window.setInterval(() => {
      if (!posthog.__loaded) {
        if (Date.now() - started > 4000) window.clearInterval(id);
        return;
      }
      read();
      window.clearInterval(id);
    }, 50);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
  }, [open]);

  function choose(mode: Exclude<ConsentMode, "pending">, announcement: string) {
    applyConsent(mode);
    setStatus(mode);
    setMessage(announcement);
    setOpen(false);
  }

  if (status === "loading") return null;

  return (
    <>
      <p className="sr-only" role="status">
        {message}
      </p>
      {open ? (
        <div
          ref={panelRef}
          tabIndex={-1}
          role="region"
          aria-labelledby={titleId}
          aria-describedby={bodyId}
          className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#111b28] p-5 text-white shadow-[0_16px_48px_rgba(0,0,0,0.45)] outline-none sm:inset-x-6"
        >
          <h2 id={titleId} className="font-[var(--font-display)] text-xl">
            Cookies and analytics
          </h2>
          <p id={bodyId} className="mt-2 text-sm leading-relaxed text-slate-200">
            Opt in for full analytics. Essentials only records page visits and
            crashes. Opt out records nothing. You can change this anytime.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose("all", "Analytics on.")}
              className="inline-flex min-h-11 items-center rounded-full bg-[#c4b5ed] px-5 text-sm font-semibold text-[#17202b] hover:bg-[#d4c8f5]"
            >
              Opt in
            </button>
            <button
              type="button"
              onClick={() => choose("essential", "Page visits and crashes only.")}
              className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 text-sm text-white hover:bg-white/10"
            >
              Essentials only
            </button>
            <button
              type="button"
              onClick={() => choose("denied", "Opted out.")}
              className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 text-sm text-white hover:bg-white/10"
            >
              Opt out
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-3 left-3 z-[70] inline-flex min-h-11 items-center rounded-full border border-white/20 bg-[#111b28]/95 px-4 text-sm text-slate-100 shadow-lg hover:bg-[#1b2838]"
        >
          Cookie settings
        </button>
      )}
    </>
  );
}
