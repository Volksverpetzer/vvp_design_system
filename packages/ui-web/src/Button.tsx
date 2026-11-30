import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import type { Color } from "./Color";
import "./Button.css";

export type ButtonColor = Extract<Color, "primary" | "accent">;
/**
 * Emphasis, from most to least: `solid` (filled with the color), `tonal`
 * (a pale tint of it, like Material 3's filled tonal button), `outline`.
 */
export type ButtonVariant = "solid" | "tonal" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "color"
> {
  /** @default "primary" */
  color?: ButtonColor;
  /** @default "solid" */
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

/**
 * Shared brand button. Styled entirely off the `--vvp-*` custom properties
 * emitted by `@volksverpetzer/design-tokens` — the consuming app is
 * responsible for loading a brand's token CSS (or SCSS, for Divi) before
 * this renders.
 *
 * `color="accent"` (pink) is for donation/campaign CTAs, e.g. the
 * crowdfunding site's and vvp_divi5_extensions's donate buttons.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      color = "primary",
      variant = "solid",
      size = "md",
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const classes = [
      "vvp-ui-btn",
      `vvp-ui-btn--${color}`,
      `vvp-ui-btn--${variant}`,
      `vvp-ui-btn--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    );
  },
);
