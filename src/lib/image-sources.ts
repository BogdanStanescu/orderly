import {
  LARGEST_WIDTH_SUFFIX,
  PRODUCT_IMAGE_WIDTHS,
} from "../constants/images";

// Catalog URLs point at the largest photo; the smaller ones only differ in the width suffix.
export const imageSourceSet = (url: string) =>
  PRODUCT_IMAGE_WIDTHS.map(
    (width) =>
      `${url.replace(LARGEST_WIDTH_SUFFIX, `-${width}.webp`)} ${width}w`,
  ).join(", ");
