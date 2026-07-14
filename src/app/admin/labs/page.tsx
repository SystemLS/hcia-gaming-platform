import { prisma } from '@/lib/prisma'
import { Terminal } from 'lucide-react'
import LabsClient from './LabsClient'

export default async function AdminLabsPage() {
  const labs = await prisma.lab.findMany({
    orderBy: { orderIndex: 'asc' },
    include: { module: true }
  })

  const modules = await prisma.module.findMany({
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Terminal size={28} color="var(--yellow)" />
        Laboratórios & Simulador
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Cria desafios práticos e configura os comandos esperados pelo simulador.</p>

      <LabsClient initialLabs={labs} modules={modules} />
    </div>
  )
}
