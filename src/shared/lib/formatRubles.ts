const numberFormat = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
});

export const formatRubles = (kopecks: number) =>
  `${numberFormat.format(kopecks / 100)} ₽`;
