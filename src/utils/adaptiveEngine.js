// Adaptive Testing Engine
// Maps CEFR level strings to numeric difficulty values
export function mapLevelToNumber(level) {
  const map = { 'A1': 1, 'A2': 2, 'B1': 3, 'B1+': 3.5, 'B2': 4, 'B2+': 4.5, 'B2-': 3.8, 'C1': 5, 'C1+': 5.5, 'C2': 6, 'unknown': 3 }
  return map[level] || 3
}

export function mapDifficultyToLevel(num) {
  if (num <= 1.3) return 'A1'
  if (num <= 2.3) return 'A2'
  if (num <= 3.0) return 'B1'
  if (num <= 3.6) return 'B1+'
  if (num <= 4.0) return 'B2'
  if (num <= 4.6) return 'B2+'
  if (num <= 5.3) return 'C1'
  return 'C2'
}

export function calculateDifficultyAdjustment(currentDifficulty, isCorrect, consecutiveCorrect, consecutiveIncorrect) {
  let adjustment = 0
  if (isCorrect) {
    if (consecutiveCorrect >= 3) adjustment = 0.5
    else if (consecutiveCorrect >= 2) adjustment = 0.3
    else adjustment = 0.15
  } else {
    if (consecutiveIncorrect >= 2) adjustment = -0.5
    else adjustment = -0.25
  }
  const newDiff = Math.max(1, Math.min(6, currentDifficulty + adjustment))
  return newDiff
}

export function selectNextQuestion(questionBank, answeredIds, currentDifficulty, skillCounts = {}) {
  const unanswered = questionBank.filter(q => !answeredIds.includes(q.id))
  if (unanswered.length === 0) return null

  // Find least-asked skill for balance
  const allSkills = ['grammar', 'vocabulary', 'reading', 'listening', 'speaking']
  const leastAskedSkill = allSkills.reduce((a, b) => (skillCounts[a] || 0) <= (skillCounts[b] || 0) ? a : b)

  // Find questions within ±1 of current difficulty
  const closeMatches = unanswered.filter(q => Math.abs(q.difficulty - currentDifficulty) <= 1.2)
  const pool = closeMatches.length > 0 ? closeMatches : unanswered

  // Prefer the least-asked skill
  const preferred = pool.filter(q => q.type === leastAskedSkill)
  const finalPool = preferred.length > 0 ? preferred : pool

  // Sort by closeness to current difficulty
  finalPool.sort((a, b) => Math.abs(a.difficulty - currentDifficulty) - Math.abs(b.difficulty - currentDifficulty))
  return finalPool[0] || pool[0] || unanswered[0]
}

export function shouldEndTest(totalAnswered, answers) {
  if (totalAnswered >= 20) return { shouldEnd: true, reason: 'Maximum questions reached' }

  // Check confidence - if last 5 answers are at similar difficulty, we're confident
  if (totalAnswered >= 12) {
    const recent = answers.slice(-6)
    const correctRate = recent.filter(a => a.correct).length / recent.length
    if (correctRate > 0.4 && correctRate < 0.9) {
      return { shouldEnd: true, reason: 'Sufficient confidence achieved' }
    }
  }
  return { shouldEnd: false, reason: '' }
}
