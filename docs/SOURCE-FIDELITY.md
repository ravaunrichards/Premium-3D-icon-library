# Source Fidelity Audit

Canonical implementation inspected directly in `ravaunrichards/Tikora`:
- `src/TikoraIcon3D.tsx` — canonical 40×40 SVG icon renderer, icon paths, per-instance gradient IDs, shadow filter and accessibility behavior.
- `src/tikora-icon-3d.css` — canonical hover, active, focus and reduced-motion behavior.
- `src/design-system.css` — semantic TIKORA colors, surfaces, type and motion tokens.
- `ravaunrichards/TIKORA_SOCIAL_PLATFORM_BRAND_KIT` — exact source logo files; the mark must be reused, never redrawn.

## Exact visual language found
The current production icon component uses a dark graphite/black body, warm champagne-gold highlights, glossy bevel-like SVG gradients, soft ambient shadow, consistent 40×40 geometry, and restrained hover lift. The actual component is the authority; do not substitute the earlier assumed cyan-purple-pink icon treatment. Brand palette accents elsewhere in the application include rose `#ff4d86`, violet `#9c75ff`, cyan `#4ad5df`, and gold `#f6c86a`, but the 3D icon materials are predominantly graphite and gold.

## Existing icon coverage in source
The source component declares 44 named icons. This library preserves those names and exact path artwork as the canonical set. New icons must be authored in the same 40×40 coordinate system and visual language, then registered in the catalogue. Unknown icon IDs must not silently render a random sparkle; callers should be able to detect missing entries.

## Provenance
The source files above were copied from the user's TIKORA repository. Do not claim the new icon library has more approved assets than are actually present. Track planned, drafted, approved, exported and integrated states separately.
