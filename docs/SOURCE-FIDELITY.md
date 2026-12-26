# Exact TIKORA Source Fidelity Audit

Inspected and preserved directly from the production TIKORA repository:
- `src/TikoraIcon3D.tsx` — original 40×40 SVG path artwork, gradients, shadow filter, React renderer and 44-icon registry.
- `src/tikora-icon-3d.css` — original hover, active, focus and reduced-motion behavior.
- `brand/TIKORA-design-system.css` — exact semantic design tokens.
- `ravaunrichards/TIKORA_SOCIAL_PLATFORM_BRAND_KIT` — exact source logo assets; never redraw the mark.

## Exact icon appearance
Production icons use dark graphite/black bodies, warm champagne-gold highlights, glossy dimensional gradients, soft grounded shadows and restrained hover lift. The source SVG viewBox is `0 0 40 40`. This is the authority. The app's broader brand accents are rose `#ff4d86`, violet `#9c75ff`, cyan `#4ad5df`, and gold `#f6c86a`; they do not replace the graphite/gold icon material.

## Coverage truth
The production component contains 44 named icon paths. Those 44 are registered as integrated because they are present in the TIKORA production source. The wider platform catalogue is registered as planned until each individual icon has been authored and visually reviewed. A planned ID is not an asset and must never be represented as finished.
