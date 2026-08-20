import { mapLevelToNumber, mapDifficultyToLevel } from './adaptiveEngine'

const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const hoursMap = { '1-2': 1.5, '3-5': 4, '5-8': 6.5, '8-12': 10, '12+': 14 }

export function generatePlan(assessment, goals, experience, weeklyHours) {
  const totalHours = hoursMap[weeklyHours] || 4
  const totalMinutesPerWeek = totalHours * 60

  // Determine skill priorities
  const skillScores = {}
  const allSkills = ['grammar', 'vocabulary', 'reading', 'listening', 'speaking', 'writing']
  allSkills.forEach(s => { skillScores[s] = assessment.skills?.[s]?.score || 50 })

  // Sort weakest first
  const sorted = Object.entries(skillScores).sort((a, b) => a[1] - b[1])
  const weakest = sorted[0][0]
  const secondWeakest = sorted[1][0]

  // Adjust focus based on goals
  const weeklyFocus = {}
  let remaining = 100
  
  // Weakest skill gets most focus
  weeklyFocus[weakest] = 35
  weeklyFocus[secondWeakest] = 25
  remaining -= 60

  // Goal-based adjustments
  if (goals.reasons?.includes('ielts')) {
    weeklyFocus['writing'] = (weeklyFocus['writing'] || 0) + 5
    weeklyFocus['speaking'] = (weeklyFocus['speaking'] || 0) + 5
    remaining -= 10
  }
  if (goals.reasons?.includes('speaking')) {
    weeklyFocus['speaking'] = (weeklyFocus['speaking'] || 0) + 10
    remaining -= 10
  }

  // Distribute remaining across other skills
  const otherSkills = allSkills.filter(s => !weeklyFocus[s] || weeklyFocus[s] < 10)
  const perOther = Math.floor(Math.max(0, remaining) / Math.max(1, otherSkills.length))
  otherSkills.forEach(s => { weeklyFocus[s] = (weeklyFocus[s] || 0) + perOther })

  // Normalize to 100%
  const total = Object.values(weeklyFocus).reduce((a, b) => a + b, 0)
  allSkills.forEach(s => { weeklyFocus[s] = Math.round((weeklyFocus[s] || 0) / total * 100) })

  // Generate daily schedule
  let daysPerWeek = totalHours <= 2 ? 3 : totalHours <= 5 ? 4 : totalHours <= 8 ? 5 : 6
  const minutesPerDay = Math.round(totalMinutesPerWeek / daysPerWeek)

  const dailySchedule = []
  const activeDays = dayNames.slice(0, daysPerWeek)
  const focusSkills = sorted.map(([s]) => s)

  activeDays.forEach((day, i) => {
    const activities = []
    const skill1 = focusSkills[i % focusSkills.length]
    const skill2 = focusSkills[(i + 1) % focusSkills.length]
    const skill3 = focusSkills[(i + 2) % focusSkills.length]

    const t1 = Math.round(minutesPerDay * 0.4)
    const t2 = Math.round(minutesPerDay * 0.35)
    const t3 = minutesPerDay - t1 - t2

    activities.push({ skill: skill1, duration: t1, task: getTaskForSkill(skill1, assessment) })
    activities.push({ skill: skill2, duration: t2, task: getTaskForSkill(skill2, assessment) })
    if (t3 >= 10) activities.push({ skill: skill3, duration: t3, task: getTaskForSkill(skill3, assessment) })

    dailySchedule.push({ day, activities })
  })

  // Generate tasks
  const currentLevel = assessment.overallLevel || 'B1'
  const tasks = generateTasks(currentLevel, sorted, goals)

  // Estimate timeline
  const levelGap = mapLevelToNumber(goals.targetLevel || 'B2') - mapLevelToNumber(currentLevel)
  const monthsEstimate = Math.max(1, Math.round(levelGap * 200 / (totalHours * 4)))
  const estimatedTimeline = levelGap <= 0 
    ? "You're already at or above your target level!" 
    : `Approximately ${monthsEstimate}–${monthsEstimate + 2} months with consistent ${totalHours} hours/week study`

  const recommendations = [
    `Focus especially on ${weakest} — it's your biggest opportunity for improvement`,
    `Practice ${secondWeakest} regularly to build consistency`,
    `Study at least ${daysPerWeek} days per week for best results`,
    levelGap > 1 ? 'Set intermediate milestones to track your progress' : 'You\'re close to your goal — stay consistent!',
  ]

  return { weeklyFocus, dailySchedule, tasks, estimatedTimeline, recommendations }
}

