import { LogIn, LogOut, Moon, Plus, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../lib/useTheme'

interface Props {
  onAddCafe: () => void
}

export default function Header({ onAddCafe }: Props) {
  const { user, available, loading, signIn, signOut } = useAuth()
  const { dark, toggle } = useTheme()

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur dark:border-night-line dark:bg-night/90">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="h-8 w-8" />
          <span className="font-display text-xl font-extrabold tracking-tight">WorkCafés</span>
        </Link>
        <nav className="flex items-center gap-2" aria-label="Primary">
          <button type="button" onClick={onAddCafe} className="btn-primary">
            <Plus size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Add a café</span>
            <span className="sm:hidden">Add</span>
          </button>
          {available && !loading && (
            user ? (
              <button type="button" onClick={signOut} className="btn-ghost" title={user.displayName ?? 'Account'}>
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="h-5 w-5 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <LogOut size={16} aria-hidden="true" />
                )}
                <span className="hidden sm:inline">Sign out</span>
              </button>
            ) : (
              <button type="button" onClick={signIn} className="btn-ghost">
                <LogIn size={16} aria-hidden="true" />
                <span className="hidden sm:inline">Sign in with Google</span>
                <span className="sm:hidden">Sign in</span>
              </button>
            )
          )}
          <button
            type="button"
            onClick={toggle}
            className="btn-ghost px-2.5"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </nav>
      </div>
    </header>
  )
}
