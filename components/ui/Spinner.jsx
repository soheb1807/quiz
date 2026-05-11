/**
 * Circular CSS animation spinner.
 *
 * @param {Object} props
 * @param {string} [props.className='']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 */
export default function Spinner({ className = '', size = 'md' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
  }[size] || 'w-6 h-6'

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block rounded-full border-2 border-gray-200 border-t-accent animate-spin ${sizeClasses} ${className}`}
    />
  )
}
