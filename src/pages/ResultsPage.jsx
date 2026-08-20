import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import useStore from '../store/useStore'
import { generatePlan } from '../utils/planGenerator'
import PageTransition from '../components/layout/PageTransition'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import TestReviewModal from '../components/diagnostic/TestReviewModal'
import CourseRecommendations from '../components/courses/CourseRecommendations'
import { ArrowRight, Star, Target, FileSearch, BookOpen, Languages, Headphones, MessageCircle, PenLine, Library } from 'lucide-react'

const skillIcons = { grammar: Languages, vocabulary: Library, reading: BookOpen, listening: Headphones, speaking: MessageCircle, writing: PenLine }
const skillColors = { grammar: 'yellow', vocabulary: 'purple', reading: 'blue', listening: 'green', speaking: 'brand', writing: 'red' }

export default function ResultsPage() {
  const navigate = useNavigate()
  const store = useStore()
  const { assessment, estimatedLevel, goals, experience, diagnostic } = store
  const [showReviewModal, setShowReviewModal] = useState(false)

  useEffect(() => {
    if (assessment.completed && !store.plan.generated) {
      const plan = generatePlan(assessment, goals, experience, experience.weeklyHours)
      store.setPlan(plan)
    }
  }, [assessment.completed])

  if (!assessment.completed) {
    return <PageTransition><div className="min-h-screen flex items-center justify-center pt-20"><Card className="text-center"><h2 className="text-xl font-bold text-white mb-3">No assessment yet</h2><Button onClick={() => navigate('/diagnostic')}>Take Assessment</Button></Card></div></PageTransition>
  }

  const { overallLevel, confidence, skills, strengths, weaknesses, strongestSkill, weakestSkill } = assessment
  const userEstimate = estimatedLevel === 'unknown' ? 'Not sure' : estimatedLevel
  const levelMatch = estimatedLevel === overallLevel || estimatedLevel === 'unknown'
  const overEstimated = !levelMatch && estimatedLevel !== 'unknown'
  const testAnswers = assessment.testAnswers || diagnostic.answers || []

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">Your English Assessment</h1>
            <p className="text-surface-300 text-sm max-w-lg mx-auto">
              This is an estimated result based on your diagnostic performance, writing sample and self-assessment. It is not an official CEFR certification.
            </p>
          </motion.div>

          {/* Level Badge */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="text-center mb-10">
            <div className="inline-flex flex-col items-center">
              <p className="text-sm text-surface-400 mb-3">Estimated Level</p>
              <div className="w-32 h-32 rounded-full border-4 border-brand-500 flex items-center justify-center bg-brand-500/10 shadow-lg shadow-brand-500/20">
                <span className="text-4xl font-bold gradient-text">{overallLevel}</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm text-surface-300">Confidence:</span>
                <Badge variant="info" size="sm">{confidence}%</Badge>
              </div>
            </div>
          </motion.div>

          {/* Answer Review Banner */}
          {testAnswers.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-8">
              <Card className="border-brand-500/30 bg-gradient-to-r from-brand-900/30 to-purple-900/20">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                  <div>
                    <h3 className="font-semibold text-white flex items-center justify-center sm:justify-start gap-2">
                      <FileSearch size={18} className="text-brand-400" />
                      Test Javoblari va Xatolaringizni Ko'ring
                    </h3>
                    <p className="text-xs text-surface-300 mt-1">
                      {testAnswers.filter(a => a.isCorrect).length} / {testAnswers.length} ta to'g'ri javob. Qaysi savollarda xato qilganingizni batafsil ko'ring.
                    </p>
                  </div>
                  <Button size="sm" icon={FileSearch} onClick={() => setShowReviewModal(true)}>
                    Xatolar Tahlili
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Skill Breakdown */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h2 className="text-xl font-semibold text-white mb-4">Skill Breakdown</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
              {Object.entries(skills).map(([skill, data], i) => {
                const Icon = skillIcons[skill] || BookOpen
                return (
                  <motion.div key={skill} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
                    <Card padding="sm" className="h-full">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon size={16} className="text-surface-300" />
                          <span className="text-sm font-medium text-white capitalize">{skill}</span>
                        </div>
                        <Badge level={data.level} size="sm">{data.level}</Badge>
                      </div>
                      <ProgressBar value={data.score} color={skillColors[skill]} size="sm" />
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Self vs AI Comparison */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <Card className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4">Self-Assessment vs Our Assessment</h2>
              <div className="flex items-center justify-center gap-8 mb-4">
                <div className="text-center">
                  <p className="text-xs text-surface-400 mb-2">You estimated</p>
                  <Badge level={userEstimate !== 'Not sure' ? userEstimate : 'B1'} size="lg">{userEstimate}</Badge>
                </div>
                <div className="text-2xl text-surface-500">→</div>
                <div className="text-center">
                  <p className="text-xs text-surface-400 mb-2">Our assessment</p>
                  <Badge level={overallLevel} size="lg">{overallLevel}</Badge>
                </div>
              </div>
              <p className="text-sm text-surface-300 text-center">
                {levelMatch ? "Your self-assessment was accurate! You have a good understanding of your English level."
                 : overEstimated ? "You may understand English better than you can actively use it. Your writing and grammar performance suggest that your active English is currently around " + overallLevel + "."
                 : "Great news! Your English is stronger than you thought. Your performance suggests you're around " + overallLevel + "."}
              </p>
            </Card>
          </motion.div>

          {/* Strengths & Weaknesses */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <Card>
                <div className="flex items-center gap-2 mb-3">
                  <Star size={18} className="text-accent-400" />
                  <h3 className="font-semibold text-white">Strengths 💪</h3>
                </div>
                {strengths.map(s => (
                  <span key={s} className="inline-block px-3 py-1 mr-2 mb-2 rounded-full bg-accent-500/15 text-accent-300 text-sm capitalize">{s}</span>
                ))}
                <p className="text-sm text-surface-300 mt-2">Strongest skill: <span className="text-accent-400 font-medium capitalize">{strongestSkill}</span></p>
              </Card>
              <Card>
                <div className="flex items-center gap-2 mb-3">
                  <Target size={18} className="text-yellow-400" />
                  <h3 className="font-semibold text-white">Needs Improvement 📈</h3>
                </div>
                {weaknesses.map(s => (
                  <span key={s} className="inline-block px-3 py-1 mr-2 mb-2 rounded-full bg-yellow-500/15 text-yellow-300 text-sm capitalize">{s}</span>
                ))}
                <p className="text-sm text-surface-300 mt-2">Main weakness: <span className="text-yellow-400 font-medium capitalize">{weakestSkill}</span></p>
              </Card>
            </div>
          </motion.div>

          {/* Course Recommendations */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}>
            <CourseRecommendations assessment={assessment} goals={goals} />
          </motion.div>

          {/* Goal Gap */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
            <Card className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4">Your Learning Journey</h2>
              <div className="flex items-center justify-between mb-4">
                <div className="text-center"><p className="text-xs text-surface-400 mb-1">Current</p><Badge level={overallLevel} size="md">{overallLevel}</Badge></div>
                <div className="flex-1 mx-6 h-2 bg-white/10 rounded-full relative">
                  <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-brand-500 to-accent-500 rounded-full" style={{ width: '42%' }} />
                </div>
                <div className="text-center"><p className="text-xs text-surface-400 mb-1">Target</p><Badge level={goals.targetLevel} size="md">{goals.targetLevel || 'B2'}</Badge></div>
              </div>
              <p className="text-sm text-surface-300 text-center">
                With consistent practice, you may make meaningful progress over the next several months.
              </p>
            </Card>
          </motion.div>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" icon={ArrowRight} onClick={() => navigate('/plan')}>Get Your Personal Plan</Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/dashboard')}>View Dashboard</Button>
          </motion.div>
        </div>
      </div>

      <TestReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        testAnswers={testAnswers}
      />
    </PageTransition>
  )
}
