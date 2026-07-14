'use client'

import { useState } from 'react'
import { createArea, deleteArea } from './actions'
import { Plus, Trash2, X, GraduationCap } from 'lucide-react'

export default function AreasClient({ areas }: { areas: any[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    color: '#40c4ff'
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading('create')
    try {
      await createArea(formData)
      setIsModalOpen(false)
      setFormData({ title: '', slug: '', description: '', color: '#40c4ff' })
    } catch (err: any) {
      alert(err.message || 'Erro ao criar curso.')
    }
    setLoading(null)
  }

  const handleDelete = async (id: string) => {
    if(!confirm('ATENÇÃO: Ao apagar este Curso (Área), as trilhas poderão ficar órfãs. Continuar?')) return
    setLoading(id)
    try {
      await deleteArea(id)
    } catch(err: any) {
      alert(err.message || 'Erro ao apagar curso.')
    }
    setLoading(null)
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button 
          onClick={() => setIsModalOpen(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--green)', color: '#fff', padding: '0.8rem 1.5rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', cursor: 'pointer' }}>
          <Plus size={18} /> Novo Curso
        </button>
      </div>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <div className="table-responsive-wrapper">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Curso</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Slug</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Trilhas</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Alunos</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)', textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {areas.map(area => (
                <tr key={area.id} style={{ borderBottom: '1px solid var(--border)', opacity: loading === area.id ? 0.5 : 1 }}>
                  <td style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ color: area.color || 'var(--blue)' }}><GraduationCap size={24} /></div>
                    <span style={{ fontWeight: 'bold', color: area.color || 'var(--text)' }}>{area.title}</span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text2)' }}>{area.slug}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>{area._count.tracks}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>{area._count.enrollments}</td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <button onClick={() => handleDelete(area.id)} disabled={loading !== null} title="Apagar Curso" style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', border: '1px solid var(--red)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {areas.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum curso encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'var(--bg2)', width: '100%', maxWidth: '500px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Novo Curso</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ color: 'var(--text2)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text2)', fontSize: '0.9rem' }}>Título do Curso</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem', borderRadius: 'var(--radius-sm)' }} placeholder="Ex: Programação Web" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text2)', fontSize: '0.9rem' }}>Identificador (Slug)</label>
                <input required type="text" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem', borderRadius: 'var(--radius-sm)' }} placeholder="ex: programacao-web" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text2)', fontSize: '0.9rem' }}>Descrição</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', minHeight: '80px', resize: 'vertical' }} placeholder="Descrição detalhada..." />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text2)', fontSize: '0.9rem' }}>Cor de Destaque</label>
                <input type="color" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} style={{ width: '100%', height: '40px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }} />
              </div>
              <button type="submit" disabled={loading === 'create'} style={{ background: 'var(--blue)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginTop: '1rem' }}>
                {loading === 'create' ? 'A criar...' : 'Criar Curso'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
