import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthState } from '../types';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      setAuth: (user, token) =>
        set({ user, token, error: null }),

      setUser: (user) =>
        set({ user }),

      setToken: (token) =>
        set({ token }),

      logout: () =>
        set({ user: null, token: null, isLoading: false, error: null }),

      setLoading: (isLoading) =>
        set({ isLoading }),

      setError: (error) =>
        set({ error }),

      clearError: () =>
        set({ error: null }),
    }),
    {
      name: 'vibevault-auth',
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
)

export const selectIsAuthenticated = (state: AuthState) =>
  Boolean(state.token && state.user)

export const selectUser = (state: AuthState) => state.user
export const selectToken = (state: AuthState) => state.token
