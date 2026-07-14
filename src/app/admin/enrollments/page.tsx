import { prisma } from '@/lib/prisma'
import { UserCheck } from 'lucide-react'
import EnrollmentAdminClient from './EnrollmentAdminClient'

export default async function EnrollmentsAdminPage() {
  const enrollments = await prisma.enrollment.findMany({
    include: {
      user: { select: { email: true, displayName: true } },
      area: { select: { title: true, color: true } }
    },
    orderBy: [
      { status: 'desc' }, // PENDING first typically if sorted right, or use createdAt
      { createdAt: 'desc' }
    ]
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <UserCheck size={28} color="var(--yellow)" />
        Gestão de Inscrições
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Aprova ou rejeita o acesso dos alunos aos diferentes Cursos (Áreas).</p>

      <EnrollmentAdminClient enrollments={enrollments} />
    </div>
  )
}
