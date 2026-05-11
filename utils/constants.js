export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'How it works', path: '/how-it-works' },
  { label: 'Features',     path: '/features' },
  { label: 'About Us',     path: '/about' },
  { label: 'Pricing',      path: '/pricing' },
  { label: 'Feedback',     path: '/feedback' },
  { label: 'History',      path: '/history' },
]

export const LOADING_MESSAGES = [
  'Analyzing your content with AI...',
  'Identifying key concepts...',
  'Crafting smart distractors...',
  'Reviewing question quality...',
  'Finalizing your quiz...',
]

export const DIFFICULTY_OPTIONS = [
  { value: 'easy',   label: 'Easy'   },
  { value: 'medium', label: 'Medium' },
  { value: 'hard',   label: 'Hard'   },
]

export const TYPE_OPTIONS = [
  { value: 'mcq',       label: 'Multiple Choice' },
  { value: 'truefalse', label: 'True / False'    },
  { value: 'mixed',     label: 'Mixed'           },
]

export const FEATURES = [
  { icon: '⚡', title: 'Instant Processing',   desc: 'Generate quizzes in seconds with our optimized AI pipeline.' },
  { icon: '🧠', title: 'Context-Aware AI',     desc: 'Understands meaning, not just keywords, for better questions.' },
  { icon: '📄', title: 'Multi-Format Support', desc: 'Upload PDF, DOCX, or TXT — we handle the parsing.' },
  { icon: '🎚️', title: 'Adaptive Difficulty',  desc: 'Easy, Medium, or Hard to match your study level.' },
  { icon: '📱', title: 'Mobile Optimized',     desc: 'Fully responsive — study on any device, anywhere.' },
  { icon: '🔒', title: 'Private & Secure',     desc: 'Notes are processed and never stored permanently.' },
  { icon: '📊', title: 'Score Analytics',      desc: 'Track performance and identify weak topics over time.' },
  { icon: '🔁', title: 'Retry & Shuffle',      desc: 'Retake quizzes with shuffled questions for spaced repetition.' },
  { icon: '🏆', title: 'Leaderboards',         desc: 'Compete with classmates on timed quizzes. (Pro)' },
]

export const PRICING_PLANS = [
  {
    name: 'Free', desc: 'For individual students',
    price: '₹0', period: 'Forever free', featured: false,
    features: [
      { text: '5 quizzes per day',       included: true  },
      { text: 'Up to 10 questions each', included: true  },
      { text: 'PDF export',              included: true  },
      { text: 'Basic difficulty levels', included: true  },
      { text: 'Quiz history',            included: false },
      { text: 'Kahoot / Google Forms',   included: false },
      { text: 'Analytics',               included: false },
    ],
    cta: 'Get Started',
  },
  {
    name: 'Pro', desc: 'For serious exam prep',
    price: '₹199', period: 'per month', featured: true,
    features: [
      { text: 'Unlimited quizzes',       included: true  },
      { text: 'Up to 50 questions each', included: true  },
      { text: 'All export formats',      included: true  },
      { text: 'All difficulty levels',   included: true  },
      { text: 'Full quiz history',       included: true  },
      { text: 'Score analytics',         included: true  },
      { text: 'Team collaboration',      included: false },
    ],
    cta: 'Start Free Trial',
  },
  {
    name: 'Teacher', desc: 'For educators & institutes',
    price: '₹499', period: 'per month', featured: false,
    features: [
      { text: 'Everything in Pro',        included: true },
      { text: 'Class management',         included: true },
      { text: 'Student analytics',        included: true },
      { text: 'Leaderboards',             included: true },
      { text: 'Batch quiz assignment',    included: true },
      { text: 'Priority support',         included: true },
      { text: 'Custom branding',          included: true },
    ],
    cta: 'Contact Sales',
  },
]
