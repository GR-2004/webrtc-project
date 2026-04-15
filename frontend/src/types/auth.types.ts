import type { User } from "./user.types";

export interface LoginPayload {
    username: string
    password: string
}
  
export interface RegisterPayload {
    first_name: string
    last_name: string
    username: string
    email: string
    password: string
}
  
export interface AuthResponse {
    accessToken: string
    user: User
}

export interface RegisterResponse {
    user: User
}

export interface AuthState {
    user: User | null
    token: string | null
    isLoading: boolean
    error: string | null
  
    setAuth: (user: User, token: string) => void
    setUser: (user: User) => void
    setToken: (token: string) => void
    logout: () => void
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
    clearError: () => void
}