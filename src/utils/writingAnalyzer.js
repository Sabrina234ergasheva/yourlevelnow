export function analyzeWriting(text) {
  if (!text || text.trim().length === 0) {
    return { estimatedLevel: 'A1', estimatedLevelNum: 1, score: 20, wordCount: 0, sentenceCount: 0, avgSentenceLength: 0, vocabularyDiversity: 0, complexSentences: 0, errors: [], strengths: [], improvements: ['Write more to get an accurate assessment'], feedback: 'Please write more text for analysis.' }
  }

  const words = text.trim().split(/\s+/)
  const wordCount = words.length
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0)
  const sentenceCount = sentences.length || 1
  const avgSentenceLength = wordCount / sentenceCount

  // Vocabulary diversity (type-token ratio)
  const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')))
  const vocabularyDiversity = uniqueWords.size / wordCount

  // Complex structures detection
  const complexConnectors = /\b(however|therefore|moreover|furthermore|although|nevertheless|consequently|whereas|despite|in addition|on the other hand|as a result)\b/gi
  const complexMatches = text.match(complexConnectors) || []
  const complexSentences = complexMatches.length

  const passiveVoice = /\b(is|are|was|were|been|being)\s+(being\s+)?\w+ed\b/gi
  const passiveCount = (text.match(passiveVoice) || []).length

  const conditionals = /\b(if|unless|provided that|as long as)\b.*\b(would|will|could|might)\b/gi
  const conditionalCount = (text.match(conditionals) || []).length

  // Error detection (simplified)
  const errors = []
  
  // Missing articles
  if (/\b(I am|I'm)\s+(student|teacher|doctor)\b/i.test(text)) {
    errors.push({ type: 'grammar', description: 'Missing article (a/an)', suggestion: 'Use "I am a student" instead of "I am student"' })
  }
  
  // Double negatives
  if (/\bdon't\s+\w+\s+no\b/i.test(text)) {
    errors.push({ type: 'grammar', description: 'Double negative detected', suggestion: 'Use single negation' })
  }

  // Very short sentences at high frequency might indicate basic level
  const shortSentences = sentences.filter(s => s.trim().split(/\s+/).length < 5).length

  // Scoring
  let score = 30 // Base score

  // Word count bonus (up to +15)
  score += Math.min(15, wordCount / 10)

  // Sentence length bonus (longer = more complex, up to +15)
  score += Math.min(15, avgSentenceLength * 1.5)

  // Vocabulary diversity bonus (up to +15)
  score += Math.min(15, vocabularyDiversity * 25)

  // Complex structures bonus (up to +15)
  score += Math.min(15, (complexSentences + passiveCount + conditionalCount) * 4)

  // Paragraph structure bonus
  if (text.includes('\n') || sentenceCount > 5) score += 5

  // Error penalty
  score -= errors.length * 3

  score = Math.max(10, Math.min(95, Math.round(score)))

  // Map score to level
  let estimatedLevel, estimatedLevelNum
  if (score < 25) { estimatedLevel = 'A1'; estimatedLevelNum = 1 }
  else if (score < 40) { estimatedLevel = 'A2'; estimatedLevelNum = 2 }
  else if (score < 55) { estimatedLevel = 'B1'; estimatedLevelNum = 3 }
  else if (score < 70) { estimatedLevel = 'B1+'; estimatedLevelNum = 3.5 }
  else if (score < 80) { estimatedLevel = 'B2'; estimatedLevelNum = 4 }
  else if (score < 90) { estimatedLevel = 'C1'; estimatedLevelNum = 5 }
  else { estimatedLevel = 'C2'; estimatedLevelNum = 6 }

  const strengths = []
  const improvements = []

  if (vocabularyDiversity > 0.6) strengths.push('Good vocabulary variety')
  else improvements.push('Try using more varied vocabulary')

  if (avgSentenceLength > 10) strengths.push('Well-developed sentences')
  else improvements.push('Try writing longer, more detailed sentences')

  if (complexSentences > 0) strengths.push('Uses connecting words effectively')
  else improvements.push('Use connecting words like however, therefore, although')

  if (wordCount >= 100) strengths.push('Good text length')
  else improvements.push('Try to write more detailed responses')

  if (errors.length === 0) strengths.push('No major grammar errors detected')

  const feedback = `Your writing shows a ${estimatedLevel} level. ${strengths.length > 0 ? 'Strengths: ' + strengths.join(', ') + '. ' : ''}${improvements.length > 0 ? 'Areas to improve: ' + improvements.join(', ') + '.' : ''}`

  return { estimatedLevel, estimatedLevelNum, score, wordCount, sentenceCount, avgSentenceLength: Math.round(avgSentenceLength * 10) / 10, vocabularyDiversity: Math.round(vocabularyDiversity * 100) / 100, complexSentences, errors, strengths, improvements, feedback }
}
