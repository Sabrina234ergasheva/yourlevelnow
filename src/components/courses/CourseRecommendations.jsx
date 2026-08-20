import { useState } from 'react'
import { motion } from 'framer-motion'
import courses from '../../data/courses'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import useStore from '../../store/useStore'
import { sendCoursePurchaseNotification } from '../../utils/telegramBot'
import { Sparkles, Star, Clock, Send, CheckCircle, ArrowRight, ShoppingCart, MessageSquare } from 'lucide-react'

export default function CourseRecommendations({ assessment, goals }) {
  const store = useStore()
  const { user } = store
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [sendingBot, setSendingBot] = useState(false)

  const overallLevel = assessment?.overallLevel || 'B1'
  const weakestSkill = assessment?.weakestSkill || 'grammar'
  const goalReasons = goals?.reasons || []

  // Filter & sort courses based on user's weak points and goals
  const recommendedCourses = [...courses].sort((a, b) => {
    let scoreA = 0
    let scoreB = 0

    if (a.targetSkill === weakestSkill) scoreA += 10
    if (b.targetSkill === weakestSkill) scoreB += 10

    if (goalReasons.includes('ielts') && a.category === 'ielts') scoreA += 15
    if (goalReasons.includes('ielts') && b.category === 'ielts') scoreB += 15

    if (goalReasons.includes('speaking') && a.category === 'speaking') scoreA += 10
    if (goalReasons.includes('speaking') && b.category === 'speaking') scoreB += 10

    return scoreB - scoreA
  })

  const handleBuyViaBot = async (course) => {
    setSendingBot(true)
    setSelectedCourse(course)

    if (!enrolledCourses.includes(course.id)) {
      setEnrolledCourses(prev => [...prev, course.id])
    }

    try {
      // 1. Send course purchase order to Telegram Bot
      await sendCoursePurchaseNotification(course, user, assessment)
    } catch (err) {
      console.warn('Bot order notification error:', err)
    } finally {
      setSendingBot(false)
      setShowSuccessModal(true)
    }
  }

  const handleOpenTelegram = () => {
    window.open('https://t.me/yourlevel_now_bot', '_blank')
  }

  return (
    <div className="my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass text-xs text-brand-300 mb-2 border border-brand-500/30">
            <Sparkles size={14} className="text-brand-400" />
            AI Personal Course Match
          </div>
          <h2 className="text-2xl font-bold text-white">Siz uchun tavsiya etilgan kurslar</h2>
          <p className="text-xs text-surface-300 mt-1">
            Test natijalaringiz ({overallLevel}) va zaif nuqtangiz (<span className="text-brand-300 font-semibold capitalize">{weakestSkill}</span>) bo'yicha mos keluvchi kurslar.
          </p>
        </div>
      </div>

      {/* Grid of Courses */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {recommendedCourses.map((course, idx) => {
          const isWeakPointCourse = course.targetSkill === weakestSkill
          const isEnrolled = enrolledCourses.includes(course.id)

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card hover className="h-full flex flex-col justify-between relative overflow-hidden border-white/10 hover:border-brand-500/40">
                {isWeakPointCourse && (
                  <div className="absolute -right-12 top-5 rotate-45 bg-gradient-to-r from-brand-500 to-brand-600 text-white text-[9px] font-bold py-0.5 px-12 shadow-md">
                    MAXSUS FOCUS
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{course.image}</span>
                    <Badge level={course.level.split('-')[0]} size="sm">
                      {course.level}
                    </Badge>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug hover:text-brand-300 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-xs text-surface-300 leading-relaxed mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Modules preview */}
                  <div className="space-y-1.5 mb-4 bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[11px] font-semibold text-brand-300">Modullar:</p>
                    {course.modules.slice(0, 2).map((mod, i) => (
                      <p key={i} className="text-[11px] text-surface-300 flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
                        {mod}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Meta stats */}
                  <div className="flex items-center justify-between text-xs text-surface-400 mb-4 pt-3 border-t border-white/10">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {course.duration} ({course.lessonsCount} dars)
                    </span>
                    <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                      <Star size={12} fill="currentColor" /> {course.rating}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <Button
                      fullWidth
                      size="sm"
                      variant="primary"
                      icon={Send}
                      onClick={() => handleBuyViaBot(course)}
                    >
                      Bot orqali sotib olish (Telegram)
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Telegram Purchase Order Modal */}
      {selectedCourse && (
        <Modal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="Bot orqali Kurs Sotib Olish 📲"
          size="md"
        >
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-500/20 text-brand-400 flex items-center justify-center mx-auto text-3xl">
              {selectedCourse.image}
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">{selectedCourse.title}</h3>
              <p className="text-xs text-surface-300 mt-1">
                Ushbu kurs uchun sotib olish so'rovi <strong>@yourlevel_now_bot</strong> botiga yuborildi!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-xs text-brand-200 text-left space-y-1.5">
              <p className="font-semibold text-white">Buyurtma Ma'lumotlari:</p>
              <p>• Mijoz: <strong>{user?.name || 'Foydalanuvchi'}</strong></p>
              <p>• Tanlangan Kurs: <strong>{selectedCourse.title}</strong> ({selectedCourse.level})</p>
              <p>• Darslar soni: {selectedCourse.lessonsCount} ta amaliy mashg'ulot</p>
              <p>• Bot: <strong>@yourlevel_now_bot</strong></p>
            </div>

            <div className="space-y-2">
              <Button
                fullWidth
                size="md"
                icon={MessageSquare}
                onClick={handleOpenTelegram}
                className="shadow-lg shadow-brand-500/25"
              >
                Telegram Botda Xaridni Yakunlash (@yourlevel_now_bot)
              </Button>
              <Button
                fullWidth
                size="sm"
                variant="secondary"
                onClick={() => setShowSuccessModal(false)}
              >
                Yopish
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
