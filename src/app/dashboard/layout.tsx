import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import DashboardLayoutClient from '@/components/DashboardLayoutClient'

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
    <DashboardLayoutClient user={{
      display_name: profile.displayName || profile.email.split('@')[0] || 'Aluno',
      xp: profile.xp || 0,
      level: profile.level || 1,
      role: profile.role
    }}>
      {children}
    </DashboardLayoutClient>
  )
}
