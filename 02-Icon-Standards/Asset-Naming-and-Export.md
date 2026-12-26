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


## Premium 3D Finish Gate

All newly commissioned icons must be visibly dimensional at their intended interface size and must be evaluated beside the canonical TIKORA production renderer before approval. The original renderer and brand assets are immutable references, not redesign targets.

- **Material:** graphite/near-black primary bodies with controlled champagne-gold metallic accents. Never replace the TIKORA material language with generic flat, neon, or multicolour icon styling.
- **Depth:** use deliberate silhouette thickness, dimensional extrusion, bevel-like edge treatment and layered shading. A gradient fill alone does not qualify as premium 3D artwork.
- **Lighting:** keep highlights directional and restrained; use soft contact shadows and avoid muddy halos or excessive glow.
- **Geometry:** keep silhouettes recognizable at 40×40, with consistent optical weight, alignment, corner treatment and negative space across a family.
- **Craft:** every icon needs a purpose-built silhouette. Do not reuse one generic symbol across unrelated features or add decorative detail that harms legibility.
- **Accessibility:** include a meaningful title and description, retain a clean 40×40 viewBox, and ensure shapes remain legible at small sizes.
- **Protection:** new files are additive. Never overwrite the original logo, production renderer, original SVGs, or existing icon references. Any proposed integration is separate and requires explicit approval.
- **QA:** compare new work side by side with canonical TIKORA icons at 16, 24, 32 and 40 px; inspect on dark and light surfaces; validate SVG parsing, bounds, contrast, rendering and reduced-motion behavior where relevant. Catalogue status must distinguish artwork-created from integrated.

A technically valid SVG is not automatically approved. Premium visual review is a release gate, not an optional polish step.
