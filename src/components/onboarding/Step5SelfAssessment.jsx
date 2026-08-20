import { motion } from 'framer-motion'
import useStore from '../../store/useStore'
import Slider from '../ui/Slider'
import Button from '../ui/Button'
import { ArrowRight, ArrowLeft, MessageCircle, Headphones, BookOpen, PenLine, Code, Library } from 'lucide-react'

const skills = [
  {
    key: 'speaking', label: 'Speaking', Icon: MessageCircle, color: 'text-brand-400',
    labels: ['I can understand basic questions', 'I can have simple conversations', 'I can explain my opinions', 'I can discuss abstract topics', 'I can speak confidently about complex topics'],
  },
  {
    key: 'listening', label: 'Listening', Icon: Headphones, color: 'text-green-400',
    labels: ['I can understand simple greetings', 'I can understand slow, clear speech', 'I can understand main points of clear speech', 'I can understand extended speech on most topics', 'I can understand any spoken English with ease'],
  },
  {
    key: 'reading', label: 'Reading', Icon: BookOpen, color: 'text-blue-400',
    labels: ['I can read simple signs and notices', 'I can read short, simple texts', 'I can read articles on familiar topics', 'I can read complex articles and reports', 'I can read any text with ease'],
  },
  {
    key: 'writing', label: 'Writing', Icon: PenLine, color: 'text-red-400',
    labels: ['I can write simple phrases', 'I can write short messages and notes', 'I can write about familiar topics', 'I can write clear, detailed text', 'I can write complex, well-structured text'],
  },
  {
    key: 'grammar', label: 'Grammar', Icon: Code, color: 'text-yellow-400',
    labels: ['I know basic sentence structure', 'I can use simple tenses', 'I can use a variety of structures', 'I rarely make grammatical errors', 'I have near-native grammar accuracy'],
  },
  {
    key: 'vocabulary', label: 'Vocabulary', Icon: Library, color: 'text-purple-400',
    labels: ['I know around 500 words', 'I know around 1,000–2,000 words', 'I know around 3,000–5,000 words', 'I know around 5,000–8,000 words', 'I have a very large vocabulary'],
  },
]

export default function Step5SelfAssessment({ onNext, onBack }) {
  const { selfAssessment, setSelfAssessment } = useStore()

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">How would you rate your English skills?</h2>
        <p className="text-surface-300">This is your self-assessment. Be honest — it helps us create a better plan for you.</p>
      </div>

      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.key} className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <skill.Icon size={18} className={skill.color} />
              <span className="font-medium text-white">{skill.label}</span>
            </div>
            <Slider
              min={1} max={5} step={1}
              value={selfAssessment[skill.key]}
              onChange={(val) => setSelfAssessment(skill.key, val)}
              labels={skill.labels}
            />
          </div>
        ))}
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="secondary" icon={ArrowLeft} onClick={onBack}>Back</Button>
        <Button fullWidth icon={ArrowRight} onClick={onNext}>Continue</Button>
      </div>
    </motion.div>
  )
}
