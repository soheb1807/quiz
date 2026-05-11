/**
 * Reusable Button component with multiple variants and sizes.
 *
 * @param {Object} props
 * @param {React.ReactNode}  props.children
 * @param {Function}         [props.onClick]
 * @param {'primary'|'secondary'|'accent'|'outline'} [props.variant='primary']
 * @param {'sm'|'md'|'lg'}   [props.size='md']
 * @param {boolean}          [props.disabled=false]
 * @param {string}           [props.className='']
 * @param {'button'|'submit'|'reset'} [props.type='button']
 */
export default function Button({
  children,
  onClick,
  variant  = 'primary',
  size     = 'md',
  disabled = false,
  className = '',
  type      = 'button',
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-sans font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/40'

  const variantClasses = {
    primary:   'bg-primary text-white hover:bg-accent2',
    secondary: 'bg-white border border-gray-200 text-primary hover:border-accent hover:text-accent',
    accent:    'bg-accent text-white hover:bg-red-700',
    outline:   'border border-primary text-primary hover:bg-primary hover:text-white',
  }[variant] || ''

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  }[size] || ''

  const disabledClasses = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : ''

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${disabledClasses} ${className}`}
    >
      {children}
    </button>
  )
}
