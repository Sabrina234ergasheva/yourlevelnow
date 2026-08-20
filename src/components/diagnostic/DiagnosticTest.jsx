import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../store/useStore'
import questions from '../../data/questions'
import { selectNextQuestion, calculateDifficultyAdjustment, mapLevelToNumber, shouldEndTest } from '../../utils/adaptiveEngine'
import { calculateAssessment } from '../../utils/levelCalculator'
import { sendAssessmentNotification } from '../../utils/telegramBot'
import TestProgress from './TestProgress'
import QuestionCard from './QuestionCard'
import { Loader2 } from 'lucide-react'

export default function DiagnosticTest() {
  const navigate = useNavigate()
  const store = useStore()
  const { estimatedLevel, selfAssessment, writingSample, user, goals } = store

  const [currentQ, setCurrentQ] = useState(null)
  const [answers, setAnswers] = useState([])
  const [difficulty, setDifficulty] = useState(mapLevelToNumber(estimatedLevel || 'B1'))
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0)
  const [consecutiveIncorrect, setConsecutiveIncorrect] = useState(0)
  const [skillCounts, setSkillCounts] = useState({})
  const [questionNum, setQuestionNum] = useState(1)
  const [analyzing, setAnalyzing] = useState(false)
  const [adaptDir, setAdaptDir] = useState(null)

  useEffect(() => {
    const first = selectNextQuestion(questions, [], difficulty, {})
    setCurrentQ(first)
  }, [])

  const handleAnswer = useCallback((answer) => {
    const isCorrect = answer.correct
    const fullAnswerRecord = {
      ...answer,
      questionText: currentQ.question,
      context: currentQ.context || null,
      options: currentQ.options || null,
      correctAnswer: currentQ.correctAnswer,
      explanation: currentQ.explanation || null,
      difficulty,
      skill: currentQ.type,
      isCorrect
    }

    const newAnswers = [...answers, fullAnswerRecord]
    setAnswers(newAnswers)

    const newCC = isCorrect ? consecutiveCorrect + 1 : 0
    const newCI = isCorrect ? 0 : consecutiveIncorrect + 1
    setConsecutiveCorrect(newCC)
    setConsecutiveIncorrect(newCI)

    const newDiff = calculateDifficultyAdjustment(difficulty, isCorrect, newCC, newCI)
    if (Math.abs(newDiff - difficulty) > 0.2) {
      setAdaptDir(newDiff > difficulty ? 'up' : 'down')
      setTimeout(() => setAdaptDir(null), 1500)
    }
    setDifficulty(newDiff)

    const newSkillCounts = { ...skillCounts, [currentQ.type]: (skillCounts[currentQ.type] || 0) + 1 }
    setSkillCounts(newSkillCounts)

    // Check if test should end
    const endCheck = shouldEndTest(newAnswers.length, newAnswers)
    if (endCheck.shouldEnd) {
      finishTest(newAnswers)
      return
    }

    const answeredIds = newAnswers.map(a => a.questionId)
    const next = selectNextQuestion(questions, answeredIds, newDiff, newSkillCounts)
    if (!next) {
      finishTest(newAnswers)
      return
    }

    setQuestionNum(q => q + 1)
    setTimeout(() => setCurrentQ(next), 600)
  }, [answers, difficulty, consecutiveCorrect, consecutiveIncorrect, currentQ, skillCounts])

  const finishTest = (finalAnswers) => {
    setAnalyzing(true)
    setTimeout(async () => {
      const result = calculateAssessment(finalAnswers, writingSample.text, selfAssessment)
      // Save test details with answers history
      const fullResult = {
        ...result,
        testAnswers: finalAnswers,
        testDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      }
      store.setAssessment(fullResult)
      store.addAssessmentToHistory(fullResult)
      store.completeDiagnostic()

      // Automatically send Telegram notification to user's chat ID
      try {
        await sendAssessmentNotification(fullResult, user, goals)
      } catch (err) {
        console.warn('Telegram notification failed:', err)
      }

      navigate('/results')
    }, 3000)
  }

  if (analyzing) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 size={56} className="text-brand-500 animate-spin mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Analyzing your English...</h2>
        <p className="text-surface-300">Calculating your personalized assessment & sending Telegram notification.</p>
        <div className="mt-8 space-y-2 text-sm text-surface-400">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>✓ Scoring diagnostic answers...</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>✓ Analyzing writing sample...</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>✓ Sending report to Telegram (@yourlevel_now_bot)...</motion.p>
        </div>
      </motion.div>
    )
  }

  if (!currentQ) return null

  return (
    <div className="max-w-3xl mx-auto">
      <TestProgress currentQuestion={questionNum} totalEstimated={20} currentSkill={currentQ.type} currentDifficulty={difficulty} adaptDir={adaptDir} />
      <AnimatePresence mode="wait">
        <QuestionCard key={currentQ.id} question={currentQ} onAnswer={handleAnswer} questionNumber={questionNum} />
      </AnimatePresence>
    </div>
  )
}
