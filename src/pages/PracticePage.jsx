import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'
import PageTransition from '../components/layout/PageTransition'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import LessonViewerModal from '../components/practice/LessonViewerModal'
import lessons from '../data/lessons'
import { CheckCircle, Clock, Play, MessageCircle, FileText, PartyPopper, Calendar, Sparkles, Filter, Check, Flame, Award, BookOpen, ChevronRight, HelpCircle } from 'lucide-react'

const skillColors = {
  grammar: 'yellow',
  vocabulary: 'purple',
  reading: 'blue',
  listening: 'green',
  speaking: 'brand',
  writing: 'red'
}

export default function PracticePage() {
  const navigate = useNavigate()
  const store = useStore()
  const { assessment, plan, progress, user } = store
  const [selectedWeek, setSelectedWeek] = useState(1)
  const [activeFilter, setActiveFilter] = useState('all') // 'all' | 'grammar' | 'speaking' | etc.
  const [activeLesson, setActiveLesson] = useState(null)

  if (!assessment.completed || !plan.generated) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center pt-20 px-4">
          <Card className="text-center p-8 max-w-md w-full">
            <Sparkles size={40} className="text-brand-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Shaxsiy Planingizni Yarating</h2>
            <p className="text-surface-300 text-sm mb-6">Mashg'ulotlarni boshlash uchun avval diagnostik testni yakunlang.</p>
            <Button size="lg" icon={Play} fullWidth onClick={() => navigate('/onboarding')}>
              Testni Boshlash
            </Button>
          </Card>
        </div>
      </PageTransition>
    )
  }

  const userLevel = assessment.overallLevel || 'B1'
  const weakestSkill = assessment.weakestSkill || 'grammar'
  const completedIds = progress.completedTasks.map(t => typeof t === 'string' ? t : t.id)
  const allTasks = plan.tasks || []

  // Divide tasks into 4 weekly modules based on test results
  const week1Tasks = allTasks.slice(0, 5)
  const week2Tasks = allTasks.slice(5, 10).length > 0 ? allTasks.slice(5, 10) : allTasks.slice(0, 5)
  const week3Tasks = allTasks.slice(10, 15).length > 0 ? allTasks.slice(10, 15) : allTasks.slice(0, 5)
  const week4Tasks = allTasks.slice(15, 20).length > 0 ? allTasks.slice(15, 20) : allTasks.slice(0, 5)

  const weekTasksMap = { 1: week1Tasks, 2: week2Tasks, 3: week3Tasks, 4: week4Tasks }
  const currentWeekTasks = weekTasksMap[selectedWeek] || week1Tasks

  const filteredTasks = currentWeekTasks.filter(t => {
    if (activeFilter === 'all') return true
    return t.skill === activeFilter
  })

  // Filter lessons based on active category filter
  const filteredLessons = lessons.filter(l => {
    if (activeFilter === 'all') return true
    return l.skill === activeFilter
  })

  const currentWeekCompleted = currentWeekTasks.filter(t => completedIds.includes(t.id)).length
  const weekProgressPercent = Math.round((currentWeekCompleted / currentWeekTasks.length) * 100)
  const allCurrentWeekDone = currentWeekCompleted === currentWeekTasks.length

  const handleToggleTask = (taskId, minutes = 15) => {
    store.toggleTaskCompletion(taskId, minutes)
    store.updateStreak()
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16 px-4 bg-surface-950">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                Haftalik Mashg'ulotlar va Darslar 🎯
              </h1>
              <p className="text-surface-300 text-sm mt-1">
                Test natijalaringiz ({userLevel}) va zaif nuqtalaringiz bo'yicha moslashtirilgan interaktiv darslar va amaliyotlar.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button size="sm" variant="secondary" icon={MessageCircle} onClick={() => navigate('/tutor')}>
                AI Tutor (Alex)
              </Button>
              <Button size="sm" icon={FileText} onClick={() => navigate('/plan')}>
                To'liq Plan
              </Button>
            </div>
          </motion.div>

          {/* Stats Bar - Dashboard Design */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-400">
                <CheckCircle size={20} />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{completedIds.length} / {allTasks.length}</p>
                <p className="text-[11px] text-surface-400">Bajarilgan Topshiriqlar</p>
              </div>
            </Card>

            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400">
                <Flame size={20} />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{progress.streak || 0} Kun</p>
                <p className="text-[11px] text-surface-400">Uzluksiz Ketma-ketlik</p>
              </div>
            </Card>

            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-palesky-500/20 flex items-center justify-center text-palesky-300">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{progress.totalStudyMinutes || 0} Min</p>
                <p className="text-[11px] text-surface-400">Jami Ajratilgan Vaqt</p>
              </div>
            </Card>

            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Award size={20} />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{weekProgressPercent}%</p>
                <p className="text-[11px] text-surface-400">Ushbu Hafta Bajarilishi</p>
              </div>
            </Card>
          </div>

          {/* Week Selector Tabs */}
          <Card padding="sm" className="bg-white/5">
            <div className="flex items-center justify-between overflow-x-auto p-1 gap-2 scrollbar-none">
              {[
                { num: 1, label: '1-Hafta', focus: 'Grammar & Vocabulary Booster' },
                { num: 2, label: '2-Hafta', focus: 'Speaking & Fluency Builder' },
                { num: 3, label: '3-Hafta', focus: 'Reading & Academic Skills' },
                { num: 4, label: '4-Hafta', focus: 'Listening & Writing Mastery' },
              ].map(w => {
                const isActive = selectedWeek === w.num
                return (
                  <button
                    key={w.num}
                    type="button"
                    onClick={() => setSelectedWeek(w.num)}
                    className={`flex-1 min-w-[150px] p-3 rounded-xl text-left transition-all duration-200 border ${
                      isActive
                        ? 'bg-gradient-to-r from-brand-500/20 to-purple-500/20 border-brand-500/50 shadow-md ring-1 ring-brand-500/30'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-bold ${isActive ? 'text-brand-300' : 'text-surface-400'}`}>
                        {w.label}
                      </span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-brand-400" />}
                    </div>
                    <p className="text-xs font-semibold text-white truncate">{w.focus}</p>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Progress Banner */}
          <Card className="border-brand-500/20 bg-gradient-to-r from-brand-950/40 via-surface-900 to-surface-950">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-3">
              <div>
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Calendar size={18} className="text-brand-400" />
                  {selectedWeek}-Hafta Rejasi Bajarilishi
                </h3>
                <p className="text-xs text-surface-300 mt-1">
                  {currentWeekCompleted} / {currentWeekTasks.length} ta topshiriq belgilandi ({weekProgressPercent}%)
                </p>
              </div>
              <Badge level={userLevel} size="md">
                Level: {userLevel}
              </Badge>
            </div>
            <ProgressBar value={weekProgressPercent} color="brand" size="md" />
          </Card>

          {/* Category Skill Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs text-surface-400 flex items-center gap-1 mr-1">
              <Filter size={12} /> Filtr:
            </span>
            {['all', 'grammar', 'vocabulary', 'speaking', 'listening', 'reading', 'writing'].map(sk => {
              const isSelected = activeFilter === sk
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setActiveFilter(sk)}
                  className={`text-xs px-3.5 py-1.5 rounded-full capitalize font-medium transition-all ${
                    isSelected
                      ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
                      : 'glass text-surface-300 hover:text-white'
                  }`}
                >
                  {sk}
                </button>
              )
            })}
          </div>

          {/* Interactive Lessons Section */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen size={20} className="text-brand-400" />
                Interaktiv Darslar va Amaliyot Mashqlari ({filteredLessons.length})
              </h2>
              <span className="text-xs text-brand-300">
                Sizning darajangiz: <strong className="text-white">{userLevel}</strong>
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {filteredLessons.map((les) => {
                const isLesDone = completedIds.includes(les.id)

                return (
                  <Card key={les.id} hover className="flex flex-col justify-between border-white/10 hover:border-brand-500/30">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge level={les.level} size="sm">
                            {les.level}
                          </Badge>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 capitalize font-medium">
                            {les.skill}
                          </span>
                        </div>
                        <span className="text-[11px] text-surface-400 flex items-center gap-1">
                          <Clock size={12} /> {les.duration}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white mb-1.5 hover:text-brand-300 transition-colors">
                        {les.title}
                      </h3>

                      <p className="text-xs text-surface-300 leading-relaxed mb-3 line-clamp-2">
                        {les.summary}
                      </p>

                      <div className="text-[11px] text-palesky-300 bg-white/5 px-2.5 py-1 rounded-lg inline-block mb-4">
                        {les.typeLabel}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                      <Button
                        size="sm"
                        fullWidth
                        variant={isLesDone ? 'secondary' : 'primary'}
                        icon={BookOpen}
                        onClick={() => setActiveLesson(les)}
                      >
                        {isLesDone ? "Darsni Qayta Ko'rish" : "Darsni O'tish"}
                      </Button>
                      <button
                        type="button"
                        onClick={() => handleToggleTask(les.id, 15)}
                        className={`p-2 rounded-xl border transition-all ${
                          isLesDone
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'glass border-white/10 text-surface-400 hover:text-white'
                        }`}
                        title={isLesDone ? "Bajarildi deb belgilangan" : "Bajarildi deb belgilash"}
                      >
                        <Check size={16} />
                      </button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Task Checklist Section */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle size={20} className="text-emerald-400" />
              Haftalik Vazifalar Ro'yxati ({filteredTasks.length})
            </h2>

            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <Card className="text-center py-8 text-surface-400 text-xs">
                  Ushbu filtr bo'yicha topshiriqlar mavjud emas.
                </Card>
              ) : (
                filteredTasks.map((task, i) => {
                  const isCompleted = completedIds.includes(task.id)
                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div
                        onClick={() => handleToggleTask(task.id, task.estimatedMinutes)}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                          isCompleted
                            ? 'bg-emerald-500/10 border-emerald-500/30'
                            : 'glass hover:border-brand-500/40 hover:bg-white/8'
                        }`}
                      >
                        {/* Checkbox */}
                        <div
                          className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                            isCompleted
                              ? 'bg-emerald-500 border-emerald-500 shadow-md shadow-emerald-500/30'
                              : 'border-surface-400 hover:border-brand-500'
                          }`}
                        >
                          {isCompleted && <Check size={14} className="text-white stroke-[3]" />}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className={`font-semibold text-sm ${isCompleted ? 'text-surface-400 line-through' : 'text-white'}`}>
                              {task.title}
                            </p>
                            {isCompleted && (
                              <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
                                Bajarildi
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-surface-400 line-clamp-1">{task.description}</p>
                        </div>

                        {/* Right Meta */}
                        <div className="flex items-center gap-2.5 flex-shrink-0">
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-surface-200 capitalize">
                            {task.skill}
                          </span>
                          <span className="text-xs text-surface-400 flex items-center gap-1 font-mono">
                            <Clock size={12} /> {task.estimatedMinutes}m
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Viewer Modal */}
      <LessonViewerModal
        isOpen={!!activeLesson}
        onClose={() => setActiveLesson(null)}
        lesson={activeLesson}
        isCompleted={activeLesson ? completedIds.includes(activeLesson.id) : false}
        onToggleComplete={() => activeLesson && handleToggleTask(activeLesson.id, 15)}
      />
    </PageTransition>
  )
}
