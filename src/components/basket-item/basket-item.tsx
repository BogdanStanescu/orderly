import { Minus, Plus, Trash2 } from "lucide-react";
import { BASKET_IMAGE_SIZES } from "@/constants/images";
import { formatPrice } from "@/lib/format-price";
import { imageSourceSet } from "@/lib/image-sources";
import type { BasketItemProps } from "./basket-item.types";

const STEPPER_BUTTON_CLASS_NAME =
  "flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-brand-50 hover:text-brand-700";

// One line per product. On narrow screens the quantity, total and remove button wrap under the name.
export const BasketItem = ({
  name,
  priceInCents,
  quantity,
  image,
  onIncrease,
  onDecrease,
  onRemove,
}: BasketItemProps) => (
  <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
    <div className="flex min-w-0 flex-1 basis-56 items-center gap-4">
      <img
        src={image.url}
        srcSet={imageSourceSet(image.url)}
        sizes={BASKET_IMAGE_SIZES}
        alt={image.alt}
        width={80}
        height={80}
        loading="lazy"
        decoding="async"
        className="size-20 shrink-0 rounded-xl bg-line object-cover"
      />

      <div className="min-w-0">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-muted">
          {quantity > 1
            ? `${quantity} × ${formatPrice(priceInCents)}`
            : formatPrice(priceInCents)}
        </p>
      </div>
    </div>

    <div className="ml-auto flex items-center gap-3">
      {onIncrease && onDecrease && (
        <div className="flex items-center gap-1 rounded-xl border border-line p-1">
          <button
            type="button"
            onClick={onDecrease}
            aria-label={`Remove one ${name}`}
            className={STEPPER_BUTTON_CLASS_NAME}
          >
            <Minus aria-hidden className="size-4" />
          </button>
          <span
            aria-live="polite"
            className="w-6 text-center text-sm font-semibold tabular-nums"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={onIncrease}
            aria-label={`Add one more ${name}`}
            className={STEPPER_BUTTON_CLASS_NAME}
          >
            <Plus aria-hidden className="size-4" />
          </button>
        </div>
      )}

      <p className="w-24 text-right font-semibold tabular-nums">
        {formatPrice(priceInCents * quantity)}
      </p>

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
    </div>
  </li>
);
