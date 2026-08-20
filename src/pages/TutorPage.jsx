import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store/useStore'
import PageTransition from '../components/layout/PageTransition'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import courses from '../data/courses'
import { Send, Bot, Sparkles, BookOpen, MessageCircle, AlertTriangle, CheckCircle, Lightbulb, RefreshCw } from 'lucide-react'

const suggestions = [
  '🎯 Menga mos kurslarni ko\'rsat',
  '📝 Testdagi xatolarimni tushuntir',
  '✍️ Bugun nimani o\'rganishim kerak?',
  '🎙️ Speaking topshiriqlari va maslahatlar',
  '📊 Mening darajam va o\'sish dinamikam',
  '🔍 Grammatika qoidalarini so\'rash',
]

function getTutorResponse(msg, store) {
  const { assessment, user, goals, plan, diagnostic } = store
  const name = user.name || 'do\'stim'
  const level = assessment.overallLevel || 'B1'
  const target = goals.targetLevel || 'B2'
  const weakest = assessment.weakestSkill || 'Grammar'
  const testAnswers = assessment.testAnswers || diagnostic.answers || []
  const errors = testAnswers.filter(a => !a.isCorrect)
  const m = msg.toLowerCase()

  // Course Recommendations query
  if (m.includes('kurs') || m.includes('course') || m.includes('tavsiya')) {
    const userCourses = courses.filter(c => c.targetSkill === weakest || goals.reasons?.includes(c.category)).slice(0, 3)
    const list = userCourses.map(c => `• **${c.title}** (${c.level})\n  _${c.description}_\n  ⏱ Davomiyligi: ${c.duration}`).join('\n\n')
    
    return `Sizning **${level}** darajangiz hamda **${weakest.toUpperCase()}** bo'yicha zaif joylaringizni inobatga olgan holda maxsus kurslar:\n\n${list}\n\nUshbu kurslarga a'zo bo'lish uchun Natijalar yoki Dashboard sahifasiga o'ting! 🎓`
  }

  // Test errors query
  if (m.includes('xato') || m.includes('error') || m.includes('testdagi')) {
    if (errors.length === 0) {
      return `Tabriklayman ${name}! 🎉 So'nggi testingizda hech qanday jiddiy xato aniqlanmadi. Siz barcha savollarga to'g'ri javob berdingiz!`
    }
    const sampleErrors = errors.slice(0, 3).map((e, idx) => 
      `${idx + 1}. **${e.questionText}**\n   ❌ Sizning javobingiz: _${e.options ? e.options[e.selectedAnswer] || e.selectedAnswer : e.selectedAnswer}_\n   ✅ To'g'ri javob: _${e.options ? e.options[e.correctAnswer] || e.correctAnswer : e.correctAnswer}_\n   💡 _${e.explanation || 'Qoidalarni takrorlash tavsiya etiladi.'}_`
    ).join('\n\n')

    return `So'nggi diagnostik testingizdagi asasiy xatolar tahlili (${errors.length} ta xato):\n\n${sampleErrors}\n\nKo'proq xatolarni ko'rish uchun Dashboard sahifasidagi **"Test Xatolari va Javoblar"** tugmasini bosing! 🔍`
  }

  // Today's Plan query
  if (m.includes('bugun') || m.includes('o\'rganishim') || m.includes('study today') || m.includes('plan')) {
    const tasks = (plan.tasks || []).filter(t => !t.completed).slice(0, 3)
    if (tasks.length === 0) {
      return `Ajoyib ${name}! Bugungi barcha topshiriqlarni bajarib bo'ldingiz. Endi AI Tutor bilan erkin muloqot qilishingiz mumkin. 🌟`
    }
    return `Bugun bajarishingiz kerak bo'lgan asosiy topshiriqlar:\n\n${tasks.map((t, i) => `${i + 1}. **${t.title}** (${t.estimatedMinutes} min) — _${t.description}_`).join('\n')}\n\nAsosiy diqqatni **${weakest}** ko'nikmasiga qarating! 💪`
  }

  // Speaking query
  if (m.includes('speaking') || m.includes('gapirish') || m.includes('nutq')) {
    return `Speaking ko'nikmangizni oshirish uchun 3 ta muhim qoida:\n\n1. **Shadowing**: Audio yoki podkastlarni eshitib, ketidan o'zbekcha xayol surmasdan qaytaring.\n2. **2-Minute Challenge**: Quyidagi mavzuda to'xtamasdan 2 daqiqa gapiring:\n   👉 _"What is the most memorable day of your life and why?"_\n3. **Grammatika haqida ko'p o'ylamang**: Ravonlik (fluency) birinchi o'rinda turadi.\n\nAgar xohlasangiz, ushbu mavzu bo'yicha javobingizni shu yerga yozing, men tekshirib beraman! 🎤`
  }

  // Progress & Level query
  if (m.includes('daraj') || m.includes('level') || m.includes('dinamika') || m.includes('progress')) {
    return `Sizning hozirgi holatingiz tahlili (${name}):\n\n📊 **Hozirgi darajangiz:** ${level}\n🎯 **Maqsadingiz:** ${target}\n💪 **Eng kuchli ko'nikma:** ${assessment.strongestSkill || 'Reading'}\n⚠️ **E'tibor berish kerak:** ${weakest}\n\nUshbu sur'atda davom etsangiz, maqsadingizga erishish uchun haftasiga kamida 4-5 soat shug'ullanish kifoya qiladi! 🚀`
  }

  // General English Query & Grammar Correction Fallback
  return `Salom ${name}! Men **Alex** — sizning ingliz tili bo'yicha shaxsiy AI yordamchingizman. 🤖✨\n\nSizga quyidagilar bo'yicha yordam bera olaman:\n• Testdagi xatolaringizni tushuntirish\n• Sizga mos kurslarni tavsiya qilish\n• Inglizcha matn, insho yoki jumlalaringizdagi xatolarni tuzatish\n• Speaking va Vocabulary bo'yicha maslahat berish\n\nMenga istalgan savolingizni berishingiz mumkin!`
}

