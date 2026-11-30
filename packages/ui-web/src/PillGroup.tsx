import { useId } from "react";
import type { KeyboardEvent } from "react";

import type { Color } from "./Color";
import "./PillGroup.css";

export interface PillGroupOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export type PillGroupColor = Extract<Color, "primary" | "accent">;

export interface PillGroupProps {
  /** Visually hidden unless `label` is also rendered by the consumer via `aria-labelledby` — falls back to this as the accessible name. */
  "aria-label"?: string;
  /** `id` of a visible label, e.g. `Field`'s `labelId`. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
  options: PillGroupOption[];
  value: string;
  onChange: (value: string) => void;
  size?: "sm" | "md";
  /**
   * Color of the selected pill and the hover/focus outline. `accent`
   * (pink) for donation forms, next to an accent `Button`.
   * @default "primary"
   */
  color?: PillGroupColor;
  disabled?: boolean;
  className?: string;
}

/**
 * A row of pill-shaped options for choosing one of a small, fixed set of
 * values — the house alternative to a native `<select>` (see vvp_app's
 * "pills over dropdowns" convention, now ported to web). Implements the
 * ARIA APG radiogroup pattern: one `role="radio"` per pill, roving
 * tabindex, and Left/Right (and Up/Down) arrow keys move both focus and
 * selection, matching native `<select>`/radio-group keyboard behavior.
 */
export function PillGroup({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  options,
  value,
  onChange,
  size = "md",
  color = "primary",
  disabled = false,
  className,
}: PillGroupProps) {
  const groupId = useId();

  const selectNext = (fromIndex: number, direction: 1 | -1) => {
    const enabled = options
      .map((opt, i) => ({ opt, i }))
      .filter(({ opt }) => !opt.disabled);
    if (enabled.length === 0) return;
    const currentPos = enabled.findIndex(({ i }) => i === fromIndex);
    const nextPos = (currentPos + direction + enabled.length) % enabled.length;
    const next = enabled[nextPos];
    if (next) onChange(next.opt.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        selectNext(i, 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        selectNext(i, -1);
        break;
    }
  };

  const classes = ["vvp-ui-pill-group", className].filter(Boolean).join(" ");
  // Roving tabindex: the checked pill is the group's tab stop. With none
  // checked (e.g. a "custom amount" field elsewhere is active), the first
  // enabled pill is, so keyboard users can still reach the group (APG).
  const hasChecked = options.some(
    (option) => option.value === value && !option.disabled,
  );
  const firstEnabled = options.findIndex((option) => !option.disabled);

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={classes}
      data-size={size}
      data-color={color}
    >
      {options.map((option, i) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            id={`${groupId}-${option.value}`}
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={disabled || option.disabled}
            tabIndex={checked || (!hasChecked && i === firstEnabled) ? 0 : -1}
            className="vvp-ui-pill-group__option"
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
