import Badge from './Badge'
import ProgressBar from './ProgressBar'

const skillColors = {
  grammar: 'yellow', vocabulary: 'purple', reading: 'blue',
  listening: 'green', speaking: 'brand', writing: 'red',
}

export default function SkillCard({ skill, level, score, icon: Icon, color }) {
  const barColor = color || skillColors[skill?.toLowerCase()] || 'brand'
  return (
    <div className="glass rounded-xl p-4 hover:bg-white/8 transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={18} className="text-surface-300" />}
          <span className="font-medium text-white capitalize">{skill}</span>
        </div>
        <Badge level={level} size="sm">{level}</Badge>
      </div>
      <ProgressBar value={score} color={barColor} size="sm" />
    </div>
  )
}
