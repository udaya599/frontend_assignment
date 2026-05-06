import { create } from "zustand";

export const useCartStore = create((set) => ({
  cart: [],
  addToCart: (p) => set((s) => ({ cart: [...s.cart, p] })),
  removeFromCart: (id) =>
    set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),
}));