'use server'

import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

async function checkAdmin() {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Não autenticado')

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })
  if (user?.role !== 'teacher') throw new Error('Não autorizado')
}

export async function updateEnrollmentStatus(enrollmentId: string, status: string) {
  await checkAdmin()

  await prisma.enrollment.update({
    where: { id: enrollmentId },
    data: { status }
  })

  revalidatePath('/admin/enrollments')
  return { success: true }
}
