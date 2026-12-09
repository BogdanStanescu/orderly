export interface GroupedLine<Item> {
  item: Item;
  quantity: number;
}

// Collapses repeated entries into one line per key, in the order each first appears.
export const groupItems = <Item>(
  items: Item[],
  keyOf: (item: Item) => string,
) => {
  const lines = new Map<string, GroupedLine<Item>>();

  items.forEach((item) => {
    const key = keyOf(item);
    const line = lines.get(key);

    if (line) {
      line.quantity += 1;
    } else {
      lines.set(key, { item, quantity: 1 });
    }
  });

  return [...lines.values()];
};
