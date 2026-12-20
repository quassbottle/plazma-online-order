import { useState } from "react";
import { createOrderApi } from "../mocks/createOrderApi";
import { examples } from "../mocks/order";
import type { OrderStatus } from "@entities/order";

export function useDemoOrder() {
  const [demo] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const example = params.get("demo");
    const scenario: OrderStatus = example === "received" || example === "review" ? example : "matching";
    const order = examples[scenario];

    return {
      scenario,
      api: createOrderApi([order]),
      orderId: Number(params.get("orderId") ?? order.id),
    };
  });

  return demo;
}
