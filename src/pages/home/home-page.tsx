import { useSearchParams } from "react-router-dom";
import { SEARCH_PARAMETER } from "@/constants/routes";
import { EAGER_IMAGE_COUNT } from "@/constants/images";
import { PAGE_CLASS_NAME } from "@/constants/styles";
import { products } from "@/data/products";
import { EmptyState } from "@/components/empty-state/empty-state";
import { ProductCard } from "@/components/product-card/product-card";

export const HomePage = () => {
  const [searchParameters] = useSearchParams();
  const searchTerm = (
    searchParameters.get(SEARCH_PARAMETER) ?? ""
  ).toLowerCase();
  const matchingProducts = products.filter((product) =>
    `${product.name} ${product.description}`.toLowerCase().includes(searchTerm),
  );

  return (
    <div className={PAGE_CLASS_NAME}>
      <section className="mb-10 rounded-3xl bg-gradient-to-br from-brand-700 to-brand-800 px-6 py-12 text-white sm:px-12">
        <h1 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Eight everyday things, from headphones to an enamel mug.
        </h1>
        <p className="mt-3 max-w-xl text-brand-100">
          A demo store built with React, Firebase and Stripe. Fill a basket and
          pay with Stripe&apos;s test card. Nothing is charged or shipped.
        </p>
      </section>

      {matchingProducts.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {matchingProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              isImageEager={index < EAGER_IMAGE_COUNT}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`Nothing matches "${searchParameters.get(SEARCH_PARAMETER)}".`}
        />
      )}
    </div>
  );
};
