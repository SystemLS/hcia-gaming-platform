import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import ExamClient from './ExamClient'

export default async function ExamPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  // Fetch a random pool of 60 questions for the HCIA exam simulation
  // Since Prisma doesn't have a native random function that works across all DBs easily, 
  // we fetch all and slice, or we can use raw SQL. For speed locally, we fetch all and shuffle.
  const allQuizzes = await prisma.quiz.findMany({
    include: { options: true }
  })

  // Shuffle and pick up to 60 questions
  // eslint-disable-next-line
  const shuffled = allQuizzes.sort(() => 0.5 - Math.random())
  const selectedQuizzes = shuffled.slice(0, 60).map(q => ({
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
