'use server'

import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

async function checkAdmin() {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Não autenticado')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string }
  })
  if (user?.role !== 'teacher') throw new Error('Não autorizado')
}

export async function createArea(data: { title: string, slug: string, description: string, color: string }) {
  await checkAdmin()
  
  await prisma.area.create({
    data: {
      title: data.title,
      slug: data.slug,
      description: data.description,
      color: data.color || '#40c4ff'
    }
  })

  revalidatePath('/admin/areas')
  return { success: true }
}

export async function deleteArea(areaId: string) {
  await checkAdmin()
  
  await prisma.area.delete({
    where: { id: areaId }
  })

  revalidatePath('/admin/areas')
  return { success: true }
}
