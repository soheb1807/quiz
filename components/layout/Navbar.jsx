import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import { NAV_LINKS } from '@/utils/constants'

/**
 * Top navigation bar with active link highlighting and mobile menu.
 */
export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout, showToast } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    showToast('Logged out successfully.')
    navigate('/')
    setMenuOpen(false)
  }

  const handleClose = () => setMenuOpen(false)

  return (
    <nav className="bg-primary sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={handleClose}
          className="font-syne font-bold text-xl text-white tracking-tight flex items-center gap-2"
        >
          <img src="/lexis-logo.png" alt="Lexis AI Logo" className="w-8 h-8 rounded-lg shadow-sm" />
          <span>Lexis <span className="text-accent">AI</span></span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`text-sm font-sans transition-colors duration-150 ${
                  pathname === link.path
                    ? 'text-white font-medium'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Sign In + Hamburger */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden md:flex items-center gap-4">
              <span className="text-sm font-medium text-white/90">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-2 bg-accent hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200"
            >
              Sign In
            </Link>
          )}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden text-white/80 hover:text-white text-2xl transition-colors p-1"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-primary border-t border-white/10 z-50 animate-slideIn">
          <ul className="px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={handleClose}
                  className={`block text-sm transition-colors duration-150 ${
                    pathname === link.path
                      ? 'text-white font-medium'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {user ? (
              <>
                <li className="text-sm font-medium text-white/90 py-2 border-t border-white/10">
                  Hi, {user.name}
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200"
                  >
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  onClick={handleClose}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200"
                >
                  Sign In
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  )
}
