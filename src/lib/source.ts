// Where a sign-up came from (Hormozi #13, Don 7 Dec 2026: "cast the net wide first and
// then do more of what works, based on data"). The first link a visitor arrives on with
// ?utm_source=… (or ?via=…) is remembered in a cookie for 90 days, so the tag survives
// the click from /build to /join. The sign-up saves it with the gate answers
// (signup_gate.answers.source), so no database change is needed, and Don sees it on
// the Members page. Only a short, cleaned word is kept: never a URL, never anything personal.

export const SOURCE_COOKIE = "psy_src";
export const SOURCE_MAX_AGE = 60 * 60 * 24 * 90; // 90 days, in seconds

// "LinkedIn Post 3" -> "linkedin-post-3". Empty when nothing usable is left.
export function cleanSource(raw: string | null | undefined): string {
  return (raw ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

// utm_source wins; via= is the short form for hand-made links. utm_campaign, if
// present, is kept after a slash: "linkedin/dec-week-1".
export function sourceFromParams(p: URLSearchParams): string {
  const src = cleanSource(p.get("utm_source") || p.get("via"));
  if (!src) return "";
  const campaign = cleanSource(p.get("utm_campaign"));
  return campaign ? `${src}/${campaign}`.slice(0, 81) : src;
}

// The cookie value, cleaned again at sign-up (a cookie can be edited by hand).
export function cleanStoredSource(v: string | undefined): string {
  const [src, campaign] = (v ?? "").split("/");
  const s = cleanSource(src);
  if (!s) return "";
  const c = cleanSource(campaign);
  return c ? `${s}/${c}` : s;
}
