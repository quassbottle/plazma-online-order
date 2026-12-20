import type { Payer } from "@entities/order";

export const messages = {
  loading: "Загрузка заявки…",
  notFound: "Заявка не найдена.",
  error: "Не удалось загрузить заявку.",
};

export const payerFields = [
  ["inn", "ИНН"],
  ["kpp", "КПП"],
  ["address", "Адрес"],
  ["email", "Почта"],
] as const satisfies readonly [keyof Payer, string][];
