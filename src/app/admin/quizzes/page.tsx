import { prisma } from '@/lib/prisma'
import { Settings } from 'lucide-react'
import QuizzesClient from './QuizzesClient'

export default async function AdminQuizzesPage() {
  const quizzes = await prisma.quiz.findMany({
    orderBy: { orderIndex: 'asc' },
    include: { module: true, options: true }
  })

  const modules = await prisma.module.findMany({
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
