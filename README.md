# Chaitanya portfolio

Node.js 20+ recommended. Run `npm install`, `npm run dev` or `npm run build`. Deploy the generated `out/` directory to any static host. Run `npm run typecheck` after installing dependencies.

Before publishing, place your actual resume at `public/Chaitanya_Resume.pdf` and replace `your.email@example.com` in `app/page.tsx` and `components/HeaderActions.tsx`. LinkedIn uses the URL supplied in the brief.

The page and layout are Server Components. The portfolio uses a fixed dark theme. CSS handles the graph-paper background, hero, controls, and native dialog. The `Reveal` wrappers use Motion for one-time entrances below the fold. Reduced-motion preferences disable these effects and defer loading the animation features. The mobile breakpoint is 600px.
