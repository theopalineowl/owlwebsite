"use client";

import posthog from "posthog-js";
import { readConsent } from "@/lib/consent";

export type TrackProperties = Record<
  string,
  string | number | boolean | null | undefined
>;

export function track(event: string, properties?: TrackProperties) {
  if (typeof window === "undefined") return false;
  if (!posthog.__loaded) return false;
  if (readConsent() !== "all") return false;
  posthog.capture(event, properties);
  return true;
}
