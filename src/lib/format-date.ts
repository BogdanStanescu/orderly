import { LOCALE } from "../constants/money";

const dateFormat = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: "long",
  timeStyle: "short",
});

const MILLISECONDS_PER_SECOND = 1000;

export const formatOrderDate = (createdAtInSeconds: number) =>
  dateFormat.format(new Date(createdAtInSeconds * MILLISECONDS_PER_SECOND));
