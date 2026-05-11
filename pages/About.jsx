import PageWrapper from '@/components/layout/PageWrapper'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'

const TEAM = [
  {
    initials: 'OS',
    name: 'Mr. Omkar Shinde',
    role: 'Founder & CEO',
    bio: 'International Collaborator, Social entrepreneur, Researcher, and advocate for Youth-driven innovation. A proud member of the Global Shapers Community (an Initiative of the World Economic Forum).',
    color: 'from-primary to-accent2',
    image: '/team-omkar.png'
  },
  {
    initials: 'HS',
    name: 'Mr. Harshal Suryavanshi',
    role: 'Founder & CTO',
    bio: 'AI & ML Developer, Full-Stack Engineer, UI/UX Designer, user-centric solutions. Google Student Ambassador (GSA) and Top 10 Finalist in FUNDMYCRAZY, powered by Google Gemini.',
    color: 'from-primary to-accent2',
    image: '/team-harshal.png'
  },

]

function TeamCard({ initials, name, role, color, bio, image }) {
  return (
    <div className="flex flex-col items-start text-left p-8 bg-white rounded-3xl card-shadow h-full hover:shadow-lg transition-all duration-300 border border-gray-50/50">
      <div className="flex items-center gap-4 mb-4">
        {image ? (
          <img src={image} alt={name} className="w-16 h-16 rounded-full object-cover shadow-sm ring-4 ring-gray-50/50" />
        ) : (
          <div
            className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} flex items-center justify-center shadow-sm ring-4 ring-gray-50/50`}
          >
            <span className="font-syne font-bold text-white text-xl">{initials}</span>
          </div>
        )}
        <div>
          <p className="font-syne font-bold text-primary text-lg tracking-tight">{name}</p>
          <p className="text-sm font-semibold text-accent mt-0.5">{role}</p>
        </div>
      </div>
      {bio && (
        <p className="text-sm text-gray-500 leading-relaxed font-sans">{bio}</p>
      )}
    </div>
  )
}

export default function About() {
  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 mx-auto bg-gray-100 text-gray-700 hover:bg-gray-200 uppercase tracking-widest text-xs font-bold px-4 py-1.5 ring-1 ring-gray-200">Our story</Badge>
          <h1 className="font-syne font-extrabold tracking-tight text-primary text-5xl sm:text-6xl mb-6">
            Built by students,<br/><span className="text-gray-400">for students.</span>
          </h1>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-2xl p-8 card-shadow mb-8">
          <h2 className="font-syne font-bold text-primary text-2xl mb-4">
            Our Mission
          </h2>
          <p className="text-muted text-base leading-relaxed mb-4">
            We started Lexis AI because we were frustrated with passive studying — reading
            notes over and over without actually retaining information. Active recall through
            quizzes is one of the most evidence-backed study techniques, but creating good
            questions manually takes hours.
          </p>
          <p className="text-muted text-base leading-relaxed">
            With Lexis AI, we've automated the hardest part: generating high-quality questions
            that actually test understanding, not just memorization. Powered by Claude, our
            quiz generator creates contextually aware MCQs with smart distractors and clear
            explanations — the kind of questions a human expert would write.
          </p>
        </div>

        {/* Highlight quote */}
        <blockquote className="relative bg-gradient-to-br from-[#1a1a2e] to-[#122340] rounded-3xl p-10 sm:p-14 mb-16 overflow-hidden card-shadow">
          <div className="absolute top-4 left-8 text-8xl text-white/5 font-serif font-black leading-none pointer-events-none">
            "
          </div>
          <p className="relative z-10 font-serif text-white/95 text-xl sm:text-2xl leading-relaxed max-w-2xl mx-auto text-center font-medium">
            "The best way to learn is to be tested on what you've studied.
            This platform just made that 100× easier."
          </p>
          <p className="relative z-10 text-white/50 text-xs sm:text-sm mt-8 text-center uppercase tracking-[0.2em] font-semibold">— Lexis AI Founders</p>
        </blockquote>

        {/* Team */}
        <h2 className="font-syne font-bold text-primary text-2xl mb-6 text-center">
          Meet the team
        </h2>
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 max-w-3xl mx-auto">
          {TEAM.map((member) => (
            <div key={member.initials} className="flex-1 w-full sm:max-w-[320px]">
              <TeamCard {...member} />
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { icon: '🎓', title: 'Student-first', desc: 'Every product decision is made with students in mind, optimizing for actual learning over metrics.' },
            { icon: '🔬', title: 'Science-backed', desc: 'Built on the principles of active recall, spaced repetition, and interleaving.' },
            { icon: '🌍', title: 'Accessible', desc: 'A deeply generous free tier is always available. Quality education shouldn\'t be paywalled.' },
          ].map((v) => (
            <div key={v.title} className="bg-white rounded-3xl p-8 card-shadow flex flex-col items-center sm:items-start text-center sm:text-left transition-transform duration-300 hover:-translate-y-1 border border-white/50">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl border border-gray-100 shadow-sm mb-6">
                {v.icon}
              </div>
              <h3 className="font-syne font-bold text-primary text-xl mb-3 tracking-tight">{v.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-sans">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </PageWrapper>
  )
}
