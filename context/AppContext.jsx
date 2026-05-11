import { createContext, useCallback, useContext, useRef, useState } from 'react'

/** @type {React.Context<{quizHistory: Array, toast: string, addToHistory: Function, showToast: Function, user: Object, login: Function, logout: Function}>} */
const AppContext = createContext(null)

const MAX_HISTORY = 20

/**
 * Global application context provider.
 * Manages quiz history and toast notification state.
 */
export function AppProvider({ children }) {
  const [quizHistory, setQuizHistory] = useState([])
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('lexis_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const login = useCallback((userData) => {
    setUser(userData)
    localStorage.setItem('lexis_user', JSON.stringify(userData))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('lexis_user')
  }, [])

  const addToHistory = useCallback((entry) => {
    setQuizHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY))
  }, [])

  const showToast = useCallback((msg) => {
    setToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2800)
  }, [])

  return (
    <AppContext.Provider value={{ quizHistory, toast, addToHistory, showToast, user, login, logout }}>
      {children}
    </AppContext.Provider>
  )
}

/**
 * Custom hook to consume AppContext.
 * Must be used inside <AppProvider>.
 */
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
