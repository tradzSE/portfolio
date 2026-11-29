# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, engineering leads, and freelance clients evaluating Ranier Teraldico for full-time software engineering roles, internships, or freelance web development work, on both desktop and mobile devices.

## Product Purpose

Showcase Ranier Teraldico's software engineering work, technical stack, background, resume, and contact channels in a familiar, immediately scannable Facebook profile interface where each project is presented as an interactive Facebook-style post.

## Positioning

A software engineer portfolio modeled authentically after a Facebook profile page: cover banner, overlapping profile avatar, bio/intro card, tabbed profile navigation (Posts, About, Projects, Contact), and a project feed where every shipped or in-progress product reads and behaves like a real Facebook post with reactions, comments/details, and sharing.

## Operating Context

- Replaces the previous Windows XP (`RANIER.OS`) portfolio theme completely while preserving all factual content, project case studies, skills, resume PDF (`/resume.pdf`), and Formspree contact integration (`myezvppa`).
- Responsive across desktop (two-column Intro + Feed layout below the profile header) and mobile (single-column stacked Facebook mobile profile layout).

## Capabilities and Constraints

- Built with React + Vite (`package.json`).
- Interactive Facebook post actions on project cards: Like/React (with reaction picker or toggle), Comment/Details drawer or expandable thread showing project challenge/solution/responsibilities/features, and Share link (copy URL with feedback).
- Contact form powered by `@formspree/react` (`myezvppa`) with 60-second cooldown, honeypot trap, and direct email copy (`teraldicoranier@gmail.com`).
- Resume access via `/resume.pdf`.
- No fabricated metrics, fake testimonials, or invented projects.

## Brand Commitments

- Name: Ranier Teraldico
- Role: Software Engineer (Central Luzon State University, Nueva Ecija, Philippines)
- Current focus: Project Lead for SEED-TRACK (PhilRice Genebank); creator of Draftix.tech, Kwenta, Resuma; web developer for TappyCard.
- External links: GitHub (`https://github.com/tradzSE`), LinkedIn (`https://www.linkedin.com/in/ranierteraldico/`), Domain (`https://www.ranierteraldico.me/`).
- Pinned visual format: Authentic Facebook profile page layout and Facebook post cards for projects.

## Evidence on Hand

- `src/data.js`: 5 documented projects (`Draftix.tech`, `TappyCard`, `SEED-TRACK`, `Kwenta`, `Resuma`) and 8 skill groups.
- `src/data/currentProject.js`: Detailed SEED-TRACK Project Lead breakdown.
- `public/resume.pdf`: Downloadable resume PDF.
- `src/views/Contact.jsx`: Working Formspree form (`myezvppa`) and email (`teraldicoranier@gmail.com`).
