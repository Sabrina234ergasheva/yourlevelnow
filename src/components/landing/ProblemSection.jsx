import { motion } from 'framer-motion'
import { Target, BarChart3, Map } from 'lucide-react'
import Card from '../ui/Card'

const problems = [
  { icon: '🎯', title: 'Studying the wrong things', desc: "Without knowing your real level, you waste time on material that's too easy or too hard." },
  { icon: '📊', title: 'No clear progress tracking', desc: "You study every day but can't tell if you're actually improving." },
  { icon: '🗺️', title: 'No personalized path', desc: "Generic courses don't address YOUR specific weaknesses." },
]

export default function ProblemSection() {
  return (
    <section className="section-padding bg-surface-950">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-brand-400 tracking-wider uppercase mb-3">The Problem</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white max-w-2xl mx-auto text-balance">
            Most learners don't know what they actually need to study.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <Card hover className="h-full">
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-surface-300 leading-relaxed">{p.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
