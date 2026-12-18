"use client";

import posthog from "posthog-js";

export type TrackProperties = Record<
  string,
  string | number | boolean | null | undefined
>;

export function track(event: string, properties?: TrackProperties) {
  if (typeof window === "undefined") return false;
  if (!posthog.__loaded) return false;
  if (posthog.get_explicit_consent_status() !== "granted") return false;
  posthog.capture(event, properties);
  return true;
}
