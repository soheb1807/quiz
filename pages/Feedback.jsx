import { useState } from 'react'
import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

export default function Feedback() {
  const [name,      setName]      = useState('')
  const [email,     setEmail]     = useState('')
  const [rating,    setRating]    = useState(0)
  const [message,   setMessage]   = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const handleStarClick = (star) => setRating(star)

  if (submitted) {
    return (
      <PageWrapper>
        <div className="max-w-lg mx-auto px-6 py-28 text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-6">
            🎉
          </div>
          <h2 className="font-syne font-bold text-primary text-3xl mb-3">
            Thank you, {name.split(' ')[0]}!
          </h2>
          <p className="text-muted text-base leading-relaxed mb-8">
            Your feedback helps us build a better product. We&apos;ll review your
            message and get back to you if needed.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="secondary" size="md">
            Submit another response
          </Button>
        </div>
        <Footer />
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <Badge className="mb-4">We want to hear from you</Badge>
          <h1 className="font-syne font-extrabold text-primary text-5xl mb-4">
            Share your feedback
          </h1>
          <p className="text-muted text-base leading-relaxed">
            Help us improve Lexis AI. Your thoughts shape the product roadmap.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 card-shadow flex flex-col gap-5">

          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="feedback-name" className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Name *
              </label>
              <input
                id="feedback-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
              />
            </div>
            <div>
              <label htmlFor="feedback-email" className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Email (optional)
              </label>
              <input
                id="feedback-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
              />
            </div>
          </div>

          {/* Star rating */}
          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
              Overall Rating
            </p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  id={`star-${star}`}
                  onClick={() => handleStarClick(star)}
                  className={`text-2xl transition-transform duration-100 hover:scale-110 ${
                    star <= rating ? 'text-yellow-400' : 'text-gray-200'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>


          {/* Message */}
          <div>
            <label htmlFor="feedback-message" className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
              Message *
            </label>
            <textarea
              id="feedback-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              placeholder="Tell us what you think..."
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
            />
          </div>

          <Button
            type="submit"
            variant="accent"
            size="lg"
            disabled={!name.trim() || !message.trim()}
            className="w-full"
          >
            Submit Feedback →
          </Button>
        </form>
      </div>
      <Footer />
    </PageWrapper>
  )
}
