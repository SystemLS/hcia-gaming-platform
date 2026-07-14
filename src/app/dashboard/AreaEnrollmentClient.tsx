'use client'

import { useState } from 'react'
import { enrollInArea, cancelEnrollment } from './actions'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AreaEnrollmentClient({ areaId, status }: { areaId: string, status?: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleEnroll = async () => {
    setLoading(true)
    await enrollInArea(areaId)
    setLoading(false)
  }

  const handleCancel = async () => {
    if(!confirm('Tens a certeza que queres cancelar a inscrição neste curso?')) return
    setLoading(true)
    await cancelEnrollment(areaId)
    setLoading(false)
  }

  if (status === 'APPROVED') {
    return (
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button onClick={() => router.push(`/dashboard/area/${areaId}`)} style={{ background: 'var(--green)', color: '#fff', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', border: 'none', fontWeight: 'bold', cursor: 'pointer', flex: 1 }}>
          Entrar no Curso
        </button>
        <button onClick={handleCancel} disabled={loading} style={{ background: 'transparent', color: 'var(--red)', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--red)', cursor: 'pointer' }}>
          Cancelar
        </button>
      </div>
    )
  }

  if (status === 'PENDING') {
    return (
      <button disabled style={{ background: 'var(--yellow-dim)', color: 'var(--yellow)', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--yellow)', fontWeight: 'bold', width: '100%', marginTop: '1rem', cursor: 'not-allowed', display: 'flex', justifyContent: 'center' }}>
        {loading ? <Loader2 className="animate-spin" /> : 'A aguardar aprovação'}
      </button>
    )
  }

  // Not enrolled or Cancelled
  return (
    <button onClick={handleEnroll} disabled={loading} style={{ background: 'var(--blue)', color: '#fff', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', border: 'none', fontWeight: 'bold', cursor: 'pointer', width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
      {loading ? <Loader2 className="animate-spin" /> : 'Inscrever-me no Curso'}
    </button>
  )
}
