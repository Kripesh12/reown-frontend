import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Seller {
  id: string;
  fullName: string;
  email: string;
  isVerified: boolean;
  phoneNumber?: string | null;
  rating: string;
}

interface AuthState {
  accessToken?: string;
  refreshToken?: string;
  isAuth: boolean;
  seller: Seller | null;

  setIsAuth: (auth: boolean) => void;
  setAccessToken: (token?: string) => void;
  setRefreshToken: (token?: string) => void;
  setSeller: (seller: Seller | null) => void;

  resetAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: undefined,
      refreshToken: undefined,
      isAuth: false,
      seller: null,

      // setters
      setIsAuth: (auth) => set({ isAuth: auth }),
      setAccessToken: (token) => set({ accessToken: token }),
      setRefreshToken: (token) => set({ refreshToken: token }),
      setSeller: (seller) => set({ seller }),

      // Reset everything
      resetAuth: () =>
        set({
          isAuth: false,
          accessToken: undefined,
          refreshToken: undefined,
          seller: null,
        }),
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        seller: state.seller,
      }),
    }
  )
);
