# web

The landing page for the recurring-payments contract. Next.js (App Router),
React, TypeScript and Tailwind CSS v4.

Every figure shown inside the phone and app-window mock-ups is example data.
The contract is not deployed and the page does not talk to a network.

## Run it

Needs Node 22 or newer (see `.nvmrc`).

```bash
cd web
npm install
npm run dev        # http://127.0.0.1:3001
```

| Command | What it does |
|---|---|
| `npm run dev` | development server with hot reload |
| `npm run build` | production build |
| `npm run start` | serve the production build |
| `npm run typecheck` | TypeScript check, no output files |

## Layout

```
web/
├── public/                  static files served as-is
├── src/
│   ├── app/                 routes: layout, home page, 404, globals.css
│   ├── components/
│   │   ├── layout/          announcement bar, header, footer, toast
│   │   ├── sections/        one file per section of the home page
│   │   ├── mocks/           phone and app-window mock-ups
│   │   ├── ui/              buttons, icons, accordion, carousel, typography
│   │   ├── motion/          reveal, parallax, tilt, count-up, marquee
│   │   └── canvas/          animated line field and dust ring
│   ├── content/site.ts      all text and links on the page
│   └── lib/                 small helpers
├── next.config.ts
├── postcss.config.mjs       loads Tailwind
└── tsconfig.json            `@/` points at `src/`
```

## Where to change things

| To change | Edit |
|---|---|
| Any wording or link | `src/content/site.ts` |
| Order of sections on the page | `src/app/page.tsx` |
| One section's look | its file in `src/components/sections/` |
| Colours, fonts, breakpoints, animations | the `@theme` block in `src/app/globals.css` |
| Page title and description | `src/app/layout.tsx` |

## Styling

Styles are Tailwind classes written in the components. There is no separate
styles folder. `src/app/globals.css` holds only what utilities cannot express:
the theme tokens, keyframes, and a few effect classes that rely on
pseudo-elements or CSS variables set from JavaScript (`reveal`, `px`, `tilt`,
`tone-*`, `token`, `stars`, `tl`).

Two custom breakpoints are used as `max-tab:` (below 820px) and `max-nav:`
(below 1080px).

Animations stop when the visitor has "reduce motion" switched on.
