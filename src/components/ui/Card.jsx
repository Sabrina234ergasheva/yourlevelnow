export default function Card({ children, className = '', hover = false, glow = false, padding = 'md' }) {
  const paddings = { sm: 'p-4', md: 'p-6', lg: 'p-8' }
  return (
    <div className={`
      glass rounded-2xl ${paddings[padding]}
      ${hover ? 'card-hover cursor-pointer' : ''}
      ${glow ? 'animate-glow' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}
