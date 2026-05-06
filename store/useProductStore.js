import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],
  total: 0,

  fetchProducts: async (limit = 10, skip = 0, search = "", category = "") => {
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

    if (search) {
      url = `https://dummyjson.com/products/search?q=${search}`;
    }

    if (category) {
      url = `https://dummyjson.com/products/category/${category}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    set({ products: data.products, total: data.total });
  },
}));