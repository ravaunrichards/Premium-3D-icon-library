# TIKORA Premium 3D Icon Library

A centralized, production-oriented visual asset system for the TIKORA ecosystem. This repository is the canonical source for reusable 3D-style interface icons, icon metadata, design tokens, export guidance, accessibility guidance, and platform integration.

## Brand fidelity

The icon system must follow the existing TIKORA brand kit. Do not redraw, approximate, recolor, distort, or replace the official TIKORA logo. Use the supplied brand assets as the source of truth when they are available. The established brand language is a cyan → purple → pink gradient, precise geometry, polished dimensional surfaces, soft highlights, controlled shadows, and consistent proportions.

> Important: a 3D-style SVG is a scalable vector asset with layered gradients, highlights, and depth cues. It is not a photorealistic 3D model. GLB/GLTF/Blender source assets belong in the 3D source folders when supplied or authored.

## Repository map

- `01-Brand-System/` — brand rules, palettes, lighting, materials, shape language.
- `02-Icon-Standards/` — naming, sizing, grid, export, accessibility and QA standards.
- `03-Icon-Catalogue/` — canonical catalogue and coverage register.
- `04-Icons/` — production icon assets grouped by product domain.
- `05-Icon-Sets/` — sprites, symbol sheets, application bundles and platform packs.
- `06-3D-Source/` — editable Blender and GLB/GLTF source projects.
- `07-Exports/` — PNG, WebP, SVG and platform-ready outputs.
- `08-Components/` — React, CSS and framework integration examples.
- `09-Documentation/` — usage, contribution, release and migration guides.
- `10-Quality-Assurance/` — visual regression, inventory validation and accessibility checks.

## Icon domains

The catalogue is organized to cover the complete TIKORA product surface: brand and navigation; profiles and social relationships; posts, stories and media; live streaming and creator tools; GameWave; MeetWave; messaging and calls; notifications and engagement; commerce, payments and wallet; Academy and learning; search and discovery; settings, privacy and security; administration and moderation; devices and connectivity; accessibility; system states; and generic interface controls.

The catalogue register is the source of truth for whether an icon is implemented, reviewed, exported, and integrated. No icon should be described as complete until its asset and required variants pass the quality checklist.

## Core asset contract

- SVG is the canonical lightweight interface format.
- PNG and WebP exports are generated at documented sizes and transparent backgrounds.
- GLB/GLTF and Blender files are used for true 3D assets when available.
- Every icon has a stable kebab-case ID, human-readable title, category, description, source file, variants, accessibility label, and status.
- Use the same icon ID across web, Android, iOS, admin, Academy, MeetWave and GameWave.
- Never embed credentials, user data, or proprietary third-party artwork.

## Quality gate

An icon is complete only when it has: approved TIKORA styling; correct silhouette and optical alignment; consistent lighting and material; light/dark background review; SVG validity; export variants; accessible title/label; catalogue metadata; and visual QA approval.

## Current repository status

This repository was initialized with the library architecture, brand rules, catalogue framework, contribution standards, and starter icon system. The structure is intentionally designed to scale without duplicating assets. Do not treat a category's existence as proof that every individual icon in that category has already been drawn and reviewed.

## License and provenance

Use TIKORA-owned or appropriately licensed assets only. Record the origin and license for any external source. Do not copy proprietary icon packs or game/brand artwork without permission.
