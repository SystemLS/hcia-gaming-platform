'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createQuiz(data: any) {
  try {
    const quiz = await prisma.quiz.create({
      data: {
        moduleId: data.moduleId,
        question: data.question,
        category: data.category || '',
        explanation: data.explanation || '',
        orderIndex: parseInt(data.orderIndex) || 0,
        options: {
          create: data.options.map((opt: any) => ({
            optionText: opt.optionText,
            isCorrect: opt.isCorrect
          }))
        }
      }
    })
    revalidatePath('/admin/quizzes')
    return { success: true, quiz }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export async function deleteQuiz(id: string) {
  try {
    await prisma.quiz.delete({
      where: { id }
    })
    revalidatePath('/admin/quizzes')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
