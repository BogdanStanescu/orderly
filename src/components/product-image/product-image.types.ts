import type { ProductImage as ProductImageData } from "@/types/product";

export interface ProductImageProps {
  image: ProductImageData;
  isEager?: boolean;
  className?: string;
}
