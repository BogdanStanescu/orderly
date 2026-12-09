import { describe, expect, it } from "vitest";
import { isUnsavedPaymentState } from "../src/lib/unsaved-payment";

describe("isUnsavedPaymentState", () => {
  it("accepts router state that carries a payment reference", () => {
    expect(isUnsavedPaymentState({ unsavedPaymentId: "pi_123" })).toBe(true);
  });

  it.each([null, undefined, "pi_123", {}, { unsavedPaymentId: 42 }])(
    "ignores anything else: %o",
    (state) => {
      expect(isUnsavedPaymentState(state)).toBe(false);
    },
  );
});
