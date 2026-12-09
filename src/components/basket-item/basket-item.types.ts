import type { ProductImage } from "@/types/product";

export interface BasketItemProps {
  name: string;
  priceInCents: number;
  quantity: number;
  image: Pick<ProductImage, "url" | "alt">;
  onIncrease?: () => void;
  onDecrease?: () => void;
  onRemove?: () => void;
}
