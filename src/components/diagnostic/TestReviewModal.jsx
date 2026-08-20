import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../ui/Modal'
import Badge from '../ui/Badge'
import { CheckCircle, XCircle, HelpCircle, FileText, Filter, Check, AlertTriangle } from 'lucide-react'

export default function TestReviewModal({ isOpen, onClose, testAnswers = [] }) {
  const [filter, setFilter] = useState('all') // 'all' | 'errors' | 'correct'

  if (!testAnswers || testAnswers.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Test Review (Xatolar va Javoblar)" size="lg">
        <div className="text-center py-8 text-surface-400">
          <HelpCircle size={40} className="mx-auto mb-3 opacity-50" />
          <p>Hech qanday test natijalari topilmadi. Avval testni topshiring.</p>
        </div>
      </Modal>
    )
  }

  const correctCount = testAnswers.filter(a => a.isCorrect).length
  const totalCount = testAnswers.length
  const errorCount = totalCount - correctCount

  const filteredAnswers = testAnswers.filter(a => {
    if (filter === 'errors') return !a.isCorrect
    if (filter === 'correct') return a.isCorrect
    return true
  })

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Test Review — Javoblar va Xatolar Tahlili" size="lg">
      <div className="space-y-4">
        {/* Score Summary */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-xl glass text-center">
          <div className="p-2 rounded-lg bg-white/5">
            <p className="text-xs text-surface-400">Jami Savollar</p>
            <p className="text-lg font-bold text-white">{totalCount}</p>
          </div>
          <div className="p-2 rounded-lg bg-accent-500/10 border border-accent-500/20">
            <p className="text-xs text-accent-300">To'g'ri Javoblar</p>
            <p className="text-lg font-bold text-accent-400">{correctCount}</p>
          </div>
          <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
            <p className="text-xs text-red-300">Xatolar</p>
            <p className="text-lg font-bold text-red-400">{errorCount}</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === 'all' ? 'bg-brand-500 text-white' : 'glass text-surface-300 hover:text-white'
            }`}
          >
            Barchasi ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('errors')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === 'errors' ? 'bg-red-500 text-white' : 'glass text-surface-300 hover:text-white'
            }`}
          >
            Xatolar ({errorCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('correct')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === 'correct' ? 'bg-accent-500 text-white' : 'glass text-surface-300 hover:text-white'
            }`}
          >
            To'g'ri ({correctCount})
          </button>
        </div>

        {/* Answer Cards List */}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {filteredAnswers.length === 0 ? (
            <p className="text-center py-6 text-xs text-surface-400">Ushbu filtr bo'yicha savollar mavjud emas.</p>
          ) : (
            filteredAnswers.map((item, idx) => {
              const isCorrect = item.isCorrect
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border transition-all ${
                    isCorrect
                      ? 'bg-accent-500/5 border-accent-500/20'
                      : 'bg-red-500/5 border-red-500/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle size={16} className="text-accent-400 flex-shrink-0" />
                      ) : (
                        <XCircle size={16} className="text-red-400 flex-shrink-0" />
                      )}
                      <span className="text-xs font-semibold uppercase text-surface-300">
                        {item.skill}
                      </span>
                    </div>
                    {item.difficulty && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-surface-300">
                        Diff: {item.difficulty.toFixed(1)}
                      </span>
                    )}
                  </div>

                  {item.context && (
                    <p className="text-xs text-surface-400 bg-black/20 p-2.5 rounded-lg mb-2 italic">
                      "{item.context}"
                    </p>
                  )}

                  <p className="text-sm font-medium text-white mb-3">{item.questionText}</p>

                  {/* Options & User choice */}
                  {item.options ? (
                    <div className="space-y-1.5 mb-3">
                      {item.options.map((opt, optionIdx) => {
                        const isUserChoice = item.selectedAnswer === optionIdx
                        const isRightChoice = item.correctAnswer === optionIdx

                        let optionStyle = 'bg-white/5 text-surface-300 border-white/5'
                        if (isRightChoice) {
                          optionStyle = 'bg-accent-500/20 border-accent-500/40 text-accent-200 font-medium'
                        } else if (isUserChoice && !isCorrect) {
                          optionStyle = 'bg-red-500/20 border-red-500/40 text-red-200 line-through'
                        }

                        return (
                          <div
                            key={optionIdx}
                            className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${optionStyle}`}
                          >
                            <span>
                              {String.fromCharCode(65 + optionIdx)}. {opt}
                            </span>
                            {isRightChoice && (
                              <span className="text-[10px] text-accent-400 font-semibold flex items-center gap-1">
                                <Check size={12} /> To'g'ri javob
                              </span>
                            )}
                            {isUserChoice && !isRightChoice && (
                              <span className="text-[10px] text-red-400 font-semibold">
                                Sizning javobingiz
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-lg bg-white/5 mb-3 text-xs">
                      <p className="text-surface-400 mb-1">Topshirilgan javob:</p>
                      <p className="text-white italic">"{item.selectedAnswer}"</p>
                    </div>
                  )}

                  {/* Explanation */}
                  {item.explanation && (
                    <div className="p-2.5 rounded-lg bg-brand-500/10 border border-brand-500/20 text-xs text-brand-200 flex items-start gap-2">
                      <AlertTriangle size={14} className="flex-shrink-0 mt-0.5 text-brand-400" />
                      <span>{item.explanation}</span>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </div>
    </Modal>
  )
}
