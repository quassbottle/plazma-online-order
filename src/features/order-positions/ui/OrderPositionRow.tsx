import { twMerge } from "tailwind-merge";
import { formatQuantity, formatShipping, type OrderPosition } from "@entities/order";
import { formatRubles } from "@shared/lib/formatRubles";
import { TableCell, TableRow, Typography } from "@shared/ui";
import { headings } from "../lib/model";

type OrderPositionRowProps = {
  position: OrderPosition;
  index: number;
  showOffer: boolean;
};

const empty = <span className="text-placeholder">—</span>;

export const OrderPositionRow = ({ position, index, showOffer }: OrderPositionRowProps) => {
  const { request, quantity } = position;
  const offer = showOffer ? position.offer : null;
  const pending = showOffer && !offer;
  const shipping = offer?.shippingBusinessDays;

  return (
    <TableRow
      id={pending ? `position-${position.id}` : undefined}
      className={twMerge("max-tablet:grid-cols-3", pending ? "bg-warning-surface max-tablet:px-3" : "hover:bg-surface-hover")}
    >
      <Typography as="td" variant="index" className="text-muted max-tablet:hidden">
        {String(index + 1).padStart(2, "0")}
      </Typography>
      <TableCell as="th" scope="row" label={headings.request} className="text-left font-normal max-tablet:col-span-full tablet:w-[27%]">
        {request}
      </TableCell>
      <TableCell label={headings.offer} className="max-tablet:col-span-full tablet:w-[35%]">
        {offer && <Typography variant="product">{offer.name}</Typography>}
        {pending && <span className="text-warning">Подбираем товар</span>}
        {!showOffer && empty}
      </TableCell>
      <TableCell label={headings.quantity} className="tablet:whitespace-nowrap tablet:text-right">
        {formatQuantity(position)}
      </TableCell>
      <TableCell label="Цена" className="tablet:whitespace-nowrap tablet:text-right">
        {offer ? formatRubles(offer.unitPriceKopecks) : empty}
      </TableCell>
      <TableCell label={headings.total} className="tablet:whitespace-nowrap tablet:text-right">
        {offer ? <strong>{formatRubles(offer.unitPriceKopecks * quantity)}</strong> : empty}
      </TableCell>
      <TableCell label={headings.shipping} className="max-tablet:col-span-full tablet:whitespace-nowrap tablet:text-right">
        {shipping ? formatShipping(shipping) : empty}
      </TableCell>
    </TableRow>
  );
};
