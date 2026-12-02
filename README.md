# Personal Developer Portfolio

A responsive React + Tailwind CSS portfolio with a warm editorial visual direction: paper-like neutrals, ink typography, muted olive accents, and custom project artwork. It avoids generic gradient-heavy and cyber/neon styling.

## Run locally

Requirements: Node.js 20.19+ (or a compatible newer release) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Personalise the content

Most personal information is in one file:

`src/data/portfolio.js`

Edit these fields:

- `name`, `initials`, `role`, `location`, and `email`
- `hero` headline and introduction
- `about` paragraphs
- `social` profile URLs
- `focus` skills and tools
- `projects` titles, descriptions, technologies, status, live URLs, and source URLs

The sample information is based only on details shared in conversation. The project cards deliberately distinguish personal projects, a learning experiment, and a concept. Update or remove anything that does not accurately describe your work. Replace the sample GitHub URLs with your actual repository URLs.

## Change the design

- Global colors and typography are CSS variables at the top of `src/styles.css`.
- Project illustrations are in `src/components/ProjectArtwork.jsx`.
- Sections are composed in `src/App.jsx`.
- Header and project-card components are in `src/components/`.

The site uses Tailwind CSS v4 through the official Vite plugin, plus a small amount of custom CSS for the tailored layout and artwork.

## Before publishing

1. Replace the placeholder name, initials, email, GitHub, and LinkedIn URLs.
2. Confirm each project title, description, and status is accurate.
3. Add working live-demo links and replace the sample repository links.
4. Add a real CV download only after placing your PDF in `public/` and linking it from the page.
5. Check the finished site on a phone and desktop before deploying.

No contact form is included because a form needs a real email/API service to deliver messages. The contact links open the visitor's email application instead.

## Portfolio references behind the visual direction

The layout takes broad inspiration from professional portfolio patterns such as concise introductions, easy section navigation, readable project summaries, and restrained visual styling. It is not a reproduction of any one site.

- [Charles Bruyerre](https://itssharl.ee/) — memorable introduction and compact presentation.
- [Brittany Chiang](https://brittanychiang.com/) — clear navigation and well-structured project information.
- [Olaolu Olawuyi](https://olaolu.dev/) — bright, readable visual approach.
- [Josh W. Comeau](https://www.joshwcomeau.com/) — personality supported by useful technical content.
- [Tamal Sen](https://tamal.dev/) — project-led presentation and practical detail.

The implementation uses Tailwind CSS through its [official Vite integration](https://tailwindcss.com/docs/installation/using-vite).
