import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import CoopTerminalClient from './CoopTerminalClient'

export default async function CoopRoomPage({ params }: { params: { pin: string } }) {
  const coop = await prisma.coopSession.findUnique({
    where: { pinCode: params.pin },
    include: {
      lab: {
        include: { labSteps: { orderBy: { orderIndex: 'asc' } } }
      }
    }
  })

  if (!coop || !coop.isActive) {
    redirect('/dashboard/coop')
  }

  return (
    <div style={{ padding: '2rem', height: '100%' }}>
      <CoopTerminalClient 
        pinCode={coop.pinCode} 
        lab={coop.lab} 
        steps={coop.lab.labSteps} 
      />
    </div>
  )
}
