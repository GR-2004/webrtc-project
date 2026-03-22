import { Navigate, Outlet } from "react-router-dom"
import { selectIsAuthenticated, useAuthStore } from "../store/authStore"

const AuthLayout = () => {
    const isAuthenticated = useAuthStore(selectIsAuthenticated);
    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }
    return (
        <div className="auth-layout">
            <Outlet />
        </div>
    )
}

export default AuthLayout