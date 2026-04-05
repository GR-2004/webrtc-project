import axios, { type AxiosRequestConfig } from 'axios';
import { env } from '../config/env';
import { selectToken, useAuthStore } from '../store/authStore';

const api = axios.create({
    baseURL: env.API_BASE_URL,
    withCredentials: true,
})

api.interceptors.request.use((config) => {
    const token = selectToken(useAuthStore.getState())
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const originalRequest = error.config;
        if (
            error.response?.status === 401 && 
            !originalRequest._retry &&
            originalRequest.url !== "/auth/refresh"
        ) {
            originalRequest._retry = true;
            try {
                const res = await api.post("/auth/refresh")
                const newToken = res.data.token;
                useAuthStore.getState().setToken(newToken);
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            } catch (error) {
                useAuthStore.getState().logout();
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
)

export const apiService = async <T = unknown>(config: AxiosRequestConfig): Promise<T> => {
    const response = await api(config);
    return response.data;
};