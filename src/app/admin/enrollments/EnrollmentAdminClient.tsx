'use client'

import { useState } from 'react'
import { updateEnrollmentStatus } from './actions'
import { CheckCircle, XCircle, Trash2 } from 'lucide-react'

export default function EnrollmentAdminClient({ enrollments }: { enrollments: any[] }) {
  const [loading, setLoading] = useState<string | null>(null)

  const handleUpdate = async (id: string, status: string) => {
    setLoading(id)
    try {
      await updateEnrollmentStatus(id, status)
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
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Aluno</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Curso (Área)</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Estado</th>
            <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)', textAlign: 'right' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {enrollments?.map(en => (
            <tr key={en.id} style={{ borderBottom: '1px solid var(--border)', opacity: loading === en.id ? 0.5 : 1 }}>
              <td style={{ padding: '1rem 1.5rem', fontWeight: '500' }}>
                {en.user.displayName || 'Sem Nome'}
                <div style={{ fontSize: '0.8rem', color: 'var(--text2)', fontWeight: 'normal' }}>{en.user.email}</div>
              </td>
              <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: en.area.color || 'var(--blue)' }}>{en.area.title}</td>
              <td style={{ padding: '1rem 1.5rem' }}>
                <span style={{ 
                  padding: '0.3rem 0.6rem', 
                  borderRadius: '4px', 
                  fontSize: '0.8rem', 
                  fontWeight: 'bold',
                  background: en.status === 'APPROVED' ? 'rgba(0, 230, 118, 0.1)' : en.status === 'PENDING' ? 'rgba(255, 214, 0, 0.1)' : 'rgba(255, 61, 87, 0.1)',
                  color: en.status === 'APPROVED' ? 'var(--green)' : en.status === 'PENDING' ? 'var(--yellow)' : 'var(--red)'
                }}>
                  {en.status === 'APPROVED' ? 'Aprovado' : en.status === 'PENDING' ? 'Pendente' : 'Cancelado/Rejeitado'}
                </span>
              </td>
              <td style={{ padding: '1rem 1.5rem', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                {en.status !== 'APPROVED' && (
                  <button onClick={() => handleUpdate(en.id, 'APPROVED')} disabled={loading !== null} title="Aprovar Acesso" style={{ background: 'rgba(0, 230, 118, 0.1)', color: 'var(--green)', border: '1px solid var(--green)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}>
                    <CheckCircle size={16} />
                  </button>
                )}
                {en.status !== 'CANCELLED' && (
                  <button onClick={() => handleUpdate(en.id, 'CANCELLED')} disabled={loading !== null} title="Rejeitar/Cancelar Acesso" style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', border: '1px solid var(--red)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}>
                    <XCircle size={16} />
                  </button>
                )}
              </td>
            </tr>
          ))}
          {(!enrollments || enrollments.length === 0) && (
            <tr>
              <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum pedido de inscrição encontrado.</td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </div>
  )
}
