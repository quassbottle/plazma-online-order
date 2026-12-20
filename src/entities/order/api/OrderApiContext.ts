import { createContext, useContext } from "react";
import type { OrderApi } from "./orderApi";

export const OrderApiContext = createContext<OrderApi | null>(null);

export function useOrderApi() {
  const api = useContext(OrderApiContext);
  if (!api) throw new Error("Для загрузки заявки нужен OrderApiContext.");
  return api;
}
