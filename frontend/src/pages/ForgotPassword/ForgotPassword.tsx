import React, { useState } from 'react'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Dummy submit for now – will call /auth/forgot-password later
    console.log('Forgot password requested for:', email)
  }

  return (
    <div className='container min-h-screen flex items-center justify-center'>
      <div className='w-full max-w-md rounded-2xl bg-bg-secondary/80 px-8 py-10 shadow-xl shadow-black/30 border border-hr/60'>
        <div className='mb-8 text-center space-y-2'>
          <h1 className='text-3xl font-semibold tracking-tight text-text-primary'>
            Forgot password
          </h1>
          <p className='text-sm text-text-secondary'>
            Enter the email associated with your account and we&apos;ll send you
            a reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div className='space-y-2 text-left'>
            <label className='block text-sm font-medium text-text-secondary'>
              Email
            </label>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='you@example.com'
              className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
              required
            />
          </div>

          <button
            type='submit'
            className='w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white hover:bg-blue/90 transition focus:outline-none focus:ring-2 focus:ring-blue focus:ring-offset-2 focus:ring-offset-bg-secondary'
          >
            Send reset link
          </button>
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword

