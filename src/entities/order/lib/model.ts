import type { OrderStatus } from "../model/types";

export const orderStatusLabels: Record<OrderStatus, string> = {
  received: "Получена",
  matching: "Подбор товаров",
  review: "Согласование",
};

export const orderSteps = Object.entries(orderStatusLabels);
