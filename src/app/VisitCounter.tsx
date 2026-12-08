"use client";

import { Analytics } from "@vercel/analytics/react";

// Page-visit counting (Don, card CNT = A, 8 Dec 2026): Vercel Web Analytics, no cookies.
// Some portal links carry a member's id or a token in the address (unsubscribe links,
// sign-in links). Before any visit is sent, the address keeps only the channel tags
// (?via=, ?utm_*) and drops everything else, so nothing personal leaves the page.
const KEEP = /^(via|utm_[a-z]+)$/;

export function VisitCounter() {
  return (
    <Analytics
      beforeSend={(event) => {
        try {
          const url = new URL(event.url);
          for (const key of Array.from(url.searchParams.keys())) {
            if (!KEEP.test(key)) url.searchParams.delete(key);
          }
          url.hash = "";
          return { ...event, url: url.toString() };
        } catch {
          return null; // If the address can't be read, send nothing.
        }
      }}
    />
  );
}
