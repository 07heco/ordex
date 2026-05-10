import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface UserState {
  user: User | null;
  token: string | null;
  isLogin: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLogin: false,
      setUser: (user) =>
        set({
          user,
          isLogin: !!user,
        }),
      setToken: (token) =>
        set({
          token,
          isLogin: !!token,
        }),
      logout: () =>
        set({
          user: null,
          token: null,
          isLogin: false,
        }),
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isLogin: state.isLogin,
      }),
    }
  )
);
