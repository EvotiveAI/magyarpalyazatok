# MagyarPályázatok.hu

> Pályázatok magyarul. Végre érthetően.

A premium, scalable Next.js website for **MagyarPályázatok.hu** — a platform that translates complex Hungarian grant opportunities into plain language for businesses.

This repository is the **Phase 1 waitlist-first** implementation, but architected to grow into a full product platform (dashboards, accounts, content libraries, personalized flows) without major refactor.

---

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** + custom design tokens (HSL-based theme)
- **Radix UI** primitives (accordion, slot)
- **Framer Motion** for subtle motion
- **lucide-react** icons
- **shadcn/ui-style** primitive composition (extensible)
- Ready for **21st.dev** premium component drop-in via `src/components/21st`

---

## Folder structure

```
src/
  app/                 # App Router pages & layouts
  components/
    ui/                # Design system primitives (Button, Card, Input, ...)
    sections/          # Reusable page sections (Hero, Problem, Vision, ...)
    21st/              # External / 21st.dev premium components, wrapped
  features/
    waitlist/          # Waitlist feature (form, success state)
  layouts/             # SiteLayout, PageContainer, SectionShell
  content/             # Centralized editable content (HU)
  services/            # Mock async services (waitlist, content, articles)
  mocks/               # Mock data
  types/               # TS interfaces for core entities
  theme/               # Design tokens (TS)
  hooks/               # React hooks
  lib/                 # utils (cn, formatters)
  config/              # Site config (nav, meta)
```

The **content** lives separately from components, so a non-technical editor can change copy without touching React code.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful scripts

| Command            | What it does                       |
| ------------------ | ---------------------------------- |
| `npm run dev`      | Local dev server                   |
| `npm run build`    | Production build                   |
| `npm run start`    | Run production build               |
| `npm run lint`     | ESLint                             |
| `npm run typecheck`| TypeScript without emit            |

---

## Editing content

All marketing copy is centralized in `src/content/`. To change a headline, value point, statistic, or FAQ — edit the relevant content file. Components consume this data via service-style functions in `src/services/` so the same APIs can later be swapped for a real CMS or backend.

---

## Adding 21st.dev components

1. Drop the component into `src/components/21st/<component-name>/`.
2. Wrap or re-export from `src/components/21st/index.ts` to keep imports clean.
3. Use the same Tailwind tokens (`primary`, `surface`, `muted`, etc.) so the visual language stays unified.

---

## Phase 2 readiness

The architecture already anticipates:
- user accounts & sessions (route groups can be added under `app/(app)/...`)
- dashboards
- personalized content
- a real backend (services already use `Promise<...>` signatures)
- a CMS (content is structured & typed in `src/types/content.ts`)

Phase 1 ships polished. Phase 2 ships fast.
