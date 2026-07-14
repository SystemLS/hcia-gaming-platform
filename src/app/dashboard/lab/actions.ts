'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getServerSession } from 'next-auth'

export async function completeLab(labId: string, xpReward: number, hintsUsed: number, timeTaken: number) {
  const session = await getServerSession()
  if (!session?.user?.email) return { success: false, error: 'Unauthorized' }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) return { success: false, error: 'User not found' }

  // 1. Check if user already completed this lab to prevent duplicate XP farming
  const existingProgress = await prisma.userLab.findUnique({
    where: {
      userId_labId: {
        userId: user.id,
        labId: labId
      }
    }
  })

  if (existingProgress) {
    return { success: true, alreadyCompleted: true }
  }

  // 2. Insert into user_labs
  try {
    await prisma.userLab.create({
      data: {
        userId: user.id,
        labId: labId,
        hintsUsed: hintsUsed,
        timeTakenSeconds: timeTaken
      }
    })

    // 3. Update User Profile XP
    const newXp = user.xp + xpReward
    const newLevel = Math.floor(newXp / 500) + 1

    await prisma.user.update({
      where: { id: user.id },
      data: { xp: newXp, level: newLevel }
    })

    revalidatePath('/dashboard')
    return { success: true, xpEarned: xpReward }
  } catch (error) {
    console.error('Error saving lab progress:', error)
    return { success: false, error: 'Falha ao guardar progresso' }
  }
}
