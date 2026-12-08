import { describe, expect, it } from "vitest";
import cartReducer, { addItem, clearCart, removeItem, setQuantity } from "./cartSlice";

const book = { id: "react", name: "React", price: 100 };

describe("cart reducer", () => {
  it("increments quantity instead of duplicating an existing product", () => {
    const once = cartReducer(undefined, addItem(book));
    const twice = cartReducer(once, addItem(book));

    expect(twice.items).toEqual([{ ...book, quantity: 2 }]);
  });

  it("removes an item when its quantity reaches zero", () => {
    const state = cartReducer(undefined, addItem(book));
    const next = cartReducer(state, setQuantity({ id: book.id, quantity: 0 }));

    expect(next.items).toEqual([]);
  });

  it("removes a selected item and can clear the cart", () => {
    const populated = cartReducer(undefined, addItem(book));
    expect(cartReducer(populated, removeItem(book.id)).items).toEqual([]);
    expect(cartReducer(populated, clearCart()).items).toEqual([]);
  });
});
