import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Buyer {
  id: string;
  fullName: string;
  email: string;
  profileImage: string | null;
  isVerified: boolean;
}

interface AuthState {
  buyer: Buyer | null;
  buyerAccessToken: string | null;
  buyerRefreshToken: string | null;
  isBuyerAuth: boolean;
  setBuyer: (buyer: Buyer | null) => void;
  setIsBuyerAuth: (auth: boolean) => void;
  setBuyerAccessToken: (token: string | null) => void;
  setBuyerRefreshToken: (token: string | null) => void;
  resetBuyerAuth: () => void;
}

export const useBuyerAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      buyer: null,
      buyerAccessToken: null,
      buyerRefreshToken: null,
      isBuyerAuth: false,

      setBuyer: (buyer) => set({ buyer }),
      setIsBuyerAuth: (auth) => set({ isBuyerAuth: auth }),
      setBuyerAccessToken: (token) => set({ buyerAccessToken: token }),
      setBuyerRefreshToken: (token) => set({ buyerRefreshToken: token }),

      resetBuyerAuth: () =>
        set({
          buyer: null,
          isBuyerAuth: false,
          buyerAccessToken: null,
          buyerRefreshToken: null,
        }),
    }),
    {
      name: "buyer-auth-storage",
      partialize: (state) => ({
        buyerAccessToken: state.buyerAccessToken,
        buyerRefreshToken: state.buyerRefreshToken,
        isBuyerAuth: state.isBuyerAuth,
      }),
    }
  )
);
