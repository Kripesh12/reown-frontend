import { create } from "zustand";

interface LoginModalState {
  isOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

interface LogoutModalState {
  isOpen: boolean;
  openLogoutModal: () => void;
  closeLogoutModal: () => void;
}

export const useLoginModalStore = create<LoginModalState>((set) => ({
  isOpen: false,
  openLoginModal: () => set({ isOpen: true }),
  closeLoginModal: () => set({ isOpen: false }),
}));

export const useLogoutModalStore = create<LogoutModalState>((set) => ({
  isOpen: false,
  openLogoutModal: () => set({ isOpen: true }),
  closeLogoutModal: () => set({ isOpen: false }),
}));
