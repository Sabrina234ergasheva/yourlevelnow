export default function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-surface-300">Step {currentStep} of {totalSteps}</span>
        <span className="text-sm font-medium text-brand-400">{Math.round((currentStep / totalSteps) * 100)}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
      <div className="flex justify-between mt-3">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full transition-all duration-300 ${
            i + 1 < currentStep ? 'bg-brand-500' :
            i + 1 === currentStep ? 'bg-brand-400 ring-4 ring-brand-500/30 animate-pulse' :
            'bg-white/10'
          }`} />
        ))}
      </div>
    </div>
  )
}
