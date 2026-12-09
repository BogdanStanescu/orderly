import { useEffect, useState } from "react";
import { PAYMENTS_ENDPOINT } from "@/constants/store";

interface PaymentIntentState {
  clientSecret: string | null;
  error: string | null;
}

// Asks the server to price the basket and open a Stripe payment for it.
export const usePaymentIntent = (productIds: string[]) => {
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntentState>({
    clientSecret: null,
    error: null,
  });
  const basketKey = productIds.join(",");

  useEffect(() => {
    if (!basketKey) {
      return;
    }

    const controller = new AbortController();

    fetch(PAYMENTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productIds: basketKey.split(",") }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const body = await response.json();

        setPaymentIntent(
          response.ok
            ? { clientSecret: body.clientSecret, error: null }
            : { clientSecret: null, error: body.error },
        );
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") {
          setPaymentIntent({
            clientSecret: null,
            error:
              "We couldn't reach the payment server. Try again in a moment.",
          });
        }
      });

    return () => controller.abort();
  }, [basketKey]);

  return paymentIntent;
};
