export interface OrderItem {
  productId: string;
  name: string;
  priceInCents: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  amountInCents: number;
  createdAt: number;
}
