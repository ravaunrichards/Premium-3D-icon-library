# Icon Naming, Sizing and Export Standards

## Stable IDs
Use lowercase kebab-case IDs, e.g. `profile-followers`, `live-microphone`, `gamewave-controller`.

## Exact TIKORA rendering contract
- Use the canonical 40×40 viewBox and original `TikoraIcon3D` component for all 44 existing icons.
- New icons must preserve the production graphite/black body, champagne-gold highlight, layered gradients, soft grounded shadow and restrained hover behavior.
- Do not use an alternative generic 3D pack or independently recolor assets.

## Source and delivery formats
- React/TypeScript SVG is the current canonical production source format.
- PNG/WebP exports may be generated from approved SVG source when the pipeline is established and visually checked.
- GLB/GLTF/BLEND are reserved for genuinely modeled 3D assets; an SVG with gradients is not a 3D mesh.
- Native Android/iOS exports require platform parity review.

## Completion statuses
- planned — registered but no source artwork.
- draft — artwork exists but is not reviewed.
- review — awaiting visual or technical QA.
- approved — passed QA.
- exported — delivery variants produced and checked.
- integrated — used by a product surface and verified.

## Accessibility
Functional icons need accessible names. Decorative icons should be hidden from assistive technology when adjacent text already conveys meaning. Never rely on color alone to convey state.
