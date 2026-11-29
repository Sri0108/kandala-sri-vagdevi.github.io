# Kandala Sri Vagdevi — Portfolio

A responsive personal portfolio for a Cloud, DevOps, and Platform Engineering professional.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## GitHub Pages deployment

This repository is configured as a GitHub user site. Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the Vite app and deploys `dist/` to GitHub Pages.

In the GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.