import { useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import Input from '../ui/Input'
import RadioGroup from '../ui/RadioGroup'
import Button from '../ui/Button'
import GoogleAuthModal from '../auth/GoogleAuthModal'
import { ArrowRight, User, Sparkles } from 'lucide-react'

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
  const [showAuthModal, setShowAuthModal] = useState(false)

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-6">
        <div className="w-14 h-14 rounded-2xl bg-brand-500/20 flex items-center justify-center mx-auto mb-3">
          <User size={28} className="text-brand-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-1.5">Let's get to know you.</h2>
        <p className="text-surface-300 text-xs">Tell us a little about yourself or sign in with Google.</p>
      </div>

      {/* Google Quick Sign-In Option */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() => setShowAuthModal(true)}
          className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border border-white/10 glass hover:bg-white/[0.08] transition-all text-xs font-semibold text-white"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          {user.isAuthenticated ? `Google bilan ulangan (${user.name})` : 'Google orqali Tezkor Kirish'}
        </button>
      </div>

      <div className="space-y-4">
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

      <GoogleAuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </motion.div>
  )
}
