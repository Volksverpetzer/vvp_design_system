---
"@volksverpetzer/ui-web": minor
---

The vendored house webfont (`fonts.css`, and the top of `styles.css`) is now Source Sans 3 from `@fontsource/source-sans-3`, the current version of Source Sans Pro, with the same weights (400/600/700 plus italics). Every face is declared as `'Source Sans 3'` and, with the same woff2 files, as `'Source Sans Pro'`, so CSS that still names the old family keeps working without a second download.

Glyph widths are unchanged, but Source Sans 3 has taller vertical metrics (ascent/descent 1.024/0.400 em instead of 0.984/0.273 em). Text with an explicit `line-height` keeps its size and sits up to about 1px higher; elements left at `line-height: normal` grow by about 0.17 em (around 2–3px), visible in `PillGroup` pills and `ToolPage` list items.
