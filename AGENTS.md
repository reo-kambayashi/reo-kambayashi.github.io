# Repository Guidelines

## Project Structure & Module Organization
- This Next.js (App Router, static export) site renders the profile pages from `src/app/(ja)/page.tsx` (ja) and `src/app/(en)/en/page.tsx` (en); both compose `src/components/ProfilePage.tsx`.
- Content lives in `src/data/profile.ts`; update profile text, publications, education history, and contact links there before changing component markup.
- Section components live in `src/components/sections/` as `<Name>.tsx` + `<Name>.css` pairs:
  `HeroSection`, `AboutSection`, `PublicationsSection`, `AwardsSection`, `AchievementsSection`, `EducationSection`, and `ContactSection`.
- Global layout, navigation, and shared visual tokens live in `src/components/SiteChrome.tsx` and `src/styles/global.css`; the route-group root layouts are `src/app/(ja)/layout.tsx` and `src/app/(en)/layout.tsx`. Client-side behavior (scroll fade, section nav highlighting) lives in `src/components/ScrollFadeEffect.tsx` and `src/components/SectionNavEffect.tsx`.
- Place images and SVGs in `src/assets/` (imported statically, rendered as `<img src={asset.src}>`). Do not edit generated files in `out/`.

## Build, Test, and Development Commands
- `npm run dev`: start the Next.js dev server at `http://localhost:3000`.
- `npm run build`: build the static site into `out/`.
- `npx serve out`: serve the built site locally for final review.

## Coding Style & Naming Conventions
- Use two-space indentation in TSX, HTML, CSS, and TypeScript.
- Component styles live in the co-located `<Name>.css` file (imported at the top of `<Name>.tsx`); class names are component-prefixed (`hero-*`, `pub-*`, …). Intentionally global rules live in `src/styles/global.css`.
- Prefer kebab-case for CSS classes and IDs.
- Keep page structure simple and content-first; avoid adding decorative wrappers unless they improve readability.
- Follow the current visual direction: white and blue base, minimal ornament, no gradients, no shadows, and restrained motion.

## Content & Design Notes
- The site is Japanese-first. Keep labels and UI copy in Japanese unless external proper nouns require English.
- The current section order is `プロフィール / 研究・業績 / 経歴 / 連絡先`; preserve this unless the user asks to change it.
- `EducationSection` uses a vertical timeline. When editing it, keep the marker and center line visually aligned.
- Contact rows should read cleanly as information rows; avoid underlines, separators, or card effects that make them look noisy.

## Testing Guidelines
- No automated tests exist yet.
- After any code or content change, run `npm run build` and `npx tsc --noEmit`.
- For UI changes, also manually check the page in desktop and mobile widths via `npm run dev`.

## Commit & Pull Request Guidelines
- Write commit subjects in short imperative English, e.g. `refine education timeline`.
- Pull requests should summarize the visible changes and include screenshots when layout or styling changes.
- Mention any data-shape or content-structure changes so reviewers know whether `src/data/profile.ts` needs follow-up edits.

## Security & Configuration Tips
- No secrets are required.
- If environment variables are introduced later, add an `env.example`, ignore `.env`, and document every variable.
