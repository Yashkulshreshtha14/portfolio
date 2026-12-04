# YASH — THE SERIES

A cinematic, streaming-inspired portfolio for Yash Kulshreshtha, a BCA Data Science student and aspiring IT professional. Each section is an episode, and each selected project is an Original.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/`. Pushes to `main` build and deploy it to https://yashkulshreshtha14.github.io/portfolio/ with GitHub Actions. In the repository's **Settings → Pages**, set the build source to **GitHub Actions**. The production build uses `/portfolio/` as its base path; local development stays at `/`.

## Update portfolio content

Portfolio copy lives in `src/data/portfolio.ts`. Update `profile`, `education`, `projects`, `skillCategories`, `seasons`, `achievements`, and `topPicks` as Yash's work and experience grow.

Replace `public/assets/Yash_Kulshreshtha_Premium_IT_Resume.pdf` to update the downloadable resume. Replace `pic1.jpeg` with the high-resolution photo and `pic.png` with its transparent cutout at the same framing, then run `npm run images` to regenerate responsive portraits and the social share image.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, and Lenis.

The site respects reduced-motion settings, supports touch interactions, closes overlays with Escape, and uses responsive WebP portraits.
