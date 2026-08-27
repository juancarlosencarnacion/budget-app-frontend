import { create } from "zustand";
// import type { User } from "../types/auth.types";

interface AuthState {
  token: string | null;
  // user: User | null;
  // user: string
  isAuthenticated: boolean;

  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("token"),
  // user: null,
  isAuthenticated: !!localStorage.getItem("token"),

  login: (token) => {
    localStorage.setItem("token", token);
    set({ token, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, isAuthenticated: false });
  },
}));
