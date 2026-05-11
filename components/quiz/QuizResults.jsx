import ProgressBar from '@/components/ui/ProgressBar'
import QuestionCard from '@/components/quiz/QuestionCard'

/**
 * Renders the full quiz: progress bar, score indicator, and all question cards.
 *
 * @param {Object}   props
 * @param {Array}    props.questions
 * @param {Object}   props.answered      - { [index]: letter }
 * @param {Object}   props.scores        - { [index]: 0 | 1 }
 * @param {number}   props.progressPercent
 * @param {number}   props.correctCount
 * @param {number}   props.checkedCount
 * @param {Function} props.onSelect      - (index, letter) => void
 * @param {Function} props.onCheck       - (index) => void
 */
export default function QuizResults({
  questions,
  answered,
  scores,
  progressPercent,
  correctCount,
  checkedCount,
  onSelect,
  onCheck,
}) {
  const total = questions.length

  return (
    <div>
      {/* Summary bar */}
      <div className="bg-white rounded-2xl p-5 card-shadow mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold text-primary font-sans">
              Quiz Progress
            </p>
            <p className="text-xs text-muted mt-0.5">
              {Object.keys(answered).length} of {total} answered
              {checkedCount > 0 && ` · ${correctCount}/${checkedCount} correct`}
            </p>
          </div>
          {checkedCount > 0 && (
            <span
              className={`text-sm font-bold px-3 py-1 rounded-full ${
                (correctCount / checkedCount) >= 0.7
                  ? 'bg-green-100 text-green-700'
                  : (correctCount / checkedCount) >= 0.4
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-600'
              }`}
            >
              {Math.round((correctCount / checkedCount) * 100)}%
            </span>
          )}
        </div>
        <ProgressBar percent={progressPercent} />
      </div>

      {/* Question cards */}
      {questions.map((q, i) => (
        <QuestionCard
          key={q.id}
          question={q}
          index={i}
          total={total}
          selectedOption={answered[i]}
          score={scores[i]}
          onSelect={onSelect}
          onCheck={onCheck}
        />
      ))}
    </div>
  )
}
