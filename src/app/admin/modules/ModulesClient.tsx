'use client'

import { useState } from 'react'
import { createModule, deleteModule } from './actions'
import { Trash2, PlusCircle, CheckCircle } from 'lucide-react'

export default function ModulesClient({ initialModules, tracks }: { initialModules: any[], tracks: any[] }) {
  const [modules, setModules] = useState(initialModules)
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState({ title: '', description: '', track_id: tracks[0]?.id || '', order_index: 0, color: '#3b82f6' })
  const [loading, setLoading] = useState(false)

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await createModule(formData)
    if (res.success) {
      window.location.reload()
    } else {
      alert('Erro: ' + res.error)
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Tem a certeza que deseja apagar este módulo? Tudo o que estiver lá dentro será apagado.')) {
      await deleteModule(id)
      window.location.reload()
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={() => setIsCreating(!isCreating)} style={{ background: 'var(--blue)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={18} />
          {isCreating ? 'Cancelar' : 'Novo Módulo'}
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Trilha</label>
              <select required value={formData.track_id} onChange={e => setFormData({...formData, track_id: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }}>
                {tracks.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Título do Módulo</label>
              <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Descrição</label>
            <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }}></textarea>
          </div>
          <button type="submit" disabled={loading} style={{ alignSelf: 'flex-start', background: 'var(--green)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={18} /> Guardar
          </button>
        </form>
      )}

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        {modules.map(mod => (
          <div key={mod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>Trilha: {mod.track?.title}</div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{mod.title}</div>
              <div style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>{mod.description}</div>
            </div>
            <button onClick={() => handleDelete(mod.id)} style={{ background: 'transparent', border: 'none', color: 'var(--red)', cursor: 'pointer', padding: '0.5rem' }}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
