'use server'

import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export async function completeExam(score: number) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return { success: false }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) return { success: false }

  await prisma.examSession.create({
    data: {
      userId: user.id,
      score: score,
      passed: score >= 600,
      completedAt: new Date()
    }
  })

  // Award massive XP if passed
  if (score >= 600) {
    await prisma.user.update({
      where: { id: user.id },
      data: { xp: { increment: score } }
    })
  }

  return { success: true }
}
