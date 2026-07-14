'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { syncCoopState } from '../actions'
import { completeLab } from '../../lab/actions' // reuse normal completeLab
import { simulateAIEvaluation } from '@/lib/engine'
import { Trophy, ChevronRight, Users } from 'lucide-react'

export default function CoopTerminalClient({ pinCode, lab, steps }: { pinCode: string, lab: any, steps: any[] }) {
  const router = useRouter()
  const [state, setState] = useState({ currentStepIdx: 0, history: [] as any[] })
  const [hostName, setHostName] = useState('A aguardar...')
  const [guestName, setGuestName] = useState('A aguardar parceiro...')
  
  const [inputValue, setInputValue] = useState('')
  const [currentMode, setCurrentMode] = useState('user-view')
  const [attemptNumberThisLine, setAttemptNumberThisLine] = useState(1)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [startTime] = useState(() => Date.now())

  const inputRef = useRef<HTMLInputElement>(null)
  const terminalEndRef = useRef<HTMLDivElement>(null)

  // Polling loop to keep both clients in sync
  useEffect(() => {
    const interval = setInterval(async () => {
      const res = await syncCoopState(pinCode)
      if (res && res.state) {
        setState(res.state)
        setHostName(res.hostName || 'Desconhecido')
        if (res.guestName) setGuestName(res.guestName)
        
        if (res.state.currentStepIdx >= steps.length && !isCompleted) {
          setIsCompleted(true)
        }
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [pinCode, steps.length, isCompleted])

  useEffect(() => {
    if (terminalEndRef.current) terminalEndRef.current.scrollIntoView({ behavior: 'smooth' })
  }, [state.history])

  const currentStep = steps[state.currentStepIdx] || steps[steps.length - 1]

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isCompleted) return

    const cmd = inputValue.trim()
    setInputValue('')

    const evaluation = simulateAIEvaluation(
      cmd,
      currentStep.expectedCommand,
      currentStep.instruction,
      currentStep.hint,
      currentStep.outputText,
      attemptNumberThisLine,
      currentMode
    )

    const newState = { ...state }

    if (evaluation.status === 'correct' || evaluation.status === 'correct_but_suboptimal') {
      setAttemptNumberThisLine(1)
      setCurrentMode(evaluation.new_mode)
      
      newState.history = [...newState.history, { command: cmd, output: evaluation.executed_output }]
      
      if (newState.currentStepIdx < steps.length - 1) {
        newState.currentStepIdx += 1
      } else {
        // Complete Lab internally first
        newState.currentStepIdx = steps.length
        setIsCompleted(true)
        const timeTaken = Math.floor((Date.now() - startTime) / 1000)
        await completeLab(lab.id, lab.xpReward, hintsUsed, timeTaken)
      }
    } else {
      setAttemptNumberThisLine(prev => prev + 1)
      setHintsUsed(prev => prev + 1)
      newState.history = [...newState.history, { 
        command: cmd, 
        output: `${evaluation.executed_output}\n\n[Assistente HCIA Coop]: ${evaluation.hint}`,
        isError: true 
      }]
    }

    // Sync immediately to DB so the partner sees it instantly
    setState(newState)
    await syncCoopState(pinCode, newState)
  }

  const promptStr = lab.type === 'VRP' ? (currentMode.includes('view') && currentMode !== 'user-view' ? '[Huawei]' : '<Huawei>') : '>>>'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg2)', padding: '1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} />
            Sala Multiplayer: <span style={{ color: '#fff', letterSpacing: '2px' }}>{pinCode}</span>
          </h2>
          <div style={{ fontSize: '0.9rem', color: 'var(--text2)', marginTop: '0.5rem' }}>
            <strong style={{ color: 'var(--green)' }}>Host:</strong> {hostName} | <strong style={{ color: 'var(--gold)' }}>Guest:</strong> {guestName}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--blue)', fontWeight: 'bold', textTransform: 'uppercase' }}>
            Objetivo ({Math.min(state.currentStepIdx + 1, steps.length)}/{steps.length})
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>
            {isCompleted ? 'Lab Concluído!' : currentStep.instruction}
          </div>
        </div>
      </div>

      {/* Terminal */}
      <div 
        onClick={() => inputRef.current?.focus()}
        style={{ flex: 1, background: '#000', border: '1px solid var(--border2)', borderRadius: 'var(--radius)', padding: '1.5rem', fontFamily: 'var(--font-mono)', overflowY: 'auto', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)', cursor: 'text' }}
      >
        <div style={{ color: '#00e676', marginBottom: '1rem', opacity: 0.8 }}>
          &lt;HCIA-Datacom COOP Simulator&gt;<br/>
          Sincronização Ativa. Comandos partilhados com a sala.<br/>
        </div>

        {state.history.map((item, idx) => (
          <div key={idx} style={{ marginBottom: '0.5rem' }}>
            <div style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: '#00e676' }}>{promptStr}</span>
              {item.command}
            </div>
            {item.output && (
              <div style={{ color: item.isError ? '#ff5252' : '#b0bec5', whiteSpace: 'pre-wrap', marginTop: '0.2rem', paddingLeft: '1rem' }}>
                {item.output}
              </div>
            )}
          </div>
        ))}

        {!isCompleted && (
          <form onSubmit={handleCommandSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <span style={{ color: '#00e676' }}>{promptStr}</span>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
              autoComplete="off"
              spellCheck="false"
              style={{ background: 'transparent', border: 'none', color: '#fff', fontFamily: 'inherit', fontSize: '1rem', outline: 'none', flex: 1 }}
            />
          </form>
        )}
        <div ref={terminalEndRef} />
      </div>

      {isCompleted && (
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--green)', borderRadius: 'var(--radius)', padding: '2rem', textAlign: 'center' }}>
          <Trophy size={48} color="var(--yellow)" style={{ margin: '0 auto 1rem auto' }} />
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: 'var(--green)' }}>Missão Cooperativa Cumprida!</h2>
          <p style={{ color: 'var(--text2)', marginBottom: '1.5rem' }}>Trabalho de equipa excelente!</p>
          <button onClick={() => router.push('/dashboard/coop')} style={{ background: 'linear-gradient(135deg, var(--green), #00b34a)', color: '#fff', padding: '1rem 2rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Sair da Sala
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