function getTaskForSkill(skill, assessment) {
  const taskMap = {
    grammar: 'Grammar practice exercises',
    vocabulary: 'Vocabulary building',
    reading: 'Reading comprehension',
    listening: 'Listening practice',
    speaking: 'Speaking practice',
    writing: 'Writing exercises',
  }
  return taskMap[skill] || 'Study session'
}

function generateTasks(level, sortedSkills, goals) {
  const taskDB = {
    grammar: [
      { title: 'Present Perfect vs Past Simple', desc: 'Practice choosing between present perfect and past simple in context.', minutes: 15 },
      { title: 'Conditional Sentences', desc: 'Complete exercises on first and second conditional structures.', minutes: 20 },
      { title: 'Passive Voice Practice', desc: 'Transform active sentences into passive voice.', minutes: 15 },
      { title: 'Article Usage (a/an/the)', desc: 'Practice correct article usage in paragraphs.', minutes: 10 },
      { title: 'Relative Clauses', desc: 'Combine sentences using relative pronouns.', minutes: 15 },
    ],
    vocabulary: [
      { title: 'Academic Word List', desc: 'Learn 10 academic words related to education.', minutes: 15 },
      { title: 'Collocations Practice', desc: 'Match verbs with correct collocations.', minutes: 10 },
      { title: 'Phrasal Verbs', desc: 'Study 8 common phrasal verbs with examples.', minutes: 15 },
      { title: 'Word Formation', desc: 'Practice converting words between noun, verb, adjective forms.', minutes: 15 },
      { title: 'Topic Vocabulary: Technology', desc: 'Learn 12 words related to technology and innovation.', minutes: 15 },
    ],
    speaking: [
      { title: 'Describe Your Daily Routine', desc: 'Speak for 2 minutes about your daily routine.', minutes: 10 },
      { title: 'University Experience', desc: 'Speak for 2 minutes about your university experience.', minutes: 10 },
      { title: 'Opinion Practice', desc: 'Give your opinion on whether online learning is better than classroom learning.', minutes: 15 },
      { title: 'Describe a Place', desc: 'Describe your favorite place in detail.', minutes: 10 },
      { title: 'Future Plans', desc: 'Talk about your career plans for the next 5 years.', minutes: 15 },
    ],
    listening: [
      { title: 'Conversation Comprehension', desc: 'Listen to a B1-level conversation and answer 5 questions.', minutes: 15 },
      { title: 'News Report', desc: 'Listen to a short news report and summarize main points.', minutes: 15 },
      { title: 'Lecture Notes', desc: 'Listen to a mini-lecture and take notes on key points.', minutes: 20 },
      { title: 'Dialogue Practice', desc: 'Listen to a dialogue and identify the speakers\' opinions.', minutes: 10 },
    ],
    reading: [
      { title: 'Article Analysis', desc: 'Read a news article and answer comprehension questions.', minutes: 20 },
      { title: 'Opinion Text', desc: 'Read an opinion piece and identify the author\'s main arguments.', minutes: 15 },
      { title: 'Scanning Practice', desc: 'Scan a text quickly to find specific information.', minutes: 10 },
      { title: 'Academic Reading', desc: 'Read an academic paragraph and summarize it.', minutes: 20 },
    ],
    writing: [
      { title: 'Write About Your Future Career', desc: 'Write 120 words about your future career plans.', minutes: 20 },
      { title: 'Email Writing', desc: 'Write a formal email requesting information.', minutes: 15 },
      { title: 'Opinion Essay', desc: 'Write 150 words giving your opinion on a topic.', minutes: 25 },
      { title: 'Describe a Graph', desc: 'Describe the main trends in a simple graph.', minutes: 20 },
    ],
  }

  const tasks = []
  let id = 1

  sortedSkills.forEach(([skill], priority) => {
    const skillTasks = taskDB[skill] || []
    const count = priority < 2 ? 4 : 2
    skillTasks.slice(0, count).forEach(t => {
      tasks.push({
        id: `task-${id++}`,
        title: t.title,
        description: t.desc,
        skill,
        level,
        estimatedMinutes: t.minutes,
        type: 'exercise',
        completed: false,
      })
    })
  })

  return tasks
}
