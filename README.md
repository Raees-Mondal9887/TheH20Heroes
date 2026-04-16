# H2O Heroes — Next.js Setup Guide

## Stack

- **Next.js 15** (App Router, JavaScript — no TypeScript)
- **Tailwind CSS v4**
- **Framer Motion** (all animations)
- **Ant Design v5** (Form, Select, Drawer, message)

---

## Setup (3 steps)

### Step 1 — Scaffold a new Next.js project

```bash
npx create-next-app@latest h2o-heroes \
  --no-typescript \
  --app \
  --no-tailwind \
  --no-eslint \
  --src-dir

cd h2o-heroes
```

### Step 2 — Install dependencies

```bash
npm install framer-motion antd @ant-design/icons @ant-design/nextjs-registry
npm install tailwindcss @tailwindcss/postcss
```

### Step 3 — Copy the files

Replace / add all the files from this folder into your project. The structure is:

```
h2o-heroes/
├── src/
│   ├── app/
│   │   ├── globals.css        ← Tailwind + CSS variables + keyframes
│   │   ├── layout.js          ← Root layout with AntdRegistry
│   │   ├── page.js            ← Home page (hero, stats, why cards, CTA)
│   │   ├── about/
│   │   │   └── page.js
│   │   ├── services/
│   │   │   └── page.js
│   │   └── contact/
│   │       └── page.js        ← AntD Form
│   └── components/
│       ├── Topbar.js          ← Sticky nav + AntD Drawer mobile menu
│       ├── Ticker.js          ← Scrolling marquee strip
│       └── Footer.js
├── public/
│   └── images/
│       ├── heroes.png                       ← hero character image
│       ├── h20_heroes_background_image.jpg  ← hero section BG
│       └── h2o_heroes_logo.webp             ← (optional) logo
├── next.config.mjs
├── postcss.config.mjs
└── package.json
```

### Step 4 — Add images

Drop your images into `public/images/`:

- `heroes.png`
- `h20_heroes_background_image.jpg`

### Step 5 — Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Key Design Decisions

### Framer Motion replaces all CSS animations for:

| Element                   | Animation                                   |
| ------------------------- | ------------------------------------------- |
| Topbar                    | `fadeInDown` slide on mount                 |
| Hero copy column          | `fadeInLeft` slide on mount                 |
| Hero image column         | `fadeInRight` slide on mount                |
| H1 / section titles       | `titleReveal` — zoom-in blur effect         |
| Eyebrow badge             | Continuous wiggle rotation loop             |
| Stats strip / cards / CTA | Scroll-triggered `fadeInUp` via `useInView` |

### CSS keyframes retained for:

| Element       | Why                                    |
| ------------- | -------------------------------------- |
| Hero image    | `float` — infinite loop, easier in CSS |
| Logo          | `wiggle` — infinite loop               |
| Ticker        | `marquee` — pure CSS scroll            |
| Spinning star | `spinBurst` — infinite rotation        |
| Twinkle stars | `twinkle` — dynamically injected DOM   |
| Button shine  | `shine` — `::after` pseudo element     |
| CTA banner    | `ctaPop` — subtle infinite pulse       |

### AntD Components used:

- `Drawer` — mobile hamburger menu
- `Form`, `Input`, `Select` — contact form
- `message` — form submission toast

---

## CSS Variables (in globals.css)

```css
--bg:
  #fdf3c7 /* dotted page background */ --ink: #121212
    /* all borders & shadows */ --red: #ff4d4d
    /* CTA buttons, ticker, eyebrow */ --blue: #28a9ff
    /* primary button, active nav */ --yellow: #ffe55c
    /* navbar, stats accent */ --green: #51d17d /* available */
    --font-display: "Bangers",
  cursive --font-body: "Comic Neue", system-ui, sans-serif;
```
