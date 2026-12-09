import { useEffect, useState } from "react";
import { subscribeToOrders } from "@/lib/orders";
import type { Order } from "@/types/order";

export const useOrders = (userId: string | undefined) => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!userId) {
      return;
    }

    return subscribeToOrders(userId, setOrders);
  }, [userId]);

  return userId ? orders : [];
};
