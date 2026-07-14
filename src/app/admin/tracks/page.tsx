import { prisma } from '@/lib/prisma'
import { Waypoints } from 'lucide-react'
import MarketplaceControls from './MarketplaceControls'

export default async function AdminTracksPage() {
  const tracks = await prisma.track.findMany({
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Waypoints size={28} color="#9c27b0" />
          Gestão de Trilhas (Domínios)
        </h1>
        {/* Placeholder for global import if needed, but we'll put it per track or a global import here */}
        <div style={{ padding: '1rem', background: 'var(--bg2)', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border)', display: 'inline-block' }}>
           <div style={{ fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '0.5rem' }}>Marketplace Global</div>
           <MarketplaceControls trackId="" trackTitle="Global-Import" />
        </div>
      </div>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>As Trilhas agrupam Módulos por área de conhecimento (ex: HCIA Datacom, Programação).</p>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>ID / Slug</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Título</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Ações (Marketplace)</th>
            </tr>
          </thead>
          <tbody>
            {tracks?.map(track => (
              <tr key={track.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text3)', fontSize: '0.9rem' }}>{track.slug}</td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold' }}>
                  {track.title}
                  <div style={{ fontSize: '0.8rem', color: 'var(--text2)', fontWeight: 'normal', marginTop: '0.2rem' }}>{track.description}</div>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <MarketplaceControls trackId={track.id} trackTitle={track.title} />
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
