import { describe, expect, it } from "vitest";
import { formatPrice } from "../src/lib/format-price";
import { imageSourceSet } from "../src/lib/image-sources";

describe("formatPrice", () => {
  it("turns cents into dollars", () => {
    expect(formatPrice(1200)).toBe("$12.00");
    expect(formatPrice(19900)).toBe("$199.00");
  });
});

describe("imageSourceSet", () => {
  it("lists every photo width for the browser to choose from", () => {
    const url = "/products/enamel-mug-720.jpg";

    expect(imageSourceSet(url)).toBe(
      "/products/enamel-mug-320.jpg 320w, /products/enamel-mug-480.jpg 480w, /products/enamel-mug-720.jpg 720w"
    );
  });
});
