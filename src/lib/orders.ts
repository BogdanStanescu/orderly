import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  type FirestoreDataConverter,
} from "firebase/firestore";
import type { Order } from "../types/order";
import { database } from "./firestore";

// Reads and writes orders with their type, keeping the ID in the document path.
const orderConverter: FirestoreDataConverter<Order> = {
  toFirestore: ({ items, amountInCents, createdAt }: Order) => ({
    items,
    amountInCents,
    createdAt,
  }),
  fromFirestore: (snapshot) => {
    const { items, amountInCents, createdAt } = snapshot.data();

    return { id: snapshot.id, items, amountInCents, createdAt };
  },
};

const ordersOf = (userId: string) =>
  collection(database, "users", userId, "orders").withConverter(orderConverter);

export const saveOrder = (userId: string, order: Order) =>
  setDoc(doc(ordersOf(userId), order.id), order);

export const subscribeToOrders = (
  userId: string,
  onOrders: (orders: Order[]) => void,
  onError: () => void,
) =>
  onSnapshot(
    query(ordersOf(userId), orderBy("createdAt", "desc")),
    (snapshot) =>
      onOrders(snapshot.docs.map((orderDocument) => orderDocument.data())),
    onError,
  );
