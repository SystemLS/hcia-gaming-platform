'use server'

import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export async function enrollInArea(areaId: string) {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Não autenticado')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })
  if (!user) throw new Error('Utilizador não encontrado')

  // Check if already enrolled
  const existing = await prisma.enrollment.findUnique({
    where: {
      userId_areaId: { userId: user.id, areaId }
    }
  })

  if (existing) {
    if (existing.status === 'CANCELLED') {
      // Re-enroll
      await prisma.enrollment.update({
        where: { id: existing.id },
        data: { status: 'PENDING' }
      })
    }
  } else {
    // New enrollment
    await prisma.enrollment.create({
      data: {
        userId: user.id,
        areaId,
        status: 'PENDING'
      }
    })
  }

  revalidatePath('/dashboard')
  return { success: true }
}

export async function cancelEnrollment(areaId: string) {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Não autenticado')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })
  if (!user) throw new Error('Utilizador não encontrado')

  await prisma.enrollment.update({
    where: {
      userId_areaId: { userId: user.id, areaId }
    },
    data: { status: 'CANCELLED' }
  })

  revalidatePath('/dashboard')
  return { success: true }
}
