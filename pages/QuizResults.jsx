import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import PageWrapper from '@/components/layout/PageWrapper'
import Badge from '@/components/ui/Badge'

export default function QuizResults() {
  const [searchParams] = useSearchParams()
  const quizId = searchParams.get('quizId')

  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!quizId) {
      setError('No quiz ID provided in the URL.')
      setLoading(false)
      return
    }

    // Initial fetch
    const fetchResults = async () => {
      const { data, error: dbError } = await supabase
        .from('quiz_results')
        .select('*')
        .eq('quiz_id', quizId)
        .order('submitted_at', { ascending: false })

      if (dbError) {
        setError(dbError.message)
      } else {
        setResults(data || [])
      }
      setLoading(false)
    }

    fetchResults()

    // Real-time subscription
    const subscription = supabase
      .channel('quiz_results_channel')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'quiz_results',
        filter: `quiz_id=eq.${quizId}`
      }, (payload) => {
        setResults(prev => [payload.new, ...prev])
      })
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, [quizId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin text-3xl">⏳</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-syne font-bold text-2xl text-red-500 mb-2">Error Loading Results</h2>
        <p className="text-muted text-sm">{error}</p>
      </div>
    )
  }

  const avgScore = results.length
    ? Math.round(results.reduce((acc, curr) => acc + curr.percentage, 0) / results.length)
    : 0

  return (
    <PageWrapper className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-100">
        <div>
          <h1 className="font-syne font-bold text-primary text-3xl mb-1">Live Test Results</h1>
          <p className="text-muted text-sm">
            ID: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">{quizId}</span>
          </p>
        </div>
        <div className="flex items-center gap-4 text-center">
           <div>
             <p className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Submissions</p>
             <p className="font-syne text-2xl font-bold text-primary">{results.length}</p>
           </div>
           <div className="w-px h-10 bg-gray-200"></div>
           <div>
             <p className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Class Avg</p>
             <p className="font-syne text-2xl font-bold text-accent">{avgScore}%</p>
           </div>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 card-shadow text-center">
          <div className="text-4xl mb-4">👀</div>
          <h2 className="font-syne font-bold text-xl text-primary mb-2">Waiting for students...</h2>
          <p className="text-muted text-sm">
            Share the Live Test link. Results will appear here in real-time as students submit them.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="py-4 px-6 font-semibold text-xs text-muted uppercase tracking-wider">Student Name</th>
                <th className="py-4 px-6 font-semibold text-xs text-muted uppercase tracking-wider">Score</th>
                <th className="py-4 px-6 font-semibold text-xs text-muted uppercase tracking-wider">Percentage</th>
                <th className="py-4 px-6 font-semibold text-xs text-muted uppercase tracking-wider flex justify-end">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {results.map(r => (
                <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-primary">{r.student_name}</td>
                  <td className="py-4 px-6 text-sm">
                    {r.score} <span className="text-muted">/ {r.total}</span>
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={r.percentage >= 80 ? 'featured' : r.percentage >= 50 ? '' : 'error'} className={r.percentage < 50 ? 'bg-red-50 text-red-600 border-red-200' : ''}>
                      {r.percentage}%
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-sm text-muted text-right">
                    {new Date(r.submitted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PageWrapper>
  )
}
