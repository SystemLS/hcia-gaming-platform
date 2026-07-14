'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getServerSession } from 'next-auth'

export async function approveTeacher(userId: string) {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Não autorizado')

  const admin = await prisma.user.findUnique({ where: { email: session.user.email as string } })
  if (admin?.role !== 'admin') throw new Error('Acesso negado: Apenas Super Admin')

  await prisma.user.update({
    where: { id: userId },
    data: { role: 'teacher' }
  })

  revalidatePath('/admin/teachers')
}

export async function rejectTeacher(userId: string) {
  const session = await getServerSession()
  if (!session?.user?.email) throw new Error('Não autorizado')

  const admin = await prisma.user.findUnique({ where: { email: session.user.email as string } })
  if (admin?.role !== 'admin') throw new Error('Acesso negado: Apenas Super Admin')

  // Ao rejeitar, podemos simplesmente converter para "student" ou remover o utilizador.
  // Vamos converter para student.
  await prisma.user.update({
    where: { id: userId },
    data: { role: 'student' }
  })

  revalidatePath('/admin/teachers')
}
