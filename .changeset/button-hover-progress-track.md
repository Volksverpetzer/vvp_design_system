---
"@volksverpetzer/ui-web": patch
---

Contrast fixes found in a dark-mode audit:

- Solid `Button` (`color="primary"`) darkens on hover (`primary` mixed 85% with black), like the accent button. Before, it switched to `primaryMuted`, which left white text at 3.51:1 for Mimikama in dark mode (3.96:1 light). For Volksverpetzer the light-mode hover is now slightly darker instead of slightly lighter.
- `ProgressBar`: the track's border is `borderControl` instead of `surfaceInput`, so the track stands out at 3:1 against the page (it was 1.55:1 for Volksverpetzer and 1.65:1 for Mimikama in dark mode).
