import { Link } from "react-router-dom";
import { NEXT_PAGE_PARAMETER, ROUTES } from "@/constants/routes";
import { PAGE_CLASS_NAME, PRIMARY_BUTTON_CLASS_NAME, SECONDARY_BUTTON_CLASS_NAME } from "@/constants/styles";
import { useOrders } from "@/hooks/use-orders";
import { useStore } from "@/hooks/use-store";
import { EmptyState } from "@/components/empty-state/empty-state";
import { OrderCard } from "@/components/order-card/order-card";

const OrdersPage = () => {
  const { state } = useStore();
  const orders = useOrders(state.user?.id);

  return (
    <div className={`${PAGE_CLASS_NAME} flex flex-col gap-6`}>
      <h1 className="text-2xl font-bold">Your orders</h1>

      {!state.user && (
        <EmptyState title="Sign in to see your orders.">
          <Link to={`${ROUTES.login}?${NEXT_PAGE_PARAMETER}=${ROUTES.orders}`} className={PRIMARY_BUTTON_CLASS_NAME}>
            Sign in
          </Link>
        </EmptyState>
      )}

      {state.user && !orders.length && (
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
