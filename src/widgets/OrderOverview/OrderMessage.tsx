import type { Order } from "@entities/order";
import { Typography } from "@shared/ui";
import { getOrderMessage } from "./lib/model";

type OrderMessageProps = {
  order: Order;
  count: number;
};

export const OrderMessage = ({ order, count }: OrderMessageProps) => {
  const { title, description, pending } = getOrderMessage(order, count);

  return (
    <div>
      <Typography as="h2" variant="heading">{title}</Typography>
      <p className="mt-3 max-w-[62ch]">
        {pending && (
          <>
            Подбираем товар по запросу{" "}
            <a href={`#position-${pending.id}`} className="font-emphasis underline underline-offset-3">
              {pending.request}
            </a>.{" "}
          </>
        )}
        {description}
      </p>
    </div>
  );
};
