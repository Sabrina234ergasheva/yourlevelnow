import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { ArrowRight, ArrowLeft, Gauge } from 'lucide-react'

const levels = [
  { value: 'A1', label: 'A1 — Beginner', desc: 'I know basic words and phrases' },
  { value: 'A2', label: 'A2 — Elementary', desc: 'I can handle simple conversations' },
  { value: 'B1', label: 'B1 — Intermediate', desc: 'I can discuss familiar topics' },
  { value: 'B2', label: 'B2 — Upper Intermediate', desc: 'I can communicate fluently on most topics' },
  { value: 'C1', label: 'C1 — Advanced', desc: 'I can express myself fluently and spontaneously' },
  { value: 'C2', label: 'C2 — Proficiency', desc: 'I can understand virtually everything' },
  { value: 'unknown', label: "I don't know", desc: "No worries! We'll figure it out" },
]

export default function Step3CurrentLevel({ onNext, onBack }) {
  const { estimatedLevel, setEstimatedLevel } = useStore()

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 flex items-center justify-center mx-auto mb-4">
          <Gauge size={28} className="text-yellow-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">What do you think your current level is?</h2>
        <p className="text-surface-300">Don't worry if you're not sure. This is only your estimate. We'll assess your level later.</p>
      </div>

      <div className="space-y-2.5">
        {levels.map((level) => (
          <motion.button
            key={level.value}
            whileTap={{ scale: 0.98 }}
            onClick={() => setEstimatedLevel(level.value)}
            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-4 ${
              estimatedLevel === level.value
                ? 'bg-brand-500/15 border-brand-500/50 ring-1 ring-brand-500/30'
                : 'bg-white/5 border-white/10 hover:bg-white/8'
            }`}
          >
            {level.value !== 'unknown' ? (
              <Badge level={level.value} size="md">{level.value}</Badge>
            ) : (
              <span className="text-lg">🤷</span>
            )}
            <div>
              <p className="font-medium text-white">{level.label}</p>
              <p className="text-xs text-surface-400">{level.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="secondary" icon={ArrowLeft} onClick={onBack}>Back</Button>
        <Button fullWidth icon={ArrowRight} onClick={onNext} disabled={!estimatedLevel}>Continue</Button>
      </div>
    </motion.div>
  )
}
