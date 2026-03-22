import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  first_name: string
  last_name: string
  username: string
  email: string
  avatar_url: string | null
  created_at: string
  updated_at: string
}

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null

  setAuth: (user: User, token: string) => void
  setUser: (user: User) => void
  logout: () => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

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
