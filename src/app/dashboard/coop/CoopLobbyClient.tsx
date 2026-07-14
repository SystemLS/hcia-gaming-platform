'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createCoopSession, joinCoopSession } from './actions'
import { Plus, LogIn, Loader2 } from 'lucide-react'

export default function CoopLobbyClient({ availableLabs }: { availableLabs: { id: string, title: string, trackTitle: string }[] }) {
  const router = useRouter()
  const [pin, setPin] = useState('')
  const [selectedLab, setSelectedLab] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async () => {
    if (!selectedLab) {
      setError('Selecione um laboratório primeiro')
      return
    }
    setLoading(true)
    setError('')
    const res = await createCoopSession(selectedLab)
    if (res.error) {
      setError(res.error)
      setLoading(false)
    } else if (res.pinCode) {
      router.push(`/dashboard/coop/${res.pinCode}`)
    }
  }

  const handleJoin = async () => {
    if (pin.length !== 4) {
      setError('O PIN deve ter 4 dígitos')
      return
    }
    setLoading(true)
    setError('')
    const res = await joinCoopSession(pin)
    if (res.error) {
      setError(res.error)
      setLoading(false)
    } else if (res.pinCode) {
      router.push(`/dashboard/coop/${res.pinCode}`)
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      
      {/* Create Room */}
      <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--blue)', textAlign: 'center' }}>
        <Plus size={32} color="var(--blue)" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Criar Sala</h2>
        <p style={{ color: 'var(--text2)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Escolha um lab e partilhe o PIN gerado com o seu parceiro.</p>
        
        <select 
          value={selectedLab}
          onChange={(e) => setSelectedLab(e.target.value)}
          style={{ width: '100%', padding: '0.8rem', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', outline: 'none' }}
        >
          <option value="">-- Selecione o Lab --</option>
          {availableLabs.map(l => (
            <option key={l.id} value={l.id}>[{l.trackTitle}] {l.title}</option>
          ))}
        </select>

        <button 
          onClick={handleCreate}
          disabled={loading || !selectedLab}
          style={{ width: '100%', padding: '1rem', background: 'var(--blue)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', cursor: (loading || !selectedLab) ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', gap: '0.5rem', opacity: (loading || !selectedLab) ? 0.7 : 1 }}
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Gerar PIN & Criar'}
        </button>
      </div>

      {/* Join Room */}
      <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--green)', textAlign: 'center' }}>
        <LogIn size={32} color="var(--green)" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Entrar em Sala</h2>
        <p style={{ color: 'var(--text2)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Insira o PIN de 4 dígitos fornecido pelo seu colega.</p>
        
        <input 
          type="text" 
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
          placeholder="Ex: 8492"
          style={{ width: '100%', padding: '0.8rem', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.5rem', outline: 'none' }}
        />

        <button 
          onClick={handleJoin}
          disabled={loading || pin.length !== 4}
          style={{ width: '100%', padding: '1rem', background: 'var(--green)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', cursor: (loading || pin.length !== 4) ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', gap: '0.5rem', opacity: (loading || pin.length !== 4) ? 0.7 : 1 }}
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Entrar na Sala'}
        </button>
      </div>

      {error && (
        <div style={{ gridColumn: '1 / -1', background: 'var(--red-dim)', color: 'var(--red)', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--red)' }}>
          {error}
        </div>
      )}
    </div>
  )
}
