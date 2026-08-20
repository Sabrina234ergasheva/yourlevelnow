import { motion } from 'framer-motion'
import ProgressBar from '../ui/ProgressBar'
import Badge from '../ui/Badge'

export default function DashboardPreview() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative"
    >
      <div className="glass-strong rounded-2xl p-6 shadow-2xl shadow-brand-500/10 max-w-sm ml-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-surface-400">Your Dashboard</p>
            <p className="text-sm font-semibold text-white">English Assessment</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center">
            <span className="text-sm">📊</span>
          </div>
        </div>

        {/* Level display */}
        <div className="flex items-center justify-between mb-4 p-3 rounded-xl bg-white/5">
          <div className="text-center">
            <p className="text-xs text-surface-400 mb-1">Current</p>
            <Badge level="B1" size="md">B1</Badge>
          </div>
          <div className="flex-1 mx-4">
            <div className="h-0.5 bg-white/10 relative">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-brand-500 to-accent-500"
                initial={{ width: 0 }}
                animate={{ width: '42%' }}
                transition={{ delay: 1, duration: 1.5 }}
              />
            </div>
            <p className="text-center text-xs text-surface-400 mt-1">42%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-surface-400 mb-1">Target</p>
            <Badge level="B2" size="md">B2</Badge>
          </div>
        </div>

        {/* Weakness */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-surface-400">Main Weakness</span>
            <span className="text-xs font-medium text-red-400">Grammar Accuracy</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-surface-400">Recommended Focus</span>
            <div className="flex gap-1.5">
              <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300">Speaking</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300">Grammar</span>
            </div>
          </div>
        </div>

        {/* Mini skill bars */}
        <div className="space-y-2.5">
          <ProgressBar value={55} label="Grammar" color="yellow" size="sm" showPercentage />
          <ProgressBar value={72} label="Vocabulary" color="purple" size="sm" showPercentage />
          <ProgressBar value={60} label="Speaking" color="brand" size="sm" showPercentage />
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -left-4 top-8 glass rounded-lg px-3 py-2 shadow-lg"
      >
        <p className="text-xs text-surface-300">🔥 7-day streak</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -right-2 bottom-12 glass rounded-lg px-3 py-2 shadow-lg"
      >
        <p className="text-xs text-accent-400">📈 +2 levels this month</p>
      </motion.div>
    </motion.div>
  )
}
