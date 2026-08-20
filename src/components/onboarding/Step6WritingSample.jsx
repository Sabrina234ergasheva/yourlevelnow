import { useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import Button from '../ui/Button'
import { ArrowLeft, Send, AlertTriangle, Loader2 } from 'lucide-react'

export default function Step6WritingSample({ onNext, onBack }) {
  const { writingSample, setWritingSample } = useStore()
  const [analyzing, setAnalyzing] = useState(false)

  const text = writingSample.text
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const charCount = text.length
  const minWords = 50
  const isEnough = wordCount >= minWords

  const handleTextChange = (e) => {
    const val = e.target.value
    setWritingSample({ text: val, wordCount: val.trim() ? val.trim().split(/\s+/).length : 0, charCount: val.length })
  }

  const handleSubmit = () => {
    setAnalyzing(true)
    setWritingSample({ submitted: true })
    setTimeout(() => onNext(), 2500)
  }

  if (analyzing) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20">
        <Loader2 size={48} className="text-brand-500 animate-spin mb-6" />
        <h3 className="text-xl font-bold text-white mb-2">Analyzing your English...</h3>
        <p className="text-surface-300">This will take a moment.</p>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Show us your English.</h2>
      </div>

      <div className="glass rounded-xl p-4 mb-6 border-yellow-500/20 bg-yellow-500/5">
        <div className="flex items-start gap-3">
          <AlertTriangle size={18} className="text-yellow-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-200">Write naturally. Don't use Google Translate or AI. We want to see your real English.</p>
        </div>
      </div>

      <div className="glass rounded-xl p-4 mb-4">
        <p className="text-sm text-surface-200 font-medium mb-1">Prompt:</p>
        <p className="text-surface-300 text-sm">Tell us about yourself, your English-learning experience, and why you want to improve your English.</p>
      </div>

      <div>
        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Start writing here..."
          className="input-field min-h-[200px] resize-y text-base leading-relaxed"
        />
        <div className="flex justify-between mt-2">
          <div className="flex gap-4">
            <span className={`text-xs ${isEnough ? 'text-accent-400' : 'text-surface-400'}`}>
              {isEnough ? '✓' : '○'} Minimum: {minWords} words
            </span>
            <span className="text-xs text-surface-400">Recommended: 80–150 words</span>
          </div>
          <div className="flex gap-3">
            <span className={`text-xs font-medium ${isEnough ? 'text-accent-400' : wordCount > 0 ? 'text-yellow-400' : 'text-surface-400'}`}>{wordCount} words</span>
            <span className="text-xs text-surface-400">{charCount} chars</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="secondary" icon={ArrowLeft} onClick={onBack}>Back</Button>
        <Button fullWidth icon={Send} onClick={handleSubmit} disabled={!isEnough}>Analyze My Writing</Button>
      </div>
    </motion.div>
  )
}
