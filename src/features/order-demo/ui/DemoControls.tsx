import { orderSteps, type OrderStatus } from "@entities/order";
import { Typography } from "@shared/ui";

export const DemoControls = ({ scenario }: { scenario: OrderStatus }) => (
  <>
    <Typography variant="caption">Учебный макет · Посмотреть другой этап</Typography>
    <nav aria-label="Примеры состояний заявки" className="flex flex-wrap gap-3 text-caption">
      {orderSteps.map(([key, label]) => (
        <a
          key={key}
          href={`?demo=${key}`}
          aria-current={scenario === key ? "page" : undefined}
          className="underline underline-offset-3 aria-current-page:font-semibold aria-current-page:no-underline"
        >
          {label}
        </a>
      ))}
    </nav>
  </>
);
