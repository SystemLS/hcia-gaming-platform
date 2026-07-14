'use server'

import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'

export async function createCoopSession(labId: string) {
  const session = await getServerSession()
  if (!session?.user?.email) return { error: 'Not authenticated' }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } })
  if (!user) return { error: 'User not found' }

  // Generate 4 digit PIN
  const pinCode = Math.floor(1000 + Math.random() * 9000).toString()

  const coop = await prisma.coopSession.create({
    data: {
      pinCode,
      labId,
      hostId: user.id,
      stateJson: JSON.stringify({ currentStepIdx: 0, history: [] })
    }
  })

  return { pinCode: coop.pinCode }
}

export async function joinCoopSession(pinCode: string) {
  const session = await getServerSession()
  if (!session?.user?.email) return { error: 'Not authenticated' }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } })
  if (!user) return { error: 'User not found' }

  const coop = await prisma.coopSession.findUnique({ where: { pinCode } })
  if (!coop) return { error: 'Sala não encontrada' }
  if (!coop.isActive) return { error: 'Esta sala já foi fechada' }

  if (coop.hostId !== user.id && !coop.guestId) {
    await prisma.coopSession.update({
      where: { id: coop.id },
      data: { guestId: user.id }
    })
  } else if (coop.hostId !== user.id && coop.guestId !== user.id) {
    return { error: 'A sala já está cheia (limite de 2 alunos)' }
  }

  return { success: true, pinCode: coop.pinCode }
}

export async function syncCoopState(pinCode: string, newState?: any) {
  if (newState) {
    await prisma.coopSession.update({
      where: { pinCode },
      data: { stateJson: JSON.stringify(newState) }
    })
    return { success: true }
  } else {
    const coop = await prisma.coopSession.findUnique({ where: { pinCode }, include: { guest: true, host: true } })
    if (!coop) return null
    return {
      state: JSON.parse(coop.stateJson),
      hostName: coop.host.displayName,
      guestName: coop.guest?.displayName
    }
  }
}
