"use client";

import { track, type TrackProperties } from "@/lib/analytics";

export function TrackClick({
  event,
  properties,
  children,
}: {
  event: string;
  properties?: TrackProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      onClick={() => {
        track(event, properties);
      }}
    >
      {children}
    </div>
  );
}
