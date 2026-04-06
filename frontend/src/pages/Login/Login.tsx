import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useAuth } from '../../hooks'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

const Login = () => {
    const [form, setForm] = useState({
        username: "",
        password: ""
    })
    const [fieldError, setFieldError] = useState<string | null>(null)
    const { login, loginLoading, loginError } = useAuth()
    const navigate = useNavigate()
    const clearError = useAuthStore((s) => s.clearError)
    const globalError = useAuthStore((s) => s.error)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFieldError(null)
        clearError()

        if (!form.username.trim() || !form.password.trim()) {
            setFieldError('Username and password are required.')
            return
        }

        if (form.password.length < 8) {
            setFieldError('Password must be at least 8 characters.')
            return
        }

        login.mutate(form, {
            onSuccess: () => {
                navigate('/rooms')
            },
        })
    }

    const loginErrorMessage = loginError
        ? getApiErrorMessage(loginError, 'Unable to log in. Please try again.')
        : null

    return (
        <div className='container min-h-screen flex items-center justify-center'>
            <div className='w-full max-w-md rounded-2xl bg-bg-secondary/80 px-8 py-10 shadow-xl shadow-black/30 border border-hr/60'>
                <div className='mb-8 text-center space-y-2'>
                    <h1 className='text-3xl font-semibold tracking-tight text-text-primary'>
                        Welcome back
                    </h1>
                    <p className='text-sm text-text-secondary'>
                        Login to continue exploring your saved vibes.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className='space-y-6'>
                    <div className='space-y-4'>
                        <div className='text-left space-y-1'>
                            <label className='block text-sm font-medium text-text-secondary'>
                                Username
                            </label>
                            <input
                                type='text'
                                placeholder='Enter your username'
                                name='username'
                                value={form.username}
                                onChange={handleChange}
                                required={true}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>

                        <div className='text-left space-y-1'>
                            <label className='block text-sm font-medium text-text-secondary'>
                                Password
                            </label>
                            <input
                                type='password'
                                placeholder='Enter your password'
                                name='password'
                                value={form.password}
                                onChange={handleChange}
                                required={true}
                                minLength={8}
                                maxLength={16}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>
                    </div>

                    {fieldError && (
                        <p className='text-sm text-danger'>
                            {fieldError}
                        </p>
                    )}
                    {loginErrorMessage && !fieldError && (
                        <p className='text-sm text-danger'>
                            {loginErrorMessage}
                        </p>
                    )}
                    {globalError && !fieldError && !loginErrorMessage && (
                        <p className='text-sm text-danger'>
                            {globalError}
                        </p>
                    )}

                    <div className='flex items-center justify-between text-sm'>
                        <button
                            type='button'
                            onClick={() => navigate('/forgot-password')}
                            className='text-text-secondary hover:text-text-primary underline-offset-2 hover:underline'
                        >
                            Forgot password?
                        </button>
                    </div>

                    <button
                        type='submit'
                        disabled={loginLoading}
                        className='w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white hover:bg-blue/90 disabled:opacity-60 disabled:cursor-not-allowed transition focus:outline-none focus:ring-2 focus:ring-blue focus:ring-offset-2 focus:ring-offset-bg-secondary'
                    >
                        {loginLoading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className='mt-6 text-center text-sm text-text-secondary'>
                    Don&apos;t have an account?{' '}
                    <Link to='/register' className='font-medium text-blue hover:underline'>
                        Register
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login