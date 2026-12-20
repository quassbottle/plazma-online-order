import type { Order } from "../model/types";

export type OrderApi = {
  getOrder(id: number): Promise<Order | null>;
};
