import type { OrderPosition, ShippingBusinessDays } from "../model/types";

const plural = new Intl.PluralRules("ru");
const units = { piece: "шт." };

export function formatQuantity({ quantity, unit }: OrderPosition) {
  return `${quantity} ${units[unit]}`;
}

export function formatShipping({ min, max }: ShippingBusinessDays) {
  const form = plural.select(max);
  const days = form === "one" ? "день" : form === "few" ? "дня" : "дней";
  return `${min === max ? max : `${min}–${max}`} ${days}`;
}

export function formatPositionCount(count: number) {
  const form = plural.select(count);
  const noun = form === "one" ? "позицию" : form === "few" ? "позиции" : "позиций";
  return `${count} ${noun}`;
}

export function formatSelectionProgress(matched: number, total: number) {
  const noun = plural.select(total) === "one" ? "позиции" : "позиций";
  return `Подобрано ${matched} из ${total} ${noun}`;
}
