import type {
    AuthResponse,
    LoginPayload,
    RegisterPayload,
    RegisterResponse,
} from "../types";
import { apiService } from "./apiService"


export const authService = {
    register: (data: RegisterPayload) =>
        apiService<RegisterResponse>({
            method: "POST",
            url: "/auth/register",
            data,
        }),

    login: (data: LoginPayload) =>
        apiService<AuthResponse>({
            method: "POST",
            url: "/auth/login",
            data,
        }),

    logout: () =>
        apiService<unknown>({
            method: "POST",
            url: "/auth/logout",
        }),
}
