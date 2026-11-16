# Experimenting Guest Lecture

A 10-slide presentation about experimentation as a discovery skill, with examples
from building CollegiateX. The app is built with React, TanStack Start, and Vite.

- **Live app:** https://nov18-guestlecture.lovable.app
- **Lovable project:** https://lovable.dev/projects/e874235a-a2a8-4956-9f8b-4f8bf300c795

## Run locally

### Requirements

- Node.js supported by Vite 8 (Node.js 20.19+ or 22.12+)
- npm

### Install and start

From the project directory, install dependencies and start the development server:

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort
```

If `npm install` fails with a dependency-resolution error, retry with:

```sh
npm install --legacy-peer-deps
```

Open [http://127.0.0.1:5187](http://127.0.0.1:5187). Using this project-specific
port helps keep the app separate from other local projects. `--strictPort`
prevents Vite from silently choosing a different port if 5187 is already in
use. Changes to source files appear in the browser as you work.

## Make changes

| What you want to change | Where to look |
| --- | --- |
| Slide content, order, and reveal steps | [`src/slides/deck.tsx`](./src/slides/deck.tsx) |
| Presentation navigation, scaling, and PDF/print view | [`src/routes/index.tsx`](./src/routes/index.tsx) |
| Experiment-ball visuals | [`src/slides/ExperimentBall.tsx`](./src/slides/ExperimentBall.tsx) |
| Global styles and slide typography | [`src/styles.css`](./src/styles.css) |
| Presentation photos | [`public/images/`](./public/images/) |
| Shared UI components | [`src/components/ui/`](./src/components/ui/) |
| Tests | [`src/test/`](./src/test/) |

Presentation photos are stored locally so they remain available without a
runtime image request; they are sourced from [Unsplash](https://unsplash.com/license).

The main presentation route is `/`. Route files use TanStack Start's
file-based routing; generated files such as `src/routeTree.gen.ts` should not
be edited by hand.

## Useful commands

```sh
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort # Start on this project's local URL
npm test          # Run tests
npm run lint      # Check code style
npm run build     # Build for production
npm run preview   # Preview the production build locally
```

## Presenting

- Use the on-screen arrows or the left/right arrow keys to navigate.
- Select **Present** to enter fullscreen.
- To print or save a PDF, add `?print` to the presentation URL and choose
  **Save as PDF** in your browser's print dialog.

## Lovable sync

This project is connected to Lovable. You can edit it locally or continue in the
[Lovable editor](https://lovable.dev/projects/e874235a-a2a8-4956-9f8b-4f8bf300c795).
As noted by the project setup, changes pushed to `main` sync back to the
Lovable editor.
