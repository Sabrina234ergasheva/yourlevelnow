import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X, Play, Send } from 'lucide-react'
import useStore from '../../store/useStore'
import { TELEGRAM_CHANNEL_LINK } from '../../utils/telegramBot'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const store = useStore()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleStartTest = () => {
    store.resetDiagnostic()
    store.startDiagnostic()
    navigate('/diagnostic')
  }

  const handleOpenFreeChannel = () => {
    window.open(TELEGRAM_CHANNEL_LINK, '_blank')
  }

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/practice', label: 'Practice' },
    { to: '/plan', label: 'My Plan' },
    { to: '/tutor', label: 'AI Tutor' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled ? 'bg-[#09080e]/90 backdrop-blur-md border-b border-white/[0.08]' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-lg font-bold text-white tracking-tight">LevelUp <span className="text-brand-400 font-extrabold">AI</span></span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    active ? 'bg-white/10 text-white font-semibold' : 'text-surface-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenFreeChannel}
              className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] text-palesky-200 hover:bg-white/[0.08] transition-colors border border-white/5 flex items-center gap-1.5"
            >
              <Send size={13} className="text-palesky-300" />
              Bepul Kanal 📢
            </button>
            <button
              type="button"
              onClick={handleStartTest}
              className="btn-primary text-xs py-1.5 px-3.5"
            >
              <Play size={13} fill="currentColor" />
              Start Test
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#09080e] border-b border-white/10 px-4 py-3 space-y-2">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}
              className="block px-3 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-white/5"
              onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button onClick={() => { handleOpenFreeChannel(); setMobileOpen(false) }}
              className="btn-secondary text-xs w-full py-2 flex items-center justify-center gap-1.5 text-palesky-200">
              <Send size={14} /> Bepul Kanal 📢
            </button>
            <button onClick={() => { handleStartTest(); setMobileOpen(false) }}
              className="btn-primary text-xs w-full py-2 flex items-center justify-center gap-1.5">
              <Play size={14} fill="currentColor" /> Start Test
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
