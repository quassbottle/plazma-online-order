import { Truck } from "lucide-react";
import { formatPositionCount, type OrderPosition, type OrderSubtotal } from "@entities/order";
import { formatRubles } from "@shared/lib/formatRubles";
import { Typography } from "@shared/ui";
import { OrderPositionsTable } from "./OrderPositionsTable";

type OrderPositionsProps = {
  positions: readonly OrderPosition[];
  showOffers: boolean;
  subtotal?: OrderSubtotal;
};

export const OrderPositions = ({ positions, subtotal, showOffers }: OrderPositionsProps) => (
  <section className="mt-7 tablet:mt-11" aria-labelledby="positions-title">
    <div className="mb-5 flex flex-col gap-1.5 tablet:flex-row tablet:items-center tablet:justify-between">
      <Typography as="h2" variant="section" id="positions-title">
        Состав заявки
        <Typography variant="caption" className="ml-1.5 text-muted">{positions.length}</Typography>
      </Typography>
      {showOffers && (
        <Typography variant="caption" className="flex items-center gap-1.5 text-muted">
          <Truck size={20} className="shrink-0" aria-hidden="true" />
          Сроки отгрузки в рабочих днях после оплаты
        </Typography>
      )}
    </div>

    <OrderPositionsTable positions={positions} showOffers={showOffers} labelledBy="positions-title" />

    <div className="flex justify-between gap-3 border-t py-5 text-summary-compact tablet:text-summary">
      <span>{subtotal ? `Итого за ${formatPositionCount(subtotal.count)}` : "Стоимость уточняется"}</span>
      {subtotal && <strong>{formatRubles(subtotal.kopecks)}</strong>}
    </div>
  </section>
);
