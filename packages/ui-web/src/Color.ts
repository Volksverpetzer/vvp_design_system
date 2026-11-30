/**
 * The color roles components can take via their `color` prop, one per
 * brand color token (`--vvp-primary`, `--vvp-accent`, …). `color` picks the
 * role; a component's `variant` (where it has more than one) picks the
 * shape, e.g. `<Button color="accent" variant="outline">`, the same split
 * as MUI's `color` + `variant` and SwiftUI's `.tint` + `.buttonStyle`.
 *
 * There is deliberately no "secondary": the brands have a primary blue
 * (Mimikama: red) and a pink accent (Mimikama: slate). "Secondary" is a
 * quieter color role in Material Design 3 and a lower prominence level in
 * Apple's HIG; the accent is neither. A quieter button is a shape, not a color: `variant="tonal"`.
 * `neutral` is for labels and messages without a color meaning (Badge,
 * Alert).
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
