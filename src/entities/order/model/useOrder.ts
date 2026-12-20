import { useEffect, useState } from "react";
import { useOrderApi, type OrderApi } from "../api";
import type { Order } from "./types";

type OrderResult =
  | { status: "loading" | "notFound" | "error" }
  | { status: "ready"; order: Order };

type OrderResponse = {
  api: OrderApi;
  id: number;
  result: OrderResult;
};

export function useOrder(id: number): OrderResult {
  const api = useOrderApi();
  const [response, setResponse] = useState<OrderResponse>();

  useEffect(() => {
    let active = true;

    function resolve(result: OrderResult) {
      if (active) setResponse({ api, id, result });
    }

    api.getOrder(id).then(
      order => resolve(order ? { status: "ready", order } : { status: "notFound" }),
      () => resolve({ status: "error" }),
    );

    return () => { active = false; };
  }, [api, id]);

  if (response?.api !== api || response.id !== id) return { status: "loading" };
  return response.result;
}
