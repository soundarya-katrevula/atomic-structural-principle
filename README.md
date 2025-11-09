# Next.js Sales Dashboard

This project is a minimal Sales Dashboard built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Recharts. It shows mocked sales data for 2024, 2023, and 2022.

## Features
- Atomic structure: atoms / molecules / organisms
- Recharts line/bar/pie charts
- Threshold filter and year selection
- Client-side only chart rendering (dynamic import)

## Setup
1. Clone repo
2. `npm install` or `pnpm install`
3. `npm run dev` to start dev server

## Enhancements
- Custom filter input (implemented)
- API integration (replace `lib/mockData.ts` with fetch)
- Multiple chart types with switch buttons (implemented)

## Git
Create a GitHub repo, then push:

```bash
git init
git add .
git commit -m "Initial commit: Next.js Sales Dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/nextjs-sales-dashboard.git
git push -u origin main

---


## Notes & Next steps
- Replace `lib/mockData.ts` with real API fetch.
- Add unit tests and Storybook for components.
- Add CI/CD (Vercel) deployment steps.


---


*End of scaffold. Copy files into your project folder and run `npm install` then `npm run dev`.*
