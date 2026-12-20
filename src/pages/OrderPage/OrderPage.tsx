import type { ReactNode } from "react";
import { getOrderSubtotal, useOrder } from "@entities/order";
import { OrderPositions } from "@features/order-positions";
import { OrderOverview, PageLayout } from "@widgets";
import { OrderHeading } from "./ui/OrderHeading";
import { OrderPayer } from "./ui/OrderPayer";
import { messages } from "./lib/model";

type OrderPageProps = {
  orderId: number;
  footer?: ReactNode;
};

export const OrderPage = ({ orderId, footer }: OrderPageProps) => {
  const result = useOrder(orderId);
  if (result.status !== "ready") {
    return (
      <PageLayout footer={footer}>
        <title>Заявка · Комплект</title>
        <p className="pt-6" role="status">{messages[result.status]}</p>
      </PageLayout>
    );
  }

  const { order } = result;
  const subtotal = getOrderSubtotal(order.positions);

  return (
    <PageLayout buyerName={order.payer.name} footer={footer}>
      <title>{`Заявка № ${order.id} · Комплект`}</title>
      <div className="pt-4 tablet:pt-6">
        <p className="mb-3 text-xs text-muted tablet:mb-4 tablet:text-sm">
          Кабинет покупателя <span className="mx-1.5" aria-hidden="true">/</span> Заявка № {order.id}
        </p>
        <OrderHeading orderId={order.id} status={order.status} />
        <OrderOverview order={order} subtotal={subtotal} />
        <OrderPositions positions={order.positions} subtotal={subtotal} showOffers={order.status !== "received"} />
        <OrderPayer payer={order.payer} />
      </div>
    </PageLayout>
  );
};
