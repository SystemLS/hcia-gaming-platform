'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronRight, HelpCircle, Trophy } from 'lucide-react'
import { completeLab } from '../actions'
import { useRouter } from 'next/navigation'
import { simulateAIEvaluation } from '@/lib/engine'

interface Step {
  id: string
  instruction: string
  expectedCommand: string
  hint: string | null
  outputText: string | null
  orderIndex: number
}

interface TerminalClientProps {
  labId: string
  moduleId: string
  steps: Step[]
  xpReward: number
  type?: string
}

export default function TerminalClient({ labId, moduleId, steps, xpReward, type = 'VRP' }: TerminalClientProps) {
  const router = useRouter()
  const [currentStepIdx, setCurrentStepIdx] = useState(0)
  const [history, setHistory] = useState<{ command: string; output: string; isError?: boolean }[]>([])
  const [inputValue, setInputValue] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [completing, setCompleting] = useState(false)
  const [startTime] = useState(() => Date.now())

  const inputRef = useRef<HTMLInputElement>(null)
  const terminalEndRef = useRef<HTMLDivElement>(null)

  const currentStep = steps[currentStepIdx]

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history])

  const handleTerminalClick = () => {
    inputRef.current?.focus()
  }

  const [attemptNumberThisLine, setAttemptNumberThisLine] = useState(1)
  const [currentMode, setCurrentMode] = useState('user-view')

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!inputValue.trim() || isCompleted) return

    const cmd = inputValue.trim()
    setInputValue('')
    setShowHint(false)

    // Call Mock AI Engine
    const evaluation = simulateAIEvaluation(
      cmd,
      currentStep.expectedCommand,
      currentStep.instruction,
      currentStep.hint,
      currentStep.outputText,
      attemptNumberThisLine,
      currentMode
    )

    if (evaluation.status === 'correct' || evaluation.status === 'correct_but_suboptimal') {
      // Correct command
      setAttemptNumberThisLine(1)
      setCurrentMode(evaluation.new_mode)
      
      const newHistory = [
        ...history,
        { command: cmd, output: evaluation.executed_output }
      ]
      setHistory(newHistory)

      // Move to next step or complete
      if (currentStepIdx < steps.length - 1) {
        setCurrentStepIdx(prev => prev + 1)
      } else {
        // Complete Lab
        setIsCompleted(true)
        setCompleting(true)
        const timeTaken = Math.floor((Date.now() - startTime) / 1000)
        
        await completeLab(labId, xpReward, hintsUsed, timeTaken)
        setCompleting(false)
      }
    } else {
      // Incorrect command
      setAttemptNumberThisLine(prev => prev + 1)
      setHintsUsed(prev => prev + 1) // automatically count as hint used since engine provides feedback
      
      setHistory([
        ...history,
        { 
          command: cmd, 
          output: `${evaluation.executed_output}\n\n[Assistente HCIA]: ${evaluation.hint}`,
          isError: true 
        }
      ])
    }
  }

  const handleUseHint = () => {
    if (!showHint) {
      setShowHint(true)
      setHintsUsed(prev => prev + 1)
    }
  }

  if (!steps || steps.length === 0) {
    return <div style={{ color: 'var(--red)' }}>Laboratório sem passos configurados.</div>
  }

  // Dynamic Prompt generation based on Mode and Type
  let promptStr = '>>>'
  if (type === 'VRP') {
    promptStr = currentMode === 'system-view' || currentMode === 'interface-view' ? '[Huawei]' : '<Huawei>'
  } else if (type === 'LINUX') {
    promptStr = currentMode === 'root' ? 'root@server:~#' : 'user@server:~$'
  }
  
  const textCol = type === 'LINUX' ? '#fff' : '#00e676'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
      
      {/* Current Objective Banner */}
      <div style={{ background: 'rgba(64, 196, 255, 0.1)', border: '1px solid var(--blue)', borderRadius: 'var(--radius)', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--blue)', fontWeight: 'bold', marginBottom: '0.3rem', textTransform: 'uppercase' }}>
            Objetivo Atual ({currentStepIdx + 1}/{steps.length})
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: '500', color: 'var(--text)' }}>
            {isCompleted ? 'Laboratório Concluído com Sucesso!' : currentStep.instruction}
          </div>
        </div>

        {!isCompleted && currentStep.hint && (
          <button 
            onClick={handleUseHint}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--bg3)', border: '1px solid var(--border)', padding: '0.5rem 1rem', borderRadius: '20px', color: 'var(--yellow)', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            <HelpCircle size={16} />
            Dica
          </button>
        )}
      </div>

      {showHint && currentStep.hint && !isCompleted && (
        <div style={{ background: 'var(--yellow-dim)', borderLeft: '4px solid var(--yellow)', padding: '0.8rem 1rem', color: 'var(--text)', fontSize: '0.95rem', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
          <strong>Dica:</strong> {currentStep.hint}
        </div>
      )}

      {/* Terminal Area */}
      <div 
        onClick={handleTerminalClick}
        style={{ 
          flex: 1, 
          background: '#000', 
          border: '1px solid var(--border2)', 
          borderRadius: 'var(--radius)', 
          padding: '1.5rem', 
          fontFamily: 'var(--font-mono)',
          overflowY: 'auto',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)',
          cursor: 'text'
        }}
      >
        <div style={{ color: textCol, marginBottom: '1rem', opacity: 0.8 }}>
          {type === 'VRP' && <>
            &lt;HCIA-Datacom VRP Simulator&gt;<br/>
            Copyright (c) 2026 Huawei Technologies Co., Ltd. All rights reserved.<br/>
          </>}
          {type === 'LINUX' && <>
            Linux Kernel 6.8.0-server x86_64<br/>
            Welcome to Ubuntu 24.04 LTS (GNU/Linux)<br/>
          </>}
          Type &quot;help&quot; or &quot;?&quot; for available commands (simulated).
        </div>

        {/* History */}
        {history.map((item, idx) => (
          <div key={idx} style={{ marginBottom: '0.5rem' }}>
            <div style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: textCol }}>{promptStr}</span>
              {item.command}
            </div>
            {item.output && (
              <div style={{ color: item.isError ? '#ff5252' : '#b0bec5', whiteSpace: 'pre-wrap', marginTop: '0.2rem', paddingLeft: '1rem' }}>
                {item.output}
              </div>
            )}
          </div>
        ))}

        {/* Active Input */}
        {!isCompleted && (
          <form onSubmit={handleCommandSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <span style={{ color: textCol }}>{promptStr}</span>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
              autoComplete="off"
              spellCheck="false"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontFamily: 'inherit',
                fontSize: '1rem',
                outline: 'none',
                flex: 1
              }}
            />
          </form>
        )}
        
        <div ref={terminalEndRef} />
      </div>

      {/* Completion Modal / Overlay */}
      {isCompleted && (
        <div style={{ 
          background: 'var(--bg2)', 
          border: '1px solid var(--green)', 
          borderRadius: 'var(--radius)', 
          padding: '2rem', 
          textAlign: 'center',
          marginTop: '1rem'
        }}>
          <Trophy size={48} color="var(--yellow)" style={{ margin: '0 auto 1rem auto' }} />
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: 'var(--green)' }}>Missão Cumprida!</h2>
          <p style={{ color: 'var(--text2)', marginBottom: '1.5rem' }}>
            Concluíste este laboratório prático com sucesso.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text3)', textTransform: 'uppercase' }}>XP Ganho</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--yellow)' }}>+{xpReward}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text3)', textTransform: 'uppercase' }}>Dicas Usadas</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text)' }}>{hintsUsed}</div>
            </div>
          </div>
          
          <button 
            onClick={() => router.push(`/dashboard/module/${moduleId}`)} 
            disabled={completing}
            style={{
              background: 'linear-gradient(135deg, var(--green), #00b34a)',
              color: '#fff',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: completing ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: completing ? 0.7 : 1
            }}
          >
            {completing ? 'A Guardar...' : 'Voltar aos Módulos'}
            {!completing && <ChevronRight size={18} />}
          </button>
        </div>
      )}

    </div>
  )
}
