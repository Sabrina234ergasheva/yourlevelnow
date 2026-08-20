import { mapDifficultyToLevel } from './adaptiveEngine'
import { analyzeWriting } from './writingAnalyzer'

export function calculateAssessment(diagnosticAnswers, writingSampleText, selfAssessment) {
  // Calculate per-skill scores from diagnostic
  const skillResults = {}
  const skillTypes = ['grammar', 'vocabulary', 'reading', 'listening', 'speaking']

  skillTypes.forEach(skill => {
    const answers = diagnosticAnswers.filter(a => a.skill === skill)
    if (answers.length === 0) {
      skillResults[skill] = { correct: 0, total: 0, avgDifficulty: 3, score: 50 }
      return
    }
    const correct = answers.filter(a => a.correct).length
    const avgDiff = answers.reduce((s, a) => s + (a.difficulty || 3), 0) / answers.length
    const accuracy = correct / answers.length
    // Score combines accuracy with difficulty level
    const score = Math.round((accuracy * 0.6 + (avgDiff / 6) * 0.4) * 100)
    skillResults[skill] = { correct, total: answers.length, avgDifficulty: avgDiff, score }
  })

  // Analyze writing
  const writingAnalysis = analyzeWriting(writingSampleText)
  skillResults['writing'] = { score: writingAnalysis.score, avgDifficulty: writingAnalysis.estimatedLevelNum || 3 }

  // Map self-assessment (1-5) to difficulty scale (1-6)
  const selfMap = {}
  Object.entries(selfAssessment).forEach(([skill, val]) => {
    selfMap[skill] = (val / 5) * 6
  })

  // Combine: Diagnostic 60%, Writing/Self 25%, Self 15%
  const skills = {}
  let totalScore = 0
  let scoreCount = 0

  skillTypes.forEach(skill => {
    const diagScore = skillResults[skill]?.score || 50
    const selfScore = ((selfMap[skill] || 3) / 6) * 100
    const combined = diagScore * 0.7 + selfScore * 0.3
    const avgDiff = skillResults[skill]?.avgDifficulty || 3
    const level = mapDifficultyToLevel(avgDiff * 0.6 + (selfMap[skill] || 3) * 0.15 + (combined / 100) * 6 * 0.25)
    skills[skill] = { level, score: Math.round(combined) }
    totalScore += combined
    scoreCount++
  })

  // Writing skill from analyzer
  skills['writing'] = { level: writingAnalysis.estimatedLevel, score: writingAnalysis.score }
  totalScore += writingAnalysis.score
  scoreCount++

  const avgScore = totalScore / scoreCount
  const overallDifficulty = avgScore / 100 * 6
  const overallLevel = mapDifficultyToLevel(overallDifficulty)
  const overallLevelNumeric = overallDifficulty

  // Determine strengths and weaknesses
  const sortedSkills = Object.entries(skills).sort((a, b) => b[1].score - a[1].score)
  const strengths = sortedSkills.slice(0, 2).map(([name]) => name)
  const weaknesses = sortedSkills.slice(-2).map(([name]) => name)
  const strongestSkill = sortedSkills[0][0]
  const weakestSkill = sortedSkills[sortedSkills.length - 1][0]

  // Confidence based on number of answers and consistency
  const confidence = Math.min(95, Math.max(55, 60 + diagnosticAnswers.length * 1.5 + (writingSampleText.length > 100 ? 10 : 0)))

  return {
    completed: true,
    overallLevel,
    overallLevelNumeric,
    confidence: Math.round(confidence),
    skills,
    strengths,
    weaknesses,
    strongestSkill,
    weakestSkill,
    writingAnalysis,
  }
}
