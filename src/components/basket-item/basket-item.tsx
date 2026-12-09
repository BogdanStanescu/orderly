import { Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/format-price";
import type { BasketItemProps } from "./basket-item.types";
import { BASKET_IMAGE_SIZES } from "@/constants/images";
import { imageSourceSet } from "@/lib/image-sources";

export const BasketItem = ({ name, priceInCents, image, onRemove }: BasketItemProps) => (
  <li className="flex items-center gap-4 py-4">
    <img src={image.url} srcSet={imageSourceSet(image.url)} sizes={BASKET_IMAGE_SIZES} alt={image.alt} width={80} height={80} loading="lazy" decoding="async" className="size-20 shrink-0 rounded-xl bg-line object-cover" />

    <div className="min-w-0 flex-1">
      <p className="font-semibold">{name}</p>
      <p className="text-sm text-muted">{formatPrice(priceInCents)}</p>
    </div>

    {onRemove && (
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${name} from the basket`}
        className="rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 aria-hidden className="size-4" />
      </button>
    )}
  </li>
);
