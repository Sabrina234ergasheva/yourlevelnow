import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import Input from '../ui/Input'
import RadioGroup from '../ui/RadioGroup'
import Button from '../ui/Button'
import { ArrowRight, User } from 'lucide-react'

const occupations = [
  { value: 'school_student', label: 'School student' },
  { value: 'university_student', label: 'University student' },
  { value: 'working', label: 'Working' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'job_seeker', label: 'Job seeker' },
  { value: 'other', label: 'Other' },
]

export default function Step1AboutYou({ onNext }) {
  const { user, setUser } = useStore()

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-2xl bg-brand-500/20 flex items-center justify-center mx-auto mb-4">
          <User size={28} className="text-brand-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Let's get to know you.</h2>
        <p className="text-surface-300">Tell us a little about yourself.</p>
      </div>

      <div className="space-y-5">
        <Input label="Your name" placeholder="Enter your name" value={user.name} onChange={(e) => setUser({ name: e.target.value })} />
        <Input label="Your age" type="number" placeholder="Your age" value={user.age} onChange={(e) => setUser({ age: e.target.value })} />
        <Input label="Country" placeholder="Your country" value={user.country} onChange={(e) => setUser({ country: e.target.value })} />
        
        <div>
          <label className="block text-sm font-medium text-surface-200 mb-2">Occupation / Status</label>
          <RadioGroup options={occupations} value={user.occupation} onChange={(val) => setUser({ occupation: val })} columns={2} />
        </div>
      </div>

      <div className="mt-8">
        <Button fullWidth icon={ArrowRight} onClick={onNext} disabled={!user.name.trim()}>Continue</Button>
      </div>
    </motion.div>
  )
}
