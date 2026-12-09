import { LARGEST_WIDTH_SEGMENT, PRODUCT_IMAGE_WIDTHS } from "../constants/images";

// Catalog URLs point at the largest Wikimedia thumbnail; the smaller ones only
// differ in the width segment of the path.
export const imageSourceSet = (url: string) =>
  PRODUCT_IMAGE_WIDTHS.map((width) => `${url.replace(LARGEST_WIDTH_SEGMENT, `/${width}px-`)} ${width}w`).join(", ");
