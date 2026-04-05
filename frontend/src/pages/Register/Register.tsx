import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useAuth } from '../../hooks'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

const Register = () => {
    const [form, setForm] = useState({
        first_name: '',
        last_name: '',
        username: '',
        email: '',
        password: ''
    })
    const [fieldError, setFieldError] = useState<string | null>(null)
    const { register, registerLoading, registerError } = useAuth()
    const navigate = useNavigate()
    const clearError = useAuthStore((s) => s.clearError)
    const globalError = useAuthStore((s) => s.error)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFieldError(null)
        clearError()

        register.mutate(form, {
            onSuccess: () => {
                navigate('/login')
            },
        })
    }

    const registerErrorMessage = registerError
        ? getApiErrorMessage(
              registerError,
              'Unable to create account. Please try again.'
          )
        : null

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
                                First Name
                            </label>
                            <input
                                type='text'
                                placeholder='enter your first name'
                                name='first_name'
                                value={form.first_name}
                                required={true}
                                onChange={handleChange}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>
                        <div className='text-left space-y-1'>
                            <label className='block text-sm font-medium text-text-secondary'>
                                Last Name
                            </label>
                            <input
                                type='text'
                                placeholder='enter your last name'
                                name='last_name'
                                value={form.last_name}
                                required={true}
                                onChange={handleChange}
                                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                            />
                        </div>
                        <div className='text-left space-y-1'>
                            <label className='block text-sm font-medium text-text-secondary'>
                                Username
                            </label>
                            <input
                                type='text'
                                placeholder='enter your username'
                                name='username'
                                value={form.username}
                                required={true}
                                onChange={handleChange}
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
                                name='email'
                                value={form.email}
                                required={true}
                                onChange={handleChange}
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
                                name='password'
                                value={form.password}
                                required={true}
                                onChange={handleChange}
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
                    {registerErrorMessage && !fieldError && (
                        <p className='text-sm text-danger'>
                            {registerErrorMessage}
                        </p>
                    )}
                    {globalError && !fieldError && !registerErrorMessage && (
                        <p className='text-sm text-danger'>
                            {globalError}
                        </p>
                    )}

                    <button
                        type='submit'
                        disabled={registerLoading}
                        className='w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white hover:bg-blue/90 disabled:opacity-60 disabled:cursor-not-allowed transition focus:outline-none focus:ring-2 focus:ring-blue focus:ring-offset-2 focus:ring-offset-bg-secondary'
                    >
                        {registerLoading ? 'Creating account...' : 'Create account'}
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