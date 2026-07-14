'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Clock, Trophy, FileDown } from 'lucide-react'
import jsPDF from 'jspdf'
import { completeExam } from './actions'

interface Question {
  id: string
  question: string
  options: { id: string, text: string, isCorrect: boolean }[]
}

export default function ExamClient({ initialQuestions, userName }: { initialQuestions: Question[], userName: string }) {
  const router = useRouter()
  const [started, setStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(90 * 60) // 90 minutes in seconds
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    let timer: any
    if (started && !finished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleFinish()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, finished, timeLeft])

  const handleStart = () => setStarted(true)

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionId }))
  }

  const handleFinish = async () => {
    setFinished(true)
    let correctCount = 0
    initialQuestions.forEach(q => {
      const selectedOptId = answers[q.id]
      const correctOpt = q.options.find(o => o.isCorrect)
      if (correctOpt && selectedOptId === correctOpt.id) {
        correctCount++
      }
    })
    
    // Scale to 1000 points
    const finalScore = Math.round((correctCount / initialQuestions.length) * 1000) || 0
    setScore(finalScore)
    await completeExam(finalScore)
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const generatePDF = () => {
    const doc = new jsPDF('landscape')
    
    doc.setFillColor(15, 23, 42) // var(--bg)
    doc.rect(0, 0, 300, 210, 'F')
    
    doc.setDrawColor(200, 160, 50)
    doc.setLineWidth(2)
    doc.rect(10, 10, 277, 190)
    
    doc.setTextColor(200, 160, 50) // Gold
    doc.setFontSize(36)
    doc.text('CERTIFICADO DE EXCELENCIA', 150, 50, { align: 'center' })
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(16)
    doc.text('A Academia HCIA-Datacom certifica que', 150, 80, { align: 'center' })
    
    doc.setFontSize(28)
    doc.setTextColor(0, 230, 118) // Green
    doc.text(userName.toUpperCase(), 150, 105, { align: 'center' })
    
    doc.setFontSize(14)
    doc.setTextColor(255, 255, 255)
    doc.text(`Completou com sucesso o simulador de exame de certificacao com a nota de ${score}/1000.`, 150, 130, { align: 'center' })
    
    doc.setFontSize(12)
    doc.setTextColor(150, 150, 150)
    doc.text(`Data: ${new Date().toLocaleDateString('pt-PT')}`, 150, 180, { align: 'center' })
    
    doc.save(`Certificado-HCIA-${userName}.pdf`)
  }

  if (!started) {
    return (
      <div style={{ background: 'var(--bg2)', padding: '3rem', borderRadius: 'var(--radius)', textAlign: 'center', border: '1px solid var(--border)' }}>
        <Trophy size={64} color="var(--gold)" style={{ margin: '0 auto 1.5rem' }} />
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text)' }}>Simulador HCIA-Datacom</h1>
        <p style={{ color: 'var(--text2)', marginBottom: '2rem', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Este exame é composto por {initialQuestions.length} questões. Tem 90 minutos para terminar. 
          A pontuação mínima de aprovação é de 600/1000 pontos. Não é possível pausar após o início.
        </p>
        <button onClick={handleStart} style={{ background: 'var(--blue)', color: '#fff', padding: '1rem 3rem', borderRadius: 'var(--radius-sm)', fontSize: '1.2rem', fontWeight: 'bold' }}>
          Começar Exame Agora
        </button>
      </div>
    )
  }

  if (finished) {
    const passed = score >= 600
    return (
      <div style={{ background: 'var(--bg2)', padding: '3rem', borderRadius: 'var(--radius)', textAlign: 'center', border: `2px solid ${passed ? 'var(--green)' : 'var(--red)'}` }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: passed ? 'var(--green)' : 'var(--red)' }}>
          {passed ? 'Aprovado!' : 'Reprovado'}
        </h1>
        <div style={{ fontSize: '4rem', fontWeight: 'bold', margin: '2rem 0', color: 'var(--text)' }}>
          {score} <span style={{ fontSize: '1.5rem', color: 'var(--text3)' }}>/ 1000</span>
        </div>
        <p style={{ color: 'var(--text2)', marginBottom: '2rem' }}>
          {passed ? 'Parabéns! Demonstrou um excelente nível de conhecimentos.' : 'Infelizmente não atingiu a pontuação mínima de 600 pontos. Continue a estudar as trilhas!'}
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button onClick={() => router.push('/dashboard')} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', padding: '1rem 2rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold' }}>
            Voltar ao Dashboard
          </button>
          {passed && (
            <button onClick={generatePDF} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--gold)', color: '#000', padding: '1rem 2rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold' }}>
              <FileDown size={18} />
              Descarregar Certificado
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingBottom: '5rem' }}>
      <div style={{ position: 'sticky', top: 0, background: 'var(--bg2)', padding: '1rem 2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', zIndex: 10 }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Exame em Progresso</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: timeLeft < 300 ? 'var(--red)' : 'var(--blue)', fontSize: '1.5rem', fontWeight: 'bold' }}>
            <Clock size={24} />
            {formatTime(timeLeft)}
          </div>
          <button onClick={handleFinish} style={{ background: 'var(--green)', color: '#fff', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold' }}>
            Submeter Exame
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {initialQuestions.map((q, idx) => (
          <div key={q.id} style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              <span style={{ color: 'var(--text3)', marginRight: '0.5rem' }}>{idx + 1}.</span> 
              {q.question}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {q.options.map(opt => (
                <label key={opt.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `1px solid ${answers[q.id] === opt.id ? 'var(--blue)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', background: answers[q.id] === opt.id ? 'var(--blue-dim)' : 'transparent', cursor: 'pointer', transition: 'all 0.2s' }}>
                  <input 
                    type="radio" 
                    name={`q-${q.id}`} 
                    value={opt.id} 
                    checked={answers[q.id] === opt.id}
                    onChange={() => handleSelectOption(q.id, opt.id)}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--blue)' }}
                  />
                  {opt.text}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
