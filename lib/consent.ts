import posthog from "posthog-js";

export type ConsentMode = "all" | "essential" | "denied" | "pending";

const KEY = "opaline-consent";

export function readConsent(): ConsentMode {
  if (typeof window === "undefined") return "pending";
  const stored = localStorage.getItem(KEY);
  if (stored === "all" || stored === "essential" || stored === "denied") {
    return stored;
  }
  if (posthog.__loaded) {
    const explicit = posthog.get_explicit_consent_status();
    if (explicit === "granted") return "all";
    if (explicit === "denied") return "denied";
  }
  return "pending";
}

export function allowEvent(eventName: string) {
  const mode = readConsent();
  if (mode === "all") return true;
  if (mode === "essential") {
    return eventName === "$pageview" || eventName === "$exception";
  }
  return false;
}

export function applyConsent(mode: ConsentMode) {
  if (typeof window === "undefined" || !posthog.__loaded) return;

  if (mode === "pending") {
    localStorage.removeItem(KEY);
    posthog.set_config({
      autocapture: false,
      capture_dead_clicks: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_performance: false,
      disable_session_recording: true,
    });
    posthog.stopSessionRecording();
    posthog.stopExceptionAutocapture();
    return;
  }

  localStorage.setItem(KEY, mode);

  if (mode === "denied") {
    posthog.set_config({
      autocapture: false,
      capture_dead_clicks: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_performance: false,
      disable_session_recording: true,
    });
    posthog.stopSessionRecording();
    posthog.stopExceptionAutocapture();
    posthog.opt_out_capturing();
    return;
  }

  const essential = mode === "essential";
  posthog.set_config({
    autocapture: !essential,
    capture_dead_clicks: !essential,
    capture_pageview: "history_change",
    capture_pageleave: !essential,
    capture_performance: !essential,
    disable_session_recording: essential,
  });
  posthog.opt_in_capturing({ captureEventName: false });
  posthog.startExceptionAutocapture();
  if (essential) posthog.stopSessionRecording();
  if (!posthog._initialPageviewCaptured) posthog.capture("$pageview");
  if (!essential) window.dispatchEvent(new Event("opaline:consent"));
}
