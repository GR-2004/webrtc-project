import {
  QueryClientProvider,
  QueryClient
} from '@tanstack/react-query'
import { BrowserRouter, Routes, Route } from "react-router-dom"

import MainLayout from "./layouts/MainLayout"
import AuthLayout from "./layouts/AuthLayout"
import ProtectedRoute from "./routes/ProtectedRoute"

import Home from "./pages/Home/Home"
import Login from "./pages/Login/Login"
import Register from "./pages/Register/Register"
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword"
import Rooms from "./pages/Rooms/Rooms"
import CreateRoom from "./pages/CreateRoom/CreateRoom"
import Room from "./pages/Room/Room"
import Profile from "./pages/Profile/Profile"
import './App.css'

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>

          {/* Main Layout (public + protected pages) */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />

            {/* Protected Pages */}
            <Route element={<ProtectedRoute />}>
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/rooms/:id" element={<Room />} />
              <Route path="/create-room" element={<CreateRoom />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Route>

          {/* Auth Pages */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App