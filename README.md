# 1000X — Company Profile

[![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-000?logo=vercel)](https://1000xdev-portfolio.vercel.app/)
![Static](https://img.shields.io/badge/build-static-b8f33e)
![License](https://img.shields.io/badge/license-MIT-blue)

**Live:** https://1000xdev-portfolio.vercel.app/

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

## Credits

Designed & built by **1000X (ThousandX Ventures LLP)**.
Reach us at [hello@1000xdev.com](mailto:hello@1000xdev.com) · [www.1000xdev.com](https://www.1000xdev.com)
