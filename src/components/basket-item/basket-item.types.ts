import type { ProductImage } from "@/types/product";

export interface BasketItemProps {
  name: string;
  priceInCents: number;
  image: Pick<ProductImage, "url" | "alt">;
  onRemove?: () => void;
}
