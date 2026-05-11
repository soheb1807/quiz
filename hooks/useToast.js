import { useApp } from '@/context/AppContext'

/**
 * Shorthand hook for accessing showToast from context.
 * @returns {Function} showToast(message: string) => void
 */
export function useToast() {
  const { showToast } = useApp()
  return showToast
}
