# TIKORA Premium 3D Icon Library

**Canonical icon asset system for every TIKORA product and service.** This repository preserves the exact production icon renderer and artwork from the TIKORA application, then extends it through one controlled, reviewable catalogue.

## Source of truth — exact TIKORA icons
The authoritative implementation is imported from the user's live TIKORA repository:
- `src/TikoraIcon3D.tsx` — original SVG path artwork and 3D renderer.
- `src/tikora-icon-3d.css` — original interaction styling.
- `brand/TIKORA-design-system.css` — exact semantic brand tokens.
- `docs/SOURCE-FIDELITY.md` — provenance and visual audit.

**Visual identity:** polished graphite/black icon bodies, champagne-gold highlights, dimensional gradients, soft grounded shadows, 40×40 viewBox, consistent rounded geometry and restrained hover lift. Use this actual TIKORA treatment—not a generic 3D icon pack or a different gradient style. Official logo artwork must be reused from the brand kit, not recreated.

## Repository structure
- `brand/` — TIKORA tokens and visual rules.
- `src/` — exact React/TypeScript renderer and styles.
- `catalogue/` — machine-readable master registry, category index and coverage report.
- `icons/` — domain folders and individual icon source assets.
- `exports/` — PNG/WebP/SVG delivery packs.
- `3d-source/` — Blender and GLB/GLTF sources where genuine 3D models are authored.
- `packages/` — reusable React package and framework adapters.
- `docs/` — usage, contribution, provenance and release documentation.
- `scripts/` — validation and coverage tools.
- `tests/` — automated catalogue and SVG validation.

## Coverage policy
The original TIKORA component contains 44 named icon paths. These are preserved as canonical assets. The catalogue extends the product scope across social, profile, creator, live, GameWave, MeetWave, messaging, commerce, Academy, administration, privacy, accessibility and system UI. A catalogue entry marked planned or draft is not falsely represented as an approved asset. Every ID must be accounted for until it is drawn, visually reviewed, exported and integrated.

## Use
```tsx
import { TikoraIcon3D } from '@tikora/premium-3d-icon-library'

<TikoraIcon3D name="profile" size={32} label="Profile" />
```

See `docs/USAGE.md`, `catalogue/MASTER-CATALOGUE.json` and `docs/SOURCE-FIDELITY.md`.
