import { useCallback, useMemo, useState } from 'react'

/**
 * Manages all quiz interaction state: questions, selections, scores.
 * @returns {Object} Quiz state, handlers, and computed values
 */
export function useQuiz() {
  const [questions, setQuestions] = useState([])
  const [answered,  setAnswered]  = useState({})
  const [scores,    setScores]    = useState({})

  const loadQuestions = useCallback((qs) => {
    setQuestions(qs)
    setAnswered({})
    setScores({})
  }, [])

  const selectOption = useCallback((questionIndex, letter) => {
    setAnswered((prev) => ({ ...prev, [questionIndex]: letter }))
  }, [])

  const checkAnswer = useCallback((questionIndex) => {
    setScores((prev) => {
      if (prev[questionIndex] !== undefined) return prev
      const isCorrect =
        answered[questionIndex] === questions[questionIndex]?.correct
      return { ...prev, [questionIndex]: isCorrect ? 1 : 0 }
    })
  }, [answered, questions])

  const resetQuiz = useCallback(() => {
    setQuestions([])
    setAnswered({})
    setScores({})
  }, [])

  const answeredCount   = Object.keys(answered).length
  const checkedCount    = Object.keys(scores).length
  const correctCount    = Object.values(scores).filter((v) => v === 1).length
  const progressPercent = questions.length > 0
    ? (answeredCount / questions.length) * 100
    : 0
  const scorePercent = useMemo(
    () => (checkedCount > 0 ? (correctCount / checkedCount) * 100 : 0),
    [correctCount, checkedCount],
  )

  return {
    questions,
    answered,
    scores,
    setQuestions: loadQuestions,
    selectOption,
    checkAnswer,
    resetQuiz,
    answeredCount,
    checkedCount,
    correctCount,
    progressPercent,
    scorePercent,
  }
}
