'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getServerSession } from 'next-auth'

async function checkAdmin() {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Unauthorized')
  const user = await prisma.user.findUnique({ where: { email: session.user.email } })
  if (user?.role !== 'teacher') throw new Error('Forbidden')
}

export async function createTrack(formData: FormData) {
  await checkAdmin()
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const slug = formData.get('slug') as string
  const color = formData.get('color') as string

  await prisma.track.create({
    data: {
      title,
      description,
      slug,
      color: color || '#00e676',
      isActive: true,
      orderIndex: 0
    }
  })
  
  revalidatePath('/admin/tracks')
  return { success: true }
}

export async function deleteTrack(trackId: string) {
  await checkAdmin()
  await prisma.track.delete({ where: { id: trackId } })
  revalidatePath('/admin/tracks')
  return { success: true }
}
