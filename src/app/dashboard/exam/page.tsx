import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import ExamClient from './ExamClient'

export default async function ExamPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  // Busca apenas as perguntas da trilha oficial de exame
  const allQuizzes = await prisma.quiz.findMany({
    where: {
      module: {
        track: {
          slug: 'simulador-oficial-hcia'
        }
      }
    },
    include: { options: true }
  })

  // Embaralha e pega as 25
  // eslint-disable-next-line
  const shuffled = allQuizzes.sort(() => 0.5 - Math.random())
  const selectedQuizzes = shuffled.slice(0, 25).map(q => ({
    id: q.id,
    question: q.question,
    options: q.options.map(o => ({
      id: o.id,
      text: o.optionText,
      isCorrect: o.isCorrect
    }))
  }))

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <ExamClient initialQuestions={selectedQuizzes} userName={session.user.name || session.user.email.split('@')[0]} />
    </div>
  )
}
