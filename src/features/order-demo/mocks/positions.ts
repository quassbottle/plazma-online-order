import type { OrderPosition } from "@entities/order";

export const demoPositions: readonly OrderPosition[] = [
  {
    id: 1,
    request: "Труба НПВХ для наружной канализации SN4 Ду110, 3 м",
    quantity: 8,
    unit: "piece",
    offer: {
      name: "Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм",
      unitPriceKopecks: 203800,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 2,
    request: "Труба НПВХ SN4 Ду110, 2 м",
    quantity: 32,
    unit: "piece",
    offer: {
      name: "Труба ПВХ для наружной канализации DN110 SN4, 2000 мм",
      unitPriceKopecks: 90500,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 3,
    request: "Отвод DN110 45°",
    quantity: 12,
    unit: "piece",
    offer: {
      name: "Отвод ПВХ для наружной канализации DN110, 45°",
      unitPriceKopecks: 41000,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 4,
    request: "Отвод DN110 87°",
    quantity: 10,
    unit: "piece",
    offer: {
      name: "Отвод ПВХ для наружной канализации DN110, 87°",
      unitPriceKopecks: 45500,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 5,
    request: "Тройник DN110 45°",
    quantity: 6,
    unit: "piece",
    offer: {
      name: "Тройник ПВХ для наружной канализации DN110, 45°",
      unitPriceKopecks: 98000,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 6,
    request: "Муфта DN110",
    quantity: 14,
    unit: "piece",
    offer: {
      name: "Муфта ПВХ соединительная для наружной канализации DN110",
      unitPriceKopecks: 26500,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 7,
    request: "Заглушка DN110",
    quantity: 8,
    unit: "piece",
    offer: {
      name: "Заглушка ПВХ для наружной канализации DN110",
      unitPriceKopecks: 19000,
      shippingBusinessDays: { min: 2, max: 3 },
    },
  },
  {
    id: 8,
    request: "Труба DN160, 3 м",
    quantity: 10,
    unit: "piece",
    offer: {
      name: "Труба ПВХ для наружной канализации DN160 SN4, 3000 мм",
      unitPriceKopecks: 487000,
      shippingBusinessDays: { min: 5, max: 7 },
    },
  },
  {
    id: 9,
    request: "Клапан обратный DN110",
    quantity: 2,
    unit: "piece",
    offer: {
      name: "Клапан обратный канализационный DN110",
      unitPriceKopecks: 862100,
      shippingBusinessDays: { min: 5, max: 7 },
    },
  },
  {
    id: 10,
    request: "Тройник DN160/110 45°",
    quantity: 4,
    unit: "piece",
    offer: null,
  },
];
