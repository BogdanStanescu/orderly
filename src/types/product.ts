export interface ProductImage {
  url: string;
  alt: string;
  credit: string;
  sourceUrl: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  rating: number;
  image: ProductImage;
}
