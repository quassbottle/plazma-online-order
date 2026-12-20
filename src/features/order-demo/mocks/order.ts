import invoiceUrl from "@assets/invoice.pdf";
import type { Invoice, Order, OrderStatus, Payer } from "@entities/order";
import { demoPositions } from "./positions";

const demoOrderId = 853933;

const payer: Payer = {
  name: "ООО Учебный покупатель",
  inn: "0000000000",
  kpp: "000000000",
  address: "Учебный адрес, дом 0",
  email: "buyer@example.com",
};

const invoice: Invoice = {
  number: `DEMO-${demoOrderId}`,
  url: invoiceUrl,
  paymentStatus: "unpaid",
};

export const demoOrder: Order = {
  id: demoOrderId,
  status: "matching",
  payer,
  positions: demoPositions,
  invoice,
};

export const examples = {
  received: {
    ...demoOrder,
    status: "received",
    positions: demoPositions.map(position => ({ ...position, offer: null })),
    invoice: null,
  },
  matching: demoOrder,
  review: { ...demoOrder, status: "review" },
} satisfies Record<OrderStatus, Order>;
