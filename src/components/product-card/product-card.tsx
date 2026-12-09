import { Plus } from "lucide-react";
import { CARD_CLASS_NAME, PRIMARY_BUTTON_CLASS_NAME } from "@/constants/styles";
import { useStore } from "@/hooks/use-store";
import { formatPrice } from "@/lib/format-price";
import { ProductImage } from "@/components/product-image/product-image";
import { Rating } from "@/components/rating/rating";
import type { ProductCardProps } from "./product-card.types";

export const ProductCard = ({ product, isImageEager }: ProductCardProps) => {
  const { dispatch } = useStore();

  return (
    <article
      className={`${CARD_CLASS_NAME} flex flex-col overflow-hidden transition-shadow hover:shadow-lg`}
    >
      <ProductImage image={product.image} isEager={isImageEager} />

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm leading-relaxed text-muted">
          {product.description}
        </p>
        <Rating rating={product.rating} />

        <div className="mt-auto flex flex-col gap-3 pt-3">
          <span className="text-lg font-bold">
            {formatPrice(product.priceInCents)}
          </span>
          <button
            type="button"
            onClick={() =>
              dispatch({ type: "addToBasket", productId: product.id })
            }
            className={`${PRIMARY_BUTTON_CLASS_NAME} w-full whitespace-nowrap`}
          >
            <Plus aria-hidden className="size-4" />
            Add to basket
          </button>
        </div>
      </div>
    </article>
  );
};
