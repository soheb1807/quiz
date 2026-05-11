import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { useApp } from '@/context/AppContext'

export default function Auth() {
  const navigate   = useNavigate()
  const { showToast, login } = useApp()

  const [mode,     setMode]     = useState('signin')
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')

  const isSignup = mode === 'signup'

  const handleSubmit = (e) => {
    e.preventDefault()
    login({ name: name || email.split('@')[0], email })
    showToast(isSignup ? '🎉 Account created! Redirecting...' : '✅ Signed in! Redirecting...')
    setTimeout(() => navigate('/generate'), 1200)
  }

  const handleGoogle = () => {
    login({ name: 'Google User', email: 'user@gmail.com' })
    showToast('🔗 Continuing with Google...')
    setTimeout(() => navigate('/generate'), 1200)
  }


  const switchMode = (m) => {
    setMode(m)
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <PageWrapper>
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4">Lexis AI</Badge>
            <h1 className="font-syne font-extrabold text-primary text-4xl mb-2">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="text-muted text-sm">
              {isSignup
                ? 'Start generating smarter quizzes today.'
                : 'Sign in to access your quizzes and history.'}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 card-shadow">
            {/* Tab switcher */}
            <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-7">
              <button
                type="button"
                id="tab-signin"
                onClick={() => switchMode('signin')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${
                  !isSignup ? 'bg-primary text-white shadow-sm' : 'text-muted hover:text-primary'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                id="tab-signup"
                onClick={() => switchMode('signup')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${
                  isSignup ? 'bg-primary text-white shadow-sm' : 'text-muted hover:text-primary'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Google button */}
            <button
              type="button"
              id="google-auth-btn"
              onClick={handleGoogle}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl py-3 text-sm font-medium text-primary hover:border-accent hover:bg-red-50/30 transition-all duration-150 mb-6"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-muted">or continue with email</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {isSignup && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
                />
              </div>

              <Button type="submit" variant="accent" size="lg" className="w-full mt-2">
                {isSignup ? 'Create Account →' : 'Sign In →'}
              </Button>
            </form>
          </div>

          <p className="text-center text-xs text-muted mt-6">
            By continuing, you agree to our{' '}
            <span className="text-accent cursor-pointer hover:underline">Terms</span>
            {' '}and{' '}
            <span className="text-accent cursor-pointer hover:underline">Privacy Policy</span>.
          </p>
        </div>
      </div>
      <Footer />
    </PageWrapper>
  )
}
