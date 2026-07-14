import { prisma } from '@/lib/prisma'
import { Waypoints } from 'lucide-react'
import MarketplaceControls from './MarketplaceControls'
import TrackManagerClient from './TrackManagerClient'

import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function AdminTracksPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })

  const whereClause = user?.role === 'admin' ? {} : { area: { authorId: user?.id } }

  const tracks = await prisma.track.findMany({
    where: whereClause,
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Waypoints size={28} color="#9c27b0" />
          Gestão de Trilhas (Domínios)
        </h1>
        <div style={{ padding: '1rem', background: 'var(--bg2)', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border)', display: 'inline-block' }}>
           <div style={{ fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '0.5rem' }}>Marketplace Global</div>
           <MarketplaceControls trackId="" trackTitle="Global-Import" />
        </div>
      </div>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>As Trilhas agrupam Módulos por área de conhecimento. Podes criar trilhas nativas ou importar do Marketplace.</p>

      <TrackManagerClient tracks={tracks} />
    </div>
  )
}
