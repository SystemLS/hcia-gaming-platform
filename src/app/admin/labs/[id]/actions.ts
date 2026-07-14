'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createLabStep(data: {
  labId: string,
  instruction: string,
  expectedCommand: string,
  hint?: string,
  outputText?: string,
  orderIndex?: number
}) {
  try {
    const step = await prisma.labStep.create({
      data: {
        labId: data.labId,
        instruction: data.instruction,
        expectedCommand: data.expectedCommand,
        hint: data.hint || null,
        outputText: data.outputText || null,
        orderIndex: data.orderIndex || 0,
      }
    })
    revalidatePath(`/admin/labs/${data.labId}`)
    return { success: true, step }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export async function deleteLabStep(id: string, labId: string) {
  try {
    await prisma.labStep.delete({
      where: { id }
    })
    revalidatePath(`/admin/labs/${labId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
