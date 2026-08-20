import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import useStore from '../store/useStore'
import PageTransition from '../components/layout/PageTransition'
import DiagnosticTest from '../components/diagnostic/DiagnosticTest'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { Play, Clock, Languages, BookOpen, Headphones, MessageCircle, PenLine } from 'lucide-react'

const testSkills = [
  { icon: Languages, label: 'Grammar', color: 'text-yellow-400' },
  { icon: BookOpen, label: 'Vocabulary', color: 'text-purple-400' },
  { icon: BookOpen, label: 'Reading', color: 'text-blue-400' },
  { icon: Headphones, label: 'Listening', color: 'text-green-400' },
  { icon: MessageCircle, label: 'Speaking', color: 'text-brand-400' },
]

export default function DiagnosticPage() {
  const navigate = useNavigate()
  const { onboarding } = useStore()
  const [started, setStarted] = useState(false)

  if (!onboarding.completed) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <Card className="text-center max-w-md">
            <h2 className="text-xl font-bold text-white mb-3">Complete onboarding first</h2>
            <p className="text-surface-300 mb-6">Please tell us about yourself before taking the assessment.</p>
            <Button onClick={() => navigate('/onboarding')}>Start Onboarding</Button>
          </Card>
        </div>
      </PageTransition>
    )
  }

  if (!started) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center pt-20 px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xl">
            <Card padding="lg">
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-white mb-3">Your Diagnostic Assessment</h1>
                <p className="text-surface-300">This adaptive test adjusts to your level. Answer honestly — there's no penalty for wrong answers.</p>
              </div>

              <div className="flex items-center gap-2 justify-center mb-6 text-sm text-surface-400">
                <Clock size={16} /> Estimated time: 10–15 minutes
              </div>

              <div className="mb-8">
                <p className="text-sm font-medium text-surface-200 mb-3">Skills being tested:</p>
                <div className="flex flex-wrap gap-2">
                  {testSkills.map(s => (
                    <div key={s.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
                      <s.icon size={14} className={s.color} />
                      <span className="text-sm text-surface-200">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button fullWidth size="lg" icon={Play} onClick={() => setStarted(true)}>
                Begin Assessment
              </Button>
            </Card>
          </motion.div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16 px-4">
        <DiagnosticTest />
      </div>
    </PageTransition>
  )
}
