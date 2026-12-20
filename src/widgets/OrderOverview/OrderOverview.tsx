import type { Order, OrderSubtotal } from "@entities/order";
import { formatRubles } from "@shared/lib/formatRubles";
import { Typography } from "@shared/ui";
import { InvoiceDownload } from "./InvoiceDownload";
import { OrderMessage } from "./OrderMessage";
import { paymentLabels } from "./lib/model";

type OrderOverviewProps = {
  order: Order;
  subtotal?: OrderSubtotal;
};

export const OrderOverview = ({ order, subtotal }: OrderOverviewProps) => {
  const { invoice, positions } = order;
  const pending = positions.some(position => !position.offer);

  return (
    <section className="grid items-center gap-5 border-t-2 bg-surface p-4.5 tablet:grid-cols-2 tablet:p-6.5 desktop:grid-cols-[1.65fr_1fr_.85fr] desktop:gap-x-[3%]">
      <OrderMessage order={order} count={subtotal?.count ?? 0} />
      <div className="border-t border-divider pt-4 tablet:border-0 tablet:p-0 desktop:border-l desktop:border-border-strong desktop:pl-[9%]">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <strong>{invoice ? "Итого" : "Сумма заявки"}</strong>
          {invoice && (
            <Typography variant="caption" className="whitespace-nowrap text-muted">
              <span aria-hidden="true">· </span>
              {paymentLabels[invoice.paymentStatus]}
            </Typography>
          )}
        </div>
        {subtotal ? (
          <Typography as="p" variant="price" className="mt-2">
            {formatRubles(subtotal.kopecks)}
          </Typography>
        ) : <p className="mt-2">Цены появятся после подбора товаров.</p>}
      </div>

      {invoice && <InvoiceDownload invoice={invoice} />}

      {subtotal && pending && (
        <Typography as="p" variant="caption" className="col-span-full border-t border-divider pt-3 text-muted">
          {invoice && `В счёте только подобранные позиции (${subtotal.count} из ${positions.length}). `}
          После подбора остальных товаров сумма заявки может измениться.
        </Typography>
      )}
    </section>
  );
};
