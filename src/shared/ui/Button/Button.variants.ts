import { tv, type VariantProps } from "tailwind-variants";

export const buttonVariants = tv({
  base: [
    "inline-flex items-center justify-center gap-3",
    "px-4.5 py-3.5",
    "text-sm font-semibold no-underline",
    "cursor-pointer select-none",
    "transition-colors duration-150",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-2",
    "focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-5 [&_svg]:shrink-0",
  ],

  variants: {
    variant: {
      primary: [
        "bg-primary text-primary-foreground",
        "hover:bg-primary-hover",
        "active:bg-primary-active",
      ],

      secondary: [
        "bg-surface text-foreground",
        "hover:bg-surface-strong",
      ],

      outline: [
        "border border-border text-foreground",
        "hover:bg-surface-hover",
      ],

      ghost: [
        "bg-transparent text-foreground",
        "hover:bg-surface",
      ],
    },
  },

  defaultVariants: {
    variant: "primary",
  },
});

export type ButtonVariants = VariantProps<
  typeof buttonVariants
>;