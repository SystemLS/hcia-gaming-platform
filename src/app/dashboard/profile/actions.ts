'use server'

import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import bcrypt from 'bcryptjs'

export async function updateProfile(data: { displayName: string, currentPassword?: string, newPassword?: string }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return { success: false, message: 'Não autorizado' }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } })
  if (!user) return { success: false, message: 'Utilizador não encontrado' }

  const updateData: any = { displayName: data.displayName }

  if (data.newPassword && data.currentPassword) {
    const isValid = await bcrypt.compare(data.currentPassword, user.passwordHash)
    if (!isValid) return { success: false, message: 'A palavra-passe atual está incorreta.' }
    
    updateData.passwordHash = await bcrypt.hash(data.newPassword, 10)
  }

  await prisma.user.update({
    where: { id: user.id },
    data: updateData
  })

  return { success: true, message: 'Perfil atualizado com sucesso!' }
}
