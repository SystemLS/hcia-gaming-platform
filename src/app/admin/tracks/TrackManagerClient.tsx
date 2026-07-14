'use client'

import { useState } from 'react'
import { createTrack, deleteTrack } from './actions'
import { Plus, Trash2, Loader2 } from 'lucide-react'

export default function TrackManagerClient({ tracks }: { tracks: any[] }) {
  const [loading, setLoading] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading('create')
    try {
      const formData = new FormData(e.currentTarget)
      await createTrack(formData)
      setShowForm(false)
    } catch (err: any) {
      alert(err.message)
    }
    setLoading(null)
  }

  const handleDelete = async (trackId: string) => {
    if (!confirm('ATENÇÃO: Apagar a trilha vai apagar todos os Módulos, Labs e Quizzes lá dentro! Tens a certeza absoluta?')) return
    setLoading(trackId)
    try {
      await deleteTrack(trackId)
    } catch (err: any) {
      alert(err.message)
    }
    setLoading(null)
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ background: 'var(--blue)', color: '#fff', padding: '0.8rem 1.5rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', border: 'none' }}
        >
          <Plus size={18} /> Nova Trilha
        </button>

        {showForm && (
          <form onSubmit={handleCreate} style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Criar Nova Trilha</h3>
            <input name="title" placeholder="Título (ex: HCIA Datacom)" required style={{ padding: '0.8rem', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '4px' }} />
            <input name="slug" placeholder="Slug (ex: hcia-datacom)" required style={{ padding: '0.8rem', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '4px' }} />
            <input name="description" placeholder="Descrição" required style={{ padding: '0.8rem', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '4px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <label>Cor de Destaque:</label>
              <input name="color" type="color" defaultValue="#40c4ff" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }} />
            </div>
            <button type="submit" disabled={loading === 'create'} style={{ background: 'var(--green)', color: '#fff', padding: '0.8rem', borderRadius: '4px', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginTop: '0.5rem' }}>
              {loading === 'create' ? 'A guardar...' : 'Guardar Trilha'}
            </button>
          </form>
        )}
      </div>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Slug</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Título / Descrição</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {tracks?.map(track => (
              <tr key={track.id} style={{ borderBottom: '1px solid var(--border)', opacity: loading === track.id ? 0.5 : 1 }}>
                <td style={{ padding: '1rem 1.5rem', color: track.color || 'var(--text3)' }}>{track.slug}</td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold' }}>
                  {track.title}
                  <div style={{ fontSize: '0.85rem', color: 'var(--text2)', fontWeight: 'normal', marginTop: '0.2rem' }}>{track.description}</div>
                </td>
                <td style={{ padding: '1rem 1.5rem', display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleDelete(track.id)} disabled={loading !== null} style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', border: '1px solid var(--red)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {(!tracks || tracks.length === 0) && (
              <tr>
                <td colSpan={3} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhuma trilha encontrada.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
