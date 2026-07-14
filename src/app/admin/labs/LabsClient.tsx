'use client'

import { useState } from 'react'
import { createLab, deleteLab } from './actions'
import { Trash2, PlusCircle, CheckCircle, Settings2 } from 'lucide-react'
import Link from 'next/link'

export default function LabsClient({ initialLabs, modules }: { initialLabs: any[], modules: any[] }) {
  const [labs, setLabs] = useState(initialLabs)
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({ 
    moduleId: modules[0]?.id || '', 
    title: '', 
    theoryContent: '', 
    xpReward: 50,
    type: 'VRP'
  })

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const res = await createLab(formData)
    if (res.success) {
      window.location.reload()
    } else {
      alert('Erro: ' + res.error)
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Tem a certeza que deseja apagar este laboratório? Os passos configurados também serão eliminados.')) {
      await deleteLab(id)
      window.location.reload()
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={() => setIsCreating(!isCreating)} style={{ background: 'var(--yellow)', color: '#000', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
          <PlusCircle size={18} />
          {isCreating ? 'Cancelar' : 'Novo Laboratório'}
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 300px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Módulo a associar</label>
              <select required value={formData.moduleId} onChange={e => setFormData({...formData, moduleId: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }}>
                {modules.map(mod => <option key={mod.id} value={mod.id}>{mod.title}</option>)}
              </select>
            </div>
            <div style={{ flex: '1 1 300px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Título do Lab</label>
              <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} placeholder="Ex: Configuração de OSPF" />
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Tipo de Terminal</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }}>
                <option value="VRP">VRP Huawei (Redes)</option>
                <option value="LINUX">Linux Bash (Sistemas)</option>
                <option value="PYTHON">Python (Programação)</option>
              </select>
            </div>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>XP Recompensa</label>
              <input required type="number" value={formData.xpReward} onChange={e => setFormData({...formData, xpReward: parseInt(e.target.value) || 0})} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>Contexto Teórico (Opcional - Aceita HTML/Texto)</label>
            <textarea value={formData.theoryContent} onChange={e => setFormData({...formData, theoryContent: e.target.value})} rows={5} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }} placeholder="<p>Escreve a teoria aqui...</p>"></textarea>
          </div>

          <button type="submit" disabled={loading} style={{ alignSelf: 'flex-start', background: 'var(--green)', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={18} /> Guardar Novo Laboratório
          </button>
        </form>
      )}

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        {labs.map(lab => (
          <div key={lab.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--blue)', fontWeight: 'bold', marginBottom: '0.3rem' }}>
                {lab.type} | {lab.xpReward} XP | Módulo: {lab.module?.title}
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{lab.title}</div>
              <div style={{ color: 'var(--text2)', fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {lab.theoryContent || 'Sem contexto teórico.'}
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Link href={`/admin/labs/${lab.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(64, 196, 255, 0.1)', color: 'var(--blue)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', textDecoration: 'none', fontWeight: 'bold' }}>
                <Settings2 size={16} /> Configurar Passos
              </Link>
              <button onClick={() => handleDelete(lab.id)} style={{ background: 'transparent', border: 'none', color: 'var(--red)', cursor: 'pointer', padding: '0.5rem' }}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
        {labs.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>
            Nenhum laboratório configurado.
          </div>
        )}
      </div>
    </div>
  )
}
