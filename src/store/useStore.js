import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState = {
  // User Profile (Step 1)
  user: {
    name: '',
    email: '',
    avatar: '',
    isAuthenticated: false,
    authProvider: null,
    age: '',
    country: 'Uzbekistan',
    occupation: '',
  },

  // Goals (Step 2)
  goals: {
    reasons: [],
    targetLevel: '',
    ieltsBand: '',
  },

  // Self-estimated level (Step 3)
  estimatedLevel: '',

  // Learning Experience (Step 4)
  experience: {
    duration: '',
    studyLocations: [],
    resources: '',
    weeklyHours: '',
  },

  // Self Assessment (Step 5)
  selfAssessment: {
    speaking: 1,
    listening: 1,
    reading: 1,
    writing: 1,
    grammar: 1,
    vocabulary: 1,
  },

  // Writing Sample (Step 6)
  writingSample: {
    text: '',
    wordCount: 0,
    charCount: 0,
    submitted: false,
  },

  // Onboarding state
  onboarding: {
    currentStep: 1,
    totalSteps: 6,
    completed: false,
  },

  // Diagnostic Test
  diagnostic: {
    started: false,
    completed: false,
    currentQuestionIndex: 0,
    currentDifficulty: 'B1',
    answers: [],
    skillScores: {
      grammar: { correct: 0, total: 0, level: '' },
      vocabulary: { correct: 0, total: 0, level: '' },
      reading: { correct: 0, total: 0, level: '' },
      listening: { correct: 0, total: 0, level: '' },
      speaking: { score: 0, level: '' },
      writing: { score: 0, level: '' },
    },
    questionHistory: [],
  },

  // Assessment Results
  assessment: {
    completed: false,
    overallLevel: '',
    overallLevelNumeric: 0,
    confidence: 0,
    skills: {
      grammar: { level: '', score: 0 },
      vocabulary: { level: '', score: 0 },
      reading: { level: '', score: 0 },
      listening: { level: '', score: 0 },
      speaking: { level: '', score: 0 },
      writing: { level: '', score: 0 },
    },
    strengths: [],
    weaknesses: [],
    strongestSkill: '',
    weakestSkill: '',
    writingAnalysis: null,
  },

  // Learning Plan
  plan: {
    generated: false,
    weeklyFocus: {},
    dailySchedule: [],
    weeks: [],
    tasks: [],
    estimatedTimeline: '',
  },

  // Progress Tracking
  progress: {
    streak: 0,
    lastStudyDate: null,
    totalStudyMinutes: 0,
    completedTasks: [],
    achievements: [],
    assessmentHistory: [],
    skillProgress: {
      grammar: [],
      vocabulary: [],
      reading: [],
      listening: [],
      speaking: [],
      writing: [],
    },
  },

  // AI Tutor
  tutor: {
    messages: [],
    isTyping: false,
  },

  // UI State
  ui: {
    showPremiumModal: false,
    currentPage: 'landing',
  },
}

const useStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // ========== User Profile & Google Auth ==========
      setUser: (userData) => set((state) => ({
        user: { ...state.user, ...userData }
      })),

      loginWithGoogle: (googleUser) => set((state) => ({
        user: {
          ...state.user,
          name: googleUser.name || 'Google Learner',
          email: googleUser.email || 'learner@gmail.com',
          avatar: googleUser.picture || 'https://lh3.googleusercontent.com/a/default-user',
          isAuthenticated: true,
          authProvider: 'google',
        }
      })),

      logout: () => set((state) => ({
        user: {
          ...initialState.user,
        }
      })),

      // ========== Goals ==========
      setGoals: (goalData) => set((state) => ({
        goals: { ...state.goals, ...goalData }
      })),

      toggleGoalReason: (reason) => set((state) => {
        const reasons = state.goals.reasons.includes(reason)
          ? state.goals.reasons.filter(r => r !== reason)
          : [...state.goals.reasons, reason]
        return { goals: { ...state.goals, reasons } }
      }),

      // ========== Estimated Level ==========
      setEstimatedLevel: (level) => set({ estimatedLevel: level }),

      // ========== Experience ==========
      setExperience: (expData) => set((state) => ({
        experience: { ...state.experience, ...expData }
      })),

      toggleStudyLocation: (location) => set((state) => {
        const locations = state.experience.studyLocations.includes(location)
          ? state.experience.studyLocations.filter(l => l !== location)
          : [...state.experience.studyLocations, location]
        return { experience: { ...state.experience, studyLocations: locations } }
      }),

      // ========== Self Assessment ==========
      setSelfAssessment: (skill, value) => set((state) => ({
        selfAssessment: { ...state.selfAssessment, [skill]: value }
      })),

      // ========== Writing Sample ==========
      setWritingSample: (sampleData) => set((state) => ({
        writingSample: { ...state.writingSample, ...sampleData }
      })),

      // ========== Onboarding ==========
      setOnboardingStep: (step) => set((state) => ({
        onboarding: { ...state.onboarding, currentStep: step }
      })),

      completeOnboarding: () => set((state) => ({
        onboarding: { ...state.onboarding, completed: true }
      })),

      // ========== Diagnostic ==========
      startDiagnostic: () => set((state) => ({
        diagnostic: {
          ...state.diagnostic,
          started: true,
          currentDifficulty: state.estimatedLevel || 'B1',
        }
      })),

      setDiagnosticAnswer: (answer) => set((state) => ({
        diagnostic: {
          ...state.diagnostic,
          answers: [...state.diagnostic.answers, answer],
          currentQuestionIndex: state.diagnostic.currentQuestionIndex + 1,
        }
      })),

      setDiagnosticDifficulty: (difficulty) => set((state) => ({
        diagnostic: { ...state.diagnostic, currentDifficulty: difficulty }
      })),

      updateSkillScore: (skill, correct) => set((state) => {
        const current = state.diagnostic.skillScores[skill]
        return {
          diagnostic: {
            ...state.diagnostic,
            skillScores: {
              ...state.diagnostic.skillScores,
              [skill]: {
                ...current,
                correct: current.correct + (correct ? 1 : 0),
                total: current.total + 1,
              },
            },
          },
        }
      }),

      addQuestionToHistory: (question) => set((state) => ({
        diagnostic: {
          ...state.diagnostic,
          questionHistory: [...state.diagnostic.questionHistory, question],
        }
      })),

      completeDiagnostic: () => set((state) => ({
        diagnostic: { ...state.diagnostic, completed: true }
      })),

      // ========== Assessment ==========
      setAssessment: (assessmentData) => set({
        assessment: { ...assessmentData, completed: true }
      }),

      // ========== Learning Plan ==========
      setPlan: (planData) => set({
        plan: { ...planData, generated: true }
      }),

      // ========== Progress ==========
      completeTask: (taskId) => set((state) => ({
        progress: {
          ...state.progress,
          completedTasks: state.progress.completedTasks.includes(taskId)
            ? state.progress.completedTasks
            : [...state.progress.completedTasks, taskId],
        }
      })),

      toggleTaskCompletion: (taskId, minutes = 15) => set((state) => {
        const exists = state.progress.completedTasks.includes(taskId)
        const newCompleted = exists
          ? state.progress.completedTasks.filter(id => id !== taskId)
          : [...state.progress.completedTasks, taskId]
        
        const minutesDelta = exists ? -minutes : minutes
        const newTime = Math.max(0, state.progress.totalStudyMinutes + minutesDelta)

        return {
          progress: {
            ...state.progress,
            completedTasks: newCompleted,
            totalStudyMinutes: newTime,
          }
        }
      }),

      addStudyTime: (minutes) => set((state) => ({
        progress: {
          ...state.progress,
          totalStudyMinutes: state.progress.totalStudyMinutes + minutes,
        }
      })),

      updateStreak: () => set((state) => {
        const today = new Date().toDateString()
        const lastStudy = state.progress.lastStudyDate
        let newStreak = state.progress.streak

        if (lastStudy !== today) {
          const yesterday = new Date()
          yesterday.setDate(yesterday.getDate() - 1)
          if (lastStudy === yesterday.toDateString()) {
            newStreak += 1
          } else if (lastStudy !== today) {
            newStreak = 1
          }
        }

        return {
          progress: {
            ...state.progress,
            streak: newStreak,
            lastStudyDate: today,
          }
        }
      }),

      addAchievement: (achievement) => set((state) => ({
        progress: {
          ...state.progress,
          achievements: state.progress.achievements.includes(achievement.id)
            ? state.progress.achievements
            : [...state.progress.achievements, achievement],
        }
      })),

      addAssessmentToHistory: (assessmentResult) => set((state) => ({
        progress: {
          ...state.progress,
          assessmentHistory: [...state.progress.assessmentHistory, assessmentResult],
        }
      })),

      // ========== AI Tutor ==========
      addTutorMessage: (message) => set((state) => ({
        tutor: {
          ...state.tutor,
          messages: [...state.tutor.messages, message],
        }
      })),

      setTutorTyping: (isTyping) => set((state) => ({
        tutor: { ...state.tutor, isTyping }
      })),

      // ========== UI ==========
      setShowPremiumModal: (show) => set((state) => ({
        ui: { ...state.ui, showPremiumModal: show }
      })),

      // ========== Reset ==========
      resetAll: () => set(initialState),

      resetDiagnostic: () => set((state) => ({
        diagnostic: initialState.diagnostic,
        assessment: initialState.assessment,
      })),
    }),
    {
      name: 'levelup-english-ai',
      version: 1,
    }
  )
)

export default useStore
