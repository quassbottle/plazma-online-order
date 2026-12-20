import { formatSelectionProgress, type Order, type PaymentStatus } from "@entities/order";

export const paymentLabels: Record<PaymentStatus, string> = {
  paid: "Счёт оплачен",
  unpaid: "Счёт не оплачен",
};

export function getOrderMessage({ id, status, positions }: Order, count: number) {
  const pending = positions.find(position => !position.offer);

  switch (status) {
    case "received":
      return {
        title: "Заявка получена",
        description: "Мы получили вашу заявку. Дальше проверим наличие и цены у поставщиков. От вас пока ничего не требуется.",
      };
    case "matching":
      return {
        title: formatSelectionProgress(count, positions.length),
        description: "Отправим предложение на согласование. Пока от вас ничего не требуется.",
        pending,
      };
    case "review":
      return {
        title: pending ? "Часть заявки готова к согласованию" : "Предложение готово",
        description: [
          pending ? "Остальные товары ещё подбираем." : "Проверьте товары.",
          `Ответьте менеджеру в переписке по заявке № ${id}. Подтвердите предложение или напишите, что нужно изменить.`,
        ].join(" "),
      };
  }
}
