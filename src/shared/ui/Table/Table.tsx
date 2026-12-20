import type { ComponentPropsWithRef } from "react";
import { twMerge } from "tailwind-merge";
import { Typography } from "../Typography";

export type TableProps = ComponentPropsWithRef<"table">;

export const Table = ({ className, ...props }: TableProps) => (
  <table {...props} className={twMerge("w-full border-collapse max-tablet:block", className)} />
);

export const TableHead = (props: ComponentPropsWithRef<"thead">) => (
  <thead className="bg-surface-strong text-table-heading max-tablet:sr-only" {...props} />
);

export const TableBody = (props: ComponentPropsWithRef<"tbody">) => (
  <tbody className="max-tablet:block" {...props} />
);

export const TableRow = ({ className, ...props }: ComponentPropsWithRef<"tr">) => (
  <tr
    {...props}
    className={twMerge(
      "border-t border-border",
      "max-tablet:grid max-tablet:gap-x-1.5 max-tablet:gap-y-3 max-tablet:py-4.5",
      "tablet:[&>*]:px-2.5 tablet:[&>*]:py-3.5 tablet:[&>*]:align-top",
      className,
    )}
  />
);

export const TableHeading = (props: ComponentPropsWithRef<"th">) => (
  <Typography as="th" variant="tableHeading" scope="col" {...props} />
);

type TableCellProps = ComponentPropsWithRef<"td"> & {
  as?: "td" | "th";
  label?: string;
};

export const TableCell = ({ as: Cell = "td", label, children, ...props }: TableCellProps) => (
  <Cell {...props}>
    {label && <span aria-hidden="true" className="block text-xs font-normal text-muted tablet:hidden">{label}</span>}
    {children}
  </Cell>
);
