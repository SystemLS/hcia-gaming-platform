'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createLab(data: { moduleId: string; title: string; theoryContent?: string; xpReward: string | number; orderIndex?: string | number; type?: string }) {
  try {
    const lab = await prisma.lab.create({
      data: {
        moduleId: data.moduleId,
        title: data.title,
        theoryContent: data.theoryContent || '',
        xpReward: typeof data.xpReward === 'string' ? parseInt(data.xpReward) : (data.xpReward || 50),
        orderIndex: typeof data.orderIndex === 'string' ? parseInt(data.orderIndex) : (data.orderIndex || 0),
        type: data.type || 'VRP'
      }
    })
    revalidatePath('/admin/labs')
    return { success: true, lab }
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export async function deleteLab(id: string) {
  try {
    await prisma.lab.delete({
      where: { id }
    })
    revalidatePath('/admin/labs')
    return { success: true }
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}
