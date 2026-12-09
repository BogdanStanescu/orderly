import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProductCard } from "../src/components/product-card/product-card";
import { products } from "../src/data/products";
import { useStore } from "../src/hooks/use-store";
import { HomePage } from "../src/pages/home/home-page";
import { StoreProvider } from "../src/state/store-provider";

const BasketCount = () => <p>Basket: {useStore().state.basket.length}</p>;

describe("ProductCard", () => {
  it("adds the product to the basket", async () => {
    render(
      <StoreProvider>
        <ProductCard product={products[0]} isImageEager />
        <BasketCount />
      </StoreProvider>,
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Add to basket" }),
    );

    expect(screen.getByText("Basket: 1")).toBeInTheDocument();
  });

  it("serves responsive images and loads lazily when below the first row", () => {
    render(
      <StoreProvider>
        <ProductCard product={products[0]} isImageEager={false} />
      </StoreProvider>,
    );

    const image = screen.getByRole("img", { name: products[0].name });

    expect(image).toHaveAttribute("loading", "lazy");
    expect(image.getAttribute("srcset")).toContain("320w");
  });
});

describe("HomePage", () => {
  it("shows only the products matching the search", () => {
    render(
      <StoreProvider>
        <MemoryRouter initialEntries={["/?q=mug"]}>
          <HomePage />
        </MemoryRouter>
      </StoreProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Enamel mug" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Smartwatch" }),
    ).not.toBeInTheDocument();
  });
});
