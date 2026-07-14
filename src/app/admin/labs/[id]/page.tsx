import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import LabStepsClient from './LabStepsClient'

export default async function AdminLabDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const lab = await prisma.lab.findUnique({
    where: { id },
    include: { module: true }
  })

  if (!lab) redirect('/admin/labs')

  const steps = await prisma.labStep.findMany({
    where: { labId: id },
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <Link href="/admin/labs" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text2)', marginBottom: '1.5rem', textDecoration: 'none' }}>
        <ArrowLeft size={16} />
        Voltar aos Laboratórios
      </Link>

      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Configurar Lab: {lab.title}
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>
        Módulo associado: {lab.module?.title}
      </p>

      <LabStepsClient labId={id} initialSteps={steps} />
    </div>
  )
}
