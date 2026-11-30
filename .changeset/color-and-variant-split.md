---
"@volksverpetzer/ui-web": minor
---

**Breaking:** components now pick their color with `color` and their shape with `variant`, as in MUI (`color` + `variant`) and SwiftUI (`.tint` + `.buttonStyle`). Before, `variant` mixed both. A shared `Color` type lists the color roles (`primary`, `accent`, `neutral`, `info`, `success`, `warning`, `error`, `pruefpunkt`). There is no `secondary`: in Material Design 3 and Apple's guidelines it means "less prominent", which the pink accent isn't.

| Before | After |
|---|---|
| `<Button variant="primary">` | `<Button>` (`color="primary"`, `variant="solid"`) |
| `<Button variant="secondary">` | `<Button color="neutral">` |
| `<Button variant="ghost">` | `<Button variant="outline">` |
| `<Button variant="accent">` | `<Button color="accent">` |
| `<Badge variant="…">`, `ToolPageTag.variant` | `color="…"` (same values) |
| `<Alert variant="…">` | `<Alert color="…">` |
| `<Callout variant="…">` | `<Callout color="…">` |
| `ButtonVariant` (`primary`/`secondary`/`ghost`/`accent`) | `ButtonColor` + `ButtonVariant` (`solid`/`outline`) |
| `BadgeVariant`, `AlertVariant`, `CalloutVariant` | `BadgeColor`, `AlertColor`, `CalloutColor` |

New combinations: `color="accent" variant="outline"` (pink outline, in `accentText` so it keeps 4.5:1 in dark mode) and `color="neutral" variant="outline"` (`borderControl` outline).

CSS classes: Badge, Alert and Callout keep theirs (`vvp-ui-badge--error`, `vvp-ui-callout--info`, …), so server-rendered markup in vvp_wp_patches and vvp_divi5_extensions keeps working. Button's color classes (`vvp-ui-btn--primary`, `--accent`) stay; `--secondary` becomes `--neutral --solid` and `--ghost` becomes `--primary --outline`.

`PillGroup` gets `color="accent"`: the selected pill is filled pink (white on accent, 5.0:1 dark, 4.5:1 light), and hover and focus use `accentText`. It's for donation forms, which no longer need their own pill overrides.
