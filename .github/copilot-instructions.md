# AI Agent Working Instructions for `game-mvp-web`

Concise project-specific guidance so an AI agent can contribute immediately.

## 1. Purpose & Scope
This repo is a minimal SaaS marketing landing page (no backend) for the "Game MVP Platform". Goal: communicate value + collect waitlist emails. Everything builds into a static bundle (Vite + React + Tailwind). No routing, state management libs, or server code yet.

## 2. Tech Stack & Build
- Vite (ESM, React 18, TypeScript strict, JSX runtime automatic)
- Tailwind CSS with custom brand palette; dark mode via `class`.
- Entry: `index.html` -> `src/main.tsx` -> `LandingPage`.
- Build: `npm run build` outputs to `dist/`.
- Preview prod build: `npm run preview` (after build).
- Dev: `npm run dev` (HMR).

## 3. Key Files & Structure
- `index.html`: SEO meta, root mount, includes Tailwind via build, sets base light classes and relies on `dark` class on `<html>`.
- `src/main.tsx`: Renders `<LandingPage />` only.
- `src/sections/LandingPage.tsx`: Top-level composition, header nav, theme toggle, pricing teaser, orchestrates section components.
- `src/ui/*.tsx`: Pure presentational components (Hero, ValueProps, FeaturePanels, SocialProof, FAQ, FooterCTA, SiteFooter, Logo).
- `tailwind.config.cjs`: `darkMode: 'class'`, brand color scale.
- `src/styles.css`: Tailwind directives + basic custom utilities + global transitions + gradient text helper.
- `.mcp.json`: MCP config for git tasks; not used at runtime.

## 4. Theming Pattern
- Dark mode toggled by adding/removing `dark` class on `document.documentElement` inside `LandingPage`.
- Persisted in `localStorage` (`theme` key) with system `prefers-color-scheme` fallback.
- Component styles use paired utilities: e.g. `text-slate-600 dark:text-slate-300`, `border-slate-200 dark:border-slate-800`.
- When adding new UI: always define light first, then `dark:` override.

## 5. Styling Conventions
- Prefer Tailwind utility classes; avoid adding new custom CSS unless repeated pattern emerges.
- Use semantic HTML where feasible (`section`, `header`, `footer`).
- Use consistent spacing scale (multiples of 2 / 4 via Tailwind).
- Gradients: apply `.gradient-text` span if emphasizing key terms.

## 6. Content & Copy
- All copy is inline in components (no i18n layer). Any large copy change: update directly. If copy reuse grows, extract small `const` arrays (pattern used in ValueProps, FeaturePanels, FAQS arrays).

## 7. Forms & Future Integration
- Waitlist form currently simulated (`setTimeout` + local state). To implement real submission: create minimal fetch POST to serverless endpoint; gracefully handle loading & error states with lightweight inline UI (avoid adding global store prematurely).

## 8. Adding New Sections
Checklist:
1. Create under `src/ui/` (pure component) or `src/sections/` if orchestration-level.
2. Export and insert in `LandingPage` sequence.
3. Maintain visual rhythm: top/bottom padding ~`py-24` / `py-28`.
4. Include light/dark variants for text, bg, borders.

## 9. Performance / Bundle Discipline
- Keep dependencies minimal (currently only React + Tailwind ecosystem). Avoid adding large libs (charts, markdown) unless necessary; prefer progressive enhancement.
- Any asset (screenshots) should be optimized and lazy if large (replace placeholder blocks).

## 10. Accessibility Notes
- Ensure interactive elements have `aria-label` if icon-only (theme toggle already does).
- Use heading hierarchy: `h1` only in Hero; `h2` in subsequent sections.
- Maintain sufficient contrast in light mode (verify new color combos against brand scale).

## 11. Git / Workflow
- Main branch only right now; initial commit done.
- For new features: create branch (`feature/*` suggested), implement, open PR.
- Build before large visual refactors to ensure Tailwind purges correctly.

## 12. Typical Small Tasks Examples
Add a new value prop:
```tsx
// In ValueProps.tsx ITEMS array
{ title: 'Live telemetry overlays', desc: 'See retention-critical events in real time.' }
```
Add a new section:
```tsx
// src/ui/NewSection.tsx
export const NewSection = () => (
  <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/40">...</section>
);
// Insert into LandingPage main sequence.
```
Implement waitlist submission:
```tsx
await fetch('/api/lead', { method: 'POST', body: JSON.stringify({ email }), headers: { 'Content-Type': 'application/json' } });
```

## 13. What NOT to Do (Project Guardrails)
- Don’t introduce global state libs (Redux, Zustand) yet.
- Don’t add routing frameworks; single-page static for now.
- Don’t inline large base64 images; keep assets in `public/`.
- Don’t mutate existing color palette without updating both light & dark.

## 14. Future Expansion Hooks
- Potential `/api/lead` function (serverless) for form.
- Analytics snippet insertion point: bottom of `index.html` body.
- Changelog page could be static markdown-driven (Astro/Next migration if needed later).

Use this doc as the definitive context for agent decisions. Keep additions minimal, consistent, and theme-aware.
