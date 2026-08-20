import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import useStore from './store/useStore'
import OnboardingPage from './pages/OnboardingPage'
import DiagnosticPage from './pages/DiagnosticPage'
import ResultsPage from './pages/ResultsPage'
import PlanPage from './pages/PlanPage'
import DashboardPage from './pages/DashboardPage'
import PracticePage from './pages/PracticePage'
import TutorPage from './pages/TutorPage'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Root route component: if assessment is completed go to dashboard, else go directly to test onboarding
function HomeRoute() {
  const { assessment } = useStore()
  if (assessment.completed) {
    return <Navigate to="/dashboard" replace />
  }
  return <OnboardingPage />
}

export default function App() {
  return (
    <div className="min-h-screen bg-surface-950 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomeRoute />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/diagnostic" element={<DiagnosticPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/plan" element={<PlanPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/tutor" element={<TutorPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
