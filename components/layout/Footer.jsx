import { Link } from 'react-router-dom'
import { NAV_LINKS } from '@/utils/constants'

/**
 * Site footer with nav links and branding.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white/70 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="font-syne font-bold text-2xl text-white tracking-tight">
              Lexis <span className="text-accent">AI</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed max-w-xs">
              Generate smart MCQ quizzes from your study notes instantly with the power of Claude AI.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-syne font-semibold mb-4 text-sm uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-accent transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-white font-syne font-semibold mb-4 text-sm uppercase tracking-wider">
              Get Started
            </h3>
            <p className="text-sm mb-4">
              Ready to revolutionize your study sessions?
            </p>
            <Link
              to="/generate"
              className="inline-flex items-center gap-2 bg-accent hover:bg-red-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
            >
              Try it free →
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs">© {currentYear} Lexis AI. All rights reserved.</p>
          <p className="text-xs text-center sm:text-right">Built with ❤️ by Harshal Suryavanshi</p>
        </div>
      </div>
    </footer>
  )
}
