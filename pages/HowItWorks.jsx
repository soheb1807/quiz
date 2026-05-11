import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

const STEPS = [
  {
    number:  '01',
    title:   'Paste or upload your material',
    desc:    'Enter any study notes, textbook content, lecture slides, or article text. Lexis AI accepts free-form text and popular file formats.',
    tag:     'Input',
    checks:  ['Plain text pasting', 'PDF & DOCX support (Pro)', 'Up to 3,000 characters per session'],
  },
  {
    number:  '02',
    title:   'Configure your quiz',
    desc:    'Choose the number of questions, difficulty level (Easy / Medium / Hard), and question format (MCQ, True/False, or Mixed).',
    tag:     'Configure',
    checks:  ['5–50 questions per quiz', '3 difficulty levels', 'MCQ, True/False, or Mixed types'],
  },
  {
    number:  '03',
    title:   'Generate, study & export',
    desc:    'Claude AI crafts high-quality questions with smart distractors and explanations. Answer, check, and export to PDF or Kahoot.',
    tag:     'Learn',
    checks:  ['Instant AI generation', 'Per-question explanations', 'PDF & Kahoot export'],
  },
]

export default function HowItWorks() {
  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <Badge className="mb-4">Simple 3-step process</Badge>
          <h1 className="font-syne font-extrabold text-primary text-5xl mb-4">
            How Lexis AI works
          </h1>
          <p className="text-muted text-lg max-w-lg mx-auto leading-relaxed">
            From raw notes to a polished quiz in under 30 seconds.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="flex flex-col sm:flex-row gap-6 items-start"
            >
              {/* Number */}
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent2 flex items-center justify-center shadow-lg">
                <span className="font-syne font-extrabold text-white text-lg">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 bg-white rounded-2xl p-6 card-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="default">{step.tag}</Badge>
                </div>
                <h2 className="font-syne font-bold text-primary text-xl mb-2">
                  {step.title}
                </h2>
                <p className="text-muted text-sm leading-relaxed mb-4">{step.desc}</p>
                {step.checks && (
                  <ul className="flex flex-col gap-1.5">
                    {step.checks.map((c) => (
                      <li key={c} className="flex items-center gap-2 text-sm text-primary/80">
                        <span className="text-green-500 font-bold">✓</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Connector */}
              {i < STEPS.length - 1 && (
                <div className="hidden sm:block absolute translate-x-7 mt-20 w-0.5 h-8 bg-gradient-to-b from-primary/30 to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="font-syne font-bold text-primary text-3xl mb-4">
            Ready to try it?
          </h2>
          <p className="text-muted mb-6 max-w-md mx-auto text-sm">
            No sign-up required for free tier. Start generating quizzes right away.
          </p>
          <Link to="/generate">
            <Button variant="accent" size="lg">
              Generate Your First Quiz →
            </Button>
          </Link>
        </div>
      </div>
      <Footer />
    </PageWrapper>
  )
}
