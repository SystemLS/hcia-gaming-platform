import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import TerminalClient from './TerminalClient'

export default async function LabPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Fetch lab info and steps
  const lab = await prisma.lab.findUnique({
    where: { id },
    include: {
      labSteps: {
        orderBy: { orderIndex: 'asc' }
      }
    }
  })

  if (!lab) {
    redirect('/dashboard')
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 60px)', overflow: 'hidden' }}>
      {/* Sidebar: Theory and Instructions */}
      <div style={{ width: '400px', background: 'var(--bg2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <Link href={`/dashboard/module/${lab.moduleId}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text2)', marginBottom: '1rem', textDecoration: 'none', fontSize: '0.9rem' }}>
            <ArrowLeft size={14} />
            Voltar ao Módulo
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{lab.title}</h1>
          <div style={{ color: 'var(--yellow)', fontSize: '0.85rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
            RECOMPENSA: {lab.xpReward} XP
          </div>
        </div>
        
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--blue)' }}>Contexto Teórico</h2>
          <div 
            dangerouslySetInnerHTML={{ __html: lab.theoryContent || 'Sem contexto teórico.' }} 
            style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text)', marginBottom: '2rem' }}
          />
        </div>
      </div>

      {/* Main Area: Terminal Client Component */}
      <div style={{ flex: 1, background: 'var(--bg)', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
        <TerminalClient 
          labId={lab.id}
          moduleId={lab.moduleId}
          steps={lab.labSteps} 
          xpReward={lab.xpReward}
          type={lab.type}
        />
      </div>
    </div>
  )
}
