import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import useStore from '../../store/useStore'
import { CheckCircle2, LogOut, Sparkles, User, Mail, ShieldCheck } from 'lucide-react'

export default function GoogleAuthModal({ isOpen, onClose }) {
  const store = useStore()
  const { user } = store
  const [loading, setLoading] = useState(false)
  const [selectedDemoAccount, setSelectedDemoAccount] = useState(null)

  const demoAccounts = [
    {
      name: 'Sabrina Ergasheva',
      email: 'sabrina234ergasheva@gmail.com',
      picture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    },
    {
      name: 'Azizbek Rahimov',
      email: 'azizbek.rahimov@gmail.com',
      picture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    }
  ]

  const handleGoogleLogin = (acc) => {
    setLoading(true)
    setSelectedDemoAccount(acc)

    setTimeout(() => {
      store.loginWithGoogle({
        name: acc.name,
        email: acc.email,
        picture: acc.picture,
      })
      setLoading(false)
      onClose()
    }, 1200)
  }

  const handleLogout = () => {
    store.logout()
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Google orqali Tizimga Kirish" size="md">
      <div className="space-y-4 text-center py-2">
        {!user.isAuthenticated ? (
          <>
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-brand-400">
              <Sparkles size={24} />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">Google Akkauntingizni Tanlang</h3>
              <p className="text-xs text-surface-400 mt-1">
                LevelUp AI platformasiga Google akkauntingiz orqali 1 marta bosish bilan tezkor kiring.
              </p>
            </div>

            {/* Google Accounts Selection List */}
            <div className="space-y-2 text-left pt-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handleGoogleLogin(acc)}
                  disabled={loading}
                  className="w-full flex items-center justify-between p-3 rounded-xl border border-white/10 glass hover:border-brand-500/40 hover:bg-white/[0.08] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={acc.picture}
                      alt={acc.name}
                      className="w-9 h-9 rounded-full object-cover border border-white/20"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-brand-300 transition-colors">
                        {acc.name}
                      </p>
                      <p className="text-[11px] text-surface-400 font-mono">{acc.email}</p>
                    </div>
                  </div>

                  {/* Official Google G Logo */}
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </button>
              ))}
            </div>

            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-2 text-center text-xs text-brand-300 flex items-center justify-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-brand-400 border-t-transparent animate-spin" />
                Google orqali avtorizatsiya qilinmoqda ({selectedDemoAccount?.name})...
              </motion.div>
            )}
          </>
        ) : (
          /* Signed In State */
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
              <img
                src={user.avatar || 'https://lh3.googleusercontent.com/a/default-user'}
                alt={user.name}
                className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-brand-500/50 shadow-lg object-cover"
              />
              <h3 className="text-base font-bold text-white">{user.name}</h3>
              <p className="text-xs text-surface-400 font-mono mt-0.5">{user.email}</p>
              <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium mt-2">
                <ShieldCheck size={12} /> Google bilan Ulangan
              </span>
            </div>

            <Button fullWidth size="sm" variant="secondary" icon={LogOut} onClick={handleLogout}>
              Tizimdan Chiqish (Sign Out)
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
