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
  it("lists every Wikimedia thumbnail width for the browser to choose from", () => {
    const url = "https://thumb.wikimedia.org/a/ab/Mug.jpg/960px-Mug.jpg";

    expect(imageSourceSet(url)).toBe(
      "https://thumb.wikimedia.org/a/ab/Mug.jpg/330px-Mug.jpg 330w, https://thumb.wikimedia.org/a/ab/Mug.jpg/500px-Mug.jpg 500w, https://thumb.wikimedia.org/a/ab/Mug.jpg/960px-Mug.jpg 960w"
    );
  });
});
