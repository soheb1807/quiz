import { memo } from 'react'
import OptionItem from '@/components/quiz/OptionItem'
import Button from '@/components/ui/Button'

/**
 * Renders a single quiz question with options, check button, and explanation.
 * Memoized to prevent unnecessary re-renders.
 *
 * @param {Object}   props
 * @param {Object}   props.question       - Question data object
 * @param {number}   props.index          - Zero-based question index
 * @param {number}   props.total          - Total number of questions
 * @param {string}   [props.selectedOption] - Currently selected letter
 * @param {number}   [props.score]        - 1 (correct) | 0 (wrong) | undefined (unchecked)
 * @param {Function} props.onSelect       - (index, letter) => void
 * @param {Function} props.onCheck        - (index) => void
 */
const QuestionCard = memo(function QuestionCard({
  question,
  index,
  total,
  selectedOption,
  score,
  onSelect,
  onCheck,
}) {
  const isChecked = score !== undefined
  const letters   = ['A', 'B', 'C', 'D']

  const getOptionState = (optLetter) => {
    if (!isChecked) return optLetter === selectedOption ? 'selected' : 'default'
    if (optLetter === question.correct) return 'correct'
    if (optLetter === selectedOption && score === 0) return 'wrong'
    return 'default'
  }

  const handleSelect = (letter) => {
    if (!isChecked) onSelect(index, letter)
  }

  const handleCheck = () => onCheck(index)

  return (
    <div id={`question-${index}`} className="bg-white rounded-2xl p-6 card-shadow mb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <span className="text-xs font-semibold text-muted font-sans">
          Question {index + 1} <span className="text-gray-300">/ {total}</span>
        </span>
        {isChecked && (
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              score === 1
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-600'
            }`}
          >
            {score === 1 ? '✓ Correct' : '✕ Incorrect'}
          </span>
        )}
      </div>

      {/* Question text */}
      <p className="text-primary font-sans font-medium text-base leading-relaxed mb-5">
        {question.question}
      </p>

      {/* Options */}
      <div className="flex flex-col gap-2.5 mb-5">
        {question.options.map((opt, i) => {
          const letter = letters[i] || String.fromCharCode(65 + i)
          return (
            <OptionItem
              key={letter}
              letter={letter}
              text={opt}
              state={getOptionState(letter)}
              onClick={() => handleSelect(letter)}
              disabled={isChecked}
            />
          )
        })}
      </div>

      {/* Check button */}
      {!isChecked && (
        <Button
          onClick={handleCheck}
          disabled={!selectedOption}
          variant="primary"
          size="sm"
          aria-label={`Check answer for question ${index + 1}`}
        >
          Check Answer
        </Button>
      )}

      {/* Explanation */}
      {isChecked && question.explanation && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
          <p className="text-xs font-semibold text-accent2 mb-1">Explanation</p>
          <p className="text-sm text-accent2/80 leading-relaxed font-sans">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  )
})

export default QuestionCard
