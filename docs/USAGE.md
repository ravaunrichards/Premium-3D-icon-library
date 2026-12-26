# Usage Guide

```tsx
import { TikoraIcon3D } from './src/TikoraIcon3D'
import './src/tikora-icon-3d.css'

<TikoraIcon3D name="profile" size={32} label="Profile" />
```

Use canonical IDs from `TIKORA_ICON_LIBRARY`. Functional icons need accessible labels; decorative icons may remain hidden from assistive technology. Do not recolor icons or maintain per-service forks. Unknown names currently use the original production sparkle fallback, so validate IDs against the catalogue before use. The current production asset format is React/TypeScript SVG; PNG/WebP/native exports must be generated and visually checked before being called release-ready.