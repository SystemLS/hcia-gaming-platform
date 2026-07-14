import { prisma } from '@/lib/prisma'
import { GraduationCap } from 'lucide-react'
import AreasClient from './AreasClient'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function AreasAdminPage() {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })

  // Filtro Isolamento de Professores
  const whereClause = user?.role === 'admin' ? {} : { authorId: user?.id }

  const areas = await prisma.area.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { tracks: true, enrollments: true }
      }
    }
  })

  return (
    <div className="padding-responsive">
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <GraduationCap size={28} color="var(--blue)" />
        Gestão de Cursos (Áreas)
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Adiciona e gere as Áreas (Cursos) raízes da academia.</p>

      <AreasClient areas={areas} />
    </div>
  )
}
