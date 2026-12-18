# Omar Mostafa Zaki — Interactive Portfolio

A multi-world portfolio built from scratch: six sections, each with its own visual identity,
connected by choreographed transitions, with a hand-drawn SVG mascot that follows you around
the page and speaks Egyptian Arabic.

English is the primary language. A toggle in the header switches the entire interface to
Egyptian Arabic with full RTL layout. The mascot always speaks Egyptian Arabic in both modes.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # development server, usually http://localhost:5173
```

Build the production version:

```bash
npm run build    # type-checks and outputs to dist/
npm run preview  # serves dist/ at http://localhost:4173
```

The build is a static site. You can host `dist/` on any static host (Netlify, Vercel, GitHub
Pages, a plain nginx folder). All fonts are bundled locally, so it works offline and makes no
third-party requests.

## Where things live

```
src/
  data/
    profile.ts        contact details (name, phone, email) — edit these first
    projects.ts       project structure: ids, status, stack, diagram layers, evidence kinds
    dialogue.ts       every line the mascot can say (Egyptian Arabic)
    worlds.ts         the six world palettes
  content/
    types.ts          the shape of the content model (TypeScript enforces both languages)
    en.ts             all English copy
    ar.ts             all Egyptian Arabic copy
  components/
    mascot/           MascotSVG.tsx (the rig and its poses) and MascotLayer.tsx (behaviour)
    WorldNav.tsx      header navigation and the language toggle
    WorldTransition.tsx  the five match-cut transitions (GSAP + ScrollTrigger)
    ArchitectureFigure.tsx  the labelled architecture diagrams
    EvidenceMockup.tsx      the clearly-labelled illustrative evidence frames
  worlds/             one component per world (About, Skills, Projects, Experience, Education, Contact)
  pages/              Home and the case-study route
```

### Editing contact details

`src/data/profile.ts` is the single source of truth for the phone number and email. Change it
there and the contact section, the footer and the mail link all follow.

### Editing copy

Every visible string lives in `src/content/en.ts` and `src/content/ar.ts`. Both files are typed
against `src/content/types.ts`, so a missing translation is a TypeScript error rather than a
blank space on the page.

### Adding or changing a project

1. Add an entry to `src/data/projects.ts` (id, status, stack, diagram layers, evidence kinds).
2. Add the matching case study to `cases` in both `en.ts` and `ar.ts`.

Case studies live at `/#/work/<id>` and are linked from the project index automatically.

## The mascot

`MascotSVG.tsx` is one rig: head, hair, beard, hoodie, shorts, crossbody bag, arms and legs,
drawn as a single set of paths on a 200×320 viewBox. Every state is a pose table entry (arm
paths, hand positions, expression, props), so the character never changes shape between worlds.

Implemented states (10): idle, walk, point, laugh, think, sleep, dragged, celebrate, peek,
laptop.

Behaviour in `MascotLayer.tsx`:

- drag with pointer events (mouse and touch), with a settle back to the nearest dock
- a single click gives a reaction from the click bank
- section awareness: one Egyptian Arabic line per world change
- idle gags after ~45 seconds of no interaction, with a cooldown
- a visible/hidden toggle that persists in localStorage
- keyboard: focus him, Enter starts moving, arrows step, Enter drops, Esc returns
- reduced motion respected throughout

## Honesty rules used in the content

- No invented statistics, proficiency percentages, testimonials, repository links or completion
  claims.
- Project statuses are stated as they are, including the incomplete ones.
- Anything that is not a real screenshot is drawn and labelled "Illustrative" on the frame.
- The Orange Bay infrastructure case study is written at category level: no addresses, device
  names, credentials or port maps.
- The contact form composes a message and opens it in your own mail client. Nothing is stored
  or sent by the site, and there is no backend.

## Accessibility and motion

- Skip link, visible focus rings, 44px minimum control targets, labelled form fields with
  inline errors, `aria-live` announcements for mascot movement.
- `prefers-reduced-motion` removes transitions, mascot motion and smooth scrolling.
- Diagrams carry a text description for screen readers.
- No horizontal overflow from 320px up; the mascot is the only fixed element and it can be hidden.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, GSAP with ScrollTrigger, Motion (Framer Motion),
Lucide icons, hand-written SVG. Fonts: Space Grotesk, Inter, Source Serif 4, IBM Plex Mono,
IBM Plex Sans Arabic.