export default function TutorPage() {
  const store = useStore()
  const { tutor, user, assessment } = store
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (!initialized && tutor.messages.length === 0) {
      const welcome = {
        role: 'tutor',
        content: `Salom${user.name ? ` ${user.name}` : ''}! 👋 Men **Alex** — LevelUp AI shaxsiy boti va ingliz tili murabbiyingizman.\n\n${assessment.completed ? `Test natijalaringizga ko'ra darajangiz **${assessment.overallLevel}** deb baholandi. Maqsadingiz esa **${store.goals.targetLevel || 'B2'}** darajaga erishish.\n\nBugun nima bo'yicha shug'ullanamiz? Pastdagi tayyor savollardan birini tanlashingiz yoki o'zingiz savol yazishingiz mumkin!` : 'Hali diagnostik test topshirmagan ekansiz. Testni topshirganingizdan so\'ng sizga shaxsiy maslahatlar bera olaman!'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      store.addTutorMessage(welcome)
      setInitialized(true)
    }
  }, [])

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [tutor.messages])

  const handleSend = (text) => {
    const msg = text || input
    if (!msg.trim()) return

    store.addTutorMessage({ role: 'user', content: msg, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })
    setInput('')
    store.setTutorTyping(true)

    setTimeout(() => {
      const response = getTutorResponse(msg, store)
      store.addTutorMessage({ role: 'tutor', content: response, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })
      store.setTutorTyping(false)
    }, 800 + Math.random() * 800)
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-16 flex flex-col bg-surface-950">
        {/* Bot Header */}
        <div className="glass-strong border-b border-white/10 px-4 py-3 sticky top-16 z-20">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                <Bot size={22} className="text-white" />
              </div>
              <div>
                <h2 className="font-bold text-white text-sm flex items-center gap-1.5">
                  Alex — LevelUp AI Bot
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                    PRO
                  </span>
                </h2>
                <p className="text-xs text-surface-400">Shaxsiy ingliz tili yordamchisi</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">Faol Bot</span>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-3xl mx-auto space-y-4">
            {tutor.messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-[75%] ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
                  {msg.role === 'tutor' && (
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div className="w-5 h-5 rounded-md bg-brand-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-brand-300">AI</span>
                      </div>
                      <span className="text-xs font-semibold text-brand-300">Alex AI Bot</span>
                    </div>
                  )}
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-md ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-br-none border border-brand-500/30'
                      : 'glass text-surface-100 rounded-bl-none border border-white/10'
                  }`}>
                    {msg.content.split('**').map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white font-bold">{part}</strong> : part)}
                  </div>
                  <p className={`text-[10px] text-surface-500 mt-1 ${msg.role === 'user' ? 'text-right' : ''}`}>{msg.timestamp}</p>
                </div>
              </motion.div>
            ))}
            {tutor.isTyping && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-brand-500/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-brand-400">AI</span>
                </div>
                <div className="glass px-4 py-3 rounded-2xl rounded-bl-none">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-400 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-brand-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="w-2 h-2 rounded-full bg-brand-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Interactive Quick Action Prompt Chips */}
        <div className="px-4 py-2 border-t border-white/5 bg-surface-900/60">
          <div className="max-w-3xl mx-auto flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(s)}
                className="text-xs px-3 py-1.5 rounded-full glass hover:bg-brand-500/20 hover:border-brand-500/40 text-surface-200 transition-all flex-shrink-0 border border-white/10"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="border-t border-white/10 px-4 py-3 bg-surface-950 sticky bottom-0">
          <div className="max-w-3xl mx-auto flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Alex botga savol bering yoki javob kiritib tekshirtiring..."
              className="input-field flex-1 text-sm"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="btn-primary px-5 py-2.5 disabled:opacity-50 flex items-center justify-center"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
