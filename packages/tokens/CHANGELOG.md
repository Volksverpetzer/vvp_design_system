# @volksverpetzer/design-tokens

## 1.2.0

### Minor Changes

- [#91](https://github.com/Volksverpetzer/vvp_design_system/pull/91) [`7704bf9`](https://github.com/Volksverpetzer/vvp_design_system/commit/7704bf941f710a777d48a22bd9a349524cb2ed22) Thanks [@rejas](https://github.com/rejas)! - `--vvp-font-family` (`webFontFamily`) is now `'Source Sans 3', 'Source Sans Pro', system-ui, sans-serif`. Source Sans 3 is the current name and version of the house font Source Sans Pro, and the name Divi uses since 5.20.1. `'Source Sans Pro'` stays in the stack as a fallback for pages that only register the font under its former name. Pages must register an `@font-face` for `'Source Sans 3'` (for example by loading `@volksverpetzer/ui-web/fonts.css`) to get the new version.

## 1.1.0

### Minor Changes

- [#86](https://github.com/Volksverpetzer/vvp_design_system/pull/86) [`ec8c5e1`](https://github.com/Volksverpetzer/vvp_design_system/commit/ec8c5e16b90305d9b0c5a6026349dee0b66ec588) Thanks [@rejas](https://github.com/rejas)! - Mimikama-Farben an das aktuelle Corporate Design angepasst: Terrakotta als Hauptfarbe, Petrol als Akzent- und Linkfarbe, warme helle Hintergründe und ein farblich abgestimmter Dark Mode ([#85](https://github.com/Volksverpetzer/vvp_design_system/issues/85)).

## 1.0.0

### Major Changes

- [#81](https://github.com/Volksverpetzer/vvp_design_system/pull/81) [`4146290`](https://github.com/Volksverpetzer/vvp_design_system/commit/41462902829633cc29b0c55012c1185f321932e6) Thanks [@rejas](https://github.com/rejas)! - New colour token `borderControl` (`--vvp-border-control`): the resting outline of form controls, at least 3:1 against `background` (WCAG 1.4.11). Volksverpetzer light `#6F94A6` (3.25:1), dark `#55707B` (3.73:1); Mimikama light `[#888](https://github.com/Volksverpetzer/vvp_design_system/issues/888)` (3.54:1), dark `#7A7A7A` (3.75:1).

  `Input` and `PillGroup` use it for their borders instead of `surface`, which was only about 1.2:1 in both schemes, so unselected pills and empty inputs were hard to make out.

## 0.13.0

### Minor Changes

- [#79](https://github.com/Volksverpetzer/vvp_design_system/pull/79) [`c9fa812`](https://github.com/Volksverpetzer/vvp_design_system/commit/c9fa8125ab3e18218786e6990ca17685cf852cbf) Thanks [@rejas](https://github.com/rejas)! - New colour tokens `accentText` (`--vvp-accent-text`) and `borderAccent` (`--vvp-border-accent`), fixing dark-mode contrast on the crowdfunding donation form.

  - `accentText` is the accent's text/outline role, the way `linkText` is primary's: `accent` stays the fill behind white text (donate button), `accentText` is for pink text on the page (selected amount pill, active custom-amount input). Volksverpetzer light `#C81F79` (4.59:1 on `surface`), dark `#E8559A` (5.79:1 on `background`, was 3.91:1 with `accent`); Mimikama light `#4E5F6B`, dark `#8FA0AB`.
  - `borderAccent` outlines the amount pills, custom-amount input and progress track. Dark: Volksverpetzer `#8A5373` (3.33:1 on `background`, was 1.13:1 with `surfaceAccent`), Mimikama `#6B7680`. Light still equals `surfaceAccent` pending a design decision (it is 1.24:1 on white).

  Both are covered by the contrast tests.

## 0.12.0

### Minor Changes

- [#77](https://github.com/Volksverpetzer/vvp_design_system/pull/77) [`7d10d14`](https://github.com/Volksverpetzer/vvp_design_system/commit/7d10d14e9ee21b699ea1b8762fe24d54f17337f6) Thanks [@rejas](https://github.com/rejas)! - New colour token `surfaceAccent` (`--vvp-surface-accent`, `--vvp-color-surface-accent` / `--brand-surface-accent`): the light tint of `accent`, the way `surface` is the light tint of `primary`. Volksverpetzer light `#F5E2EC` (from design, for the donation progress bar track and the amount pills' borders), dark `[#281422](https://github.com/Volksverpetzer/vvp_design_system/issues/281422)`; Mimikama light `#E4E7E9`, dark `#2B2D2F`.

## 0.11.0

### Minor Changes

- [#74](https://github.com/Volksverpetzer/vvp_design_system/pull/74) [`68fabe7`](https://github.com/Volksverpetzer/vvp_design_system/commit/68fabe7f4e3b1c26f08028b1a7408b9e5eabf6d0) Thanks [@rejas](https://github.com/rejas)! - Add `regionMapColors` (RN, `rn/shared`) and `--vvp-region-map-*` (CSS, `css/region-map.css`): the four quartile colors of the region map, highest first. They match the server-rendered `/proxy/map` image and its legend in the app.

## 0.10.0

### Minor Changes

- [#72](https://github.com/Volksverpetzer/vvp_design_system/pull/72) [`d192680`](https://github.com/Volksverpetzer/vvp_design_system/commit/d19268052e96dda3a567defd22f3cf6a68120e79) Thanks [@rejas](https://github.com/rejas)! - Add `warning` and `success` color tokens (both brands, light and dark; all feedback colors are now guarded to reach WCAG AA on background and surface) and a `Callout` component in ui-web: a highlighted note inside running text with a colored stripe on the left and a light tint (`info`, `warning`, `success`, `error`, optional icon). The same look is used by vvp_app's article renderer and by the legacy WPBakery message boxes on the website.

## 0.9.1

### Patch Changes

- [#63](https://github.com/Volksverpetzer/vvp_design_system/pull/63) [`2757508`](https://github.com/Volksverpetzer/vvp_design_system/commit/2757508907dec097e8220db5862bfcbf8933baed) Thanks [@rejas](https://github.com/rejas)! - Adjust `linkText` so link text passes WCAG AA (≥ 4.5:1) on both `background` and `surface` in every brand and scheme:

  - Volksverpetzer dark `linkText` goes from `#3588B3` to `#4A9CC7` (4.13:1 → 5.33:1 on `surface`).
  - Mimikama dark `linkText` goes from `#FE5150` to `#FF7A78` (3.91:1 → 5.00:1 on `surface`).
  - Mimikama light `linkText` goes from `#DB0301` to `#D40201` (4.496:1 → 4.75:1 on `surface`). It no longer equals light `primary`, which stays `#DB0301`.

  `primary`, `primaryMuted` and all other values are unchanged. A new contrast test (`pnpm test`) now checks `linkText` against `background` and `surface` in every brand and scheme.

## 0.9.0

### Minor Changes

- [#53](https://github.com/Volksverpetzer/vvp_design_system/pull/53) [`c5d0de5`](https://github.com/Volksverpetzer/vvp_design_system/commit/c5d0de5000c2005635548fa51067c1407b7c6ee7) Thanks [@rejas](https://github.com/rejas)! - Add an `iconSubtle` color token (`#8B8B8B`, identical in light and dark, both brands). It sits between `textMuted` light (`[#666](https://github.com/Volksverpetzer/vvp_design_system/issues/666)`) and dark (`#AAA`), and replaces the scattered one-off mid-greys (`[#808080](https://github.com/Volksverpetzer/vvp_design_system/issues/808080)`, `[#888](https://github.com/Volksverpetzer/vvp_design_system/issues/888)`, `[#999](https://github.com/Volksverpetzer/vvp_design_system/issues/999)`) found across the apps. Intended for icons and other non-text UI such as inactive indicators (about 3.4:1 on white, enough for the 3:1 non-text minimum), not for body text — use `textMuted` for that.

## 0.8.0

### Minor Changes

- [#42](https://github.com/Volksverpetzer/vvp_design_system/pull/42) [`be79eec`](https://github.com/Volksverpetzer/vvp_design_system/commit/be79eec2a6088fc9fe589cc7a7cb6d9b5d4f2df0) Thanks [@rejas](https://github.com/rejas)! - Fix WCAG AA contrast failures in dark-theme colors and add a `linkText` color token.

  - Volksverpetzer light `primaryMuted` was too close in luminance to white, failing 4.5:1 (was 3.4:1). Darkened it to `#307EA4` (4.5:1).
  - `primary` was reused both as a background fill (paired with `onPrimary` text on top) and as a standalone text/link color (paired against `background`) — a single hue can't satisfy both at 4.5:1 in dark mode, since the two constraints don't overlap. Split the roles: `primary` is now tuned purely for the fill role, and a new `linkText` token is tuned purely for the text/link role, each hitting ~5:1 against its real pairing instead of the ~3.1–3.4:1 that either role hit before.
  - Mimikama dark `onPrimary` changed from `#E1C9E1` to `#FFFFFF`, which also fixes an unflagged failure in the accent button variant (was 3.0:1 against the old tinted `onPrimary`, now 4.6:1).

  `linkText` equals `primary` in both light themes, since light mode already had enough headroom to serve both roles with one value.

## 0.7.0

### Minor Changes

- [#30](https://github.com/Volksverpetzer/vvp_design_system/pull/30) [`363d5f0`](https://github.com/Volksverpetzer/vvp_design_system/commit/363d5f07a7bc142129cd8704d9e195fe88d22a1d) Thanks [@rejas](https://github.com/rejas)! - Add `--vvp-elevation-accent-rest` / `--vvp-elevation-accent-hover` — a
  brand-tinted shadow scale, the one deliberate exception to the existing
  `--vvp-elevation-*` scale's neutral-black rule. For a shadow that should
  read as an accent glow (e.g. `LinkButton`'s outline style) rather than a
  depth cue. Color is always `--vvp-primary-muted`, so it tracks the active
  brand and light/dark mode automatically. CSS output only for now — no
  React Native platform, since there's no RN consumer yet.

## 0.6.0

### Minor Changes

- [`2f4a7cd`](https://github.com/Volksverpetzer/vvp_design_system/commit/2f4a7cd12a9722aa746fcbfc3dc0690d714442e7) - Add a `pruefpunkt` color token (both brands, light + dark) — Volksverpetzer's own fact-check verification sub-brand, distinct from the primary/accent CTA colors. Motivated by vvp_divi5_extensions's badge components (Prüfpunkt, YouTube, Instagram, Podcast category tags), which previously hardcoded their own one-off hex values with no shared source of truth.

## 0.5.0

### Minor Changes

- [#10](https://github.com/Volksverpetzer/vvp_design_system/pull/10) [`6e6b646`](https://github.com/Volksverpetzer/vvp_design_system/commit/6e6b646de72f108997eb8980c04bfb79156617eb) Thanks [@rejas](https://github.com/rejas)! - Add a `fontFamily` token category, so consumers stop hardcoding the "Source Sans Pro" family name/weight variants as string literals.

  - React Native: `fontFamily` (`regular`/`italic`/`bold`/`boldItalic`) from `@volksverpetzer/design-tokens/rn/shared` — the PostScript names `vvp_app` loads via `expo-font`.
  - CSS: `@volksverpetzer/design-tokens/css/font-family.css` — a single `--vvp-font-family` var with the web font stack (`'Source Sans Pro', system-ui, sans-serif`). The actual `@font-face` rules stay in `vvp_wp_theme`; this is just the stack value for consumers that need to reference it (e.g. `ui-web` used standalone, outside the Divi theme).

## 0.4.1

### Patch Changes

- [`0b436b5`](https://github.com/Volksverpetzer/vvp_design_system/commit/0b436b5d56070193a1047dfe5379c28e25b3b6a2) - Add the missing `license` field (MIT) — npm was showing "UNKNOWN" for both packages since neither `package.json` declared one. Also adds a `LICENSE` file at the repo root.

## 0.4.0

### Minor Changes

- [#7](https://github.com/Volksverpetzer/vvp_design_system/pull/7) [`7d16c95`](https://github.com/Volksverpetzer/vvp_design_system/commit/7d16c95f33f83009a7ec76326a2873140eaab24d) Thanks [@rejas](https://github.com/rejas)! - Add an `elevation` token category (`xs`/`sm`/`md`/`lg`) for neutral
  drop-shadows, so `vvp_app` doesn't have to hand-roll `boxShadow`/`elevation`
  values per component. `xs` and `sm` are sourced directly from `vvp_app`'s
  existing card-lift and floating-button shadows, not invented — `md`/`lg`
  extend the same progression for overlays/modals.

  - CSS: `@volksverpetzer/design-tokens/css/elevation.css` — ready-to-use
    `--vvp-elevation-*` `box-shadow` values.
  - React Native: `elevation` from `@volksverpetzer/design-tokens/rn/shared` —
    each step has `offsetY`/`blur`/`opacity`/`android` plus a pre-assembled
    `boxShadow` string for the RN "New Architecture" `boxShadow` View style
    prop.

  Color is always neutral black — brand-colored shadows (e.g. a pink CTA
  glow) stay local/hand-written, not part of this scale.

## 0.3.0

### Minor Changes

- [`cdacf9c`](https://github.com/Volksverpetzer/vvp_design_system/commit/cdacf9cf98b16c2fa03a7f18167958d577ea1cde) - Add a plain-CSS export with the `--brand-*` WP-admin override hook (`./css/volksverpetzer-brand.css`, `./css/mimikama-brand.css`), alongside the existing `.scss` one. The plain `./css/volksverpetzer.css` export has no override hook and different variable names (`--vvp-primary` vs `--vvp-color-primary`) — consumers that need the overridable form without using Sass (e.g. vvp_divi5_extensions, after dropping Sass) need this instead.

## 0.2.0

### Minor Changes

- [`0c743e0`](https://github.com/Volksverpetzer/vvp_design_system/commit/0c743e084084660ba42b976881d9e7c287c3224c) - Add an SCSS export for the radius scale (`./scss/radius.scss`), alongside the existing CSS one. Sass doesn't inline `@import "foo.css"` at build time, so consumers using the radius scale via Sass (e.g. vvp_divi5_extensions) need a real `.scss` file the way colors already have.
