import { prisma } from '@/lib/prisma'
import { Users, Plus, LogIn } from 'lucide-react'
import CoopLobbyClient from './CoopLobbyClient'

export default async function CoopPage() {
  const labs = await prisma.lab.findMany({
    where: { module: { isActive: true } },
    include: { module: { include: { track: true } } },
    orderBy: { createdAt: 'desc' }
  })

  const mappedLabs = labs.map(l => ({
    id: l.id,
    title: l.title,
    trackTitle: l.module.track.title
  }))

  return (
    <div style={{ padding: '2.5rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <Users size={64} color="var(--blue)" style={{ margin: '0 auto 1rem' }} />
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Laboratórios Multiplayer</h1>
        <p style={{ color: 'var(--text2)', fontSize: '1.1rem' }}>
          Resolva laboratórios em tempo real com um colega. Crie uma sala e partilhe o PIN, ou junte-se a uma sala existente.
        </p>
      </div>

      <CoopLobbyClient availableLabs={mappedLabs} />
    </div>
  )
}
