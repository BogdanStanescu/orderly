import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import {
  CARD_CLASS_NAME,
  PAGE_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
} from "@/constants/styles";
import { useBasketLines } from "@/hooks/use-basket-lines";
import { useStore } from "@/hooks/use-store";
import { formatPrice } from "@/lib/format-price";
import { priceOrder } from "@/lib/price-order";
import { BasketItem } from "@/components/basket-item/basket-item";
import { EmptyState } from "@/components/empty-state/empty-state";

export const BasketPage = () => {
  const { state, dispatch } = useStore();
  const basketLines = useBasketLines();

  if (!basketLines.length) {
    return (
      <div className={PAGE_CLASS_NAME}>
        <EmptyState title="Your basket is empty.">
          <Link to={ROUTES.home} className={SECONDARY_BUTTON_CLASS_NAME}>
            Browse products
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div
      className={`${PAGE_CLASS_NAME} grid items-start gap-6 lg:grid-cols-[1fr_320px]`}
    >
      <section className={`${CARD_CLASS_NAME} px-6 py-2`}>
        <h1 className="border-b border-line py-4 text-xl font-bold">
          Your basket
        </h1>
        <ul className="divide-y divide-line">
          {basketLines.map(({ item: product, quantity }) => (
            <BasketItem
              key={product.id}
              name={product.name}
              priceInCents={product.priceInCents}
              quantity={quantity}
              image={product.image}
              onIncrease={() =>
                dispatch({ type: "addToBasket", productId: product.id })
              }
              onDecrease={() =>
                dispatch({ type: "removeOneFromBasket", productId: product.id })
              }
              onRemove={() =>
                dispatch({
                  type: "removeProductFromBasket",
                  productId: product.id,
                })
              }
            />
          ))}
        </ul>
      </section>

      <aside className={`${CARD_CLASS_NAME} flex flex-col gap-4 p-6`}>
        <div className="flex items-baseline justify-between">
          <span className="text-muted">
            Subtotal ({state.basket.length} items)
          </span>
          <span className="text-xl font-bold">
            {formatPrice(priceOrder(state.basket))}
          </span>
        </div>
        <Link to={ROUTES.payment} className={PRIMARY_BUTTON_CLASS_NAME}>
          Go to checkout
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </aside>
    </div>
  );
};
