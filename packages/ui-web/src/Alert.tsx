import type { HTMLAttributes } from "react";

import type { Color } from "./Color";
import "./Alert.css";

export type AlertColor = Extract<Color, "neutral" | "error">;

export interface AlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "color"
> {
  /** @default "neutral" */
  color?: AlertColor;
}

/**
 * Inline form/status feedback — validation errors, submission results.
 * Plain container like `Card`; put whatever content (text, a title, an
 * icon) you need inside.
 */
export function Alert({ color = "neutral", className, ...rest }: AlertProps) {
  const classes = [
    "vvp-ui-alert",
    color === "error" && "vvp-ui-alert--error",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div role="alert" className={classes} {...rest} />;
}
