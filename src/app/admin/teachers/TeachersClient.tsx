'use client'

import { useState } from 'react'
import { approveTeacher, rejectTeacher } from './actions'
import { CheckCircle, XCircle, UserX, UserCheck } from 'lucide-react'

export default function TeachersClient({ pending, approved }: { pending: any[], approved: any[] }) {
  const [loading, setLoading] = useState<string | null>(null)

  const handleApprove = async (id: string) => {
    setLoading(id)
    try {
      await approveTeacher(id)
    } catch (err: any) {
      alert(err.message)
    }
    setLoading(null)
  }

  const handleReject = async (id: string) => {
    if (!confirm('Desejas rejeitar este pedido? O utilizador ficará registado apenas como Aluno.')) return
    setLoading(id)
    try {
      await rejectTeacher(id)
    } catch (err: any) {
      alert(err.message)
    }
    setLoading(null)
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <UserX size={20} /> Pedidos Pendentes ({pending.length})
      </h2>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '3rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Nome</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Email</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {pending.map(user => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--border)', opacity: loading === user.id ? 0.5 : 1 }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold' }}>{user.displayName}</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text3)' }}>{user.email}</td>
                <td style={{ padding: '1rem 1.5rem', display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleApprove(user.id)} disabled={loading !== null} style={{ background: 'rgba(0, 230, 118, 0.1)', color: 'var(--green)', border: '1px solid var(--green)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                    <CheckCircle size={16} /> Aprovar
                  </button>
                  <button onClick={() => handleReject(user.id)} disabled={loading !== null} style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', border: '1px solid var(--red)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                    <XCircle size={16} /> Rejeitar
                  </button>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr>
                <td colSpan={3} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum pedido pendente.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <UserCheck size={20} /> Professores Ativos ({approved.length})
      </h2>
      
      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Nome</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Email</th>
            </tr>
          </thead>
          <tbody>
            {approved.map(user => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold' }}>{user.displayName}</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text3)' }}>{user.email}</td>
              </tr>
            ))}
            {approved.length === 0 && (
              <tr>
                <td colSpan={2} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum professor ativo.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
