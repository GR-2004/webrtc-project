import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { selectIsAuthenticated, useAuthStore } from '../../store/authStore'

const Header = () => {
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current) return
      if (!menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  const initials =
    user && (user.first_name || user.last_name)
      ? `${user.first_name?.[0] ?? ''}${user.last_name?.[0] ?? ''}`.toUpperCase()
      : 'VV'

  return (
    <header className='border-b border-hr/60 bg-bg-secondary/60 backdrop-blur h-12 md:h-16 flex items-center'>
      <nav className='container flex items-center justify-between'>
        <Link
          to='/'
          className='text-lg font-semibold tracking-tight text-text-primary'
        >
          VibeVault
        </Link>

        {isAuthenticated ? (
          <div className='relative' ref={menuRef}>
            <button
              type='button'
              onClick={() => setIsMenuOpen((open) => !open)}
              className='flex items-center text-sm text-text-primary cursor-pointer'
            >
              {user?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatar_url}
                  alt={user.username}
                  className='h-8 w-8 rounded-full object-cover'
                />
              ) : (
                <div className='h-8 w-8 rounded-full bg-input-bg border border-hr/60 flex items-center justify-center text-xs font-semibold text-text-primary'>
                  {initials}
                </div>
              )}
            </button>

            {isMenuOpen && (
              <div className='absolute right-0 mt-2 w-40 rounded-xl border border-hr/60 bg-bg-secondary shadow-lg shadow-black/40 py-1 text-sm'>
                <button
                  type='button'
                  onClick={() => {
                    setIsMenuOpen(false)
                    navigate('/profile')
                  }}
                  className='block w-full px-3 py-2 text-left text-text-primary hover:bg-bg-primary/60 cursor-pointer'
                >
                  Profile
                </button>
                <button
                  type='button'
                  onClick={() => {
                    logout()
                    setIsMenuOpen(false)
                    navigate('/login')
                  }}
                  className='block w-full px-3 py-2 text-left text-danger hover:bg-bg-primary/60 cursor-pointer'
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className='flex items-center gap-3'>
            <Link
              to='/login'
              className='rounded-lg border border-hr/70 px-4 py-1.5 text-sm font-medium text-text-primary hover:border-blue hover:text-blue transition'
            >
              Login
            </Link>
            <Link
              to='/register'
              className='rounded-lg bg-blue px-4 py-1.5 text-sm font-medium text-white hover:bg-blue/90 transition'
            >
              Sign up
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header