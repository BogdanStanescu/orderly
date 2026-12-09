// Each photo in public/products comes in these square widths; the browser picks the smallest that fits.
export const PRODUCT_IMAGE_WIDTHS = [320, 480, 720];

// A card is the full width on phones, half on small tablets, and a quarter of a
// 1200px grid on desktop.
export const PRODUCT_IMAGE_SIZES =
  "(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw";

// Basket and order thumbnails are 80px squares.
export const BASKET_IMAGE_SIZES = "80px";

// The first row is visible straight away, so those images load eagerly.
export const EAGER_IMAGE_COUNT = 4;

const LARGEST_WIDTH = PRODUCT_IMAGE_WIDTHS[PRODUCT_IMAGE_WIDTHS.length - 1];

export const LARGEST_WIDTH_SUFFIX = `-${LARGEST_WIDTH}.webp`;
