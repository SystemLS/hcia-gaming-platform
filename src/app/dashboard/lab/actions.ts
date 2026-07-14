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

  // 1. Fetch real lab data from Database (Parameter Tampering Protection)
  const labContext = await prisma.lab.findUnique({
    where: { id: labId },
    include: {
      module: {
        include: { track: true }
      }
    }
  })

  if (!labContext) return { success: false, error: 'Laboratório inválido' }

  const safeHintsUsed = Number(hintsUsed) || 0
  const safeTimeTaken = Number(timeTaken) || 0
  
  // A VULNERABILIDADE ESTAVA AQUI: Ignorar xpReward do cliente, usar o labContext.xpReward!
  const trueXpReward = Number(labContext.xpReward) || 0

  if (user.role === 'teacher') {
    return { success: true, xpEarned: 0 }
  }

  // 2. Check if user already completed this lab to prevent duplicate XP farming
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

  // 3. Insert into user_labs
  try {
    await prisma.userLab.create({
      data: {
        userId: user.id,
        labId: labId,
        hintsUsed: safeHintsUsed,
        timeTakenSeconds: safeTimeTaken
      }
    })

    // 4. Update User Profile XP (Legacy Global XP)
    const newXp = user.xp + trueXpReward
    const newLevel = Math.floor(newXp / 500) + 1

    await prisma.user.update({
      where: { id: user.id },
      data: { xp: newXp, level: newLevel }
    })

    // 5. Update Course (Area) XP for isolated Ranking
    const areaId = labContext.module?.track?.areaId

    if (areaId) {
      await prisma.enrollment.updateMany({
        where: { userId: user.id, areaId },
        data: { xp: { increment: trueXpReward } }
      })
    }

    revalidatePath('/dashboard')
    return { success: true, xpEarned: trueXpReward }
  } catch (error) {
    console.error('Error saving lab progress:', error)
    return { success: false, error: 'Falha ao guardar progresso' }
  }
}
