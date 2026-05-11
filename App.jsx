import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from '@/context/AppContext'
import Navbar from '@/components/layout/Navbar'
import Toast from '@/components/ui/Toast'
import Home from '@/pages/Home'
import Generate from '@/pages/Generate'
import HowItWorks from '@/pages/HowItWorks'
import Features from '@/pages/Features'
import Pricing from '@/pages/Pricing'
import About from '@/pages/About'
import Feedback from '@/pages/Feedback'
import History from '@/pages/History'
import LiveTest from '@/pages/LiveTest'
import Auth from '@/pages/Auth'
import QuizResults from '@/pages/QuizResults'
import Login from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-screen bg-bg font-sans">
          <Navbar />
          <main>
            <Routes>
              <Route path="/"             element={<Home />} />
              <Route path="/generate"     element={<Generate />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/features"     element={<Features />} />
              <Route path="/pricing"      element={<Pricing />} />
              <Route path="/about"        element={<About />} />
              <Route path="/feedback"     element={<Feedback />} />
              <Route path="/history"      element={<History />} />
              <Route path="/live"         element={<LiveTest />} />
              <Route path="/results"      element={<QuizResults />} />
              <Route path="/login"         element={<Auth />} />
              <Route path="/auth"         element={<Login />} />
              <Route path="*"             element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toast />
        </div>
      </AppProvider>
    </BrowserRouter>
  )
}
