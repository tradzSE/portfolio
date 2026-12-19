# Design System

## Direction

Minimalist, clean, typography-first software engineer portfolio designed for fast scanning by recruiters, hiring managers, and engineering leads. Warm alabaster ground (`#FAFAF8`) with a toggleable dark mode (`#0E1013`), crisp 1px borders, and zero theme gimmicks.

## Typography

- **Display & UI (`--font-display`)**: `Plus Jakarta Sans` (weights 500, 600, 700, 800) for headings, navigation, buttons, and section labels.
- **Body (`--font-body`)**: `Source Sans 3` (weights 400, 500, 600) at 17px base / 1.6 line-height for effortless reading, constrained to 60–68ch measures.
- **Technical Metadata (`--font-mono`)**: `IBM Plex Mono` (weights 400, 500) strictly for stack tags, status indicators, availability, and tabular year/role metadata.

## Color Tokens

- **Light Ground**: `#fafaf8` (`--bg`), `#ffffff` (`--surface`), `#f2f2ee` (`--surface-muted`)
- **Light Ink**: `#111315` (`--ink`), `#4a505c` (`--ink-secondary`), `#666d7a` (`--ink-muted`)
- **Dark Ground**: `#0e1013` (`--bg`), `#15181d` (`--surface`), `#1c2027` (`--surface-muted`)
- **Dark Ink**: `#f3f4f6` (`--ink`), `#b5bcc7` (`--ink-secondary`), `#8b93a1` (`--ink-muted`)
- **Accent**: `#1d4ed8` (light) / `#60a5fa` (dark)
- **Status**: `#15803d` (`Live`), `#b45309` (`In Progress`)

## Layout & Components

- **Sticky Navbar (`src/components/Navbar.jsx`)**: Brand identity with avatar, anchor navigation (`Why Me`, `Projects`, `Skills`, `Contact`), `Resume` PDF button, `Contact` CTA, and light/dark theme toggle.
- **Hero & Candidate Brief (`src/components/Hero.jsx`)**: Asymmetric two-column opening pairing availability status, headline, bio, and primary CTAs on the left with a structured "Why hire Ranier" summary panel on the right.
- **Selected Work (`src/components/ProjectsSection.jsx`)**: Category filter bar (`All (6)`, `Live Products`, `Leadership`, `3D & Realtime`), skill-filter banner, and expandable case-study drawers (`Challenge`, `Solution`, `My Responsibilities`, `Key Features & Outcome`).
- **Technical Skills (`src/components/SkillsSection.jsx`)**: 3-column grid of all 9 skill groups; clicking any skill filters matching projects and scrolls to `#projects`.
- **About & Contact (`src/components/ContactSection.jsx`, `src/components/ContactForm.jsx`)**: Narrative bio, one-click email copy (`teraldicoranier@gmail.com`), and Formspree-backed contact form (`myezvppa`) with 60-second cooldown and honeypot protection.
