import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthState {
  isAuthenticated: boolean;
  displayName?: string;
  email?: string;
  roles?: string[];
}

interface AuthStore extends AuthState {
  setAuthState: (state: AuthState) => void;
  resetAuthState: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      displayName: undefined,
      email: undefined,
      roles: [],
      setAuthState: (state) => set({ ...state }),
      resetAuthState: () =>
        set({
          isAuthenticated: false,
          displayName: undefined,
          email: undefined,
          roles: [],
        }),
    }),
    {
      name: "auth-store",
    }
  )
);
