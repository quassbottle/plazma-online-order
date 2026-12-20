import type { OrderPosition, OrderSubtotal } from "../model/types";

export const getOrderSubtotal = (positions: readonly OrderPosition[]): OrderSubtotal | undefined => {
  let count = 0;
  let kopecks = 0;

  for (const { offer, quantity } of positions) {
    if (!offer) continue;
    count += 1;
    kopecks += offer.unitPriceKopecks * quantity;
  }

  return count ? { count, kopecks } : undefined;
};
