import { create } from "zustand";

export const useAuthStore = create((set) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,

  login: async (username, password) => {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      set({ token: data.token });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null });
  },
}));