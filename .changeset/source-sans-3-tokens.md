---
"@volksverpetzer/design-tokens": minor
---

`--vvp-font-family` (`webFontFamily`) is now `'Source Sans 3', 'Source Sans Pro', system-ui, sans-serif`. Source Sans 3 is the current name and version of the house font Source Sans Pro, and the name Divi uses since 5.20.1. `'Source Sans Pro'` stays in the stack as a fallback for pages that only register the font under its former name. Pages must register an `@font-face` for `'Source Sans 3'` (for example by loading `@volksverpetzer/ui-web/fonts.css`) to get the new version.
