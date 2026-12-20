import type { Order, OrderApi } from "@entities/order";

export function createOrderApi(orders: readonly Order[]): OrderApi {
  const records = new Map(orders.map(order => [order.id, structuredClone(order)]));

  return {
    async getOrder(id) {
      const order = records.get(id);
      return order ? structuredClone(order) : null;
    },
  };
}
