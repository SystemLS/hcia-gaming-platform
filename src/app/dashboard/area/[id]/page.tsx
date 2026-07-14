import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { Waypoints, BookOpen, Terminal, ArrowLeft, GraduationCap } from 'lucide-react'

export default async function AreaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const user = await prisma.user.findUnique({ where: { email: session.user.email as string } })
  if (!user) redirect('/')

  // 1. Verify Enrollment (Bypass for Teachers)
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_areaId: { userId: user.id, areaId: id } }
  })

  if (user.role !== 'teacher') {
    if (!enrollment || enrollment.status !== 'APPROVED') {
      redirect('/dashboard') // Acesso negado
    }
  }

  // 2. Fetch Area and Tracks
  const area = await prisma.area.findUnique({
    where: { id: id },
    include: {
      tracks: {
        where: { isActive: true },
        orderBy: { orderIndex: 'asc' },
        include: {
          modules: {
            where: { isActive: true },
            orderBy: { orderIndex: 'asc' },
            include: { labs: true, quizzes: true }
          }
        }
      }
    }
  })

  if (!area) redirect('/dashboard')

  return (
    <div className="padding-responsive">
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text2)', textDecoration: 'none', fontWeight: 'bold', background: 'var(--bg2)', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <ArrowLeft size={16} />
          Voltar aos Cursos
        </Link>
      </div>

      <div style={{ background: area.color ? `${area.color}20` : 'var(--bg2)', padding: '3rem 2rem', borderRadius: 'var(--radius)', border: `1px solid ${area.color || 'var(--border)'}`, marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ background: area.color || 'var(--blue)', padding: '1rem', borderRadius: '50%', color: '#000' }}>
          <GraduationCap size={48} />
        </div>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: area.color || 'var(--text)', marginBottom: '0.5rem' }}>{area.title}</h1>
          <p style={{ color: 'var(--text2)', fontSize: '1.1rem' }}>{area.description}</p>
        </div>
      </div>

      {area.tracks.length === 0 && (
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text3)', background: 'var(--bg2)', borderRadius: 'var(--radius)' }}>
          Este curso ainda não possui trilhas ou conteúdos publicados.
        </div>
      )}

      {area.tracks.map(track => (
        <div key={track.id} style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <div style={{ color: track.color || 'var(--blue)' }}>
              <Waypoints size={24} />
            </div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{track.title}</h2>
          </div>
          <p style={{ color: 'var(--text2)', marginBottom: '2rem' }}>{track.description}</p>

          <div className="grid-responsive">
            {track.modules.map((mod) => (
              <Link href={`/dashboard/module/${mod.id}`} key={mod.id} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem', transition: 'all 0.3s', textDecoration: 'none', boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  fontSize: '2.5rem', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg3)', borderRadius: '16px', border: '1px solid var(--border2)', borderColor: mod.color || '#fff', color: mod.color || '#fff'
                }}>
                  <BookOpen />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text)' }}>{mod.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text2)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{mod.description}</p>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text3)', background: 'var(--bg3)', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>
                      <Terminal size={14} color="var(--blue)" />
                      <span>{mod.labs.length} Labs</span>
                    </div>
                  </div>
                  <button style={{ background: 'linear-gradient(135deg, var(--blue-dark), var(--blue-darker))', color: 'var(--blue)', border: '1px solid var(--blue)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>
                    Explorar
                  </button>
                </div>
              </Link>
            ))}

            {track.modules.length === 0 && (
              <div style={{ color: 'var(--text3)', fontStyle: 'italic', padding: '1rem' }}>
                Nenhum módulo disponível nesta trilha de momento.
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
