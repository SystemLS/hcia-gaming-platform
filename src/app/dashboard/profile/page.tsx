import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import ProfileClient from './ProfileClient'
import { calculateLevelData } from '@/lib/levelLogic'

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      examSessions: true,
      userLabs: true,
      userQuizzes: true
    }
  })

  if (!user) redirect('/')

  // Stats calculation
  const passedExams = user.examSessions.filter(e => e.passed).length
  const totalExams = user.examSessions.length
  const labsCompleted = user.userLabs.length
  const quizzesCompleted = user.userQuizzes.length

  const { level } = calculateLevelData(user.xp);

  const stats = {
    xp: user.xp,
    level: level,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
    passedExams,
    totalExams,
    labsCompleted,
    quizzesCompleted
  }

  return (
    <div style={{ padding: '2.5rem', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text2)', textDecoration: 'none', fontWeight: 'bold', background: 'var(--bg2)', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <ArrowLeft size={16} />
          Voltar ao Início
        </Link>
      </div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text)' }}>Meu Perfil</h1>
        <p style={{ color: 'var(--text2)' }}>Gere as tuas informações e credenciais.</p>
      </div>

      <ProfileClient 
        initialName={user.displayName || ''} 
        email={user.email} 
        stats={stats} 
      />
    </div>
  )
}
