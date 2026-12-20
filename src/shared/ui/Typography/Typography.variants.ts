import { tv, type VariantProps } from "tailwind-variants";

export const typographyVariants = tv({
  variants: {
    variant: {
      display:
        "text-display font-book leading-heading tracking-heading",

      heading:
        "text-2xl font-heading leading-heading tracking-heading",

      section:
        "text-2xl font-section leading-heading tracking-heading",

      price:
        "text-price-compact tablet:text-price font-semibold leading-heading tracking-heading tabular-nums",

      body:
        "text-sm font-normal leading-body tracking-body",

      caption:
        "text-caption font-normal leading-body tracking-body",

      note:
        "text-xs font-normal leading-body tracking-body",

      product:
        "text-sm font-emphasis leading-product tracking-body",

      description:
        "text-caption tablet:text-sm font-normal leading-caption tracking-body",

      company:
        "text-sm font-strong leading-body tracking-body",

      summary:
        "text-summary-compact tablet:text-summary leading-body tabular-nums",

      brand:
        "text-xl tablet:text-brand font-brand tracking-brand",

      tableHeading:
        "text-xs font-medium leading-body",

      step:
        "font-mono text-step tablet:text-caption tracking-normal",

      index:
        "font-mono text-xs tracking-normal",
    },
  },

  defaultVariants: {
    variant: "body",
  },
});

export type TypographyVariants = VariantProps<
  typeof typographyVariants
>;