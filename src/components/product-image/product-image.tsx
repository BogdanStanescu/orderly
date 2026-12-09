import { PRODUCT_IMAGE_SIZES } from "@/constants/images";
import { imageSourceSet } from "@/lib/image-sources";
import type { ProductImageProps } from "./product-image.types";

// Responsive, lazy by default, and square so the layout doesn't jump while it loads.
export const ProductImage = ({
  image,
  isEager = false,
  className = "",
}: ProductImageProps) => (
  <img
    src={image.url}
    srcSet={imageSourceSet(image.url)}
    sizes={PRODUCT_IMAGE_SIZES}
    alt={image.alt}
    width={480}
    height={480}
    loading={isEager ? "eager" : "lazy"}
    fetchPriority={isEager ? "high" : "auto"}
    decoding="async"
    className={`aspect-square w-full bg-line object-cover ${className}`}
  />
);
