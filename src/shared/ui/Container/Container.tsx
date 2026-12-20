import type { ComponentPropsWithRef, ElementType } from "react";
import { twMerge } from "tailwind-merge";

export type ContainerProps<T extends ElementType = "div"> = {
  as?: T;
} & Omit<ComponentPropsWithRef<T>, "as">;

export const Container = <T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) => {
  const Component = as ?? "div";

  return (
    <Component
      {...props}
      className={twMerge("mx-auto w-[92%] max-w-[1320px]", className)}
    />
  );
};
