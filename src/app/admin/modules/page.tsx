import { prisma } from '@/lib/prisma'
import { Book } from 'lucide-react'
import ModulesClient from './ModulesClient'

export default async function AdminModulesPage() {
  const modules = await prisma.module.findMany({
    orderBy: { orderIndex: 'asc' },
    include: { track: true }
  })

  const tracks = await prisma.track.findMany({
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Book size={28} color="var(--blue)" />
        Gestão de Módulos (Aulas)
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Cria e edita os módulos das Trilhas. Cada módulo pode conter vários laboratórios e quizzes.</p>

      <ModulesClient initialModules={modules} tracks={tracks} />
    </div>
  )
}
