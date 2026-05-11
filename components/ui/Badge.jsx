/**
 * Pill-shaped badge label component.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'default'|'featured'|'success'|'danger'} [props.variant='default']
 * @param {string} [props.className='']
 */
export default function Badge({ children, variant = 'default', className = '' }) {
  const variantClasses = {
    default:  'bg-primary/10 text-primary',
    featured: 'bg-accent/10 text-accent',
    success:  'bg-green-100 text-green-700',
    danger:   'bg-red-100 text-red-600',
  }[variant] || 'bg-primary/10 text-primary'

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-sans ${variantClasses} ${className}`}
    >
      {children}
    </span>
  )
}
