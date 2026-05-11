/**
 * Animated progress bar.
 *
 * @param {Object} props
 * @param {number} props.percent     - Fill percentage (0–100)
 * @param {string} [props.className='']
 */
export default function ProgressBar({ percent, className = '' }) {
  const clamped = Math.min(100, Math.max(0, percent || 0))

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full h-2 bg-gray-100 rounded-full overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-accent rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
