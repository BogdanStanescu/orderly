import type { Product } from "@/types/product";

export interface PaymentFormProps {
  clientSecret: string;
  products: Product[];
  amountInCents: number;
}
