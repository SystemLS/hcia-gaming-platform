'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getServerSession } from 'next-auth'

export async function submitQuiz(moduleId: string, score: number, maxScore: number) {
  const session = await getServerSession()
  if (!session?.user?.email) return { success: false, error: 'Unauthorized' }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) return { success: false, error: 'User not found' }

  // Segurança de Prevenção de Abuso: Garantir que o score não é injetado infinitamente
  const safeMaxScore = Number(maxScore) || 100
  const safeScore = Math.min(Number(score) || 0, safeMaxScore)

  if (user.role === 'teacher') {
    return { success: true, xpEarned: 0 }
  }

  // 1. Check if user already completed this quiz
  const existingProgress = await prisma.userQuiz.findUnique({
    where: {
      userId_moduleId: {
        userId: user.id,
        moduleId: moduleId
      }
    }
  })

  if (existingProgress) {
    return { success: true, alreadyCompleted: true }
  }

  // 2. Insert into user_quizzes
  try {
    await prisma.userQuiz.create({
      data: {
        userId: user.id,
        moduleId: moduleId,
        score: safeScore
      }
    })

    // 3. Update User Profile XP (e.g. 10 XP per correct answer)
    const xpReward = safeScore * 10
    
    if (xpReward > 0) {
      const newXp = user.xp + xpReward
      const newLevel = Math.floor(newXp / 500) + 1

      await prisma.user.update({
        where: { id: user.id },
        data: { xp: newXp, level: newLevel }
      })
    }

    revalidatePath('/dashboard')
    revalidatePath('/dashboard/leaderboard')
    return { success: true, xpEarned: xpReward }
  } catch (error) {
    console.error('Error saving quiz progress:', error)
    return { success: false, error: 'Falha ao guardar progresso' }
  }
}
