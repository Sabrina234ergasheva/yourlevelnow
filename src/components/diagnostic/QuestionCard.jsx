import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Card from '../ui/Card'
import { CheckCircle, XCircle, Headphones, Mic, MicOff, Keyboard, Play, Square, RotateCcw, Volume2, Sparkles } from 'lucide-react'

export default function QuestionCard({ question, onAnswer, questionNumber }) {
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [typedAnswer, setTypedAnswer] = useState('')
  const [showTyping, setShowTyping] = useState(false)

  // Audio recording & Speech recognition state
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioUrl, setAudioUrl] = useState(null)
  const [transcript, setTranscript] = useState('')
  const [micError, setMicError] = useState(null)

  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const timerRef = useRef(null)
  const recognitionRef = useRef(null)

  useEffect(() => {
    // Setup SpeechRecognition if supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'en-US'

      recognition.onresult = (event) => {
        let currentTranscript = ''
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript + ' '
        }
        setTranscript(currentTranscript)
      }

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error)
      }

      recognitionRef.current = recognition
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (recognitionRef.current) {
        try { recognitionRef.current.stop() } catch (e) {}
      }
    }
  }, [])

  const startRecording = async () => {
    setMicError(null)
    setAudioUrl(null)
    setTranscript('')
    audioChunksRef.current = []

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(audioBlob)
        setAudioUrl(url)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
      setRecordingTime(0)

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

      if (recognitionRef.current) {
        try { recognitionRef.current.start() } catch (e) {}
      }
    } catch (err) {
      console.error('Microphone access error:', err)
      setMicError('Could not access microphone. Please check browser permissions or use typed response.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      if (timerRef.current) clearInterval(timerRef.current)

      if (recognitionRef.current) {
        try { recognitionRef.current.stop() } catch (e) {}
      }
    }
  }

  const handleSelect = (index) => {
    if (showResult) return
    setSelected(index)
    setShowResult(true)
    const correct = index === question.correctAnswer
    setTimeout(() => {
      onAnswer({ questionId: question.id, selectedAnswer: index, correct, skill: question.type, difficulty: question.difficulty })
      setSelected(null)
      setShowResult(false)
    }, 1200)
  }

  const handleSpeakingSubmit = () => {
    const textToEvaluate = audioUrl ? (transcript || typedAnswer || 'Audio response submitted') : typedAnswer
    const wordCount = textToEvaluate.trim().split(/\s+/).filter(Boolean).length
    const correct = wordCount >= 10 || recordingTime >= 5

    onAnswer({
      questionId: question.id,
      selectedAnswer: textToEvaluate,
      correct,
      skill: 'speaking',
      difficulty: question.difficulty,
      audioUrl
    })

    setTypedAnswer('')
    setAudioUrl(null)
    setTranscript('')
    setShowTyping(false)
    setRecordingTime(0)
  }

  // Speaking question
  if (question.type === 'speaking') {
    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`
    }

    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
        <Card padding="lg">
          <div className="text-center mb-6">
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
              Speaking Assessment
            </span>
            <h3 className="text-xl font-semibold text-white mt-3 leading-snug">{question.question}</h3>
            <p className="text-xs text-surface-400 mt-2">Record your answer via microphone or type your response.</p>
          </div>

          {!showTyping ? (
            <div className="flex flex-col items-center gap-5 my-4">
              {/* Recording Controls */}
              {!isRecording && !audioUrl && (
                <button
                  type="button"
                  onClick={startRecording}
                  className="w-24 h-24 rounded-full bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white flex flex-col items-center justify-center gap-1 shadow-lg shadow-red-500/30 hover:scale-105 transition-all duration-300 active:scale-95"
                >
                  <Mic size={32} />
                  <span className="text-xs font-bold uppercase tracking-wider">Record</span>
                </button>
              )}

              {isRecording && (
                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="relative flex items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-20 w-20 rounded-full bg-red-400 opacity-75"></span>
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="relative w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 text-white flex flex-col items-center justify-center gap-1 shadow-xl"
                    >
                      <Square size={24} />
                      <span className="text-[10px] font-bold uppercase">Stop</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-red-400 font-mono text-lg font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    Recording: {formatTime(recordingTime)}
                  </div>
                  {transcript && (
                    <div className="w-full glass rounded-xl p-3 text-xs text-surface-300 italic max-h-24 overflow-y-auto">
                      "{transcript}"
                    </div>
                  )}
                </div>
              )}

              {audioUrl && !isRecording && (
                <div className="w-full space-y-4">
                  <div className="p-4 rounded-xl glass border-brand-500/30 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-brand-300 flex items-center gap-1">
                        <Volume2 size={16} /> Audio Recorded ({formatTime(recordingTime)})
                      </span>
                      <button
                        type="button"
                        onClick={startRecording}
                        className="text-xs text-surface-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <RotateCcw size={12} /> Re-record
                      </button>
                    </div>
                    <audio src={audioUrl} controls className="w-full h-10 rounded-lg" />
                    {transcript && (
                      <div className="text-xs text-surface-300 bg-white/5 p-2.5 rounded-lg border border-white/5">
                        <span className="text-brand-400 font-semibold block mb-1">Live Speech Transcript:</span>
                        "{transcript}"
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleSpeakingSubmit}
                    className="btn-primary w-full py-3 flex items-center justify-center gap-2"
                  >
                    <Sparkles size={18} /> Submit Audio Response
                  </button>
                </div>
              )}

              {micError && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 text-center w-full">
                  {micError}
                </div>
              )}

              <div className="w-full border-t border-white/10 pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowTyping(true)}
                  className="text-xs text-surface-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                >
                  <Keyboard size={14} /> Prefer typing? Switch to text input
                </button>
              </div>
            </div>
          ) : (
            <div>
              <textarea
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                placeholder="Type your response here..."
                className="input-field min-h-[140px] mb-3 text-sm leading-relaxed"
              />
              <div className="flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setShowTyping(false)}
                  className="text-xs text-surface-400 hover:text-white flex items-center gap-1"
                >
                  <Mic size={14} /> Switch back to Microphone
                </button>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-surface-400">
                    {typedAnswer.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                  <button
                    type="button"
                    onClick={handleSpeakingSubmit}
                    disabled={typedAnswer.trim().length < 10}
                    className="btn-primary text-sm py-2 px-4 disabled:opacity-50"
                  >
                    Submit Text
                  </button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </motion.div>
    )
  }

  // Listening question
  const isListening = question.type === 'listening'

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
      <Card padding="lg">
        {isListening && (
          <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <Headphones size={16} className="text-blue-400" />
            <span className="text-xs text-blue-300">Listening Exercise — Read the dialogue below</span>
          </div>
        )}

        {question.context && (
          <div className={`p-4 rounded-xl mb-5 text-sm leading-relaxed whitespace-pre-line ${
            isListening ? 'bg-blue-500/5 border border-blue-500/10 text-surface-200' : 'bg-white/5 text-surface-200 border border-white/5'
          }`}>
            {question.context}
          </div>
        )}

        <h3 className="text-lg font-semibold text-white mb-5">{question.question}</h3>

        {question.options && (
          <div className="space-y-2.5">
            {question.options.map((opt, i) => {
              const isCorrect = i === question.correctAnswer
              const isSelected = selected === i
              let cls = 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
              if (showResult && isSelected && isCorrect) cls = 'bg-accent-500/15 border-accent-500/50'
              else if (showResult && isSelected && !isCorrect) cls = 'bg-red-500/15 border-red-500/50'
              else if (showResult && isCorrect) cls = 'bg-accent-500/10 border-accent-500/30'

              return (
                <button key={i} onClick={() => handleSelect(i)} disabled={showResult}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center gap-3 ${cls}`}>
                  <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-xs font-medium text-surface-300 flex-shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-surface-200">{opt}</span>
                  {showResult && isSelected && (isCorrect
                    ? <CheckCircle size={18} className="ml-auto text-accent-400" />
                    : <XCircle size={18} className="ml-auto text-red-400" />
                  )}
                </button>
              )
            })}
          </div>
        )}

        {showResult && question.explanation && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 rounded-lg bg-brand-500/10 border border-brand-500/20">
            <p className="text-sm text-brand-200">{question.explanation}</p>
          </motion.div>
        )}
      </Card>
    </motion.div>
  )
}
