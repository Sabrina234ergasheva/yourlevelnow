const variantClasses = {
  default: 'bg-surface-700/50 text-surface-200 border border-surface-600/50',
  success: 'bg-accent-500/20 text-accent-300 border border-accent-500/30',
  warning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
  danger: 'bg-red-500/20 text-red-300 border border-red-500/30',
  info: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
  level: '',
}

const levelClasses = {
  A1: 'level-a1', A2: 'level-a2', B1: 'level-b1', 'B1+': 'level-b1',
  B2: 'level-b2', 'B2+': 'level-b2', 'B2-': 'level-b2',
  C1: 'level-c1', 'C1+': 'level-c1', C2: 'level-c2',
}

const sizes = { sm: 'text-xs px-2 py-0.5', md: 'text-sm px-3 py-1', lg: 'text-base px-4 py-1.5' }

export default function Badge({ children, variant = 'default', level, size = 'md' }) {
  const cls = level
    ? `${levelClasses[level] || 'level-b1'} ${sizes[size]}`
    : `${variantClasses[variant]} ${sizes[size]}`
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${cls}`}>
      {children}
    </span>
  )
}
