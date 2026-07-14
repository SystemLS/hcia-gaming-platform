'use client'

import { useState } from 'react'
import { createLabStep, deleteLabStep } from './actions'
import { Trash2, PlusCircle, CheckCircle, Info } from 'lucide-react'

export default function LabStepsClient({ labId, initialSteps }: { labId: string, initialSteps: any[] }) {
  const [steps, setSteps] = useState(initialSteps)
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({ 
    instruction: '', 
    expectedCommand: '', 
    hint: '', 
    outputText: '',
    orderIndex: initialSteps.length + 1
  })

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const res = await createLabStep({ ...formData, labId })
    if (res.success) {
      window.location.reload()
    } else {
      alert('Erro: ' + res.error)
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Tem a certeza que deseja apagar este passo do laboratório?')) {
      await deleteLabStep(id, labId)
      window.location.reload()
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={() => setIsCreating(!isCreating)} style={{ background: 'var(--blue)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
          <PlusCircle size={18} />
          {isCreating ? 'Cancelar' : 'Adicionar Novo Passo'}
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(64, 196, 255, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: 'var(--blue)', fontSize: '0.9rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Info size={20} />
            <div>
              <strong>Simulação Inteligente:</strong> O campo &quot;Comando Esperado&quot; suporta Expressões Regulares (Regex). Exemplo: <code>^(sys|system-view)$</code>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 100%' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Instrução para o Aluno (Ex: &quot;Entra na view de sistema&quot;)</label>
              <input required type="text" value={formData.instruction} onChange={e => setFormData({...formData, instruction: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '2 1 300px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Comando Esperado (Regex ou String exata)</label>
              <input required type="text" value={formData.expectedCommand} onChange={e => setFormData({...formData, expectedCommand: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--green)', fontFamily: 'var(--font-mono)', borderRadius: 'var(--radius-sm)' }} placeholder="^(sys|system-view)$" />
            </div>
            <div style={{ flex: '1 1 150px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Dica (Opcional)</label>
              <input type="text" value={formData.hint} onChange={e => setFormData({...formData, hint: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} placeholder="Usa sys..." />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Texto de Saída (O que o terminal responde após o comando correto?)</label>
            <textarea value={formData.outputText} onChange={e => setFormData({...formData, outputText: e.target.value})} rows={3} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }} placeholder="Enter system view, return user view with Ctrl+Z.\n[Huawei]"></textarea>
          </div>

          <button type="submit" disabled={loading} style={{ alignSelf: 'flex-start', background: 'var(--green)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={18} /> Guardar Passo
          </button>
        </form>
      )}

      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Passos Configurados (Ordem de Execução):</h3>
        {steps.length === 0 ? (
          <p style={{ color: 'var(--text3)' }}>Nenhum passo configurado. Adicione o primeiro passo.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {steps.map((step, idx) => (
              <li key={step.id} style={{ padding: '1.5rem', border: '1px solid var(--border)', background: 'var(--bg2)', marginBottom: '1rem', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'var(--blue)', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>PASSO {idx + 1}</div>
                  <div style={{ fontWeight: '500', fontSize: '1.1rem', marginBottom: '1rem' }}>{step.instruction}</div>
                  
                  <div style={{ background: '#000', padding: '1rem', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }}>
                    <div style={{ color: 'var(--text2)', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Expressão Esperada:</div>
                    <div style={{ color: 'var(--green)' }}>{step.expectedCommand}</div>
                    
                    {step.outputText && (
                      <>
                        <div style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '1rem', marginBottom: '0.3rem' }}>Saída do Terminal:</div>
                        <div style={{ color: 'var(--text)', whiteSpace: 'pre-wrap' }}>{step.outputText}</div>
                      </>
                    )}
                  </div>
                  
                  {step.hint && (
                    <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--yellow)' }}>
                      <strong>Dica visível:</strong> {step.hint}
                    </div>
                  )}
                </div>

                <div style={{ marginLeft: '1.5rem' }}>
                  <button onClick={() => handleDelete(step.id)} style={{ background: 'transparent', border: 'none', color: 'var(--red)', cursor: 'pointer', padding: '0.5rem' }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
