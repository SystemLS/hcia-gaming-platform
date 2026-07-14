import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import QuizClient from './QuizClient'

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Fetch module info
  const moduleData = await prisma.module.findUnique({
    where: { id }
  })

  if (!moduleData) {
    redirect('/dashboard')
  }

  // Fetch quizzes and options for this module
  const quizzes = await prisma.quiz.findMany({
    where: { moduleId: id },
    orderBy: { orderIndex: 'asc' },
    include: {
      options: true
    }
  })

  return (
    <div style={{ padding: '2.5rem', maxWidth: '800px', margin: '0 auto', color: 'var(--text)' }}>
      <Link href={`/dashboard/module/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text2)', marginBottom: '2rem', textDecoration: 'none' }}>
        <ArrowLeft size={16} />
        Voltar ao Módulo
      </Link>

      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          Avaliação: {moduleData.title}
        </h1>
        <p style={{ color: 'var(--text2)' }}>
          Responde às questões abaixo para testares os teus conhecimentos e ganhares XP adicional.
        </p>
      </div>

      <QuizClient 
        moduleId={id} 
        quizzes={quizzes || []} 
      />
    </div>
  )
}
