import { orderSteps, type OrderStatus } from "@entities/order";
import { Typography } from "@shared/ui";

export const OrderHeading = ({ orderId, status }: { orderId: number; status: OrderStatus }) => {
  const activeStep = orderSteps.findIndex(([id]) => id === status);

  return (
    <div className="mb-4.5 flex flex-wrap items-center justify-between gap-4.5 tablet:mb-6.5">
      <Typography as="h1" variant="display">Заявка № {orderId}</Typography>
      <ol aria-label="Статус заявки" className="flex w-full gap-1.25 tablet:w-auto">
        {orderSteps.map(([key, step], index) => (
          <Typography
            key={step}
            as="li"
            variant="step"
            aria-current={key === status ? "step" : undefined}
            className={`grow border-t-4 pt-2 tablet:pr-3 ${
              key === status ? "border-primary font-bold" :
                index < activeStep ? "border-foreground" : "border-border"
            }`}
          >
            {step}
          </Typography>
        ))}
      </ol>
    </div>
  );
};
