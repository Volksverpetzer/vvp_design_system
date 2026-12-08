# @volksverpetzer/ui-web

## 1.1.1

### Patch Changes

- [#95](https://github.com/Volksverpetzer/vvp_design_system/pull/95) [`0eba829`](https://github.com/Volksverpetzer/vvp_design_system/commit/0eba829b634df8d507ea170500c8fa40adcefc40) Thanks [@rejas](https://github.com/rejas)! - Badge: every color now reaches WCAG AA text contrast (4.5:1) in both brands and both schemes. Light-mode tints drop from 15% to 10% and the accent badge uses `accentText` as its text color (Volksverpetzer primary was 4.44:1, accent 3.62:1, error 4.42:1). In dark mode the primary and accent badges now tint toward black with `linkText` / `accentText` text instead of sitting on a near-white tint, which had fallen to 2.00:1 for Mimikama's pastel dark palette. A new `test/badge-contrast.test.mjs` checks the rules against the tokens.

## 1.1.0

### Minor Changes

- [#91](https://github.com/Volksverpetzer/vvp_design_system/pull/91) [`7704bf9`](https://github.com/Volksverpetzer/vvp_design_system/commit/7704bf941f710a777d48a22bd9a349524cb2ed22) Thanks [@rejas](https://github.com/rejas)! - The vendored house webfont (`fonts.css`, and the top of `styles.css`) is now Source Sans 3 from `@fontsource/source-sans-3`, the current version of Source Sans Pro, with the same weights (400/600/700 plus italics). Every face is declared as `'Source Sans 3'` and, with the same woff2 files, as `'Source Sans Pro'`, so CSS that still names the old family keeps working without a second download.

  Glyph widths are unchanged, but Source Sans 3 has taller vertical metrics (ascent/descent 1.024/0.400 em instead of 0.984/0.273 em). Text with an explicit `line-height` keeps its size and sits up to about 1px higher; elements left at `line-height: normal` grow by about 0.17 em (around 2–3px), visible in `PillGroup` pills and `ToolPage` list items.

## 1.0.1

### Patch Changes

- [#83](https://github.com/Volksverpetzer/vvp_design_system/pull/83) [`d580a74`](https://github.com/Volksverpetzer/vvp_design_system/commit/d580a7449cb21a555099eb4d732a32d50816ee23) Thanks [@rejas](https://github.com/rejas)! - `InputButton`: a `className` passed by the consumer is now added to the field's own `vvp-ui-input-button__field` class instead of replacing it. Before, it removed the field's layout class, so the room reserved for the embedded button was lost.

## 1.0.0

### Major Changes

- [#81](https://github.com/Volksverpetzer/vvp_design_system/pull/81) [`4146290`](https://github.com/Volksverpetzer/vvp_design_system/commit/41462902829633cc29b0c55012c1185f321932e6) Thanks [@rejas](https://github.com/rejas)! - New colour token `borderControl` (`--vvp-border-control`): the resting outline of form controls, at least 3:1 against `background` (WCAG 1.4.11). Volksverpetzer light `#6F94A6` (3.25:1), dark `#55707B` (3.73:1); Mimikama light `[#888](https://github.com/Volksverpetzer/vvp_design_system/issues/888)` (3.54:1), dark `#7A7A7A` (3.75:1).

  `Input` and `PillGroup` use it for their borders instead of `surface`, which was only about 1.2:1 in both schemes, so unselected pills and empty inputs were hard to make out.

- [#81](https://github.com/Volksverpetzer/vvp_design_system/pull/81) [`4146290`](https://github.com/Volksverpetzer/vvp_design_system/commit/41462902829633cc29b0c55012c1185f321932e6) Thanks [@rejas](https://github.com/rejas)! - First stable release (1.0.0, together with `@volksverpetzer/design-tokens` 1.0.0). From now on, breaking changes get a major version.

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

### Patch Changes

- [#81](https://github.com/Volksverpetzer/vvp_design_system/pull/81) [`4146290`](https://github.com/Volksverpetzer/vvp_design_system/commit/41462902829633cc29b0c55012c1185f321932e6) Thanks [@rejas](https://github.com/rejas)! - Contrast fixes found in a dark-mode audit:

  - Solid `Button` (`color="primary"`) darkens on hover (`primary` mixed 85% with black), like the accent button. Before, it switched to `primaryMuted`, which left white text at 3.51:1 for Mimikama in dark mode (3.96:1 light). For Volksverpetzer the light-mode hover is now slightly darker instead of slightly lighter.
  - `ProgressBar`: the track's border is `borderControl` instead of `surfaceInput`, so the track stands out at 3:1 against the page (it was 1.55:1 for Volksverpetzer and 1.65:1 for Mimikama in dark mode).

## 0.17.2

### Patch Changes

- [#79](https://github.com/Volksverpetzer/vvp_design_system/pull/79) [`c9fa812`](https://github.com/Volksverpetzer/vvp_design_system/commit/c9fa8125ab3e18218786e6990ca17685cf852cbf) Thanks [@rejas](https://github.com/rejas)! - Bump `lucide-react` to `^1.84.0`.

## 0.17.1

### Patch Changes

- [#77](https://github.com/Volksverpetzer/vvp_design_system/pull/77) [`7d10d14`](https://github.com/Volksverpetzer/vvp_design_system/commit/7d10d14e9ee21b699ea1b8762fe24d54f17337f6) Thanks [@rejas](https://github.com/rejas)! - PillGroup: when no option is checked, the first enabled option is the group's tab stop, so keyboard users can still reach the group (before, every option had `tabIndex=-1`).

## 0.17.0

### Minor Changes

- [#72](https://github.com/Volksverpetzer/vvp_design_system/pull/72) [`d192680`](https://github.com/Volksverpetzer/vvp_design_system/commit/d19268052e96dda3a567defd22f3cf6a68120e79) Thanks [@rejas](https://github.com/rejas)! - Add `warning` and `success` color tokens (both brands, light and dark; all feedback colors are now guarded to reach WCAG AA on background and surface) and a `Callout` component in ui-web: a highlighted note inside running text with a colored stripe on the left and a light tint (`info`, `warning`, `success`, `error`, optional icon). The same look is used by vvp_app's article renderer and by the legacy WPBakery message boxes on the website.

### Patch Changes

- [#72](https://github.com/Volksverpetzer/vvp_design_system/pull/72) [`d192680`](https://github.com/Volksverpetzer/vvp_design_system/commit/d19268052e96dda3a567defd22f3cf6a68120e79) Thanks [@rejas](https://github.com/rejas)! - Bump `lucide-react` to `^1.72.0`.

## 0.16.0

### Minor Changes

- [#68](https://github.com/Volksverpetzer/vvp_design_system/pull/68) [`50669be`](https://github.com/Volksverpetzer/vvp_design_system/commit/50669be5e8c4baa402db5cd7650bb351b2f7a656) Thanks [@rejas](https://github.com/rejas)! - Add `Field`: label + control + optional hint/error, stacked, so apps stop hand-rolling `.field` CSS for their forms. With `htmlFor` it renders a `<label>` and links the hint/error to the control via `aria-describedby` (and sets `aria-invalid` when `error` is given). Without `htmlFor`, for composite controls, the label is a `<span>` with `labelId`. `PillGroup` gains an `aria-labelledby` prop to pair with it.

## 0.15.0

### Minor Changes

- [#60](https://github.com/Volksverpetzer/vvp_design_system/pull/60) [`b6a6b9b`](https://github.com/Volksverpetzer/vvp_design_system/commit/b6a6b9b34c7c0297c2e789a697cf53ee9d2cd1dd) Thanks [@rejas](https://github.com/rejas)! - ThemeToggle now renders its sun and moon icons from `lucide-react` (new dependency) instead of hand-copied inline SVGs.

## 0.14.0

### Minor Changes

- [#50](https://github.com/Volksverpetzer/vvp_design_system/pull/50) [`f2155e1`](https://github.com/Volksverpetzer/vvp_design_system/commit/f2155e17192c3f337fd74013ad64c069bc719b98) Thanks [@rejas](https://github.com/rejas)! - Add `MetaText` component: secondary info line (author, date, duration, reading time, category) in the small size and muted text color. Renders a `span` by default; use `as` to change the element.

- [#52](https://github.com/Volksverpetzer/vvp_design_system/pull/52) [`182d73e`](https://github.com/Volksverpetzer/vvp_design_system/commit/182d73eec26648678ff19a2fac845f534f46f098) Thanks [@rejas](https://github.com/rejas)! - Vendor the house webfont (Source Sans Pro, weights 400/600/700 plus italics) at build time from `@fontsource/source-sans-pro` into `dist/fonts/`, and prepend its `@font-face` CSS to `dist/styles.css`. Consumers that already `@import "@volksverpetzer/ui-web/styles.css"` get the real font with no further changes; the separate `@fontsource/source-sans-pro` dependency and per-weight CSS imports in each app's root layout can be dropped. `@volksverpetzer/design-tokens`'s `font-family.css` still just names the font via `--vvp-font-family` — this is what actually makes that name resolve to loaded glyphs instead of falling back to `system-ui`.

## 0.13.1

### Patch Changes

- [#48](https://github.com/Volksverpetzer/vvp_design_system/pull/48) [`b8c6a8f`](https://github.com/Volksverpetzer/vvp_design_system/commit/b8c6a8f38c80b4979e9d756c21e97df933dc5d67) Thanks [@rejas](https://github.com/rejas)! - Fix `ToolPage` content overlapping the decorative jagged background: add top spacing above the content slot when the background is shown.

## 0.13.0

### Minor Changes

- [#45](https://github.com/Volksverpetzer/vvp_design_system/pull/45) [`a5071ae`](https://github.com/Volksverpetzer/vvp_design_system/commit/a5071aece98487a35d3084ead2359ebdd305b7bb) Thanks [@rejas](https://github.com/rejas)! - Add `PillGroup`, a row of pill-shaped options for choosing one of a small, fixed set of values — the web port of vvp_app's "pills over dropdowns" convention, as an alternative to a native `<select>`.

  Implements the ARIA APG radiogroup pattern: one `role="radio"` pill per option, roving tabindex, and Left/Right/Up/Down arrow keys move both focus and selection. First consumer is vvp_reisekosten's upcoming Next.js frontend (transport method, meal coverage, and accommodation type selectors).

## 0.12.1

### Patch Changes

- [#43](https://github.com/Volksverpetzer/vvp_design_system/pull/43) [`33ae4bc`](https://github.com/Volksverpetzer/vvp_design_system/commit/33ae4bc470bed2d4fe97ab4a7f5101d083f82da0) Thanks [@rejas](https://github.com/rejas)! - Fix Badge soft/tinted variants (primary, accent, error, pruefpunkt) failing WCAG 4.5:1 text contrast in dark mode. The light-mode background formula (`color-mix(... 15%, white)`) is theme-independent, so in dark mode it mixed the already-lightened dark-mode brand colors toward a near-white background they were never designed to sit on — contrast fell as low as ~2:1 for some variant/theme pairings.

  Each variant's dark-mode background is now tuned to its own safe tint direction and percentage (primary/accent toward white, error/pruefpunkt toward black), verified against the WCAG contrast formula for both Volksverpetzer and Mimikama's dark palettes. Light mode is unchanged.

- [#42](https://github.com/Volksverpetzer/vvp_design_system/pull/42) [`be79eec`](https://github.com/Volksverpetzer/vvp_design_system/commit/be79eec2a6088fc9fe589cc7a7cb6d9b5d4f2df0) Thanks [@rejas](https://github.com/rejas)! - Use the new `--vvp-link-text` token (from `@volksverpetzer/design-tokens`) instead of `--vvp-primary` for standalone text/link colors — `LinkButton`, `Button`'s ghost variant (text + border), and `ToolPage`'s header icon — fixing dark-mode contrast that had been compromised by `primary` also serving as a button-fill color.

- [#40](https://github.com/Volksverpetzer/vvp_design_system/pull/40) [`351840c`](https://github.com/Volksverpetzer/vvp_design_system/commit/351840c8240406ac2086aa87261d39c56df4e3d5) Thanks [@rejas](https://github.com/rejas)! - Fix ThemeToggle blending into busy page backgrounds by giving it an explicit opaque background instead of the ghost button's default transparent one.

## 0.12.0

### Minor Changes

- [#37](https://github.com/Volksverpetzer/vvp_design_system/pull/37) [`54edb24`](https://github.com/Volksverpetzer/vvp_design_system/commit/54edb24dd01dcb10fede1ca34c96d94c387a4011) Thanks [@rejas](https://github.com/rejas)! - Add `headerImage` to `ToolPage` — a full-width banner rendered above the
  title/content in normal document flow, for pages with a real photo
  banner (e.g. a campaign image) instead of the decorative jagged
  background shape. Takes precedence over `background` when set.

### Patch Changes

- [#38](https://github.com/Volksverpetzer/vvp_design_system/pull/38) [`7d922e5`](https://github.com/Volksverpetzer/vvp_design_system/commit/7d922e55d23d53edb054393a0ef8dc1f795f948e) Thanks [@rejas](https://github.com/rejas)! - Fix `ToolPage`'s centered title running right up under the fixed top-right topbar (`ThemeToggle`/GitHub link) on mobile — the default 40px top padding was already less than the topbar's own 16px offset plus button height. Below 640px, push the content down further so the title clears it.

## 0.11.0

### Minor Changes

- [#34](https://github.com/Volksverpetzer/vvp_design_system/pull/34) [`05e25fa`](https://github.com/Volksverpetzer/vvp_design_system/commit/05e25fa72b95566fdd1c28047225d7f7bf16cb42) Thanks [@rejas](https://github.com/rejas)! - Add `ToolPage`, a full-page shell for a single-purpose tool page: centered icon + title, a full-width content slot (a search input, a list, a form), optional help text below it, optional feature/category `tags` rendered as `Badge`s, a fixed top-right corner combining `ThemeToggle` with an optional GitHub icon link, and a decorative jagged brand-blue shape along the top edge (togglable via `background`). A `centered` flag vertically centers the icon/title/tags/content/help block in the middle of the viewport — the pre-results look on `ai.volksverpetzer.de` — for pages where that reads better than top-aligning. Supersedes the `PageHeader` component from the previous PR — that only covered eyebrow/title/description and didn't account for the rest of what these tool pages (ai.volksverpetzer.de, vvp_wp_audio_converter's landing page) actually need: the content slot, the corner toolbar, and the page-level background treatment.

## 0.10.0

### Minor Changes

- [#32](https://github.com/Volksverpetzer/vvp_design_system/pull/32) [`7c0e993`](https://github.com/Volksverpetzer/vvp_design_system/commit/7c0e9933c4a0596c2fe9cfba7ac2d7ac0155e6b1) Thanks [@rejas](https://github.com/rejas)! - Add `InputButton`, an `Input` with a primary action button embedded in its right edge — the "paste a value and go" pattern (a URL shortener, an email signup field). Moved out of vvp_link_shortener, which had been hand-positioning a separate `Input` and `Button` with inline styles for the merged look.

  Composes the existing `Input` and `Button` (`variant="primary"`, `size="sm"`, `type="submit"`) rather than inventing new styling, and measures the button's own rendered width to reserve exactly that much padding on the input, so a longer label (e.g. a "Shortening…" loading state) never overlaps typed text.

## 0.9.0

### Minor Changes

- [#30](https://github.com/Volksverpetzer/vvp_design_system/pull/30) [`363d5f0`](https://github.com/Volksverpetzer/vvp_design_system/commit/363d5f07a7bc142129cd8704d9e195fe88d22a1d) Thanks [@rejas](https://github.com/rejas)! - Add `LinkButton` — an anchor-based counterpart to `Button`, rendered as
  an `<a>` instead of a `<button>`. For navigation (external links,
  downloads) where an actual link is the correct element, not a button
  with a location-changing `onClick`. Unlike `Button`, it has no
  `variant` choice: it always renders one bordered, low-emphasis look
  (a link is inherently a secondary/tertiary action, never a page's
  primary CTA), only `size` is configurable.

  Its shadow comes from `@volksverpetzer/design-tokens`'
  `--vvp-elevation-accent-rest`/`-hover` (added alongside this) with a
  matching literal fallback, so it still renders correctly for apps on an
  older `design-tokens` version that hasn't loaded that token yet.

## 0.8.0

### Minor Changes

- [#29](https://github.com/Volksverpetzer/vvp_design_system/pull/29) [`aa5394c`](https://github.com/Volksverpetzer/vvp_design_system/commit/aa5394c53c422933f40e52df0644b448daa8a3bb) Thanks [@rejas](https://github.com/rejas)! - Add `ThemeToggle`, moved out of vvp_link_shortener and vectorcrawl where it was hand-rolled identically in both. A fixed-corner light/dark switch: persists the choice to `localStorage`, falls back to `prefers-color-scheme`, and flips the `dark` class on `<html>` — the same convention the `--vvp-*` tokens' `.dark` scope already expects. Browser-only by nature, so there's no Divi/React Native variant.

### Patch Changes

- [#27](https://github.com/Volksverpetzer/vvp_design_system/pull/27) [`41067c2`](https://github.com/Volksverpetzer/vvp_design_system/commit/41067c29578253e7553f0d3e85f49654e7ef7f98) Thanks [@rejas](https://github.com/rejas)! - `Input`'s radius/border-color/padding now use whichever existing token
  lands closest to `vvp_crowdfunding`'s donation-form input — its actual
  first real consumer — instead of the arbitrary `--vvp-radius-sm`/
  `--vvp-surface-input`/`--vvp-spacing-sm`+`--vvp-spacing-md` picked before
  any real consumer existed. Also switched the focus style from a
  box-shadow ring to a 2px outline, matching that same consumer.

## 0.7.0

### Minor Changes

- [#23](https://github.com/Volksverpetzer/vvp_design_system/pull/23) [`b13d805`](https://github.com/Volksverpetzer/vvp_design_system/commit/b13d805bc9c0ab0d22103fdcd23319d16af95a9f) Thanks [@rejas](https://github.com/rejas)! - Add `Input` and `Alert`, moved out of vvp_link_shortener where both were originally hand-rolled with shadcn/Tailwind. Rebuilt on the same plain, hand-scoped `vvp-ui-*` CSS as the rest of this package (no Tailwind classes) so they also drop into `vvp_divi5_extensions`'s Divi-embedded CSS and the crowdfunding site, which both need a text input and inline form feedback for donation forms.

  - `Input` — a single-size text input styled off `--vvp-*` tokens. Validation state is read from the native `aria-invalid` attribute rather than a bespoke prop, so it composes with whatever form library a consumer already uses.
  - `Alert` — a plain feedback container (`neutral` | `error`), styled the same minimal way as `Card`: a border-only box, no solid fill.

- [#24](https://github.com/Volksverpetzer/vvp_design_system/pull/24) [`14810c7`](https://github.com/Volksverpetzer/vvp_design_system/commit/14810c7d9f9fc5deb237bca5210db8156325c812) Thanks [@rejas](https://github.com/rejas)! - Add `Slider`, a single-thumb range control (audio/video scrubbing, volume, numeric filters) for consumers that need something interactive beyond the read-only `ProgressBar`. Wraps a native `<input type="range">` — keyboard, touch, and screen-reader support come for free — themed with the `--vvp-*` tokens the rest of `ui-web` already uses, with the filled portion driven by a CSS custom property computed from `value` rather than an extra DOM node. Motivated by `vvp_wp_audio_converter`'s audio player, which currently hand-rolls its seek bar with Radix `Slider` + Tailwind; no consumer has switched to it yet.

## 0.6.0

### Minor Changes

- [#19](https://github.com/Volksverpetzer/vvp_design_system/pull/19) [`cb431eb`](https://github.com/Volksverpetzer/vvp_design_system/commit/cb431eb48300c4cc77f7a5ebca5f81585e7e2d1f) Thanks [@rejas](https://github.com/rejas)! - Add a `size` prop to Badge (`"sm" | "md"`, default `"md"`). `md` matches vvp_divi5_extensions's category badges (Prüfpunkt, YouTube, Instagram, Podcast tags): `--vvp-font-size-base` (16px) rather than the compact `--vvp-font-size-xs` (12px) `sm` size. `md` is the default since it matches Badge's only real-world reference point; Badge has no other consumers yet, so this isn't a breaking change in practice.

## 0.5.0

### Minor Changes

- [`2f4a7cd`](https://github.com/Volksverpetzer/vvp_design_system/commit/2f4a7cd12a9722aa746fcbfc3dc0690d714442e7) - Redesign Badge to match vvp_divi5_extensions's category badges (Prüfpunkt, YouTube, Instagram, Podcast tags): soft/tinted style (a light tint of the variant color as background, the variant color as text) instead of a solid fill, plus an optional `icon` prop. Adds a `pruefpunkt` variant alongside the existing primary/accent/neutral/error ones. This is a visual change to every existing variant, not just an addition — Badge had no real consumers yet, so there was no existing look to preserve.

## 0.4.1

### Patch Changes

- [`0b436b5`](https://github.com/Volksverpetzer/vvp_design_system/commit/0b436b5d56070193a1047dfe5379c28e25b3b6a2) - Add the missing `license` field (MIT) — npm was showing "UNKNOWN" for both packages since neither `package.json` declared one. Also adds a `LICENSE` file at the repo root.

## 0.4.0

### Minor Changes

- [#6](https://github.com/Volksverpetzer/vvp_design_system/pull/6) [`da366bc`](https://github.com/Volksverpetzer/vvp_design_system/commit/da366bc5ba001f76697e870cd78c3d4441b2ca95) Thanks [@rejas](https://github.com/rejas)! - `Button` now forwards its `ref` to the underlying `<button>` element (via
  `React.forwardRef`), so consumers can attach DOM refs — e.g. for scroll/
  visibility tracking with `IntersectionObserver` — the same way they would
  with a plain `<button>`.

## 0.3.0

### Minor Changes

- [#4](https://github.com/Volksverpetzer/vvp_design_system/pull/4) [`ff84e41`](https://github.com/Volksverpetzer/vvp_design_system/commit/ff84e413a01c735f1e0d92dfa3ce24e07e3993c2) Thanks [@rejas](https://github.com/rejas)! - Add `ProgressBar`, a campaign donation progress bar with one segment by
  default (0 to `goal`) or multiple stacked segments via `milestones` for
  campaigns with stretch goals. Styling (pink gradient fill, rounded pill
  track) matches `vvp_divi5_extensions`' existing `CampaignProgress` module,
  now built on the shared `--vvp-*` tokens instead of a local copy.

## 0.2.0

### Minor Changes

- [`2f41df1`](https://github.com/Volksverpetzer/vvp_design_system/commit/2f41df137b2260c35a3d2924f2688491ee04aaad) - Add `accent` variant to Button, for donation/campaign CTAs that use the pink brand accent instead of primary blue (e.g. vvp_divi5_extensions's campaign-donate module and the crowdfunding site's donate button).
