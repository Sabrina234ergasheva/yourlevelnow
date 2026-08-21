import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import useStore from '../store/useStore'
import { calculateProgress, formatStudyTime } from '../utils/progressTracker'
import PageTransition from '../components/layout/PageTransition'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressRing from '../components/ui/ProgressRing'
import ProgressBar from '../components/ui/ProgressBar'
import TestReviewModal from '../components/diagnostic/TestReviewModal'
import CourseRecommendations from '../components/courses/CourseRecommendations'
import { sendAssessmentNotification, TELEGRAM_CHANNEL_LINK } from '../utils/telegramBot'
import achievements from '../data/achievements'
import { Flame, Clock, Play, MessageCircle, FileText, RefreshCw, Trophy, FileSearch, Sparkles, Send, Check, ExternalLink, ArrowRight } from 'lucide-react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'

const skillColors = { grammar: 'yellow', vocabulary: 'purple', reading: 'blue', listening: 'green', speaking: 'brand', writing: 'red' }

export default function DashboardPage() {
  const navigate = useNavigate()
  const store = useStore()
  const { assessment, goals, progress, user, diagnostic } = store
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [telegramSent, setTelegramSent] = useState(false)
  const [sendingTelegram, setSendingTelegram] = useState(false)

  if (!assessment.completed) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center pt-20 px-4">
          <Card className="text-center p-8 max-w-md w-full">
            <Sparkles size={36} className="text-brand-400 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-white mb-1.5">Welcome to LevelUp AI</h2>
            <p className="text-surface-400 text-xs mb-6">Diagnostik testni topshirib o'z ingliz tili darajangizni aniqlang.</p>
            <Button size="md" icon={Play} fullWidth onClick={() => { store.startDiagnostic(); navigate('/diagnostic') }}>
              Start Test (Testni Boshlash)
            </Button>
          </Card>
        </div>
      </PageTransition>
    )
  }

  const prog = calculateProgress(assessment.overallLevel, goals.targetLevel || 'B2')
  const radarData = Object.entries(assessment.skills).map(([name, data]) => ({ skill: name.charAt(0).toUpperCase() + name.slice(1), score: data.score }))
  const earnedIds = progress.achievements.map(a => typeof a === 'string' ? a : a.id)
  const allEarned = assessment.completed && !earnedIds.includes('first_assessment')
    ? [...earnedIds, 'first_assessment'] : earnedIds

  const pastAnswers = assessment.testAnswers || diagnostic.answers || []

  const handleStartTest = () => {
    store.resetDiagnostic()
    store.startDiagnostic()
    navigate('/diagnostic')
  }

  const handleOpenFreeChannel = () => {
    window.open(TELEGRAM_CHANNEL_LINK, '_blank')
  }

  const handleSendTelegram = async () => {
    setSendingTelegram(true)
    try {
      await sendAssessmentNotification(assessment, user, goals)
      setTelegramSent(true)
      setTimeout(() => setTelegramSent(false), 4000)
    } catch (e) {
      console.error(e)
    } finally {
      setSendingTelegram(false)
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-20 pb-16 px-4">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Salom{user.name ? `, ${user.name}` : ''}! 👋
              </h1>
              <p className="text-xs text-surface-400 mt-0.5">Shaxsiy ingliz tili o'sish ko'rsatkichlaringiz.</p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button size="sm" variant="secondary" icon={Send} onClick={handleOpenFreeChannel} className="text-xs border-white/10">
                Bepul Kanal 📢
              </Button>
              <Button size="sm" icon={Play} onClick={handleStartTest} className="text-xs">
                Start Test
              </Button>
            </div>
          </div>

          {/* Quick Action Navigation */}
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" icon={Play} onClick={handleStartTest}>
              Start Test
            </Button>
            <Button size="sm" variant="secondary" icon={Send} onClick={handleOpenFreeChannel} className="text-palesky-200 border-palesky-300/40">
              Bepul Telegram Kanal 📢
            </Button>
            <Button size="sm" variant="secondary" icon={FileSearch} onClick={() => setShowReviewModal(true)}>
              Test Xatolari Tahlili
            </Button>
            <Button
              size="sm"
              variant={telegramSent ? 'success' : 'secondary'}
              icon={telegramSent ? Check : Send}
              onClick={handleSendTelegram}
              disabled={sendingTelegram}
            >
              {telegramSent ? 'Telegramga Yuborildi!' : 'Botga Hisobot (@yourlevel_now_bot)'}
            </Button>
            <Button size="sm" variant="secondary" icon={ArrowRight} onClick={() => navigate('/practice')}>
              Practice
            </Button>
            <Button size="sm" variant="secondary" icon={MessageCircle} onClick={() => navigate('/tutor')}>
              AI Tutor Bot
            </Button>
          </div>

          {/* Free Channel Banner Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-6">
            <Card className="border-palesky-400/30 bg-gradient-to-r from-palesky-900/30 via-surface-900 to-surface-950">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-palesky-500/20 text-palesky-300 flex items-center justify-center text-xl flex-shrink-0">
                    📢
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">LevelUp AI Rasmiy Telegram Kanaliga Qo'shiling!</h3>
                    <p className="text-xs text-surface-300 mt-0.5">
                      Har kuni bepul audio darslar, grammatika lug'atlari, IELTS maslahatlar hamda jonli testlar! (ID: -1003995157041)
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="secondary" icon={ExternalLink} onClick={handleOpenFreeChannel} className="text-palesky-200 border-palesky-300/40 flex-shrink-0">
                  Kanalga Qo'shilish
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Core Overview Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Level Progress */}
            <Card className="flex flex-col items-center justify-center p-6 text-center">
              <ProgressRing value={prog} size={130} label="progress" />
              <div className="flex items-center gap-4 mt-3 mb-2">
                <div><p className="text-[10px] text-surface-400">Current</p><Badge level={assessment.overallLevel} size="md">{assessment.overallLevel}</Badge></div>
                <span className="text-surface-600">→</span>
                <div><p className="text-[10px] text-surface-400">Target</p><Badge level={goals.targetLevel || 'B2'} size="md">{goals.targetLevel || 'B2'}</Badge></div>
              </div>
              <button type="button" onClick={handleStartTest} className="text-xs text-brand-300 hover:underline flex items-center gap-1 mt-1">
                <RefreshCw size={12} /> Retake Test
              </button>
            </Card>

            {/* Streak & Time Stats */}
            <div className="space-y-3 flex flex-col justify-between">
              <Card className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center">
                  <Flame size={20} />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{progress.streak || 0} Kun</p>
                  <p className="text-xs text-surface-400">Streak</p>
                </div>
              </Card>

              <Card className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-palesky-500/10 text-palesky-300 flex items-center justify-center">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{formatStudyTime(progress.totalStudyMinutes || 0)}</p>
                  <p className="text-xs text-surface-400">Total Practice Time</p>
                </div>
              </Card>
            </div>

            {/* Radar Chart */}
            <Card className="p-4">
              <h3 className="text-xs font-semibold text-surface-300 mb-2">Skills Radar</h3>
              <ResponsiveContainer width="100%" height={160}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Radar dataKey="score" fill="#c2185b" fillOpacity={0.25} stroke="#c2185b" strokeWidth={1.5} />
                </RadarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Test Answers Review Card */}
          {pastAnswers.length > 0 && (
            <Card className="p-4 border-brand-500/20 bg-brand-500/[0.04]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <FileSearch size={16} className="text-brand-400" />
                    Avvalgi Test Javoblari va Xatolar
                  </h3>
                  <p className="text-xs text-surface-400 mt-0.5">
                    {pastAnswers.filter(a => a.isCorrect).length} / {pastAnswers.length} ta to'g'ri javob berilgan.
                  </p>
                </div>
                <Button size="sm" icon={FileSearch} onClick={() => setShowReviewModal(true)}>
                  Xatolar Tahlili
                </Button>
              </div>
            </Card>
          )}

          {/* Skill Breakdown Details */}
          <Card className="p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Skill Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(assessment.skills).map(([skill, data]) => (
                <div key={skill} className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-surface-300 capitalize">{skill}</span>
                    <Badge level={data.level} size="sm">{data.level}</Badge>
                  </div>
                  <ProgressBar value={data.score} color={skillColors[skill]} size="sm" />
                </div>
              ))}
            </div>
          </Card>

          {/* Course Recommendations */}
          <CourseRecommendations assessment={assessment} goals={goals} />

          {/* Achievements */}
          <Card className="p-5">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Trophy size={16} className="text-yellow-400" /> Achievements
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {achievements.map(a => {
                const earned = allEarned.includes(a.id)
                return (
                  <div key={a.id} className={`text-center p-2.5 rounded-xl border transition-all ${earned ? 'bg-white/5 border-white/10' : 'bg-white/[0.02] border-white/5 opacity-30'}`}>
                    <span className="text-xl block mb-0.5">{a.icon}</span>
                    <p className="text-[11px] font-medium text-surface-200 truncate">{a.title}</p>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Test Review Modal */}
      <TestReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        testAnswers={pastAnswers}
      />
    </PageTransition>
  )
}
