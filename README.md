# Game MVP Platform Landing Page

Minimal SaaS marketing MVP for a platform helping studios validate core gameplay loops faster.

## Stack
- Vite + React + TypeScript
- Tailwind CSS

## Local development
Install dependencies then start dev server:

```sh
npm install
npm run dev
```

## Content structure
Single-page landing (`LandingPage`) with sections: Hero, Value Props, Feature Panels, Social Proof, Pricing teaser, FAQ, CTA band, Footer.

## Deploy
Any static host (Vercel, Netlify, Cloudflare Pages). Build output:
```sh
npm run build
```

## Next steps
- Hook waitlist form to serverless endpoint (e.g. /api/lead -> store in spreadsheet or DB)
- Add analytics (Plausible script in `index.html`)
- Replace mock screenshots
- Add changelog + simple Markdown pipeline
