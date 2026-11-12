import { create } from "zustand";

// Chỉnh các thuộc tính cho khớp dữ liệu API /auth/me
export interface AuthUser {
  userId: number;
  username: string;
  fullname: string;
  roles: string[];
}

type AuthState = {
  user: AuthUser | null;
  setUser: (user: AuthUser) => void;
  clearUser: () => void;
  can: (role: string) => boolean;
};

export const useAuthStore = create<AuthState>((set,get) => ({
  user: null,

  setUser: (user) => set({ user }),

  clearUser: () => set({ user: null }),

  can: (role) => {
    const user = get().user;
    return user?.roles.includes(role) ?? false;
  },
}));