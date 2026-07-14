import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import RadarChartClient from './RadarChartClient'
import AreaEnrollmentClient from './AreaEnrollmentClient'
import { GraduationCap } from 'lucide-react'

export default async function DashboardPage() {
  const session = await getServerSession()
  const user = await prisma.user.findUnique({ where: { email: session?.user?.email as string } })

  const areas = await prisma.area.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'asc' },
    include: {
      enrollments: {
        where: { userId: user?.id }
      },
      tracks: true
    }
  })

  // Dados fictícios do radar chart para demonstração
  const chartData = [
    { subject: 'Routing', A: 80, fullMark: 100 },
    { subject: 'Switching', A: 90, fullMark: 100 },
    { subject: 'Segurança', A: 60, fullMark: 100 },
    { subject: 'WLAN', A: 45, fullMark: 100 },
    { subject: 'IPv6', A: 70, fullMark: 100 },
    { subject: 'Programação', A: 85, fullMark: 100 },
  ]

  return (
    <div style={{ padding: '2.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--blue)' }}>Análise de Desempenho Global</h2>
          <RadarChartClient data={chartData} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>Exame Oficial</h2>
            <p style={{ color: 'var(--text2)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Testa os teus conhecimentos num ambiente real com cronómetro. Obtém o certificado PDF.</p>
            <Link href="/dashboard/exam" style={{ background: 'linear-gradient(135deg, var(--gold), var(--orange))', color: '#000', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'none' }}>Iniciar Exame</Link>
          </div>

          <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold', color: 'var(--blue)' }}>Multiplayer Coop</h2>
            <p style={{ color: 'var(--text2)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Partilha o mesmo terminal com um colega em tempo real para resolver labs difíceis.</p>
            <Link href="/dashboard/coop" style={{ background: 'var(--blue-dark)', color: 'var(--blue)', border: '1px solid var(--blue)', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'none' }}>Entrar no Lobby</Link>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text)' }}>Cursos Disponíveis</h2>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Inscreve-te nos cursos para aceder ao material e competir no ranking.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {areas.map(area => {
          const enrollment = area.enrollments[0]
          return (
            <div key={area.id} style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: `1px solid ${area.color || 'var(--border)'}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', cursor: 'default' }}>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ color: area.color || 'var(--blue)', marginBottom: '1rem' }}>
                  <GraduationCap size={40} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{area.title}</h3>
                <p style={{ color: 'var(--text2)', fontSize: '0.9rem', flex: 1 }}>{area.description}</p>
                
                <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', color: 'var(--text2)', fontSize: '0.85rem' }}>
                  <span>{area.tracks.length} Trilhas</span>
                  {enrollment && <span>XP: <strong style={{ color: 'var(--yellow)' }}>{enrollment.xp}</strong></span>}
                </div>
              </div>
              <div style={{ padding: '0 2rem 2rem 2rem' }}>
                <AreaEnrollmentClient areaId={area.id} status={enrollment?.status} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
