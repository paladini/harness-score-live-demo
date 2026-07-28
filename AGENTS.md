# Agent Guide - harness-score-live-demo

## What this project is

This repository is both a beginner-friendly presentation about harness engineering and a real L3
example scanned by `harness-score`.

The site uses plain HTML, CSS, and JavaScript, built by Vite and deployed to GitHub Pages. The talk is
written in Brazilian Portuguese because its primary use is a live local presentation.

## Product goal

Help a non-technical audience understand that reliable AI-assisted development depends on the system
around the model: feedforward context, deterministic feedback, and guardrails.

The visual narrative moves from a cockpit analogy to the five maturity levels, six score dimensions,
concrete repository artifacts, and a live terminal scan.

## Build and verification

- `npm install` installs pinned development tools.
- `npm run dev` starts the presentation locally.
- `npm run build` creates the static site in `dist/`.
- `npm test` verifies the narrative structure and required concepts.
- `npm run lint` checks source quality with Biome.
- `npm run typecheck` type-checks JavaScript in strict mode.
- `npm run check` runs all deterministic project sensors.
- `npm run scan` explains the current Harness Score with evidence.
- `npm run scan:gate` fails if maturity drops below L3.

## Architecture

- `index.html` contains the semantic slide narrative.
- `src/styles.css` owns layout, visual language, responsiveness, and motion.
- `src/app.js` owns navigation and small educational interactions.
- `tests/` protects talk structure and factual coverage.
- `.cursor/rules/` contains path-scoped editing guidance.
- `.agents/skills/` packages the rehearsal procedure.
- `.cursor/agents/` defines a purpose-built reviewer for clarity and factual accuracy.
- `.github/workflows/` verifies quality and deploys Pages.

## Conventions

- Keep the audience assumption beginner-level; explain jargon before using it.
- Preserve the deliberate L3 target. Agent runtime hooks are intentionally absent to demonstrate the
  L3-to-L4 boundary honestly.
- Do not add runtime dependencies. The browser experience must remain a static site.
- Keep the talk usable with keyboard navigation and reduced motion.
- Maintain exactly one `h1` and a logical heading order.
- Use Brazilian Portuguese for presentation copy and English for repository documentation.
- Use regular ASCII hyphens in prose.

## What not to do

- Do not add fake score numbers or claim the repository is L4.
- Do not weaken tests, lint, type checks, or the L3 CI gate to make a change pass.
- Do not commit credentials, generated `dist/`, or local environment files.
- Do not add agent runtime hooks solely to gain points; that would erase the teaching moment.
- Do not hand-edit deployment artifacts. GitHub Actions builds them from source.

## Definition of done

A change is complete when `npm run check` and `npm run scan:gate` pass, the slide works by keyboard,
and the explanation remains understandable without previous harness-engineering knowledge.
