import { Link, useNavigate } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { useApp } from '@/context/AppContext'

function DifficultyPill({ difficulty }) {
  const colorMap = {
    easy:   'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-800',
    hard:   'bg-red-100 text-red-600',
  }
  const cls = colorMap[difficulty] || 'bg-gray-100 text-gray-600'
  return (
    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${cls}`}>
      {difficulty}
    </span>
  )
}

export default function History() {
  const { quizHistory } = useApp()
  const navigate = useNavigate()

  const handleReload = (item) => {
    navigate('/generate', {
      state: { questions: item.questions, difficulty: item.difficulty },
    })
  }

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-10">
          <Badge className="mb-4">Your session activity</Badge>
          <h1 className="font-syne font-extrabold text-primary text-4xl mb-2">
            Quiz History
          </h1>
          <p className="text-muted text-base">
            Quizzes generated this session. History is saved locally and cleared on refresh.
          </p>
        </div>

        {quizHistory.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 card-shadow text-center">
            <p className="text-5xl mb-5">🗂️</p>
            <h2 className="font-syne font-bold text-primary text-2xl mb-3">
              No quiz history yet
            </h2>
            <p className="text-muted text-sm mb-8 max-w-sm mx-auto">
              Your generated quizzes will appear here. Go ahead and create your first one!
            </p>
            <Link to="/generate">
              <Button variant="accent" size="md">Generate a Quiz →</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {quizHistory.map((item, i) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 card-shadow flex items-start justify-between gap-4 card-shadow-hover"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {/* Index */}
                  <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="font-syne font-bold text-white text-xs">
                      {quizHistory.length - i}
                    </span>
                  </div>
                  {/* Details */}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-primary truncate mb-1 font-sans">
                      {item.snippet}…
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <DifficultyPill difficulty={item.difficulty} />
                      <span className="text-xs text-muted">
                        {item.count} questions
                      </span>
                      <span className="text-xs text-muted">·</span>
                      <span className="text-xs text-muted">{item.date}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => handleReload(item)}
                  variant="secondary"
                  size="sm"
                  className="flex-shrink-0"
                >
                  Reload →
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </PageWrapper>
  )
}
