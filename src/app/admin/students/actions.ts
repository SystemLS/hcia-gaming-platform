'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getServerSession } from 'next-auth'

async function checkAdmin() {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Unauthorized')
  
  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })
  
  if (user?.role !== 'teacher') throw new Error('Forbidden')
}

export async function toggleUserRole(userId: string, currentRole: string) {
  await checkAdmin()
  const newRole = currentRole === 'student' ? 'teacher' : 'student'
  
  await prisma.user.update({
    where: { id: userId },
    data: { role: newRole }
  })
  
  revalidatePath('/admin/students')
  return { success: true }
}

export async function deleteUser(userId: string) {
  await checkAdmin()
  
  await prisma.user.delete({
    where: { id: userId }
  })
  
  revalidatePath('/admin/students')
  return { success: true }
}
