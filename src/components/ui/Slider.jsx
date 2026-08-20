export default function Slider({ min = 1, max = 5, step = 1, value, onChange, labels = [], showValue = true }) {
  const steps = []
  for (let i = min; i <= max; i += step) steps.push(i)
  
  return (
    <div className="w-full">
      <div className="relative">
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-500
            [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-brand-500/30
            [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-brand-500 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
        />
        <div className="flex justify-between mt-1">
          {steps.map(s => (
            <div key={s} className={`w-1.5 h-1.5 rounded-full transition-colors ${s <= value ? 'bg-brand-500' : 'bg-white/20'}`} />
          ))}
        </div>
      </div>
      {labels.length > 0 && (
        <div className="mt-2">
          <p className={`text-sm ${labels[value - min] ? 'text-surface-200' : 'text-surface-400'}`}>
            {showValue && <span className="font-semibold text-brand-400">{value}/{max}</span>}
            {labels[value - min] && <span className="ml-2">— {labels[value - min]}</span>}
          </p>
        </div>
      )}
    </div>
  )
}
