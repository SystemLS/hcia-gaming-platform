import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft, PlayCircle } from 'lucide-react'

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  // Fetch module details
  const moduleData = await prisma.module.findUnique({
    where: { id }
  })

  if (!moduleData) {
    redirect('/dashboard')
  }

  // Fetch labs for this module
  const labs = await prisma.lab.findMany({
    where: { moduleId: id },
    orderBy: { orderIndex: 'asc' }
  })

  return (
    <div style={{ padding: '2.5rem', maxWidth: '1000px', margin: '0 auto', color: 'var(--text)' }}>
      <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text2)', marginBottom: '2rem', textDecoration: 'none' }}>
        <ArrowLeft size={16} />
        Voltar aos Trilhos
      </Link>

      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', color: moduleData.color || 'var(--text)' }}>
          {moduleData.title}
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text2)', lineHeight: '1.6' }}>
          {moduleData.description}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
          Laboratórios Práticos
        </h2>
        
        {labs?.map((lab, index) => (
          <div key={lab.id} style={{ 
            background: 'var(--bg2)', 
            border: '1px solid var(--border)', 
            borderRadius: 'var(--radius)', 
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'var(--blue)', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.3rem' }}>
                LABORATÓRIO {index + 1}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{lab.title}</h3>
              <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>
                Recompensa: <span style={{ color: 'var(--yellow)', fontWeight: 'bold' }}>{lab.xpReward} XP</span>
              </p>
            </div>
            
            <Link 
              href={`/dashboard/lab/${lab.id}`}
              style={{
                background: 'linear-gradient(135deg, var(--green), #00b34a)',
                color: '#fff',
                padding: '0.8rem 1.5rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                textDecoration: 'none',
                boxShadow: '0 4px 15px rgba(0, 230, 118, 0.2)'
              }}
            >
              <PlayCircle size={18} />
              Iniciar Lab
            </Link>
          </div>
        ))}

        {(!labs || labs.length === 0) && (
          <div style={{ color: 'var(--text3)', fontStyle: 'italic' }}>
            Ainda não há laboratórios configurados neste módulo.
          </div>
        )}

        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--bg3)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Avaliação Teórica</h3>
          <p style={{ color: 'var(--text2)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Testa os teus conhecimentos e ganha XP bónus respondendo ao questionário do módulo.
          </p>
          <Link 
            href={`/dashboard/quiz/${id}`}
            style={{
              background: 'linear-gradient(135deg, var(--blue), var(--blue-dark))',
              color: '#fff',
              padding: '0.8rem 2rem',
              borderRadius: 'var(--radius-sm)',
              fontWeight: '600',
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              boxShadow: '0 4px 15px rgba(64, 196, 255, 0.2)'
            }}
          >
            Iniciar Avaliação
          </Link>
        </div>
      </div>
    </div>
  )
}
