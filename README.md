# VeleaTeam — Chalcogenide & 2D Materials Research Group

Official research portfolio of **VeleaTeam** (led by Dr. Alin Velea) within the *Laboratory of Optical Processes in Nanostructured Materials (Lab 60)* at the **National Institute of Materials Physics (NIMP / INCDFM)**, Bucharest-Măgurele, Romania.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Adding a New Paper

1. Add a figure image (`.webp` or `.png`) to `public/figures/`.
2. Append a new paper entry to `src/data/papers_part1.ts` (2D Materials / Phase-Change & Selectors) or `src/data/papers_part2.ts` (Photovoltaics / Photonics & IR / Computational & ML / Sensors & Heritage).
3. Commit and push to `main` — the GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically builds and deploys the updated site to GitHub Pages.
