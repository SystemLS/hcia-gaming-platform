'use client'

import { useState } from 'react'
import { exportTrack, importTrack } from './actions'
import { Download, Upload, Loader2 } from 'lucide-react'

export default function MarketplaceControls({ trackId, trackTitle }: { trackId: string, trackTitle: string }) {
  const [loading, setLoading] = useState(false)
  const [importing, setImporting] = useState(false)

  const handleExport = async () => {
    setLoading(true)
    const res = await exportTrack(trackId)
    setLoading(false)
    
    if (res.success && res.jsonStr) {
      const blob = new Blob([res.jsonStr], { type: 'application/json' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `track-export-${trackTitle.replace(/\s+/g, '-').toLowerCase()}.json`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
    } else {
      alert('Erro ao exportar: ' + res.error)
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImporting(true)
    const reader = new FileReader()
    reader.onload = async (ev) => {
      const text = ev.target?.result as string
      if (text) {
        const res = await importTrack(text)
        if (res.success) {
          alert('Trilha importada com sucesso!')
          window.location.reload()
        } else {
          alert('Erro ao importar: ' + res.error)
        }
      }
      setImporting(false)
    }
    reader.readAsText(file)
  }

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <button 
        onClick={handleExport} 
        disabled={loading}
        style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--blue-dim)', color: 'var(--blue)', border: '1px solid var(--blue)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
        Exportar
      </button>

      <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid var(--green)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}>
        {importing ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
        Importar JSON
        <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
      </label>
    </div>
  )
}
