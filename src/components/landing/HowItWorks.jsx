import { motion } from 'framer-motion'
import { User, PenLine, BarChart3, Map } from 'lucide-react'

const steps = [
  { num: '01', title: 'Tell Us About You', desc: 'Tell us about your English background and goals.', Icon: User, color: 'from-blue-500 to-blue-600' },
  { num: '02', title: 'Show Us Your English', desc: 'Write a short sample and complete a diagnostic assessment.', Icon: PenLine, color: 'from-purple-500 to-purple-600' },
  { num: '03', title: 'Discover Your Real Level', desc: 'Our assessment analyzes your performance across multiple skills.', Icon: BarChart3, color: 'from-brand-500 to-brand-600' },
  { num: '04', title: 'Get Your Personal Plan', desc: 'Receive a learning plan based on your level, goals, available time and weaknesses.', Icon: Map, color: 'from-accent-500 to-accent-600' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-brand-400 tracking-wider uppercase mb-3">How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Your English Journey Starts Here</h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-500/30 via-brand-500/30 to-accent-500/30" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative text-center"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10`}>
                <step.Icon size={28} className="text-white" />
              </div>
              <p className="text-xs font-bold text-surface-400 mb-2">{step.num}</p>
              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-surface-300 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
