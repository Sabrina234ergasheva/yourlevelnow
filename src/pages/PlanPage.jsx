import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store/useStore'
import { generatePlan } from '../utils/planGenerator'
import PageTransition from '../components/layout/PageTransition'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import ProgressBar from '../components/ui/ProgressBar'
import { ArrowRight, Calendar, Clock, CheckCircle, Play } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const COLORS = ['#eab308', '#6366f1', '#8b5cf6', '#22c55e', '#3b82f6', '#ef4444']
const skillNames = ['grammar', 'vocabulary', 'speaking', 'listening', 'reading', 'writing']

export default function PlanPage() {
  const navigate = useNavigate()
  const store = useStore()
  const { assessment, plan, goals, experience, progress } = store

  useEffect(() => {
    if (assessment.completed && !plan.generated) {
      const p = generatePlan(assessment, goals, experience, experience.weeklyHours)
      store.setPlan(p)
    }
  }, [])

  if (!assessment.completed) {
    return <PageTransition><div className="min-h-screen flex items-center justify-center pt-20"><Card className="text-center"><h2 className="text-xl font-bold text-white mb-3">Complete assessment first</h2><Button onClick={() => navigate('/diagnostic')}>Take Assessment</Button></Card></div></PageTransition>
  }

  const weeklyData = Object.entries(plan.weeklyFocus || {}).filter(([_, v]) => v > 0).map(([name, value], i) => ({ name, value }))
  const completedIds = progress.completedTasks.map(t => typeof t === 'string' ? t : t.id)

  const handleCompleteTask = (taskId, minutes) => {
    store.completeTask(taskId)
    store.addStudyTime(minutes)
    store.updateStreak()
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">Your Personal English Plan</h1>
            <p className="text-surface-300">Based on your {assessment.overallLevel} level, {goals.targetLevel || 'B2'} target, and {experience.weeklyHours} hours/week</p>
          </motion.div>

          {/* Weekly Focus Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-4">Weekly Focus</h2>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-48 h-48">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={weeklyData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
                        {weeklyData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-2">
                  {weeklyData.map(({ name, value }, i) => (
                    <div key={name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="text-sm text-surface-200 capitalize">{name}</span>
                      <span className="text-sm font-medium text-white">{value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Daily Schedule */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Calendar size={20} /> Daily Schedule</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {(plan.dailySchedule || []).map((day, i) => {
                  const isToday = new Date().toLocaleDateString('en-US', { weekday: 'long' }) === day.day
                  return (
                    <div key={day.day} className={`p-4 rounded-xl border ${isToday ? 'bg-brand-500/10 border-brand-500/30' : 'bg-white/5 border-white/10'}`}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-white">{day.day}</h3>
                        {isToday && <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300">Today</span>}
                      </div>
                      {day.activities.map((act, j) => (
                        <div key={j} className="flex items-center justify-between py-1">
                          <span className="text-sm text-surface-300 capitalize">{act.skill}</span>
                          <span className="text-xs text-surface-400">{act.duration} min</span>
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            </Card>
          </motion.div>

          {/* Tasks */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-4">Your Tasks</h2>
              <div className="space-y-3">
                {(plan.tasks || []).map(task => {
                  const done = completedIds.includes(task.id)
                  return (
                    <div key={task.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${done ? 'bg-accent-500/5 border-accent-500/20 opacity-75' : 'bg-white/5 border-white/10'}`}>
                      <button onClick={() => !done && handleCompleteTask(task.id, task.estimatedMinutes)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-accent-500 border-accent-500' : 'border-surface-400 hover:border-brand-500'}`}>
                        {done && <CheckCircle size={14} className="text-white" />}
                      </button>
                      <div className="flex-1">
                        <p className={`font-medium ${done ? 'text-surface-400 line-through' : 'text-white'}`}>{task.title}</p>
                        <p className="text-xs text-surface-400">{task.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge level={task.level} size="sm">{task.level}</Badge>
                        <span className="text-xs text-surface-400 flex items-center gap-1"><Clock size={12} />{task.estimatedMinutes}m</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </motion.div>

          {/* Timeline */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Card className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-2">Estimated Timeline</h2>
              <p className="text-surface-300 text-sm mb-2">{plan.estimatedTimeline}</p>
              <p className="text-xs text-surface-400">⚠️ This is an estimate. Actual progress depends on consistency and practice quality.</p>
            </Card>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" icon={Play} onClick={() => navigate('/practice')}>Start Practicing</Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/dashboard')}>View Dashboard</Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
