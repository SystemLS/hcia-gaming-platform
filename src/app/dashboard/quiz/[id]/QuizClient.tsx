'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, Trophy, ChevronRight } from 'lucide-react'
import { submitQuiz } from '../actions'
import { useRouter } from 'next/navigation'

interface Option {
  id: string
  optionText: string
  isCorrect: boolean
}

interface Quiz {
  id: string
  question: string
  explanation: string | null
  options: Option[]
}

interface QuizClientProps {
  moduleId: string
  quizzes: Quiz[]
}

export default function QuizClient({ moduleId, quizzes }: QuizClientProps) {
  const router = useRouter()
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)

  if (!quizzes || quizzes.length === 0) {
    return <div style={{ color: 'var(--text3)' }}>Nenhum quiz configurado para este módulo.</div>
  }

  const currentQuiz = quizzes[currentIdx]

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return
    setSelectedOption(optionId)
  }

  const handleConfirmAnswer = () => {
    if (!selectedOption || isAnswered) return
    
    setIsAnswered(true)
    
    const option = currentQuiz.options.find(o => o.id === selectedOption)
    if (option?.isCorrect) {
      setScore(prev => prev + 1)
    }
  }

  const handleNext = async () => {
    if (currentIdx < quizzes.length - 1) {
      setCurrentIdx(prev => prev + 1)
      setSelectedOption(null)
      setIsAnswered(false)
    } else {
      // Complete quiz
      setSubmitting(true)
      const finalScore = currentQuiz.options.find(o => o.id === selectedOption)?.isCorrect ? score + 1 : score
      const result = await submitQuiz(moduleId, finalScore, quizzes.length)
      if (result.success && result.xpEarned) {
        setXpEarned(result.xpEarned)
      }
      setIsCompleted(true)
      setSubmitting(false)
    }
  }

  if (isCompleted) {
    return (
      <div style={{ 
        background: 'var(--bg2)', 
        border: '1px solid var(--blue)', 
        borderRadius: 'var(--radius)', 
        padding: '3rem 2rem', 
        textAlign: 'center',
      }}>
        <Trophy size={64} color="var(--gold)" style={{ margin: '0 auto 1.5rem auto' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--blue)' }}>Quiz Concluído!</h2>
        <p style={{ color: 'var(--text2)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Acertaste {currentQuiz.options.find(o => o.id === selectedOption)?.isCorrect ? score + 1 : score} de {quizzes.length} questões.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '1rem 2rem', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>XP Ganho</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--yellow)' }}>+{xpEarned} XP</div>
          </div>
        </div>
        
        <button 
          onClick={() => router.push(`/dashboard/module/${moduleId}`)}
          style={{
            background: 'linear-gradient(135deg, var(--blue-dark), var(--blue-darker))',
            color: 'var(--blue)',
            border: '1px solid var(--blue)',
            padding: '1rem 2.5rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          Voltar ao Módulo
        </button>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
      
      {/* Progress Bar */}
      <div style={{ height: '6px', background: 'var(--bg3)' }}>
        <div style={{ height: '100%', width: `${((currentIdx) / quizzes.length) * 100}%`, background: 'var(--blue)', transition: 'width 0.3s ease' }} />
      </div>

      <div style={{ padding: '2rem' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--blue)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '1rem' }}>
          Questão {currentIdx + 1} de {quizzes.length}
        </div>
        
        <h2 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '2rem', lineHeight: '1.5' }}>
          {currentQuiz.question}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          {currentQuiz.options.map(option => {
            const isSelected = selectedOption === option.id
            
            // Determine styles based on state
            let bg = 'var(--bg3)'
            let border = 'var(--border2)'
            let color = 'var(--text)'
            let opacity = 1
            
            if (isAnswered) {
              if (option.isCorrect) {
                bg = 'rgba(0, 230, 118, 0.1)'
                border = 'var(--green)'
                color = 'var(--green)'
              } else if (isSelected && !option.isCorrect) {
                bg = 'rgba(255, 61, 87, 0.1)'
                border = 'var(--red)'
                color = 'var(--red)'
              } else if (isAnswered && !option.isCorrect && !isSelected) {
                opacity = 0.5
              }
            } else if (isSelected) {
              bg = 'rgba(64, 196, 255, 0.1)'
              border = 'var(--blue)'
            }

            return (
              <button
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                disabled={isAnswered}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.5rem',
                  background: bg,
                  border: `1px solid ${border}`,
                  borderRadius: 'var(--radius-sm)',
                  color: color,
                  fontSize: '1rem',
                  textAlign: 'left',
                  cursor: isAnswered ? 'default' : 'pointer',
                  transition: 'all 0.2s ease',
                  opacity: opacity
                }}
              >
                <span>{option.optionText}</span>
                {isAnswered && option.isCorrect && <CheckCircle2 size={20} color="var(--green)" />}
                {isAnswered && isSelected && !option.isCorrect && <XCircle size={20} color="var(--red)" />}
              </button>
            )
          })}
        </div>

        {isAnswered && currentQuiz.explanation && (
          <div style={{ background: 'var(--bg3)', padding: '1rem', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--blue)', marginBottom: '2rem' }}>
            <strong style={{ color: 'var(--blue)', display: 'block', marginBottom: '0.5rem' }}>Explicação:</strong>
            <p style={{ color: 'var(--text2)', fontSize: '0.95rem', lineHeight: '1.5' }}>{currentQuiz.explanation}</p>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          {!isAnswered ? (
            <button
              onClick={handleConfirmAnswer}
              disabled={!selectedOption}
              style={{
                background: selectedOption ? 'var(--blue)' : 'var(--bg3)',
                color: selectedOption ? '#000' : 'var(--text3)',
                border: 'none',
                padding: '0.8rem 2rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 'bold',
                cursor: selectedOption ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s ease'
              }}
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={submitting}
              style={{
                background: 'linear-gradient(135deg, var(--green), #00b34a)',
                color: '#fff',
                border: 'none',
                padding: '0.8rem 2rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 'bold',
                cursor: submitting ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                opacity: submitting ? 0.7 : 1
              }}
            >
              {submitting ? 'A Guardar...' : currentIdx < quizzes.length - 1 ? 'Próxima Questão' : 'Finalizar Quiz'}
              {!submitting && <ChevronRight size={18} />}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
