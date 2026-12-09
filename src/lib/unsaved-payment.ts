export interface UnsavedPaymentState {
  unsavedPaymentId: string;
}

// Router state is untyped, so the orders page checks its shape before using it.
export const isUnsavedPaymentState = (
  value: unknown,
): value is UnsavedPaymentState =>
  typeof value === "object" &&
  value !== null &&
  "unsavedPaymentId" in value &&
  typeof value.unsavedPaymentId === "string";
