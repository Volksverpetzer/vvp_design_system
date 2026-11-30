---
"@volksverpetzer/ui-web": major
---

First stable release (1.0.0, together with `@volksverpetzer/design-tokens` 1.0.0). From now on, breaking changes get a major version.

**Breaking:** components now pick their color with `color` and their shape with `variant`, as in MUI (`color` + `variant`) and SwiftUI (`.tint` + `.buttonStyle`). Before, `variant` mixed both. A shared `Color` type lists the color roles (`primary`, `accent`, `neutral`, `info`, `success`, `warning`, `error`, `pruefpunkt`). There is no `secondary` color: the brands only have primary and accent. A quieter button is a shape, `variant="tonal"` (a pale tint of the color with normal text, like Material 3's filled tonal button); `neutral` is only for Badge and Alert (no color meaning).

| Before                                                   | After                                                                            |
| -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `<Button variant="primary">`                             | `<Button>` (`color="primary"`, `variant="solid"`)                                |
| `<Button variant="secondary">`                           | `<Button variant="tonal">`                                                       |
| `<Button variant="ghost">`                               | `<Button variant="outline">`                                                     |
| `<Button variant="accent">`                              | `<Button color="accent">`                                                        |
| `<Badge variant="…">`, `ToolPageTag.variant`             | `color="…"` (same values)                                                        |
| `<Alert variant="…">`                                    | `<Alert color="…">`                                                              |
| `<Callout variant="…">`                                  | `<Callout color="…">`                                                            |
| `ButtonVariant` (`primary`/`secondary`/`ghost`/`accent`) | `ButtonColor` (`primary`/`accent`) + `ButtonVariant` (`solid`/`tonal`/`outline`) |
| `BadgeVariant`, `AlertVariant`, `CalloutVariant`         | `BadgeColor`, `AlertColor`, `CalloutColor`                                       |

New combinations: `color="accent" variant="tonal"` (pale pink, `surfaceAccent`) and `color="accent" variant="outline"` (pink outline in `accentText`, so it keeps 4.5:1 in dark mode). `variant="tonal"` with the default color looks exactly like the old `secondary`.

CSS classes: Badge, Alert and Callout keep theirs (`vvp-ui-badge--error`, `vvp-ui-callout--info`, …), so server-rendered markup in vvp_wp_patches and vvp_divi5_extensions keeps working. Button's color classes (`vvp-ui-btn--primary`, `--accent`) stay; `--secondary` becomes `--primary --tonal` and `--ghost` becomes `--primary --outline`.

`PillGroup` gets `color="accent"`: the selected pill is filled pink (white on accent, 5.0:1 dark, 4.5:1 light), and hover and focus use `accentText`. It's for donation forms, which no longer need their own pill overrides.
