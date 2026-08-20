import { motion } from 'framer-motion'
import { CheckCircle, Shield } from 'lucide-react'

const features = [
  'Free diagnostic assessment',
  'Personalized level estimate',
  'Basic learning plan',
  'AI-powered analysis',
]

export default function TrustSection() {
  return (
    <section className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent-500/20 flex items-center justify-center mx-auto mb-6">
            <Shield size={28} className="text-accent-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Your first assessment is free.</h2>
          <p className="text-lg text-surface-300 mb-8">No credit card required.</p>

          <div className="grid sm:grid-cols-2 gap-3 max-w-md mx-auto mb-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2 text-left"
              >
                <CheckCircle size={18} className="text-accent-400 flex-shrink-0" />
                <span className="text-sm text-surface-200">{f}</span>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-surface-500 leading-relaxed max-w-lg mx-auto">
            LevelUp English AI provides estimated assessments. Results are not official CEFR or IELTS certifications.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
