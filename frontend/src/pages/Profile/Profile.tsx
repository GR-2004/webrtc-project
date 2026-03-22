import React, { useState } from 'react'
import Button from '../../components/ui/Button'
import { useAuthStore } from '../../store/authStore'

const Profile = () => {
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)

  if (!user) {
    return null
  }

  const [firstName, setFirstName] = useState(user.first_name)
  const [lastName, setLastName] = useState(user.last_name)
  const [username, setUsername] = useState(user.username)
  const [email, setEmail] = useState(user.email)
  const [password, setPassword] = useState('')

  const initials =
    (firstName || lastName)
      ? `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase()
      : 'VV'

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Dummy save for now – backend will persist later
    const updated = {
      ...user,
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      username: username.trim(),
      email: email.trim(),
      updated_at: new Date().toISOString(),
    }

    setUser(updated)

    if (password) {
      // In the real app this would call /auth/reset-password or similar
      console.log('Password update requested (dummy):', password)
    }
  }

  return (
    <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
      <div className='container'>
        <div className='mx-auto w-full max-w-2xl'>
          <div className='mb-8 space-y-2'>
            <h1 className='text-3xl md:text-4xl font-semibold tracking-tight text-text-primary'>
              Profile
            </h1>
            <p className='text-text-secondary'>
              Update your personal details and account information.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className='rounded-2xl bg-bg-secondary/70 border border-hr/60 p-6 md:p-8 space-y-8'
          >
            {/* Avatar */}
            <div className='flex items-center gap-4'>
              {user.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatar_url}
                  alt={user.username}
                  className='h-16 w-16 rounded-full object-cover border border-hr/60'
                />
              ) : (
                <div className='h-16 w-16 rounded-full bg-input-bg border border-hr/60 flex items-center justify-center text-base font-semibold text-text-primary'>
                  {initials}
                </div>
              )}
              <div>
                <p className='text-sm font-medium text-text-primary'>
                  Profile picture
                </p>
                <p className='text-xs text-text-secondary'>
                  Avatar upload will be wired to storage in the backend phase.
                </p>
              </div>
            </div>

            {/* Name fields */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-text-secondary'>
                  First name
                </label>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-text-secondary'>
                  Last name
                </label>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>
            </div>

            {/* Username & email */}
            <div className='space-y-4'>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-text-secondary'>
                  Username
                </label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-text-secondary'>
                  Email
                </label>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>
            </div>

            {/* Password update */}
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-text-secondary'>
                New password
              </label>
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Leave blank to keep current password'
                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
              />
              <p className='text-xs text-text-secondary'>
                Password changes will call the real password update API later; this is
                just a placeholder field for now.
              </p>
            </div>

            <div className='flex justify-end pt-2'>
              <Button type='submit' className='px-5 py-2.5 text-sm rounded-lg'>
                Save profile
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile

