export type OrderStatus = "received" | "matching" | "review";
export type PaymentStatus = "unpaid" | "paid";

export type ShippingBusinessDays = {
  min: number;
  max: number;
};

export type SupplierOffer = {
  name: string;
  unitPriceKopecks: number;
  shippingBusinessDays: ShippingBusinessDays | null;
};

export type OrderPosition = {
  id: number;
  request: string;
  quantity: number;
  unit: "piece";
  offer: SupplierOffer | null;
};

export type Payer = {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
};

export type Invoice = {
  number: string;
  url: string;
  paymentStatus: PaymentStatus;
};

export type Order = {
  id: number;
  status: OrderStatus;
  positions: readonly OrderPosition[];
  payer: Payer;
  invoice: Invoice | null;
};

export type OrderSubtotal = {
  count: number;
  kopecks: number;
};
