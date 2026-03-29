import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

const Register = () => {
    const [username, setUsername] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [fieldError, setFieldError] = useState<string | null>(null)

    const navigate = useNavigate()
    const setAuth = useAuthStore((s) => s.setAuth)
    const setLoading = useAuthStore((s) => s.setLoading)
    const setError = useAuthStore((s) => s.setError)
    const clearError = useAuthStore((s) => s.clearError)
    const isLoading = useAuthStore((s) => s.isLoading)
    const globalError = useAuthStore((s) => s.error)

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFieldError(null)
        clearError()

        if (!username.trim() || !email.trim() || !password.trim()) {
            setFieldError('All fields are required.')
            return
        }

        if (!email.includes('@')) {
            setFieldError('Please enter a valid email address.')
            return
        }

        if (password.length < 6) {
            setFieldError('Password must be at least 6 characters.')
            return
        }

        setLoading(true)
        const now = new Date().toISOString()

        try {
            setAuth(
                {
                    id: 'user-2',
                    first_name: 'New',
                    last_name: 'User',
                    username: username.trim(),
                    email: email.trim(),
                    avatar_url: null,
                    created_at: now,
                    updated_at: now,
                },
                'dummy-jwt-token'
            )
            navigate('/rooms')
        } catch (err) {
            setError('Unable to create account. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='container min-h-screen flex items-center justify-center'>
            <div className='w-full max-w-md rounded-2xl bg-bg-secondary/80 px-8 py-10 shadow-xl shadow-black/30 border border-hr/60'>
                <div className='mb-8 text-center space-y-2'>
                    <h1 className='text-3xl font-semibold tracking-tight text-text-primary'>
                        Create your account
                    </h1>
                    <p className='text-sm text-text-secondary'>
                        Join VibeVault and start saving and sharing your favorite moments.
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
                                placeholder='Choose a username'
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>

                        <div className='text-left space-y-1'>
                            <label className='block text-sm font-medium text-text-secondary'>
                                Email
                            </label>
                            <input
                                type='email'
                                placeholder='you@example.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>

                        <div className='text-left space-y-1'>
                            <label className='block text-sm font-medium text-text-secondary'>
                                Password
                            </label>
                            <input
                                type='password'
                                placeholder='Create a strong password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>
                    </div>

                    {fieldError && (
                        <p className='text-sm text-danger'>
                            {fieldError}
                        </p>
                    )}
                    {globalError && !fieldError && (
                        <p className='text-sm text-danger'>
                            {globalError}
                        </p>
                    )}

                    <button
                        type='submit'
                        disabled={isLoading}
                        className='w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white hover:bg-blue/90 disabled:opacity-60 disabled:cursor-not-allowed transition focus:outline-none focus:ring-2 focus:ring-blue focus:ring-offset-2 focus:ring-offset-bg-secondary'
                    >
                        {isLoading ? 'Creating account...' : 'Create account'}
                    </button>
                </form>

                <p className='mt-6 text-center text-sm text-text-secondary'>
                    Already have an account?{' '}
                    <Link to='/login' className='font-medium text-blue hover:underline'>
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Register