import { useEffect, useState } from "react";
import { subscribeToOrders } from "@/lib/orders";
import type { Order } from "@/types/order";

export const useOrders = (userId: string | undefined) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!userId) {
      return;
    }

    return subscribeToOrders(
      userId,
      (nextOrders) => {
        setOrders(nextOrders);
        setHasError(false);
      },
      () => setHasError(true),
    );
  }, [userId]);

  return { orders: userId ? orders : [], hasError };
};
