export interface EngineEvaluation {
  status: 'correct' | 'incorrect' | 'correct_but_suboptimal'
  executed_output: string
  new_mode: string
  hint: string | null
  hint_level: number
  concept_reference: string
  explanation_if_correct: string | null
}

export function simulateAIEvaluation(
  userInput: string,
  expectedRegexStr: string,
  stepInstruction: string,
  teacherHint: string | null,
  teacherOutput: string | null,
  attemptNumber: number,
  currentMode: string
): EngineEvaluation {
  const input = userInput.trim()
  let isCorrect = false

  try {
    const regex = new RegExp(expectedRegexStr, 'i')
    isCorrect = regex.test(input)
  } catch {
    isCorrect = input.toLowerCase() === expectedRegexStr.toLowerCase()
  }

  if (isCorrect) {
    // Attempting to infer next mode if command is like 'system-view', 'interface', 'quit'
    let nextMode = currentMode
    const lowerInput = input.toLowerCase()
    if (lowerInput.includes('system-view') || lowerInput === 'sys') {
      nextMode = 'system-view'
    } else if (lowerInput.includes('interface') || lowerInput.startsWith('int ')) {
      nextMode = 'interface-view'
    } else if (lowerInput === 'quit' || lowerInput === 'q') {
      nextMode = currentMode === 'interface-view' ? 'system-view' : 'user-view'
    } else if (lowerInput === 'return') {
      nextMode = 'user-view'
    }

    return {
      status: 'correct',
      executed_output: teacherOutput || '',
      new_mode: nextMode,
      hint: null,
      hint_level: 0,
      concept_reference: 'Comandos Base HCIA',
      explanation_if_correct: 'Comando validado com sucesso. Aplicaste a sintaxe esperada para esta etapa.'
    }
  }

  // Incorrect flow - Escalate hints based on attemptNumber (Pedagogical Engine)
  let generatedHint = ''
  let hintLevel = attemptNumber

  const expectedBase = expectedRegexStr.replace(/[\^\$\(\)]/g, '').split('|')[0] || expectedRegexStr

  if (attemptNumber === 1) {
    generatedHint = `[Conceitual] Estás no modo ou contexto errado, ou a sintaxe base falhou. Lê bem a instrução: "${stepInstruction}".`
  } else if (attemptNumber === 2) {
    generatedHint = `[Sintaxe Parcial] Dica do instrutor: ${teacherHint || 'Relembra as aulas teóricas'}. Começa o comando com a palavra-chave correta.`
  } else if (attemptNumber === 3) {
    const partial = expectedBase.split(' ')[0] || expectedBase
    generatedHint = `[Quase Lá] Falta-te um parâmetro ou digitaste mal. O comando começa com: "${partial} ..."`
  } else {
    generatedHint = `[Explicação Completa] O comando exato esperado era: "${expectedBase}". Este comando é necessário no VRP para cumprir o objetivo.`
    hintLevel = 4
  }

  return {
    status: 'incorrect',
    executed_output: "Error: Unrecognized command found at '^' position.",
    new_mode: currentMode,
    hint: generatedHint,
    hint_level: hintLevel,
    concept_reference: 'Sintaxe e Modos de Operação (VRP)',
    explanation_if_correct: null
  }
}
