export interface LabStepData {
  instruction: string
  expectedCommand: string
  hint: string
  outputText: string
}

export interface LabData {
  title: string
  theoryContent: string
  xpReward: number
  type: string
  steps: LabStepData[]
}

export interface QuizQuestionData {
  question: string
  options: { text: string; isCorrect: boolean }[]
}

export interface ModuleData {
  title: string
  description: string
  labs: LabData[]
  quizzes: QuizQuestionData[]
}

export interface TrackData {
  title: string
  slug: string
  description: string
  color: string
  modules: ModuleData[]
}

export function q(question: string, correct: string, w1: string, w2: string, w3: string): QuizQuestionData {
  // Randomize positions slightly to avoid 'correct' always being first
  const opts = [
    { text: correct, isCorrect: true },
    { text: w1, isCorrect: false },
    { text: w2, isCorrect: false },
    { text: w3, isCorrect: false }
  ].sort(() => Math.random() - 0.5)

  return { question, options: opts }
}
