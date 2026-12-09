import { CENTS_PER_DOLLAR, CURRENCY, LOCALE } from "../constants/money";

const priceFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY,
});

export const formatPrice = (priceInCents: number) =>
  priceFormat.format(priceInCents / CENTS_PER_DOLLAR);
