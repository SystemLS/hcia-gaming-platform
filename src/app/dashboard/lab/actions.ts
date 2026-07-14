'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getServerSession } from 'next-auth'

export async function completeLab(labId: string, xpReward: number, hintsUsed: number, timeTaken: number) {
  const session = await getServerSession()
  if (!session?.user?.email) return { success: false, error: 'Unauthorized' }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })

  if (!user) return { success: false, error: 'User not found' }

  // Forçar conversão estrita de tipos para impedir falhas na BD
  const safeXpReward = Number(xpReward) || 0
  const safeHintsUsed = Number(hintsUsed) || 0
  const safeTimeTaken = Number(timeTaken) || 0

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
        hintsUsed: safeHintsUsed,
        timeTakenSeconds: safeTimeTaken
      }
    })

    // 3. Update User Profile XP (Legacy Global XP)
    const newXp = user.xp + safeXpReward
    const newLevel = Math.floor(newXp / 500) + 1

    await prisma.user.update({
      where: { id: user.id },
      data: { xp: newXp, level: newLevel }
    })

    // 4. Update Course (Area) XP for isolated Ranking
    const labContext = await prisma.lab.findUnique({
      where: { id: labId },
      include: {
        module: {
          include: {
            track: true
          }
        }
      }
    })

    const areaId = labContext?.module?.track?.areaId

    if (areaId) {
      await prisma.enrollment.updateMany({
        where: { userId: user.id, areaId },
        data: { xp: { increment: safeXpReward } }
      })
    }

    revalidatePath('/dashboard')
    return { success: true, xpEarned: safeXpReward }
  } catch (error) {
    console.error('Error saving lab progress:', error)
    return { success: false, error: 'Falha ao guardar progresso' }
  }
}
