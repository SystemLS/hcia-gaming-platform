'use client'

import { useState } from 'react'
import { createQuiz, deleteQuiz } from './actions'
import { Trash2, PlusCircle, CheckCircle } from 'lucide-react'

export default function QuizzesClient({ initialQuizzes, modules }: { initialQuizzes: any[], modules: any[] }) {
  const [quizzes, setQuizzes] = useState(initialQuizzes)
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({ 
    moduleId: modules[0]?.id || '', 
    question: '', 
    explanation: '', 
    orderIndex: 0 
  })
  
  const [options, setOptions] = useState([
    { optionText: '', isCorrect: true },
    { optionText: '', isCorrect: false },
    { optionText: '', isCorrect: false },
    { optionText: '', isCorrect: false }
  ])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Validation
    const hasCorrect = options.some(o => o.isCorrect)
    if (!hasCorrect) {
      alert('Selecione pelo menos uma opção correta!')
      setLoading(false)
      return
    }

    const res = await createQuiz({ ...formData, options })
    if (res.success) {
      window.location.reload()
    } else {
      alert('Erro: ' + res.error)
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Tem a certeza que deseja apagar esta pergunta?')) {
      await deleteQuiz(id)
      window.location.reload()
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={() => setIsCreating(!isCreating)} style={{ background: 'var(--blue)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={18} />
          {isCreating ? 'Cancelar' : 'Nova Pergunta'}
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Módulo da Pergunta</label>
              <select required value={formData.moduleId} onChange={e => setFormData({...formData, moduleId: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }}>
                {modules.map(mod => <option key={mod.id} value={mod.id}>{mod.title}</option>)}
              </select>
            </div>
            <div style={{ flex: 2 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>A Pergunta</label>
              <input required type="text" value={formData.question} onChange={e => setFormData({...formData, question: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} placeholder="O que faz o comando system-view?" />
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Opções (Marque a correta na caixa ao lado)</label>
            {options.map((opt, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input 
                  type="radio" 
                  name="isCorrect" 
                  checked={opt.isCorrect} 
                  onChange={() => {
                    const newOpts = options.map((o, i) => ({ ...o, isCorrect: i === idx }))
                    setOptions(newOpts)
                  }}
                  style={{ transform: 'scale(1.2)' }}
                />
                <input 
                  required 
                  type="text" 
                  value={opt.optionText} 
                  onChange={e => {
                    const newOpts = [...options]
                    newOpts[idx].optionText = e.target.value
                    setOptions(newOpts)
                  }} 
                  style={{ flex: 1, padding: '0.6rem', background: 'var(--bg3)', border: opt.isCorrect ? '1px solid var(--green)' : '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} 
                  placeholder={`Opção ${idx + 1}`} 
                />
              </div>
            ))}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Explicação (Aparece após o aluno responder)</label>
            <textarea value={formData.explanation} onChange={e => setFormData({...formData, explanation: e.target.value})} rows={2} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} placeholder="Ex: Este comando serve para..."></textarea>
          </div>

          <button type="submit" disabled={loading} style={{ alignSelf: 'flex-start', background: 'var(--green)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={18} /> Guardar Quiz
          </button>
        </form>
      )}

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        {quizzes.map(q => (
          <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>Módulo: {q.module?.title}</div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', margin: '0.3rem 0' }}>{q.question}</div>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text2)', fontSize: '0.9rem' }}>
                {q.options?.map((opt: any) => (
                  <li key={opt.id} style={{ color: opt.isCorrect ? 'var(--green)' : 'inherit', fontWeight: opt.isCorrect ? 'bold' : 'normal' }}>
                    {opt.optionText} {opt.isCorrect && '✓'}
                  </li>
                ))}
              </ul>
            </div>
            <button onClick={() => handleDelete(q.id)} style={{ alignSelf: 'flex-start', background: 'transparent', border: 'none', color: 'var(--red)', cursor: 'pointer', padding: '0.5rem' }}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {quizzes.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>
            Nenhuma pergunta configurada.
          </div>
        )}
      </div>
    </div>
  )
}
