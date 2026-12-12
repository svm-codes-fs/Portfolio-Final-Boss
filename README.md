# Shivam Raj: Portfolio

My portfolio site. I'm a Computer Engineering student at Thapar Institute (graduating 2028), and most of my projects are backend work.

Live: https://portfolio-final-boss.vercel.app

## What's on it

- Five projects with an architecture and details view for each: PlaceIQ, Alerta, KYC Portal, LoanLens and PresentPlus
- Internship, achievements, education and skills
- A resume popup with a PDF on Google Drive
- A contact form that sends through Web3Forms, with Gmail as a fallback

## Stack

React 19 and TypeScript, built with Vite 6 and styled with Tailwind CSS 4. Scrolling uses Lenis, animations use GSAP ScrollTrigger, and the hero shape is Three.js. Animations are switched off for visitors who prefer reduced motion.

## Running it locally

Needs Node.js 18 or newer.

```bash
npm install
```

```bash
npm run dev
```

The site runs at http://localhost:3000. `npm run build` writes the production site to `dist/`, and `npm run lint` type-checks the project.

## Where things are

- `src/data/portfolioData.ts`: projects, experience, achievements, education and skills
- `src/components/`: one component per section; section headings and the about text live here
- `vercel.json`: the `/placeiq` redirect to the PlaceIQ demo

The contact form reads `VITE_WEB3FORMS_ACCESS_KEY` (see `.env.example`).
