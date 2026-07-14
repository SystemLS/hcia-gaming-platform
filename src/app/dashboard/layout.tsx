import { redirect } from 'next/navigation'
import TopBar from '@/components/TopBar'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession()

  if (!session?.user?.email) {
    redirect('/')
  }

  const profile = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!profile) {
    redirect('/')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
      <TopBar user={{
        display_name: profile.displayName || profile.email.split('@')[0] || 'Aluno',
        xp: profile.xp || 0,
        level: profile.level || 1
      }} />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  )
}
