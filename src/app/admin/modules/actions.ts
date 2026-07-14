'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createModule(data: any) {
  try {
    await prisma.module.create({
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon || 'BookOpen',
        color: data.color || '#3b82f6',
        orderIndex: parseInt(data.order_index) || 0,
        trackId: data.track_id
      }
    })
    revalidatePath('/admin/modules')
    revalidatePath('/dashboard')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export async function deleteModule(id: string) {
  try {
    await prisma.module.delete({
      where: { id }
    })
    revalidatePath('/admin/modules')
    revalidatePath('/dashboard')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
