/**
 * A single answer option in a quiz question.
 *
 * @param {Object} props
 * @param {string}  props.letter   - Option letter (A, B, C, D)
 * @param {string}  props.text     - Full option text including letter prefix
 * @param {'default'|'selected'|'correct'|'wrong'} props.state
 * @param {Function} props.onClick
 * @param {boolean} [props.disabled=false]
 */
export default function OptionItem({ letter, text, state, onClick, disabled = false }) {
  const stateClasses = {
    default:  'border-gray-200 hover:border-accent hover:bg-red-50',
    selected: 'border-accent2 bg-blue-50 text-accent2',
    correct:  'border-green-500 bg-green-50 text-green-700',
    wrong:    'border-red-500 bg-red-50 text-red-700',
  }[state] || 'border-gray-200'

  const letterBgClasses = {
    default:  'bg-gray-100 text-gray-600',
    selected: 'bg-accent2 text-white',
    correct:  'bg-green-500 text-white',
    wrong:    'bg-red-500 text-white',
  }[state] || 'bg-gray-100 text-gray-600'

  const stateIcon = {
    correct: '✓',
    wrong:   '✕',
  }[state] || null

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2
        text-left text-sm font-sans transition-all duration-150
        ${stateClasses}
        ${disabled ? 'pointer-events-none' : 'cursor-pointer'}
      `}
    >
      <span
        className={`w-7 h-7 rounded-lg text-xs font-semibold flex-shrink-0 flex items-center justify-center
          ${letterBgClasses}`}
      >
        {stateIcon || letter}
      </span>
      <span className="leading-snug">{text}</span>
    </button>
  )
}
