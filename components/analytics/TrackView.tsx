"use client";

import { useEffect } from "react";
import { track, type TrackProperties } from "@/lib/analytics";

export function TrackView({
  event,
  properties,
}: {
  event: string;
  properties?: TrackProperties;
}) {
  const slug = properties?.slug ?? "";
  const title = properties?.title ?? "";
  const id = properties?.id ?? "";

  useEffect(() => {
    const send = () => {
      track(event, {
        slug: typeof slug === "string" && slug ? slug : undefined,
        title: typeof title === "string" && title ? title : undefined,
        id: typeof id === "string" && id ? id : undefined,
      });
    };
    send();
    window.addEventListener("opaline:consent", send);
    return () => window.removeEventListener("opaline:consent", send);
  }, [event, slug, title, id]);

  return null;
}
