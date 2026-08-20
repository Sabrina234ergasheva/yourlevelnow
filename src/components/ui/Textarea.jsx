export default function Textarea({ label, error, helper, maxLength, showCount, wordCount, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="block text-sm font-medium text-surface-200 mb-1.5">{label}</label>}
      <textarea {...props} className={`input-field min-h-[120px] resize-y ${error ? 'border-red-500/50 focus:ring-red-500/50' : ''}`} maxLength={maxLength} />
      <div className="flex justify-between mt-1.5">
        <div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          {helper && !error && <p className="text-xs text-surface-400">{helper}</p>}
        </div>
        <div className="flex gap-3">
          {wordCount !== undefined && <span className="text-xs text-surface-400">{wordCount} words</span>}
          {showCount && maxLength && <span className="text-xs text-surface-400">{(props.value || '').length}/{maxLength}</span>}
          {showCount && !maxLength && <span className="text-xs text-surface-400">{(props.value || '').length} chars</span>}
        </div>
      </div>
    </div>
  )
}
