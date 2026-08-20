import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import RadioGroup from '../ui/RadioGroup'
import CheckboxGroup from '../ui/CheckboxGroup'
import Textarea from '../ui/Textarea'
import Button from '../ui/Button'
import { ArrowRight, ArrowLeft, BookOpen } from 'lucide-react'

const durations = [
  { value: 'less_6m', label: 'Less than 6 months' },
  { value: '6_12m', label: '6–12 months' },
  { value: '1_2y', label: '1–2 years' },
  { value: '2_4y', label: '2–4 years' },
  { value: '4y+', label: 'More than 4 years' },
]

const locations = [
  { value: 'school', label: 'School' },
  { value: 'university', label: 'University' },
  { value: 'language_center', label: 'Language center' },
  { value: 'private_tutor', label: 'Private tutor' },
  { value: 'online_courses', label: 'Online courses' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'self_study', label: 'Self-study' },
  { value: 'other', label: 'Other' },
]

const hours = [
  { value: '1-2', label: '1–2 hours' },
  { value: '3-5', label: '3–5 hours' },
  { value: '5-8', label: '5–8 hours' },
  { value: '8-12', label: '8–12 hours' },
  { value: '12+', label: '12+ hours' },
]

export default function Step4Experience({ onNext, onBack }) {
  const { experience, setExperience } = useStore()

  const canContinue = experience.duration && experience.weeklyHours

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center mx-auto mb-4">
          <BookOpen size={28} className="text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Tell us about your learning experience.</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-surface-200 mb-2">How long have you been learning English?</label>
          <RadioGroup options={durations} value={experience.duration} onChange={(val) => setExperience({ duration: val })} columns={1} />
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-200 mb-2">Where have you studied English?</label>
          <CheckboxGroup options={locations} selected={experience.studyLocations} onChange={(vals) => setExperience({ studyLocations: vals })} columns={2} />
        </div>

        <Textarea
          label="What resources have you used?"
          placeholder="English File, Solutions, YouTube, Duolingo..."
          value={experience.resources}
          onChange={(e) => setExperience({ resources: e.target.value })}
        />

        <div>
          <label className="block text-sm font-medium text-surface-200 mb-2">How many hours can you study per week?</label>
          <RadioGroup options={hours} value={experience.weeklyHours} onChange={(val) => setExperience({ weeklyHours: val })} columns={3} />
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="secondary" icon={ArrowLeft} onClick={onBack}>Back</Button>
        <Button fullWidth icon={ArrowRight} onClick={onNext} disabled={!canContinue}>Continue</Button>
      </div>
    </motion.div>
  )
}
