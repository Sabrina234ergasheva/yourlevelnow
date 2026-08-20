const colors = {
  brand: 'bg-brand-500',
  accent: 'bg-accent-500',
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  red: 'bg-red-500',
  purple: 'bg-purple-500',
}

const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-3.5' }

export default function ProgressBar({ value = 0, label, showPercentage = false, color = 'brand', size = 'md', animated = true }) {
  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm text-surface-300">{label}</span>}
          {showPercentage && <span className="text-sm font-medium text-surface-200">{Math.round(value)}%</span>}
        </div>
      )}
      <div className={`w-full bg-white/10 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${heights[size]} ${colors[color]} rounded-full ${animated ? 'transition-all duration-700 ease-out' : ''}`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  )
}
