# jaybolinger.dev

Jay Bolinger's personal site. Built with Astro 7 into static HTML and CSS, so no JavaScript runs in the browser. Colors, type and components come from the Jay Bolinger design kit.

## Requirements

Node.js 26 LTS, the version in `.nvmrc`. Astro 7.4 needs 22.23.4 or newer.

## Commands

Run these from the project folder.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the exact versions in `package-lock.json`. Install scripts are off (see `.npmrc`). |
| `npm run dev` | Local server at http://localhost:4321 that reloads as you edit. |
| `npm run build` | Builds the site into `dist/`. |
| `npm run preview` | Serves `dist/` locally so you can check the build. |
| `npm audit` | Checks dependencies for known vulnerabilities. Run it before every release. |

## Where things live

| Path | What |
| --- | --- |
| `src/pages/` | One file per page. Case studies are in `src/pages/projects/`. |
| `src/data/site.mjs` | Name, email and links used across the site. |
| `src/data/projects.mjs` | The project cards on the home and projects pages. |
| `src/styles/tokens.css` | Design kit tokens: colors for both themes, spacing, radii, fonts. |
| `src/styles/global.css` | Layout and component styles. |
| `src/components/` | ProjectCard, LaneRope (section divider) and LaneArt (the home page picture). |
| `src/pages/.well-known/security.txt.js` | Writes `security.txt` with a fresh expiry date on every build. |
| `public/` | Fonts with their OFL licenses, favicon, `resume.pdf`, `robots.txt`, and `_headers` (security headers that Cloudflare applies to every response). |

## Deploy on Cloudflare Workers

The site deploys as a Cloudflare Worker with static assets, built from GitHub by Workers Builds. `wrangler.jsonc` holds the settings.

- Worker name: `jaybolinger-dev` (must match `name` in `wrangler.jsonc`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (uses the Wrangler version pinned in `package.json`)
- Node version: read from `.nvmrc`

The custom domain is attached in the Cloudflare dashboard (Worker > Domains), not in `wrangler.jsonc`. `workers_dev` and `preview_urls` are off, so the site answers only at its own domain. Keep `routes` out of `wrangler.jsonc` unless the domain moves into it, or Wrangler will replace the dashboard setting on the next deploy.

## Before each release

1. Run `npm audit` and fix anything it reports.
2. Run `npm run build`.
3. When the resume changes, export it from the resume doc as a PDF and replace `public/resume.pdf`.

## File-based preview build

Setting the environment variable `ARTIFACT=1` before `npm run build` makes a copy with plain `.html` files and relative links, for previews that serve files without a web server's clean URLs. The normal build ignores it.

## Dependency note

`package.json` forces `css-what` to 8.1.0 under `overrides`. Older versions have moderate advisories (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff) and reach Astro through its SVG optimizer, which this site does not use. Remove the override once `npm ls css-what` shows Astro pulling 8.1.0 or newer on its own, and confirm with `npm audit`.
