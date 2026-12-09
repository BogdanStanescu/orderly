import { Elements } from "@stripe/react-stripe-js";
import { Navigate } from "react-router-dom";
import { NEXT_PAGE_PARAMETER, ROUTES } from "@/constants/routes";
import { DEMO_DELIVERY_ADDRESS } from "@/constants/store";
import { CARD_CLASS_NAME, PAGE_CLASS_NAME } from "@/constants/styles";
import { useBasketLines } from "@/hooks/use-basket-lines";
import { useBasketProducts } from "@/hooks/use-basket-products";
import { usePaymentIntent } from "@/hooks/use-payment-intent";
import { useStore } from "@/hooks/use-store";
import { priceOrder } from "@/lib/price-order";
import { stripePromise } from "@/lib/stripe-client";
import { BasketItem } from "@/components/basket-item/basket-item";
import { PaymentForm } from "@/components/payment-form/payment-form";

const PaymentPage = () => {
  const { state } = useStore();
  const basketProducts = useBasketProducts();
  const basketLines = useBasketLines();
  const { clientSecret, error } = usePaymentIntent(state.basket);

  if (!state.user) {
    return (
      <Navigate
        to={`${ROUTES.login}?${NEXT_PAGE_PARAMETER}=${ROUTES.payment}`}
        replace
      />
    );
  }

  if (!basketProducts.length) {
    return <Navigate to={ROUTES.basket} replace />;
  }

  return (
    <div
      className={`${PAGE_CLASS_NAME} grid items-start gap-6 lg:grid-cols-[1fr_380px]`}
    >
      <section className={`${CARD_CLASS_NAME} px-6 py-2`}>
        <h1 className="border-b border-line py-4 text-xl font-bold">
          Checkout
        </h1>

        <div className="border-b border-line py-4">
          <h2 className="text-sm font-semibold text-muted">Delivery address</h2>
          <p className="mt-1">{state.user.email}</p>
          {DEMO_DELIVERY_ADDRESS.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <ul className="divide-y divide-line">
          {basketLines.map(({ item: product, quantity }) => (
            <BasketItem
              key={product.id}
              name={product.name}
              priceInCents={product.priceInCents}
              quantity={quantity}
              image={product.image}
            />
          ))}
        </ul>
      </section>

      <aside className={`${CARD_CLASS_NAME} p-6`}>
        <h2 className="mb-4 text-lg font-bold">Payment</h2>
        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}
        {clientSecret && (
          <Elements stripe={stripePromise}>
            <PaymentForm
              clientSecret={clientSecret}
              products={basketProducts}
              amountInCents={priceOrder(state.basket)}
            />
          </Elements>
        )}
        {!clientSecret && !error && (
          <p className="text-sm text-muted">Preparing your payment…</p>
        )}
      </aside>
    </div>
  );
};

export default PaymentPage;
