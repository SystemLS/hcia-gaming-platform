import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import TeachersClient from './TeachersClient'

export const dynamic = 'force-dynamic'

export default async function TeachersPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })

  // Apenas Super Admin pode ver esta página
  if (user?.role !== 'admin') redirect('/admin')

  const pendingTeachers = await prisma.user.findMany({
    where: { role: 'pending_teacher' },
    orderBy: { createdAt: 'desc' }
  })

  const approvedTeachers = await prisma.user.findMany({
    where: { role: 'teacher' },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text)' }}>
        Gestão de Professores
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2rem' }}>
        Aprova ou rejeita professores pendentes para lhes dar acesso ao criador de cursos.
      </p>

      <TeachersClient pending={pendingTeachers} approved={approvedTeachers} />
    </div>
  )
}
