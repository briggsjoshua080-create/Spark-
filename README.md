# Spark ✦

**Small acts of courage, every day.** A privacy-first PWA that trains social confidence through a deck of 110 real-world micro-challenges — from holding eye contact with a stranger (Tier 1) to asking someone out (Tier 10).

## How it works

- **Swipe the deck.** Swipe right to take a challenge on, left to save it for later.
- **Five minutes.** Accepting starts a gentle 5-minute window — a nudge, not a deadline.
- **Done or skip.** Completing earns XP (tier × 10); skipping is data, not failure.
- **Climb the tiers.** XP unlocks 10 difficulty tiers, each ~5 completions apart.
- **Track your climb.** Streaks, a 4-week activity chart, and 16 badges.
- **AI Coach.** Optional 2–3 sentence reflection after each challenge, powered by the Anthropic API via a serverless function — with offline fallback encouragements.

## Privacy

No account, no login, no analytics. All progress lives in `localStorage` on the device. The only network call is the (optional) coach request, which sends just the challenge text and the user's note.

## Languages

Full UI + all challenge content in **English, German, and French**, persisted as a preference.

## Tech

- Vite + React + TypeScript
- [Motion](https://motion.dev) for swipe physics and springs
- Zustand (persisted) for state
- Custom lightweight i18n (typed dictionaries)
- WebAudio-synthesized sound cues (no audio files; iOS-safe), `canvas-confetti` ember bursts — `navigator.vibrate()` is used only as an Android bonus since iOS Safari ignores it
- `vite-plugin-pwa` — installable, offline-capable
- Fonts: Fraunces (display) + Outfit (UI), self-hosted

## Develop

```bash
npm install
npm run dev
```

## Deploy (Vercel)

1. Import the repo into Vercel — zero config needed (`vercel.json` handles SPA rewrites).
2. Set `ANTHROPIC_API_KEY` in the project's environment variables (server-side only).
3. Optionally set `COACH_MODEL` (defaults to `claude-opus-4-8`).

The coach endpoint lives at `api/coach.ts` and never exposes the key to the client.

## Structure

```
api/coach.ts          Serverless AI coach (Anthropic API, server-side)
src/data/challenges/  110 challenges × EN/DE/FR, 10 tiers
src/data/tiers.ts     XP curve + tier definitions
src/data/badges.ts    16 badge definitions
src/i18n/             Typed dictionaries + provider hooks
src/store/            Zustand persisted stores (progress, settings)
src/lib/              XP/streak/badge logic, deck builder, sound, celebrate
src/components/       deck / coach / progress / onboarding / ui
src/screens/          Deck · Progress · You
```

A Pro tier can be added later without a rewrite: gate deck content in `src/lib/deck.ts` and add an entitlement flag to the settings store.
