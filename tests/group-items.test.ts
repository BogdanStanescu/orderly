import { describe, expect, it } from "vitest";
import { groupItems } from "../src/lib/group-items";

describe("groupItems", () => {
  it("collapses repeated entries into one line with a quantity, in the order each first appears", () => {
    expect(
      groupItems(["mug", "camera", "mug", "mug"], (productId) => productId),
    ).toEqual([
      { item: "mug", quantity: 3 },
      { item: "camera", quantity: 1 },
    ]);
  });

  it("returns no lines for an empty list", () => {
    expect(groupItems([], (productId: string) => productId)).toEqual([]);
  });
});
