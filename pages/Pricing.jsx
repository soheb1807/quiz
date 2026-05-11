import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { PRICING_PLANS } from '@/utils/constants'

function CheckIcon({ included }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold flex-shrink-0 ${
        included
          ? 'bg-green-100 text-green-600'
          : 'bg-gray-100 text-gray-400'
      }`}
    >
      {included ? '✓' : '–'}
    </span>
  )
}

function PlanCard({ plan }) {
  return (
    <div
      className={`relative bg-white rounded-2xl p-7 flex flex-col card-shadow card-shadow-hover ${
        plan.featured ? 'border-2 border-accent' : 'border border-gray-100'
      }`}
    >
      {plan.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="featured">⭐ Most Popular</Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-syne font-bold text-primary text-xl mb-1">{plan.name}</h3>
        <p className="text-sm text-muted">{plan.desc}</p>
      </div>

      <div className="mb-6">
        <p className="font-syne font-extrabold text-primary text-4xl">{plan.price}</p>
        <p className="text-sm text-muted mt-1">{plan.period}</p>
      </div>

      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f.text} className="flex items-center gap-3">
            <CheckIcon included={f.included} />
            <span
              className={`text-sm ${f.included ? 'text-primary' : 'text-muted line-through'}`}
            >
              {f.text}
            </span>
          </li>
        ))}
      </ul>

      <Link to="/auth" className="mt-auto">
        <Button
          variant={plan.featured ? 'accent' : 'outline'}
          size="md"
          className="w-full"
        >
          {plan.cta}
        </Button>
      </Link>
    </div>
  )
}

export default function Pricing() {
  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <Badge className="mb-4">Simple pricing</Badge>
          <h1 className="font-syne font-extrabold text-primary text-5xl mb-4">
            Start free, scale when ready
          </h1>
          <p className="text-muted text-lg max-w-lg mx-auto leading-relaxed">
            All plans include core AI quiz generation. Upgrade for unlimited
            usage and advanced integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRICING_PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        {/* Money-back note */}
        <p className="text-center text-sm text-muted mt-10">
          🔒 7-day money-back guarantee on all paid plans. No questions asked.
        </p>
      </div>
      <Footer />
    </PageWrapper>
  )
}
