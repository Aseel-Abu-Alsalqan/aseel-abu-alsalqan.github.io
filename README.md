# Aseel Ibrahim · Interactive QA Portfolio

A one-page personal portfolio for **Aseel Ibrahim, Senior QA Engineer / QA Automation Engineer**, built with
React, TypeScript, Tailwind CSS and Framer Motion. Every fact on the site comes from Aseel's CV.

The look is a clean white page with black and pink type; anything you press or select flashes lemon yellow,
and "passed" checks and highlights use the same lemon (see `src/styles/tokens.css`).

The hero features Aseel's animated 3D-style character at her desk. The frames come from a motion video
(background removed, one shared crop) in `public/character/fNNN.webp` and are drawn on a canvas, so that:

- the intro plays once with the headphones on (she looks right, left and to the front), then she keeps them on
  and her head follows the mouse;
- she takes the headphones off once and waves hi when the visitor hovers a button, clicks her, or after about
  5 seconds (a glitch in the source video is cut), then follows the mouse without them;
- her head and eyes turn toward the cursor (or touch): the pointer position picks, and blends, the two nearest
  head-turn frames, smoothed by critically damped springs so there is no jitter;
- she waves when you hover "Explore my work" / "Contact me" (and keeps waving while you stay), or when you click her;
- she glances around on her own when the pointer is still. The headphones come off only once.

Frame lists (intro, wave, head-turn order) live in `src/models/character.ts`.

Motion respects `prefers-reduced-motion`.

## Run locally

Requirements: Node.js 20+ (tested on Node 22) and npm.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run typecheck  # strict TypeScript check
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

`dist/` is fully static (relative asset paths), so it can be deployed to Netlify, Vercel, GitHub Pages
or any static host. Visitors can review the CV in an in-page viewer and download the PDF from `public/`.
Set `VITE_HIDE_CV=1` at build time to hide the download buttons (the viewer still works).
Set `VITE_CV_OPEN_IN_TAB=1` for sandboxed previews where `download` links are blocked: the CV buttons then open
the PDF in a new tab, from which it can be saved.

## Folder structure

```
src/
├── main.tsx                     entry point: mounts <App/> and global styles
├── App.tsx                      app shell: providers (motion, mood) + layout + page
├── models/                      MODEL: data shapes and content
│   ├── types.ts                 TypeScript interfaces (Profile, Job, Project, Mood…)
│   ├── cvData.ts                all CV content, typed (single source of truth)
│   ├── character.ts             character frames: size, face centre, intro / wave / head-turn frame lists
│   └── siteConfig.ts            navigation sections, CV file path
├── services/                    business logic, data access, integrations
│   ├── portfolioService.ts      gateway to CV data, derived fields (durations, About facts)
│   ├── contactService.ts        contact channels + clipboard integration
│   └── navigationService.ts     smooth scrolling, URL hash, focus management
├── hooks/                       CONTROLLER: reusable React hooks that connect services to views
│   ├── useMood.tsx              character mood state and intro timeline (context provider)
│   ├── useCharacterTracking.ts  pointer → gaze, magnifier angle, curious/sleepy behaviour
│   ├── useActiveSection.ts      highlights the nav item for the section on screen
│   ├── useHoverReveal.ts, useModal.ts, useTilt.ts, useSpotlight.ts, useScrolled.ts, useToggleSet.ts, useCopyToClipboard.ts
├── components/                  VIEW: reusable, presentation-only UI
│   ├── hero/                    CharacterVideo (canvas frame player: intro, wave, pointer-following head turns), InteractiveStage
│   ├── cards/                   FactTile, JobCard, ProjectCard, StrengthCard, ContactCard, CvCard
│   ├── cv/                      CvViewer (full CV as a readable dialog + PDF download)
│   ├── layout/                  Navbar, Footer, SkipLink
│   └── ui/                      Icon, Chip, CheckBadge, Reveal, SectionHeading
├── pages/                       VIEW: page composition
│   └── home/
│       ├── HomePage.tsx         section order
│       └── sections/            Hero, About, Skills, Experience, Projects, Strengths, Contact
├── utils/                       framework-free helpers
│   ├── date.ts                  month parsing, "3 yrs 2 mos" durations
│   ├── geometry.ts              gaze vector, angles, SVG→screen mapping
│   └── math.ts                  clamp, random
├── assets/
│   ├── images/                  (empty; character frames are in public/character/)
│   └── icons/iconPaths.ts       hand-drawn stroke icon set
└── styles/
    ├── tokens.css               design tokens (colours, fonts) exposed to Tailwind
    └── globals.css              base styles, utilities (card, chip, btn…), effects
public/
└── Aseel_Ibrahim_CV.pdf         served as-is for the "View CV" button
```

### Responsibilities (MVC-inspired)

| Layer | Folder | Rule |
| --- | --- | --- |
| Model | `models/` | Types and content only. No React, no logic. Edit `cvData.ts` to update the site. |
| Services | `services/` | Plain TypeScript. Business rules, derived data, browser integrations. No JSX. Easy to unit test. |
| Controller | `hooks/` | Glue between services and React: state, effects, event handling. No markup. |
| View | `components/`, `pages/` | Rendering only. Get data from services/hooks via props or calls; never hard-code CV content. |
| Utils | `utils/` | Small pure functions with no app knowledge. |
| Styles / assets | `styles/`, `assets/` | Design tokens, global CSS, icons. |

Data flows one way: `models → services → hooks → pages → components`.

### Extending

- **Update content:** edit `src/models/cvData.ts` (types in `models/types.ts` keep it honest).
- **Add a section:** create `pages/home/sections/NewSection.tsx`, add it to `HomePage.tsx`, and add its id to `models/siteConfig.ts` for the nav.
- **Load content from a CMS/API:** change `portfolioService` only; views stay untouched.
- **Change colours/fonts:** edit `styles/tokens.css`.

## What was tested

Automated in a headless Chrome (Playwright) against the production build:

- Intro plays once with headphones on; she follows the pointer with them on, takes them off once (on interaction or after ~5s), waves, then follows; head and eyes follow the pointer left and right; she waves on CTA hover and click; no speech bubble.
- Every nav link, "Explore my work", "Contact me", and the mobile menu scroll to the right section; active nav item follows scroll.
- Experience cards expand, skills tabs switch, About tiles reveal companies / university / certification on hover.
- The CV card opens the CV viewer, Escape closes it, and the PDF download link is present.
- Every in-page anchor has a target; email, phone, LinkedIn and CV links are present; the CV PDF is served.
- No horizontal overflow and no console errors at 1440px, 820px and 390px widths.
