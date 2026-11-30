/**
 * The color roles components can take via their `color` prop, one per
 * brand color token (`--vvp-primary`, `--vvp-accent`, …). `color` picks the
 * role; a component's `variant` (where it has more than one) picks the
 * shape, e.g. `<Button color="accent" variant="outline">`, the same split
 * as MUI's `color` + `variant` and SwiftUI's `.tint` + `.buttonStyle`.
 *
 * There is deliberately no "secondary": the brands have a primary blue
 * (Mimikama: red) and a pink accent (Mimikama: slate), and "secondary"
 * means "less prominent" in Material Design 3 and Apple's HIG, which the
 * accent is not. `neutral` is the quiet, surface-colored option.
 *
 * Each component accepts the subset it has styles for (`ButtonColor`,
 * `BadgeColor`, …).
 */
export type Color =
  | "primary"
  | "accent"
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "error"
  | "pruefpunkt";
