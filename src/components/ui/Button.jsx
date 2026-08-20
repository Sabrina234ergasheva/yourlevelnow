import { Loader2 } from 'lucide-react'

const variants = {
  primary: 'bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40',
  secondary: 'glass text-white hover:bg-white/10',
  ghost: 'text-surface-300 hover:text-white hover:bg-white/5',
  danger: 'bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30',
  success: 'bg-accent-500/20 text-accent-300 border border-accent-500/30 hover:bg-accent-500/30',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
}

export default function Button({ variant = 'primary', size = 'md', children, disabled, loading, fullWidth, icon: Icon, onClick, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 active:scale-[0.97]
        ${variants[variant]} ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
    >
      {loading ? <Loader2 size={size === 'sm' ? 14 : 18} className="animate-spin" /> : Icon ? <Icon size={size === 'sm' ? 14 : 18} /> : null}
      {children}
    </button>
  )
}
