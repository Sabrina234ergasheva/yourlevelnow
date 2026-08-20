import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Check, Crown } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'

const freePlan = {
  name: 'Free',
  price: 'Free',
  features: ['Initial assessment', 'Basic level result', 'Basic learning plan', 'Limited daily practice'],
}

const premiumPlan = {
  name: 'Premium',
  price: 'Coming Soon',
  features: ['Unlimited assessments', 'AI speaking coach', 'Detailed writing analysis', 'Advanced personalized plans', 'Unlimited AI tutor', 'Progress analytics', 'Daily personalized tasks', 'IELTS preparation'],
}

export default function PricingPreview() {
  const navigate = useNavigate()

  return (
    <section className="section-padding bg-surface-950/50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-brand-400 tracking-wider uppercase mb-3">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Choose Your Path</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Free */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <Card className="h-full">
              <h3 className="text-xl font-bold text-white mb-1">{freePlan.name}</h3>
              <p className="text-3xl font-bold gradient-text mb-6">{freePlan.price}</p>
              <ul className="space-y-3 mb-8">
                {freePlan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-surface-200">
                    <Check size={16} className="text-accent-400 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Button fullWidth onClick={() => navigate('/onboarding')}>Start Free</Button>
            </Card>
          </motion.div>

          {/* Premium */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-purple-500 rounded-2xl blur opacity-30" />
              <Card className="relative h-full border-brand-500/30">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-white">{premiumPlan.name}</h3>
                  <span className="text-[10px] font-bold bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded-full border border-brand-500/30 flex items-center gap-1">
                    <Crown size={10} /> PRO
                  </span>
                </div>
                <p className="text-3xl font-bold text-surface-300 mb-6">{premiumPlan.price}</p>
                <ul className="space-y-3 mb-8">
                  {premiumPlan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-surface-200">
                      <Check size={16} className="text-brand-400 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" fullWidth disabled>Join Waitlist</Button>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
