import { useApp } from '@/context/AppContext'

/**
 * Global toast notification component.
 * Reads toast message from AppContext, shows animated slide-in alert.
 */
export default function Toast() {
  const { toast } = useApp()

  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slideIn"
    >
      <div className="glass card-shadow flex items-center gap-3 px-5 py-3 rounded-2xl min-w-[240px] max-w-sm">
        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
        <p className="text-sm font-sans text-primary font-medium">{toast}</p>
      </div>
    </div>
  )
}
