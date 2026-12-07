// The Build offer, in one place, for the /build page and the billing page.
// Hormozi principles approved by Don, 7 Dec 2026 (Codex/HORMOZI-PRINCIPLES-REVIEW-2026-12-07.md):
//   #6 name each part separately (no made-up dollar values),
//   #3 match every worry to the part that solves it,
//   #25 show what a member gets in their first week,
//   #19 explain away the worries before the price.
// Every line must stay true to the Build terms and the portal code:
//   sessions, sheets, cards ...... terms 2.1    Next Move ........ lib/moves.ts
//   weekly drop-in ............... terms 2.3    contact list ..... terms 2.4, 8.2
//   points, levels, badges ....... lib/points.ts, lib/milestones.ts
//   next session opens on finish . terms 2.2    cancel, refund ... terms 4.1-4.4

// #6: each part by name, with what it does for you.
export const NAMED_PARTS: [string, string][] = [
  ["The 7 Sessions", "Each with its video, Working Sheet and Principle Card."],
  ["Next Move", "Your next step is always waiting. You never wonder what to do."],
  ["The Weekly Drop-in", "Live answers on video, once a week. Bring your biggest question!"],
  ["Your Contact List", "No limit on names. Never a current therapy client. (Build Free stops at 50.)"],
  ["Points, Levels and Badges", "Earn big points for the moves that count, and level up your launch, chapter by chapter."],
];

// #3: the worry, and the part of Build that answers it.
export const WORRIES: [string, string][] = [
  ["Not knowing where to start", "A clear place to start, and the whole road to launch mapped out."],
  ["Too much information", "You see only what matters now, one session at a time."],
  ["Second-guessing every decision", "Next Move puts your next step in front of you, every time."],
  ["Months on the wrong thing", "Bring it to the live drop-in. Catch a wrong turn within a week, not months later."],
  ["Guessing at your price and your pitch", "Session 6 gives you your offer, your price and your discovery call, step by step."],
  ["Quietly stalling in a busy month", "Pick up exactly where you left off. The drop-in gets you going again."],
];

// #25: what the first week holds, so it feels worth it from day one.
export const FIRST_WEEK: string[] = [
  "Day one: your next move is waiting, and the weekly drop-ins open to you.",
  "This week: your first live drop-in. Bring your biggest question!",
  "Session 2’s guided moves open the moment Session 1 is done: you choose your niche.",
];

// #19: the worries a therapist brings, answered before the price.
export const FAQS: [string, string][] = [
  ["Who is Build for?", "Independently licensed US mental health clinicians, practicing or retired, who are building a coaching program."],
  ["What if I have a busy month?", "Your sessions wait for you. Pick up where you left off, and bring anything you’re stuck on to the weekly drop-in."],
  ["Can I cancel?", "Yes, any time, online, from Manage billing on your account page. You keep access until the end of the year you’ve paid for."],
  ["What if it isn’t for me?", "Ask within 14 days of paying and get every cent back. That’s our 14-day money-back guarantee."],
  ["What happens to my contact list?", "It’s yours. Export it any time. If you cancel Build, it stays with you on Build Free. If you close your account, it’s deleted, so export it first."],
];
