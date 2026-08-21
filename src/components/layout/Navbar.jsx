import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X, Play, Send, User, LogIn } from 'lucide-react'
import useStore from '../../store/useStore'
import { TELEGRAM_CHANNEL_LINK } from '../../utils/telegramBot'
import GoogleAuthModal from '../auth/GoogleAuthModal'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const store = useStore()
  const { user } = store

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Auto-open Google Auth modal on first site visit if user is not authenticated yet
  useEffect(() => {
    const hasSeenAuth = sessionStorage.getItem('levelup_seen_google_auth')
    if (!user.isAuthenticated && !user.name && !hasSeenAuth) {
      const timer = setTimeout(() => {
        setShowAuthModal(true)
        sessionStorage.setItem('levelup_seen_google_auth', 'true')
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [user.isAuthenticated, user.name])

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
    <>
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

              {/* Google Auth Button / Profile Badge */}
              {user.isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-xs text-white"
                >
                  <img
                    src={user.avatar || 'https://lh3.googleusercontent.com/a/default-user'}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover border border-brand-400/50"
                  />
                  <span className="font-medium max-w-[100px] truncate">{user.name}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAuthModal(true)}
                  className="text-xs px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-surface-200 hover:text-white transition-all border border-white/10 flex items-center gap-1.5 shadow-sm"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Google orqali Kirish
                </button>
              )}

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
              <button
                onClick={() => { setShowAuthModal(true); setMobileOpen(false) }}
                className="btn-secondary text-xs w-full py-2 flex items-center justify-center gap-2"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                {user.isAuthenticated ? user.name : 'Google orqali Kirish'}
              </button>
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

      {/* Google Auth Modal */}
      <GoogleAuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
