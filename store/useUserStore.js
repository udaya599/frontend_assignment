import { create } from "zustand";

export const useUserStore = create((set) => ({
  users: [],
  total: 0,

  fetchUsers: async (limit = 10, skip = 0, search = "") => {
    let url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
    if (search) {
      url = `https://dummyjson.com/users/search?q=${search}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    set({ users: data.users, total: data.total });
  },
}));