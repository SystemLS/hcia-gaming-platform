import { prisma } from '@/lib/prisma'
import { Terminal } from 'lucide-react'
import LabsClient from './LabsClient'

import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function AdminLabsPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })

  const whereClause = user?.role === 'admin' ? {} : { module: { track: { area: { authorId: user?.id } } } }
  const modWhereClause = user?.role === 'admin' ? {} : { track: { area: { authorId: user?.id } } }

  const labs = await prisma.lab.findMany({
    where: whereClause,
    orderBy: { orderIndex: 'asc' },
    include: { module: true }
  })

  const modules = await prisma.module.findMany({
    where: modWhereClause,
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
