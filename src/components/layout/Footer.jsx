import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'

export default function Footer() {
  const handleOpenFreeChannel = () => {
    window.open('https://t.me/yourlevel_now_bot', '_blank')
  }

  return (
    <footer className="border-t border-white/10 bg-surface-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold gradient-text">LevelUp</span>
              <span className="text-[10px] font-bold bg-brand-500/20 text-brand-300 px-1.5 py-0.5 rounded-md border border-brand-500/30">AI</span>
            </div>
            <p className="text-sm text-surface-400 leading-relaxed mb-3">Know Your Level. Know Your Path.</p>
            <button
              onClick={handleOpenFreeChannel}
              className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-palesky-500/10 text-palesky-300 border border-palesky-300/30 hover:bg-palesky-500/20 transition-all"
            >
              <Send size={14} /> Bepul Telegram Kanal 📢
            </button>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
            <div className="space-y-2">
              {[
                { to: '/', label: 'Home / Test' },
                { to: '/dashboard', label: 'Dashboard' },
                { to: '/practice', label: 'Practice' },
                { to: '/plan', label: 'My Plan' },
                { to: '/tutor', label: 'AI Tutor' },
              ].map(link => (
                <Link key={link.to} to={link.to} className="block text-sm text-surface-400 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Important</h4>
            <p className="text-xs text-surface-500 leading-relaxed">
              LevelUp English AI provides estimated English level assessments. Results are not official CEFR or IELTS certifications.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-surface-500">&copy; 2024 LevelUp English AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
