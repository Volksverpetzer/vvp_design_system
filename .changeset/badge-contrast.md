---
"@volksverpetzer/ui-web": patch
---

Badge: every color now reaches WCAG AA text contrast (4.5:1) in both brands and both schemes. Light-mode tints drop from 15% to 10% and the accent badge uses `accentText` as its text color (Volksverpetzer primary was 4.44:1, accent 3.62:1, error 4.42:1). In dark mode the primary and accent badges now tint toward black with `linkText` / `accentText` text instead of sitting on a near-white tint, which had fallen to 2.00:1 for Mimikama's pastel dark palette. A new `test/badge-contrast.test.mjs` checks the rules against the tokens.
