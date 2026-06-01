import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { useAuth, useUser } from '../../hooks'
import { useAuthStore } from '../../store/authStore'
import type { UpdateProfilePayload, User } from '../../types'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

const emptyForm = (user: User) => ({
  firstName: user.first_name,
  lastName: user.last_name,
  username: user.username,
  email: user.email,
  password: '',
})

const Profile = () => {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)
  const storeUser = useAuthStore((s) => s.user)
  const { logout: logoutMutation } = useAuth()
  const {
    getMe,
    updateMe,
    deleteMe,
    getMeLoading,
    updateMeLoading,
    deleteMeLoading,
    getMeError,
    updateMeError,
    deleteMeError,
  } = useUser()

  const profileUser = getMe.data?.user ?? storeUser

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldError, setFieldError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  useEffect(() => {
    if (!profileUser) return
    const form = emptyForm(profileUser)
    setFirstName(form.firstName)
    setLastName(form.lastName)
    setUsername(form.username)
    setEmail(form.email)
    setPassword('')
    setFieldError(null)
  }, [profileUser])

  const initials =
    firstName || lastName
      ? `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase()
      : 'VV'

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFieldError(null)
    setSaveSuccess(false)

    const trimmedFirst = firstName.trim()
    const trimmedLast = lastName.trim()
    const trimmedUsername = username.trim()
    const trimmedEmail = email.trim()

    if (trimmedFirst.length < 2 || trimmedLast.length < 2) {
      setFieldError('First and last name must be at least 2 characters.')
      return
    }
    if (trimmedUsername.length < 3) {
      setFieldError('Username must be at least 3 characters.')
      return
    }
    if (password && password.length < 8) {
      setFieldError('Password must be at least 8 characters.')
      return
    }

    if (!profileUser) return

    const payload: UpdateProfilePayload = {}
    if (trimmedFirst !== profileUser.first_name) payload.first_name = trimmedFirst
    if (trimmedLast !== profileUser.last_name) payload.last_name = trimmedLast
    if (trimmedUsername !== profileUser.username) payload.username = trimmedUsername
    if (trimmedEmail !== profileUser.email) payload.email = trimmedEmail
    if (password) payload.password = password

    if (Object.keys(payload).length === 0) {
      setFieldError('No changes to save.')
      return
    }

    updateMe.mutate(payload, {
      onSuccess: () => {
        setPassword('')
        setSaveSuccess(true)
      },
    })
  }

  const handleConfirmDeleteAccount = () => {
    deleteMe.mutate(undefined, {
      onSuccess: () => {
        setDeleteDialogOpen(false)
        logoutMutation.mutate(undefined, {
          onSettled: () => {
            logout()
            navigate('/login', { replace: true })
          },
        })
      },
    })
  }

  const loadError = getMeError
    ? getApiErrorMessage(getMeError, 'Could not load your profile.')
    : null
  const saveError = updateMeError
    ? getApiErrorMessage(updateMeError, 'Could not save profile.')
    : null
  const deleteError = deleteMeError
    ? getApiErrorMessage(deleteMeError, 'Could not delete account.')
    : null

  if (getMeLoading && !profileUser) {
    return (
      <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
        <div className='container'>
          <p className='text-center text-text-secondary text-sm'>Loading profile…</p>
        </div>
      </div>
    )
  }

  if (!profileUser) {
    return null
  }

  return (
    <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
      <div className='container'>
        <div className='mx-auto w-full max-w-2xl space-y-8'>
          <div className='space-y-2'>
            <h1 className='text-3xl md:text-4xl font-semibold tracking-tight text-text-primary'>
              Profile
            </h1>
            <p className='text-text-secondary'>
              Update your personal details and account information.
            </p>
          </div>

          {loadError && (
            <p className='text-sm text-danger' role='alert'>
              {loadError}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className='rounded-2xl bg-bg-secondary/70 border border-hr/60 p-6 md:p-8 space-y-8'
          >
            <div className='flex items-center gap-4'>
              {profileUser.avatar_url ? (
                <img
                  src={profileUser.avatar_url}
                  alt={profileUser.username}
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
                  Avatar upload will be wired to storage in a later phase.
                </p>
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-text-secondary'>
                  First name
                </label>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  minLength={2}
                  maxLength={50}
                  required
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
                  minLength={2}
                  maxLength={50}
                  required
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>
            </div>

            <div className='space-y-4'>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-text-secondary'>
                  Username
                </label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  minLength={3}
                  maxLength={50}
                  required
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
                  required
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>
            </div>

            <div className='space-y-2'>
              <label className='block text-sm font-medium text-text-secondary'>
                New password
              </label>
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                maxLength={16}
                placeholder='Leave blank to keep current password'
                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
              />
              <p className='text-xs text-text-secondary'>
                Must be 8–16 characters if you choose to change it.
              </p>
            </div>

            {fieldError && (
              <p className='text-sm text-danger' role='alert'>
                {fieldError}
              </p>
            )}
            {saveError && !fieldError && (
              <p className='text-sm text-danger' role='alert'>
                {saveError}
              </p>
            )}
            {saveSuccess && !saveError && (
              <p className='text-sm text-success' role='status'>
                Profile saved successfully.
              </p>
            )}

            <div className='flex justify-end pt-2'>
              <Button
                type='submit'
                disabled={updateMeLoading}
                className='px-5 py-2.5 text-sm rounded-lg'
              >
                {updateMeLoading ? 'Saving…' : 'Save profile'}
              </Button>
            </div>
          </form>

          <section className='rounded-2xl border border-danger/40 bg-bg-secondary/60 p-6 md:p-8 space-y-4'>
            <div>
              <h2 className='text-lg font-semibold text-danger'>Danger zone</h2>
              <p className='mt-1 text-sm text-text-secondary'>
                Permanently delete your account, rooms you created, and all associated
                data. This cannot be undone.
              </p>
            </div>
            {deleteError && (
              <p className='text-sm text-danger' role='alert'>
                {deleteError}
              </p>
            )}
            <Button
              type='button'
              variant='outline'
              onClick={() => setDeleteDialogOpen(true)}
              disabled={deleteMeLoading}
              className='px-5 py-2.5 text-sm rounded-lg border-danger/40 text-danger hover:border-danger hover:text-danger'
            >
              Delete account
            </Button>
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => !deleteMeLoading && setDeleteDialogOpen(false)}
        onConfirm={handleConfirmDeleteAccount}
        title='Delete your account?'
        description='All your data, including rooms you created, will be permanently removed. You will be signed out immediately.'
        cancelLabel='Cancel'
        confirmLabel='Delete account'
        confirmVariant='danger'
        isLoading={deleteMeLoading}
        loadingLabel='Deleting…'
      />
    </div>
  )
}

export default Profile
