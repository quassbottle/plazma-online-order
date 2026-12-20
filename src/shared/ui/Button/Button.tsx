import type { ComponentPropsWithRef, ElementType } from "react";

import type { LucideIcon } from "lucide-react";

import { buttonVariants, type ButtonVariants } from "./Button.variants";

export type ButtonProps<T extends ElementType = "button"> = ButtonVariants & {
  as?: T;
  startIcon?: LucideIcon;
  endIcon?: LucideIcon;
} & Omit<
    ComponentPropsWithRef<T>,
    keyof ButtonVariants | "as" | "startIcon" | "endIcon"
  >;

export const Button = <T extends ElementType = "button">({
  as,
  variant,
  startIcon: StartIcon,
  endIcon: EndIcon,
  className,
  children,
  ...props
}: ButtonProps<T>) => {
  const Component = as ?? "button";

  return (
    <Component
      {...(Component === "button" ? { type: "button" } : {})}
      {...props}
      className={buttonVariants({ variant, className })}
    >
      {StartIcon && <StartIcon aria-hidden="true" />}
      {children}
      {EndIcon && <EndIcon aria-hidden="true" />}
    </Component>
  );
};
