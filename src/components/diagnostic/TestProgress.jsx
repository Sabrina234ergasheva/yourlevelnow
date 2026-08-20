import { mapDifficultyToLevel } from '../../utils/adaptiveEngine'
import Badge from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import { BookOpen, Languages, Headphones, MessageCircle, PenLine } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const skillIcons = { grammar: Languages, vocabulary: BookOpen, reading: BookOpen, listening: Headphones, speaking: MessageCircle, writing: PenLine }
const skillLabels = { grammar: 'Grammar', vocabulary: 'Vocabulary', reading: 'Reading', listening: 'Listening', speaking: 'Speaking' }

export default function TestProgress({ currentQuestion, totalEstimated, currentSkill, currentDifficulty, adaptDir }) {
  const Icon = skillIcons[currentSkill] || BookOpen
  const level = mapDifficultyToLevel(currentDifficulty)
  const progress = (currentQuestion / totalEstimated) * 100

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon size={16} className="text-surface-300" />
          <span className="text-sm text-surface-300">{skillLabels[currentSkill] || currentSkill}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-surface-400">Question {currentQuestion} of ~{totalEstimated}</span>
          <Badge level={level} size="sm">{level}</Badge>
          <AnimatePresence>
            {adaptDir && (
              <motion.span initial={{ opacity: 0, y: adaptDir === 'up' ? 5 : -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`text-xs ${adaptDir === 'up' ? 'text-yellow-400' : 'text-blue-400'}`}>
                {adaptDir === 'up' ? '▲ harder' : '▼ easier'}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
      <ProgressBar value={progress} color="brand" size="sm" />
    </div>
  )
}
