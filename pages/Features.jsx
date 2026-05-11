import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { FEATURES } from '@/utils/constants'

function FeatureCard({ icon, title, desc, index }) {
  return (
    <div
      className="bg-white rounded-2xl p-6 card-shadow card-shadow-hover flex flex-col"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>
      <h3 className="font-syne font-semibold text-primary text-base mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed flex-1">{desc}</p>
    </div>
  )
}

export default function Features() {
  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-14">
          <Badge className="mb-4">Platform features</Badge>
          <h1 className="font-syne font-extrabold text-primary text-5xl mb-4">
            Everything you need to study smarter
          </h1>
          <p className="text-muted text-lg max-w-xl mx-auto leading-relaxed">
            Lexis AI combines powerful AI with a minimal interface to make quiz
            creation effortless.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-primary rounded-3xl px-10 py-14 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <h2 className="font-syne font-bold text-white text-3xl mb-3 relative z-10">
            Start using all features today
          </h2>
          <p className="text-white/60 mb-6 relative z-10 text-sm max-w-md mx-auto">
            Free tier includes 5 quizzes a day. Upgrade anytime for unlimited access.
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            <Link to="/generate">
              <Button variant="accent" size="lg">Try For Free</Button>
            </Link>
            <Link to="/pricing">
              <Button
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-white/30 hover:!bg-white/10"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </PageWrapper>
  )
}
