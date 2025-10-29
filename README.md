# Nellie's Cleaning Co.

Marketing microsite for Nellie's Cleaning Co. built with Vite, React, TypeScript, Tailwind CSS, and Framer Motion. The page delivers smooth scroll-triggered reveals, a vibrant hero schedule board, and responsive, accessible sections ready for Vercel deployment.

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm 10+

## Getting Started

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173` with hot module replacement.

## Available Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – type-check and create a production build in `dist`
- `npm run preview` – locally preview the production build
- `npm run lint` – TypeScript type check

## Project Structure

```
.
├── public/              # static assets (favicon, social card)
├── src/
│   ├── assets/          # media placeholders
│   ├── components/      # shared UI components and providers
│   ├── sections/        # page sections
│   └── styles/          # global styles
├── tailwind.config.ts
├── vite.config.ts
└── vercel.json          # (optional) deployment config
```

## Tailwind & Fonts

Times New Roman is applied globally via Tailwind and base styles. Theme colors balance Nellie's signature greens with playful pastels for added energy:

- Primary: `#198754`
- Dark: `#0F5132`
- Light: `#D1E7DD`
- Accent background: `#F0FFF4`
- Pastel accents: `#FFB677`, `#A6F0C6`, `#FF8FA3`, `#80D8FF`, `#DCC7FF`

## Deployment (Vercel)

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. Create a new Vercel project and import the repository.
3. Set the framework preset to **Vite** or allow autodetect.
4. Use the default build command `npm run build` and output directory `dist`.
5. Deploy – Vercel will handle the rest.

For subsequent updates, push to the default branch to trigger new deployments. The included `vercel.json` exposes recommended defaults but can be removed if you prefer the dashboard configuration.

## Accessibility & SEO

- Semantic sectioning, descriptive alt text, and focus-visible styles
- Respect for `prefers-reduced-motion` to avoid unnecessary animation
- Essential meta tags, Open Graph data, favicon, and social sharing card

## Customization Tips

- Update copy in `src/sections/*` to match your service offerings and testimonials.
- Tailor colors and typography via `tailwind.config.ts` if brand guidelines change.
- Integrate a backend or form service (e.g., Vercel Functions) to process quote submissions when you are ready.

---

Crafted with care to showcase Nellie's Cleaning Co. and ready for a fast Vercel launch.
# nellieswebsite
