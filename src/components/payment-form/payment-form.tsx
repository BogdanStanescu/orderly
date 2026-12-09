import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Lock } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { TEST_CARD_NUMBER } from "@/constants/store";
import { PRIMARY_BUTTON_CLASS_NAME } from "@/constants/styles";
import { useStore } from "@/hooks/use-store";
import { formatPrice } from "@/lib/format-price";
import { saveOrder } from "@/lib/orders";
import type { PaymentFormProps } from "./payment-form.types";

export const PaymentForm = ({
  clientSecret,
  products,
  amountInCents,
}: PaymentFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const [isCardComplete, setIsCardComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const card = elements?.getElement(CardElement);

    if (!stripe || !card || !state.user) {
      return;
    }

    setIsProcessing(true);
    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card },
    });

    if (result.error) {
      setError(result.error.message ?? "The payment didn't go through.");
      setIsProcessing(false);
      return;
    }

    // The card is charged at this point, so the basket empties and the shopper
    // lands on their orders either way; a failed save shows up there as a notice.
    const isSaved = await saveOrder(state.user.id, {
      id: result.paymentIntent.id,
      amountInCents: result.paymentIntent.amount,
      createdAt: result.paymentIntent.created,
      items: products.map((product) => ({
        productId: product.id,
        name: product.name,
        priceInCents: product.priceInCents,
        imageUrl: product.image.url,
      })),
    })
      .then(() => true)
      .catch(() => false);

    dispatch({ type: "emptyBasket" });
    navigate(ROUTES.orders, {
      replace: true,
      state: isSaved ? null : { unsavedPaymentId: result.paymentIntent.id },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="rounded-xl border border-line bg-white px-4 py-3.5 focus-within:border-brand-600">
        <CardElement
          options={{
            hidePostalCode: true,
            style: { base: { fontSize: "16px", color: "#0f172a" } },
          }}
          onChange={(event) => {
            setIsCardComplete(event.complete);
            setError(event.error?.message ?? null);
          }}
        />
      </div>

      <p className="text-sm text-muted">
        Use Stripe&apos;s test card{" "}
        <span className="font-mono text-ink">{TEST_CARD_NUMBER}</span> with any
        future date and any CVC.
      </p>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || !isCardComplete || isProcessing}
        className={PRIMARY_BUTTON_CLASS_NAME}
      >
        <Lock aria-hidden className="size-4" />
        {isProcessing ? "Processing…" : `Pay ${formatPrice(amountInCents)}`}
      </button>
    </form>
  );
};
