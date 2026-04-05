import {
    useQuery,
    useQueryClient,
    useMutation
} from '@tanstack/react-query'
import { authService } from '../services/authService'
import { useAuthStore } from '../store/authStore'

export const useAuth = () => {
    const setAuth = useAuthStore((s) => s.setAuth);
    const clearAuth = useAuthStore((s) => s.logout);

    const register = useMutation({
        mutationFn: authService.register,
        onSuccess: (data: any) => {
            console.log(data);
        }
    })

    const login = useMutation({
        mutationFn: authService.login,
        onSuccess: (data: any) => {
            const {user, accessToken} = data;
            setAuth(user, accessToken);
        }
    })

    const logout = useMutation({
        mutationFn: authService.logout,
        onSuccess: () => {
            clearAuth();
        }
    })

    return {
        register,
        login,
        logout,

        loginLoading: login.isPending,
        registerLoading: register.isPending,
      
        loginError: login.error,
        registerError: register.error
    }
}