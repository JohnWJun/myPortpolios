# Repository Guidelines

## Project Structure & Module Organization
This repository is a Next.js 15 portfolio site using the App Router and TypeScript. Route files live in `app/`, shared UI is split between `components/layout`, `components/sections`, `components/ui`, and `components/mdx`, and reusable logic lives in `lib/`. Localized project content is stored as MDX in `content/projects/*.mdx` and `content/projects/ko/*.mdx`. Static assets belong in `public/`; keep large documents and images there rather than importing them into app code.

## Build, Test, and Development Commands
Use `npm install` to sync dependencies from `package-lock.json`. Use `npm run dev` for local development, `npm run build` to validate the production bundle, `npm run start` to serve the built app, and `npm run lint` to run the Next.js ESLint checks. Example: `npm run build && npm run start` is the quickest pre-release sanity check.

## Coding Style & Naming Conventions
Follow the existing TypeScript style: strict typing, ES module imports, and 2-space indentation. Components and context providers use PascalCase file names such as `HeroSection.tsx` and `LanguageContext.tsx`; utility modules use short lowercase names like `mdx.ts` or `utils.ts`. Keep route folders aligned with URL structure, and use kebab-case slugs for MDX content such as `saas-billing-infrastructure.mdx`. Use the `@/*` import alias instead of deep relative paths when importing across folders.

## Testing Guidelines
There is currently no committed test runner or `npm test` script. For now, treat `npm run lint` and `npm run build` as required checks for every change. When adding tests, place them near the feature or in a dedicated `tests/` folder, use `*.test.ts` or `*.test.tsx`, and document the new command in `package.json`.

## Commit & Pull Request Guidelines
Recent history is minimal and mostly uses `first commit`, so there is no strong convention to preserve. Use short, imperative commit messages that describe the shipped change, for example `feat: add Korean project translation` or `fix: guard missing MDX slug`. Pull requests should include a brief summary, any relevant issue link, and screenshots for UI changes. Mention content updates explicitly when you add or rename files under `content/projects/`.

## Security & Configuration Tips
Start from `.env.example` for local configuration and never commit secrets. Review `public/` carefully before adding files because everything there is directly exposed by the app.
