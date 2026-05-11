import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import PageWrapper from '@/components/layout/PageWrapper'

export default function LiveTest() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [testData, setTestData]       = useState(null)
  const [quizId, setQuizId]           = useState(null)
  const [error, setError]             = useState(null)
  const [studentName, setStudentName] = useState('')
  const [nameEntered, setNameEntered] = useState(false)
  const [currentIdx, setCurrentIdx]   = useState(0)
  const [answers, setAnswers]         = useState({})
  const [submitted, setSubmitted]     = useState(false)
  const [saving, setSaving]           = useState(false)

  // ── Decode token on mount ────────────────────────────────────────────────
  useEffect(() => {
    try {
      const token = searchParams.get('token')
      const qid   = searchParams.get('qid')
      if (!token) throw new Error('No test token provided in URL.')

      const base64 = token
        .replace(/-/g, '+')
        .replace(/_/g, '/')
        + '=='.slice(0, (4 - token.length % 4) % 4)

      const binStr = window.atob(base64)
      const bytes  = Uint8Array.from(binStr, c => c.codePointAt(0))
      const parsed = JSON.parse(new TextDecoder().decode(bytes))

      if (!parsed.qs || !Array.isArray(parsed.qs)) throw new Error('Invalid test format.')

      setTestData(parsed)
      setQuizId(qid || 'unknown_quiz')
    } catch (err) {
      console.error(err)
      setError('Invalid or corrupted Test Link.')
    }
  }, [searchParams])

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleStartTest = () => {
    if (!studentName.trim()) return
    setNameEntered(true)
  }

  const handleSelect = (option) => {
    if (submitted) return
    setAnswers(prev => ({ ...prev, [currentIdx]: option }))
  }

  const handleNext = () => {
    if (currentIdx < testData.qs.length - 1) setCurrentIdx(currentIdx + 1)
  }

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(currentIdx - 1)
  }

  const handleSubmit = async () => {
    const questions  = testData.qs
    let score = 0
    questions.forEach((q, i) => {
      if (answers[i] && answers[i].startsWith(q.correct)) score++
    })
    const total      = questions.length
    const percentage = Math.round((score / total) * 100)

    setSaving(true)
    try {
      const { error: dbErr } = await supabase.from('quiz_results').insert({
        quiz_id:      quizId,
        student_name: studentName.trim(),
        score,
        total,
        percentage,
        answers:      answers,
      })
      if (dbErr) console.error('Supabase error:', dbErr)
    } catch (e) {
      console.error('Failed to save result:', e)
    } finally {
      setSaving(false)
      setSubmitted(true)
    }
  }

  // ── Render: Error ─────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-2xl mb-4">⚠️</div>
        <h2 className="font-syne font-bold text-2xl text-primary mb-2">Access Denied</h2>
        <p className="text-muted text-sm max-w-sm mb-6">{error}</p>
        <Button onClick={() => navigate('/')} variant="secondary">Return Home</Button>
      </div>
    )
  }

  if (!testData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin text-3xl">⏳</div>
      </div>
    )
  }

  const questions = testData.qs

  // ── Render: Name Entry Screen ──────────────────────────────────────────────
  if (!nameEntered) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 card-shadow max-w-md w-full text-center">
          <div className="text-4xl mb-4">📝</div>
          <h1 className="font-syne font-bold text-2xl text-primary mb-2">Live MCQ Test</h1>
          <p className="text-muted text-sm mb-6">
            {questions.length} questions · <span className="capitalize">{testData.diff}</span> difficulty
          </p>
          <input
            type="text"
            placeholder="Enter your full name"
            value={studentName}
            onChange={e => setStudentName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleStartTest()}
            className="w-full border-2 border-gray-200 focus:border-accent rounded-xl px-4 py-3 text-sm font-sans outline-none transition-all mb-4"
          />
          <Button
            variant="primary"
            onClick={handleStartTest}
            disabled={!studentName.trim()}
          >
            Start Test →
          </Button>
        </div>
      </div>
    )
  }

  // ── Compute score ─────────────────────────────────────────────────────────
  let score = 0
  if (submitted) {
    questions.forEach((q, i) => {
      if (answers[i] && answers[i].startsWith(q.correct)) score++
    })
  }

  // ── Render: Score Screen ─────────────────────────────────────────────────
  if (submitted) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <PageWrapper className="max-w-3xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl p-10 card-shadow text-center">
          <Badge className="mb-4">{percentage >= 80 ? '🏆 Excellent!' : '💪 Good Effort!'}</Badge>
          <h1 className="font-syne font-extrabold text-primary text-5xl mb-2">
            {score} / {questions.length}
          </h1>
          <p className="text-muted text-lg mb-2">You scored {percentage}%</p>
          <p className="text-xs text-muted mb-8">Your result has been saved. ✅</p>

          <div className="space-y-4 text-left mt-6">
            {questions.map((q, i) => {
              const myAnswer = answers[i]
              const isRight  = myAnswer && myAnswer.startsWith(q.correct)
              return (
                <div key={i} className={`p-4 rounded-2xl border-2 ${isRight ? 'border-green-100 bg-green-50/30' : 'border-red-100 bg-red-50/30'}`}>
                  <p className="font-semibold text-primary text-sm mb-2">{i + 1}. {q.question}</p>
                  <p className="text-xs">
                    <span className="font-bold text-muted w-16 inline-block">Yours:</span>
                    <span className={isRight ? 'text-green-600' : 'text-red-500'}>{myAnswer || 'Skipped'}</span>
                  </p>
                  {!isRight && (
                    <p className="text-xs mt-1">
                      <span className="font-bold text-muted w-16 inline-block">Correct:</span>
                      <span className="text-green-600">{q.options.find(o => o.startsWith(q.correct))}</span>
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-10">
            <Button onClick={() => window.location.reload()} variant="primary">Take Again</Button>
          </div>
        </div>
      </PageWrapper>
    )
  }

  // ── Render: Test Screen ───────────────────────────────────────────────────
  const activeQ    = questions[currentIdx]
  const allAnswered = Object.keys(answers).length >= questions.length

  return (
    <PageWrapper className="max-w-3xl mx-auto px-6 py-14">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
        <div>
          <h1 className="font-syne font-bold text-primary text-2xl mb-1">Live MCQ Test</h1>
          <p className="text-muted text-xs">
            {studentName} · Question {currentIdx + 1} of {questions.length}
          </p>
        </div>
        <Badge variant="featured">{testData.diff}</Badge>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 h-2 rounded-full mb-10 overflow-hidden">
        <div
          className="bg-accent h-full transition-all duration-300"
          style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-10 card-shadow min-h-[280px]">
        <h2 className="font-syne font-semibold text-lg text-primary leading-relaxed mb-8">
          {activeQ.question}
        </h2>
        <div className="space-y-3">
          {activeQ.options.map((opt, i) => {
            const isSelected = answers[currentIdx] === opt
            return (
              <button
                key={i}
                onClick={() => handleSelect(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 text-sm font-medium transition-all duration-150 flex items-center gap-3 ${
                  isSelected
                    ? 'border-accent bg-accent/5 text-accent'
                    : 'border-gray-100 hover:border-gray-300 text-gray-700'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border flex-shrink-0 flex items-center justify-center text-[10px] ${isSelected ? 'border-accent bg-accent text-white' : 'border-gray-300'}`}>
                  {isSelected && '✓'}
                </div>
                {opt}
              </button>
            )
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <Button variant="secondary" onClick={handlePrev} disabled={currentIdx === 0}>
          ← Previous
        </Button>
        {currentIdx === questions.length - 1 ? (
          <Button
            variant="accent"
            onClick={handleSubmit}
            disabled={!allAnswered || saving}
          >
            {saving ? 'Saving...' : 'Submit Test ✓'}
          </Button>
        ) : (
          <Button variant="primary" onClick={handleNext}>
            Next →
          </Button>
        )}
      </div>

      {/* Answer tracker */}
      <p className="text-center text-xs text-muted mt-4">
        {Object.keys(answers).length} of {questions.length} answered
        {!allAnswered && ' — Answer all to submit'}
      </p>
    </PageWrapper>
  )
}
