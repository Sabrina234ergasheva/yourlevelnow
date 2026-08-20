import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const cols = { 1: 'grid-cols-1', 2: 'grid-cols-1 sm:grid-cols-2', 3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' }

export default function CheckboxGroup({ options = [], selected = [], onChange, columns = 2 }) {
  const toggle = (val) => {
    onChange(selected.includes(val) ? selected.filter(v => v !== val) : [...selected, val])
  }

  return (
    <div className={`grid ${cols[columns]} gap-3`}>
      {options.map((opt) => {
        const isSelected = selected.includes(opt.value)
        return (
          <motion.button
            key={opt.value}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => toggle(opt.value)}
            className={`text-left p-4 rounded-xl border transition-all duration-200 ${
              isSelected
                ? 'bg-brand-500/15 border-brand-500/50 ring-1 ring-brand-500/30'
                : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                isSelected ? 'border-brand-500 bg-brand-500' : 'border-surface-400'
              }`}>
                {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
              <div>
                <p className={`font-medium ${isSelected ? 'text-white' : 'text-surface-200'}`}>{opt.label}</p>
                {opt.description && <p className="text-xs text-surface-400 mt-0.5">{opt.description}</p>}
              </div>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
