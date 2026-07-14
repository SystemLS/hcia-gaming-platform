import { prisma } from '@/lib/prisma'
import { Settings } from 'lucide-react'
import QuizzesClient from './QuizzesClient'

import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function AdminQuizzesPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })

  const whereClause = user?.role === 'admin' ? {} : { module: { track: { area: { authorId: user?.id } } } }
  const modWhereClause = user?.role === 'admin' ? {} : { track: { area: { authorId: user?.id } } }

  const quizzes = await prisma.quiz.findMany({
    where: whereClause,
    orderBy: { orderIndex: 'asc' },
    include: { module: true, options: true }
  })

  const modules = await prisma.module.findMany({
    where: modWhereClause,
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Settings size={28} color="var(--blue)" />
        Gestão de Quizzes
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Configura as perguntas de escolha múltipla para os módulos.</p>

      <QuizzesClient initialQuizzes={quizzes} modules={modules} />
    </div>
  )
}
