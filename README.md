# Patreon public frontend demo

This React, TypeScript, and Vite project recreates the audited public marketing and creator journeys. The Patreon name and marks are used with the permission reported by the requester. Creator profiles, posts, dashboard figures, prices and account sessions are illustrative.

## Run the site

Use Node.js 22.12 or newer. From the extracted project directory, run:

```sh
npm ci
npm run dev
```

Open the local address Vite prints. `npm run build` runs TypeScript checks and builds `dist`. `npm run preview` serves that production build. The release ZIP also contains a prebuilt `dist` directory. Static hosting should serve `index.html` for frontend routes such as `/creators/music`.

## GitHub Pages

GitHub Pages serves the repository root on the main branch at `/temp/`. Run `npm run build:pages` after changing the frontend and commit the regenerated root `index.html`, `404.html`, and `assets/` bundle alongside the source. The Vite development entry lives in `src/index.html`. Pages uses `public/` for the site media and fonts. The fallback starts the client router when a visitor opens a saved nested URL directly. The ordinary `npm run build` still produces a standalone root-hosted `dist/` directory.

## Public journeys

| Entry | Interaction |
| --- | --- |
| `/` | Six campaign slides, portrait stories, edge-following arrows, pause and swipe, scroll-down control, creator collage, editorial sections, and closing account links. |
| Marketing header | Four desktop hover menus, keyboard navigation, rolling labels, expanding search, and mobile navigation. |
| `/creators/:slug` | Five disciplines with a campaign hero, linked benefit sections and a creator carousel. |
| `/product/:slug`, `/pricing` | Seven product guides and the illustrative fee plan with a five-choice feature explorer. |
| `/explore`, `/explore/search` | Discovery, creator suggestions, full search, post search and access filtering. |
| `/studio/:id`, `/cw/:id` | Creator profile, bio and member options, post previews, collections, chats and local membership choices. |
| `/create`, `/login` | Sample provider or email entry, local draft, visitor session and account preview carousel. |
| `/help`, `/journal`, `/collection/:id` | Searchable help topics, studio stories and resource collections. |
| Footer | Locale dialogs, currency display, privacy choices, policy pages, official social and app-store links. |

The earlier Studioleaf demo routes remain available, including `/discover`, `/categories/:slug`, `/features/:slug`, and `/start`. The development package name and local-storage namespace are retained for compatibility. News, official support articles, stores and several company/legal links open their published destinations.

## Editing and media

- `src/data.ts` contains the fictional creators, posts, membership tiers and editable copy.
- `src/catalog.ts` contains marketing navigation and anchor destinations.
- `src/Chrome.tsx`, `StudioReel.tsx`, `Marketing.tsx`, `Experience.tsx` and `pages.tsx` implement the public interface.
- `public/media/` contains original generated stills and four silent, watermark-free stock clips. See [media credits](MEDIA.md) and [brand and font sources](public/brand/SOURCES.md).
- `review/editorial-release/` contains the current screenshots, hover recording, test results and comparison notes. Older review directories refer to earlier versions.

Local storage retains demo choices on the current device. Credential verification, live OAuth, payments, gifts, notifications, reports, publication, and creator dashboards require services outside this frontend.
