import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import CheckboxGroup from '../ui/CheckboxGroup'
import RadioGroup from '../ui/RadioGroup'
import Button from '../ui/Button'
import { ArrowRight, ArrowLeft, Target } from 'lucide-react'

const goalOptions = [
  { value: 'ielts', label: 'IELTS' },
  { value: 'university', label: 'University' },
  { value: 'career', label: 'Career' },
  { value: 'job_interview', label: 'Job interview' },
  { value: 'speaking', label: 'Speaking confidence' },
  { value: 'travel', label: 'Travel' },
  { value: 'abroad', label: 'Studying abroad' },
  { value: 'general', label: 'General English' },
  { value: 'other', label: 'Other' },
]

const levels = ['A1','A2','B1','B2','C1','C2'].map(l => ({ value: l, label: l }))
const ieltsBands = ['5.5','6.0','6.5','7.0','7.5','8.0+'].map(b => ({ value: b, label: `Band ${b}` }))

export default function Step2YourGoal({ onNext, onBack }) {
  const { goals, toggleGoalReason, setGoals } = useStore()

  const canContinue = goals.reasons.length > 0 && goals.targetLevel

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
          <Target size={28} className="text-purple-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Why do you want to improve your English?</h2>
        <p className="text-surface-300">Select all that apply.</p>
      </div>

      <div className="space-y-6">
        <CheckboxGroup options={goalOptions} selected={goals.reasons} onChange={(vals) => {
          const store = useStore.getState()
          store.setGoals({ reasons: vals })
        }} columns={3} />

        <div>
          <label className="block text-sm font-medium text-surface-200 mb-2">What level do you want to reach?</label>
          <RadioGroup options={levels} value={goals.targetLevel} onChange={(val) => setGoals({ targetLevel: val })} columns={3} />
        </div>

        {goals.reasons.includes('ielts') && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}>
            <label className="block text-sm font-medium text-surface-200 mb-2">Target IELTS Band</label>
            <RadioGroup options={ieltsBands} value={goals.ieltsBand} onChange={(val) => setGoals({ ieltsBand: val })} columns={3} />
          </motion.div>
        )}
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="secondary" icon={ArrowLeft} onClick={onBack}>Back</Button>
        <Button fullWidth icon={ArrowRight} onClick={onNext} disabled={!canContinue}>Continue</Button>
      </div>
    </motion.div>
  )
}
