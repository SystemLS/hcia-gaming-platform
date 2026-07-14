'use client'

import { useState } from 'react'
import { toggleUserRole, deleteUser } from './actions'
import { Trash2, ShieldAlert, ShieldCheck } from 'lucide-react'

export default function UserTableClient({ users }: { users: any[] }) {
  const [loading, setLoading] = useState<string | null>(null)

  const handleToggleRole = async (userId: string, currentRole: string) => {
    if (!confirm(`Tens a certeza que queres alterar o cargo deste utilizador?`)) return
    setLoading(userId)
    try {
      await toggleUserRole(userId, currentRole)
    } catch (e: any) {
      alert(e.message)
    }
    setLoading(null)
  }

  const handleDelete = async (userId: string) => {
    if (!confirm('ATENÇÃO: Tens a certeza que queres APAGAR este utilizador permanentemente?')) return
    setLoading(userId)
    try {
      await deleteUser(userId)
    } catch (e: any) {
      alert(e.message)
    }
    setLoading(null)
  }

  return (
    <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
      <div className="table-responsive-wrapper">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Nome</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Email</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Cargo</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>XP</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)', textAlign: 'right' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users?.map(user => (
            <tr key={user.id} style={{ borderBottom: '1px solid var(--border)', opacity: loading === user.id ? 0.5 : 1 }}>
              <td style={{ padding: '1rem 1.5rem', fontWeight: '500' }}>{user.displayName || 'Sem Nome'}</td>
              <td style={{ padding: '1rem 1.5rem', color: 'var(--text2)' }}>{user.email}</td>
              <td style={{ padding: '1rem 1.5rem' }}>
                <span style={{ 
                  padding: '0.2rem 0.5rem', 
                  borderRadius: '4px', 
                  fontSize: '0.8rem', 
                  fontWeight: 'bold',
                  background: user.role === 'teacher' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(64, 196, 255, 0.1)',
                  color: user.role === 'teacher' ? 'var(--green)' : 'var(--blue)'
                }}>
                  {user.role === 'teacher' ? 'Professor' : 'Aluno'}
                </span>
              </td>
              <td style={{ padding: '1rem 1.5rem', color: 'var(--yellow)', fontWeight: 'bold' }}>{user.xp}</td>
              <td style={{ padding: '1rem 1.5rem', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button 
                  onClick={() => handleToggleRole(user.id, user.role)}
                  disabled={loading !== null}
                  title="Alterar Cargo"
                  style={{ background: 'var(--bg3)', color: 'var(--text)', border: '1px solid var(--border)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                >
                  {user.role === 'teacher' ? <ShieldAlert size={16} color="var(--red)" /> : <ShieldCheck size={16} color="var(--green)" />}
                </button>
                <button 
                  onClick={() => handleDelete(user.id)}
                  disabled={loading !== null}
                  title="Apagar Utilizador"
                  style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', border: '1px solid var(--red)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
          {(!users || users.length === 0) && (
            <tr>
              <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum utilizador encontrado.</td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </div>
  )
}
