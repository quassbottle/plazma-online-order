import { expect, test } from "vitest";
import { createOrderApi } from "@features/order-demo/mocks/createOrderApi";
import { demoOrder, examples } from "@features/order-demo/mocks/order";
import { getOrderSubtotal } from "@entities/order/lib/getOrderSubtotal";
import { formatPositionCount, formatSelectionProgress, formatShipping } from "@entities/order/lib/formatPosition";

test("чтение второй заявки возвращает её собственные данные", async () => {
  const second = {
    ...demoOrder,
    id: 42,
    payer: { ...demoOrder.payer, name: "Другой покупатель" },
    positions: [{ ...demoOrder.positions[0], id: 101, request: "Другой товар", quantity: 3 }],
    invoice: null,
  };
  const api = createOrderApi([demoOrder, second]);
  expect(await api.getOrder(second.id)).toEqual(second);
  expect(await api.getOrder(demoOrder.id)).toEqual(demoOrder);
});

test("неизвестная заявка отсутствует", async () => {
  expect(await createOrderApi([]).getOrder(42)).toBeNull();
});

test("чтение возвращает независимую копию", async () => {
  const api = createOrderApi([demoOrder]);
  const order = await api.getOrder(demoOrder.id);
  if (!order) throw new Error("Нет тестовой заявки");
  order.payer.name = "Изменено";
  expect(await api.getOrder(order.id)).toEqual(demoOrder);
});

test("при получении нет счёта и предложений", () => {
  expect(examples.received.invoice).toBeNull();
  expect(examples.received.positions).toHaveLength(10);
  expect(getOrderSubtotal(examples.received.positions)).toBeUndefined();
});

test.each(["matching", "review"] as const)("сценарий %s соответствует учебному PDF", async scenario => {
  const api = createOrderApi([examples[scenario]]);
  const order = await api.getOrder(demoOrder.id);
  if (!order) throw new Error("Нет тестовой заявки");

  expect(order.status).toBe(scenario);
  expect(order.positions).toHaveLength(10);
  expect(order.positions[9]).toMatchObject({ id: 10, offer: null, quantity: 4 });
  expect(order.invoice?.number).toBe("DEMO-853933");
  expect(order.invoice?.paymentStatus).toBe("unpaid");
  expect(getOrderSubtotal(order.positions)).toEqual({ count: 9, kopecks: 13178600 });
});

test.each([
  [1, 1, "1 день"],
  [2, 3, "2–3 дня"],
  [5, 7, "5–7 дней"],
  [11, 12, "11–12 дней"],
  [20, 21, "20–21 день"],
  [22, 24, "22–24 дня"],
] as const)("отгрузка от %i до %i", (min, max, expected) => {
  expect(formatShipping({ min, max })).toBe(expected);
});

test("склонение количества позиций после «за»", () => {
  expect([1, 2, 11, 21].map(formatPositionCount)).toEqual([
    "1 позицию", "2 позиции", "11 позиций", "21 позицию",
  ]);
});

test("склонение количества после «из»", () => {
  expect(formatSelectionProgress(9, 10)).toBe("Подобрано 9 из 10 позиций");
  expect(formatSelectionProgress(1, 21)).toBe("Подобрано 1 из 21 позиции");
});
