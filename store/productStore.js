import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],
  categories: [],

  fetchProducts: async () => {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    set({ products: data.products });
  },

  fetchCategories: async () => {
    const res = await fetch("https://dummyjson.com/products/categories");
    const data = await res.json();
    set({ categories: data });
  },
}));