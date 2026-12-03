# Studioleaf

Studioleaf is a locally runnable creator-membership frontend built with React, TypeScript, React Router, and Vite. The five creators, studio photography, posts, prices, and benefits are original demo fixtures.

## Run locally

From this directory, using Node.js 22.12 or newer and npm:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To serve the production build:

```sh
npm run build
npm run preview
```

The package manifest selects Rollup's official WebAssembly distribution for compatibility with Windows Application Control. The build creates the production output in `dist/`. A static host serving that directory must rewrite frontend routes to `index.html`. Vite's local servers handle this automatically.

## Public routes

| Route | What you can do |
| --- | --- |
| `/` | Browse the studio spotlight, filter directory picks, read a journal feature, visit creator tools, or open a studio. |
| `/discover` | Search by name, discipline, or material. Category and query filters are shareable URL parameters. |
| `/categories/:slug` | Explore art, sound, music, film, or games studios. |
| `/studio/:id` | Meet the creator and read recent post previews. |
| `/studio/:id/posts` and `/studio/:id/posts/:postId` | Read public notes or preview a member post. |
| `/studio/:id/collections` and `/studio/:id/chats` | Expand a notebook collection or view a preview of a studio discussion. |
| `/studio/:id/membership` | Compare benefits, activate a local demo tier, or leave it. |
| `/features/:slug` | Read guides to publishing, community, memberships, collections, discovery (`growth`), or studio letters. |
| `/pricing`, `/help`, `/journal` | Compare illustrative prices, search help by topic, and browse public studio notes. |
| `/login`, `/start` | Enter a local visitor session or save and edit a local studio draft. |

## Source and assets

- `src/data.ts` contains the creator records, categories, posts, benefits, prices, feature copy, and help topics.
- `src/shared.tsx` contains the masthead, mobile drill-down, search dialog, footer, and shared UI.
- `src/pages.tsx` contains the public pages and local demo flows.
- `src/style.css` contains responsive layout, keyboard focus and reduced-motion rules.
- `public/media/` contains six original AI-generated photographs and three silent eight-second MP4 reels made with animated camera moves across those photographs. The leaf mark and icons are original vector artwork.
- `src/StudioReel.tsx` manages spotlight playback, manual controls, off-screen pausing, and reduced-motion preferences.
- `src/reel.css` and `src/interactions.css` style the dark hero, shine effects, hover transitions, and keyboard focus states.
- `review/dark-release/` contains the current desktop and mobile screenshots and a browser walkthrough of the directory-to-membership journey.

Demo state uses this browser's local storage. The project has no backend or external asset dependency. Sign-in, studio drafting, and tier activation collect no real credentials or payment details. Conversation pages preview a thread. Local member access is intended for demonstration and provides no server-side authorization.

