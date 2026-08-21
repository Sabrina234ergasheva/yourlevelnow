// Telegram Bot & Channel Integration Utility
// Bot Token: 8750262027:AAHfhPDWj-eeBVVh38FZpCnYs7ZW6RiMFsE
// Bot Username: @yourlevel_now_bot
// Personal Target Chat ID: 6125710820
// Telegram Channel ID: -1003995157041

const BOT_TOKEN = '8750262027:AAHfhPDWj-eeBVVh38FZpCnYs7ZW6RiMFsE'
const DEFAULT_CHAT_ID = '6125710820'
export const TELEGRAM_CHANNEL_ID = '-1003995157041'
export const TELEGRAM_CHANNEL_LINK = 'https://t.me/c/3995157041'
export const TELEGRAM_BOT_LINK = 'https://t.me/yourlevel_now_bot'

const TELEGRAM_API_URL = `https://api.telegram.org/bot${BOT_TOKEN}`

export function openTelegramChannel() {
  window.open(TELEGRAM_CHANNEL_LINK, '_blank')
}

export async function sendTelegramMessage(text, chatId = DEFAULT_CHAT_ID) {
  if (!text) return { success: false, error: 'Message text is required' }

  try {
    const response = await fetch(`${TELEGRAM_API_URL}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId || DEFAULT_CHAT_ID,
        text: text,
        parse_mode: 'HTML',
      }),
    })

    const data = await response.json()
    if (data.ok) {
      return { success: true, messageId: data.result.message_id }
    } else {
      console.warn('Telegram API Error:', data.description)
      return { success: false, error: data.description }
    }
  } catch (error) {
    console.error('Failed to send Telegram message:', error)
    return { success: false, error: error.message }
  }
}

export async function sendAssessmentNotification(assessment, user, goals, chatId = DEFAULT_CHAT_ID) {
  const name = user?.name || 'Foydalanuvchi'
  const level = assessment?.overallLevel || 'B1'
  const confidence = assessment?.confidence || 80
  const weakest = assessment?.weakestSkill || 'Grammar'
  const strongest = assessment?.strongestSkill || 'Reading'
  const targetLevel = goals?.targetLevel || 'B2'

  const message = `
🌟 <b>LevelUp English AI — Test Natijasi</b> 🌟

👤 <b>Foydalanuvchi:</b> ${name}
📊 <b>Aniqlangan Daraja:</b> <code>${level}</code> (Ishonchlilik: ${confidence}%)
🎯 <b>Maqsadli Daraja:</b> <code>${targetLevel}</code>

💪 <b>Eng kuchli ko'nikma:</b> ${strongest.toUpperCase()}
⚠️ <b>Diqqat talab ko'nikma:</b> ${weakest.toUpperCase()}

🤖 <b>AI Bot:</b> @yourlevel_now_bot
📢 <b>Kanal ID:</b> <code>${TELEGRAM_CHANNEL_ID}</code>
🌐 <b>Platforma:</b> http://localhost:3000

<i>Ushbu xabar LevelUp English AI platformasidan avtomatik ravishda yuborildi.</i>
`.trim()

  return sendTelegramMessage(message, chatId)
}

export async function sendCoursePurchaseNotification(course, user, assessment, chatId = DEFAULT_CHAT_ID) {
  const name = user?.name || 'Foydalanuvchi'
  const userLevel = assessment?.overallLevel || 'B1'

  const message = `
🛒 <b>YANGI KURS SOTIB OLISH SO'ROVI</b> 🛒

👤 <b>Mijoz nomi:</b> ${name}
📊 <b>Foydalanuvchi darajasi:</b> <code>${userLevel}</code>

📚 <b>Tanlangan Kurs:</b> ${course.title}
🏷️ <b>Kategoriya:</b> ${course.category.toUpperCase()} (${course.level})
⏱ <b>Davomiyligi:</b> ${course.duration} (${course.lessonsCount} dars)

💬 <i>Xaridor sotib olishni rasmiylashtirish uchun botga yuborildi.</i>
🤖 <b>Bot:</b> @yourlevel_now_bot
📢 <b>Rasmiy Kanal:</b> <code>${TELEGRAM_CHANNEL_ID}</code>
`.trim()

  return sendTelegramMessage(message, chatId)
}
