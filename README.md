# 1000X — Company Profile

The official company profile / landing site for **1000X (ThousandX Ventures LLP)** —
an AI-native product studio. Single-page, fully static, zero build step.

> Your Vision. Our Code. Built to Scale.

## Features

- ⚡ 100% static — plain HTML/CSS/JS, no framework, no build
- 🎞️ Interactive animated background mesh (pointer + drag ripples)
- ✍️ Self-writing hero headline animation
- 📱 Fully responsive (mobile → ultrawide)
- ♿ Respects `prefers-reduced-motion`
- 🔍 SEO + Open Graph + structured data ready

## Project structure

```
.
├── index.html      # markup / page structure
├── styles.css      # all styling
├── script.js       # all interactions
└── assets/         # logo, icons, founder photos, partner logos
```

## Run locally

No dependencies. Just open `index.html`, or serve it:

```bash
# python
python3 -m http.server 3000

# or node
npx serve .
```

Then visit http://localhost:3000

## Deployment

Deployed on **Vercel** as a static site. Any push to `main` triggers a
production deploy automatically once the repo is linked.

```bash
vercel --prod
```
