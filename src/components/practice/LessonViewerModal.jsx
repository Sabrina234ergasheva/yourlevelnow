import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../ui/Modal'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { BookOpen, CheckCircle, Clock, Lightbulb, HelpCircle, Check, XCircle, Sparkles } from 'lucide-react'

export default function LessonViewerModal({ isOpen, onClose, lesson, isCompleted, onToggleComplete }) {
  const [selectedOption, setSelectedOption] = useState(null)
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false)

  if (!lesson) return null

  const content = lesson.content || {}
  const quiz = content.practiceQuestion

  const handleOptionClick = (idx) => {
    if (showAnswerFeedback) return
    setSelectedOption(idx)
    setShowAnswerFeedback(true)
  }

  const handleResetQuiz = () => {
    setSelectedOption(null)
    setShowAnswerFeedback(false)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={lesson.title} size="lg">
      <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
        {/* Lesson Header Meta */}
        <div className="flex items-center justify-between p-3 rounded-xl glass border-brand-500/20">
          <div className="flex items-center gap-2">
            <Badge level={lesson.level} size="sm">
              Level {lesson.level}
            </Badge>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 text-brand-300 font-medium capitalize">
              {lesson.skill}
            </span>
          </div>
          <span className="text-xs text-surface-400 flex items-center gap-1">
            <Clock size={12} /> {lesson.duration}
          </span>
        </div>

        {/* Summary */}
        <p className="text-xs text-surface-300 italic bg-white/5 p-3 rounded-xl border border-white/5">
          {lesson.summary}
        </p>

        {/* Theory & Explanation */}
        {content.explanation && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen size={16} className="text-brand-400" /> Dars Nazariyasi va Qoidalar
            </h4>
            <div className="p-4 rounded-xl glass text-xs text-surface-200 leading-relaxed whitespace-pre-line border-white/10">
              {content.explanation.split('**').map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white block font-bold mt-1">{part}</strong> : part)}
            </div>
          </div>
        )}

        {/* Key Points */}
        {content.keyPoints && content.keyPoints.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Lightbulb size={16} className="text-yellow-400" /> Muhim Eslatmalar va Maslahatlar
            </h4>
            <div className="p-3.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 space-y-1.5">
              {content.keyPoints.map((pt, i) => (
                <p key={i} className="text-xs text-yellow-200 flex items-start gap-2">
                  <span className="text-yellow-400 font-bold">•</span>
                  <span>{pt}</span>
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Mini Interactive Practice Quiz */}
        {quiz && (
          <div className="space-y-3 p-4 rounded-xl border border-brand-500/30 bg-gradient-to-br from-brand-950/30 to-surface-900">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <HelpCircle size={16} className="text-brand-400" /> Tezkor Amaliy Mashq (Quiz)
              </h4>
              {showAnswerFeedback && (
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="text-[11px] text-surface-400 hover:text-white underline"
                >
                  Qayta ishlash
                </button>
              )}
            </div>

            <p className="text-xs font-semibold text-white">{quiz.question}</p>

            <div className="space-y-2">
              {quiz.options.map((opt, idx) => {
                const isCorrect = idx === quiz.correctAnswer
                const isSelected = selectedOption === idx

                let btnStyle = 'bg-white/5 border-white/10 hover:bg-white/10 text-surface-200'
                if (showAnswerFeedback) {
                  if (isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 font-semibold'
                  else if (isSelected) btnStyle = 'bg-red-500/20 border-red-500/50 text-red-200 line-through'
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleOptionClick(idx)}
                    disabled={showAnswerFeedback}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{String.fromCharCode(65 + idx)}. {opt}</span>
                    {showAnswerFeedback && isCorrect && <Check size={14} className="text-emerald-400 flex-shrink-0" />}
                    {showAnswerFeedback && isSelected && !isCorrect && <XCircle size={14} className="text-red-400 flex-shrink-0" />}
                  </button>
                )
              })}
            </div>

            {showAnswerFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3 rounded-lg text-xs leading-relaxed ${
                  selectedOption === quiz.correctAnswer
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-200'
                    : 'bg-red-500/10 border border-red-500/20 text-red-200'
                }`}
              >
                <p className="font-semibold mb-0.5">
                  {selectedOption === quiz.correctAnswer ? "✓ Barrakalla! To'g'ri javob." : "✕ Noto'g'ri."}
                </p>
                <p>{quiz.explanation}</p>
              </motion.div>
            )}
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Yopish
          </Button>
          <Button
            size="sm"
            variant={isCompleted ? 'success' : 'primary'}
            icon={CheckCircle}
            onClick={() => {
              onToggleComplete()
              onClose()
            }}
          >
            {isCompleted ? "Bajarildi (Qaytarish)" : "Darsni Bajarildi deb Belgilash"}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
