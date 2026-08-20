import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import Button from '../ui/Button'

export default function CTASection() {
  const navigate = useNavigate()
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/30 to-surface-950" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-1/4 w-2 h-2 rounded-full bg-brand-400/40 animate-pulse" />
        <div className="absolute top-20 right-1/3 w-1.5 h-1.5 rounded-full bg-purple-400/40 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-16 left-1/3 w-1 h-1 rounded-full bg-accent-400/40 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      <div className="container-max px-4 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Sparkles size={32} className="text-brand-400 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to discover your real English level?
          </h2>
          <p className="text-lg text-surface-300 mb-8 max-w-xl mx-auto">
            Join thousands of learners who found their path to English mastery.
          </p>
          <Button size="lg" icon={ArrowRight} onClick={() => navigate('/onboarding')}>
            Find My Level — Free
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
