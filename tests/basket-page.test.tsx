import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProductCard } from "../src/components/product-card/product-card";
import { findProduct } from "../src/lib/catalog";
import { BasketPage } from "../src/pages/basket/basket-page";
import { StoreProvider } from "../src/state/store-provider";

const mug = findProduct("enamel-mug");

describe("BasketPage", () => {
  it("shows a product added three times as one line with a quantity and a line total", async () => {
    if (!mug) {
      throw new Error("The catalog has no enamel mug.");
    }

    render(
      <MemoryRouter>
        <StoreProvider>
          <ProductCard product={mug} isImageEager={false} />
          <BasketPage />
        </StoreProvider>
      </MemoryRouter>,
    );

    const addToBasket = screen.getByRole("button", { name: "Add to basket" });
    await userEvent.click(addToBasket);
    await userEvent.click(addToBasket);
    await userEvent.click(addToBasket);

    const line = screen.getByRole("listitem");
    expect(within(line).getByText("3 × $12.00")).toBeInTheDocument();
    expect(within(line).getByText("$36.00")).toBeInTheDocument();

    await userEvent.click(
      within(line).getByRole("button", { name: "Add one more Enamel mug" }),
    );
    expect(within(line).getByText("$48.00")).toBeInTheDocument();

    await userEvent.click(
      within(line).getByRole("button", { name: "Remove one Enamel mug" }),
    );
    expect(within(line).getByText("$36.00")).toBeInTheDocument();

    await userEvent.click(
      within(line).getByRole("button", {
        name: "Remove Enamel mug from the basket",
      }),
    );
    expect(screen.getByText("Your basket is empty.")).toBeInTheDocument();
  });
});
