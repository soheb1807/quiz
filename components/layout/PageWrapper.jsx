/**
 * Page-level wrapper with fade-up entrance animation.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className='']
 */
export default function PageWrapper({ children, className = '' }) {
  return (
    <div className={`animate-fadeUp ${className}`}>
      {children}
    </div>
  )
}
