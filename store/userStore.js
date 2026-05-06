import { create } from "zustand";

export const useUserStore = create((set) => ({
  users: [],
  total: 0,

  fetchUsers: async (limit=10, skip=0) => {
    const res = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
    const data = await res.json();

    set({ users: data.users, total: data.total });
  },

  searchUsers: async (q) => {
    const res = await fetch(`https://dummyjson.com/users/search?q=${q}`);
    const data = await res.json();

    set({ users: data.users });
  },
}));