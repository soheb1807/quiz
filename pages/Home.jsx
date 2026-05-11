import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { FEATURES } from '@/utils/constants'

// ── Feature Card ──────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 card-shadow card-shadow-hover">
      <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>
      <h3 className="font-syne font-semibold text-primary text-base mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  )
}

// ── Hero Stat Card ─────────────────────────────────────────────────────────────
function HeroCard({ emoji, stat, label }) {
  return (
    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-4">
      <span className="text-2xl">{emoji}</span>
      <div>
        <p className="font-syne font-bold text-white text-xl leading-none">{stat}</p>
        <p className="text-white/60 text-xs mt-0.5">{label}</p>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="bg-primary relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-56 h-56 bg-accent2/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 pt-24 pb-28 relative z-10">
          <h1 className="font-syne font-extrabold text-white text-5xl sm:text-6xl leading-tight max-w-3xl mb-6">
            Turn notes into{' '}
            <span className="text-accent">smart quizzes</span>{' '}
            instantly
          </h1>
          <p className="text-white/70 text-lg max-w-xl leading-relaxed mb-10">
            Paste your study material and let Lexis AI generate high-quality MCQs with
            explanations — perfect for exams, teaching, and spaced repetition.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <Link to="/generate">
              <Button variant="accent" size="lg">
                Generate Quiz Free →
              </Button>
            </Link>
            <Link to="/how-it-works">
              <Button
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/30 hover:!bg-white/10 hover:!border-white/50"
              >
                How it works
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            <HeroCard emoji="⚡" stat="10s avg" label="Quiz generated" />
            <HeroCard emoji="🧠" stat="50+"     label="Questions max" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <Badge className="mb-4">Everything you need</Badge>
          <h2 className="font-syne font-bold text-primary text-4xl mb-4">
            Built for serious learners
          </h2>
          <p className="text-muted max-w-lg mx-auto text-base leading-relaxed">
            Every feature designed around how students actually study — not how
            apps want them to.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-primary rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <h2 className="font-syne font-bold text-white text-4xl mb-4 relative z-10">
            Ready to ace your exams?
          </h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto relative z-10">
            Join thousands of students generating smarter quizzes every day.
          </p>
          <Link to="/generate" className="relative z-10 inline-block">
            <Button variant="accent" size="lg">
              Start generating — it's free
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </PageWrapper>
  )
}
