import type { AuthStoreType, User } from "@/types/authStoreTypes";
import { create } from "zustand";

export const useAuthStore = create<AuthStoreType>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user: User | null) => set({ user, isAuthenticated: !!user }),
  logoutUser: () =>
    set({
      isAuthenticated: false,
      user: null,
    }),
}));
