import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,

  login: async (username, password) => {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    set({ user: data, token: data.token });
    localStorage.setItem("token", data.token);
  },

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem("token");
  },
}));