# Asset Naming and Export Standards

## Stable ID
Use lowercase kebab-case IDs: `profile-followers`, `live-microphone`, `gamewave-controller`.

## File naming
`<domain>/<icon-id>/<icon-id>.<format>`
Examples:
- `04-Icons/02-Profile-Social/profile-followers.svg`
- `07-Exports/PNG/02-Profile-Social/profile-followers-128.png`

## Canonical formats
- SVG: canonical interface asset.
- PNG: transparent raster export.
- WebP: optimized web delivery.
- GLB/GLTF: runtime 3D assets, only when a genuine 3D model is provided.
- BLEND: editable Blender source.

## Size targets
Export app-icon variants at 24, 32, 48, 64, 96, 128, 192, 256, 512 and 1024 px where relevant. Export inline UI variants at 16, 20, 24, 32 and 48 px. Keep the source vector independent of raster sizes.

## Required metadata
Every entry must define ID, title, category, description, accessibility label, source format, available variants, background assumptions, license/provenance, implementation status, review status and notes.

## Accessibility
Decorative icons use empty alternative text when adjacent text already conveys the same meaning. Functional icons must have an accessible name. Never rely on gradient color alone to communicate state.

## Completion states
- planned — registered, not drawn.
- draft — asset exists, not reviewed.
- review — awaiting visual or technical QA.
- approved — passed visual and technical QA.
- exported — all required delivery formats generated.
- integrated — consumed by a product surface and verified.
