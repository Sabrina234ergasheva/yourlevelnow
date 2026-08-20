import { mapLevelToNumber } from './adaptiveEngine'

export function calculateProgress(currentLevel, targetLevel) {
  const current = mapLevelToNumber(currentLevel)
  const target = mapLevelToNumber(targetLevel)
  if (target <= current) return 100
  const totalGap = target - 1 // from A1(1)
  const progress = ((current - 1) / (target - 1)) * 100
  return Math.max(0, Math.min(100, Math.round(progress)))
}

export function formatStudyTime(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  return `${h}h ${m}m`
}

export function getStudyStreak(lastStudyDate, currentStreak) {
  if (!lastStudyDate) return 0
  const today = new Date().toDateString()
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  if (lastStudyDate === today) return currentStreak
  if (lastStudyDate === yesterday.toDateString()) return currentStreak
  return 0
}

export function checkAchievements(progress, allAchievements) {
  const earned = []
  const { streak, totalStudyMinutes, completedTasks, assessmentHistory } = progress

  allAchievements.forEach(a => {
    switch (a.id) {
      case 'first_flame': if (completedTasks.length >= 1) earned.push(a); break
      case 'week_warrior': if (streak >= 7) earned.push(a); break
      case 'month_master': if (streak >= 30) earned.push(a); break
      case 'first_assessment': if (assessmentHistory.length >= 1) earned.push(a); break
      case 'dedicated_learner': if (totalStudyMinutes >= 600) earned.push(a); break
      case 'grammar_guru': if (completedTasks.filter(t => t.includes('grammar')).length >= 5) earned.push(a); break
      default: break
    }
  })
  return earned
}
