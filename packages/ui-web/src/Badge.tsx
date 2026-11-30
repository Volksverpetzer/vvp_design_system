import type { HTMLAttributes, ReactNode } from "react";

import type { Color } from "./Color";
import "./Badge.css";

export type BadgeColor = Extract<
  Color,
  "primary" | "accent" | "neutral" | "error" | "pruefpunkt"
>;

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "color"
> {
  /** @default "neutral" */
  color?: BadgeColor;
  /** @default "md" */
  size?: BadgeSize;
  /** Rendered before the label — an SVG icon, sized to match the text. */
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Small pill label — category tags, status markers, counts. Soft/tinted
 * style (a light tint of the color as background, the color itself as
 * text) rather than a solid fill, so it reads as a label
 * rather than a button.
 */
export function Badge({
  color = "neutral",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  const classes = [
    "vvp-ui-badge",
    `vvp-ui-badge--${color}`,
    `vvp-ui-badge--size-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {icon ? (
        <span className="vvp-ui-badge__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}
