import { CARD_CLASS_NAME } from "@/constants/styles";
import { formatOrderDate } from "@/lib/format-date";
import { formatPrice } from "@/lib/format-price";
import { groupItems } from "@/lib/group-items";
import { BasketItem } from "@/components/basket-item/basket-item";
import type { OrderCardProps } from "./order-card.types";

export const OrderCard = ({ order }: OrderCardProps) => (
  <article className={`${CARD_CLASS_NAME} p-6`}>
    <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
      <h2 className="font-semibold">{formatOrderDate(order.createdAt)}</h2>
      <p className="font-mono text-xs text-muted">{order.id}</p>
    </header>

    <ul className="divide-y divide-line">
      {groupItems(order.items, (item) => item.productId).map(
        ({ item, quantity }) => (
          <BasketItem
            key={item.productId}
            name={item.name}
            priceInCents={item.priceInCents}
            quantity={quantity}
            image={{ url: item.imageUrl, alt: item.name }}
          />
        ),
      )}
    </ul>

    <p className="border-t border-line pt-4 text-right font-semibold">
      Total {formatPrice(order.amountInCents)}
    </p>
  </article>
);
