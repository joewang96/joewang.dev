# joewang.dev

My design portfolio, built with [Vite](https://vite.dev), React, [styled-components](https://styled-components.com) and [Phosphor icons](https://phosphoricons.com).

## Commands

Requires Node 22.12 or newer.

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm install`     | Install dependencies                             |
| `npm run dev`     | Start the dev server at http://localhost:3000    |
| `npm run build`   | Build the site to `dist/`                        |
| `npm run preview` | Serve the built site locally (run `build` first) |
| `npm run format`  | Format the code with Prettier                    |

## How it works

- `src/pages` has one component per page, and `src/routes.js` maps each URL to its page.
- `npm run build` runs the Vite build, then `scripts/prerender.js` renders each page to its own HTML file, so content and meta tags are there before any JavaScript runs.
- `src/components/Seo.jsx` sets each page's title and meta tags. Fonts and the favicon are in `index.html`.
- Links between pages use `src/components/Link.jsx`, which swaps the page without a full reload (see `src/navigation.js`). Use a plain `<a>` for external links.
- Netlify build settings are in `netlify.toml`.

## Adding a page

1. Create the component in `src/pages`, including `<SEO title="..." />`.
2. Add its path to `PATHS` in `src/tokens.js`.
3. Add it to `ROUTES` in `src/routes.js`.

For a case study, wrap the content in `CaseStudyBody` and give each `CaseStudySection` a `title`. The title is both the heading and its entry in the table of contents. Also add the case study to `src/projects.js`, which the homepage and "Next case study" cards use.
