import { Link, useLocation } from "react-router-dom";
import { NEXT_PAGE_PARAMETER, ROUTES } from "@/constants/routes";
import {
  PAGE_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
} from "@/constants/styles";
import { useOrders } from "@/hooks/use-orders";
import { useStore } from "@/hooks/use-store";
import { isUnsavedPaymentState } from "@/lib/unsaved-payment";
import { EmptyState } from "@/components/empty-state/empty-state";
import { OrderCard } from "@/components/order-card/order-card";

const OrdersPage = () => {
  const { state } = useStore();
  const { orders, hasError } = useOrders(state.user?.id);
  const location = useLocation();
  const unsavedPaymentId = isUnsavedPaymentState(location.state)
    ? location.state.unsavedPaymentId
    : null;

  return (
    <div className={`${PAGE_CLASS_NAME} flex flex-col gap-6`}>
      <h1 className="text-2xl font-bold">Your orders</h1>

      {unsavedPaymentId && (
        <p
          role="alert"
          className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          Your payment went through, but we couldn&apos;t save the order to your
          history. Payment reference:{" "}
          <span className="font-mono">{unsavedPaymentId}</span>
        </p>
      )}

      {!state.user && (
        <EmptyState title="Sign in to see your orders.">
          <Link
            to={`${ROUTES.login}?${NEXT_PAGE_PARAMETER}=${ROUTES.orders}`}
            className={PRIMARY_BUTTON_CLASS_NAME}
          >
            Sign in
          </Link>
        </EmptyState>
      )}

      {hasError && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          We couldn&apos;t load your orders. Refresh the page to try again.
        </p>
      )}

      {state.user && !hasError && !orders.length && (
        <EmptyState title="No orders yet.">
          <Link to={ROUTES.home} className={SECONDARY_BUTTON_CLASS_NAME}>
            Browse products
          </Link>
        </EmptyState>
      )}

      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};

export default OrdersPage;
