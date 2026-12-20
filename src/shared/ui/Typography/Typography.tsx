import type {
  ComponentPropsWithRef,
  ElementType,
} from "react";
import { typographyVariants, type TypographyVariants } from "./Typography.variants";

export type TypographyProps<
  T extends ElementType = "span",
> = TypographyVariants & {
  as?: T;
} & Omit<
    ComponentPropsWithRef<T>,
    keyof TypographyVariants | "as"
  >;

export const Typography = <
  T extends ElementType = "span",
>({
  as,
  variant,
  className,
  ...props
}: TypographyProps<T>) => {
  const Component = as ?? "span";

  return (
    <Component
      {...props}
      className={typographyVariants({ variant, className })}
    />
  );
};