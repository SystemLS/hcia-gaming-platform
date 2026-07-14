import Link from 'next/link'
import styles from './dashboard.module.css'
import { BookOpen, Terminal, Waypoints } from 'lucide-react'
import { prisma } from '@/lib/prisma'

import RadarChartClient from './RadarChartClient'

export default async function DashboardPage() {
  const tracks = await prisma.track.findMany({
    where: { isActive: true },
    orderBy: { orderIndex: 'asc' },
    include: {
      modules: {
        where: { isActive: true },
        orderBy: { orderIndex: 'asc' },
        include: { labs: true, quizzes: true }
      }
    }
  })

  // Dados fictícios para demonstração caso o aluno seja novo. Num cenário real, deve agregar os scores do UserLab e UserQuiz por Trilha.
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
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--blue)' }}>Análise de Desempenho</h2>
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
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text)' }}>Trilhas de Aprendizagem</h2>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Escolhe o teu caminho e começa a aprender.</p>
      </div>

      {tracks.map(track => (
        <div key={track.id} style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <div style={{ color: track.color || 'var(--blue)' }}>
              <Waypoints size={24} />
            </div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{track.title}</h2>
          </div>
          <p style={{ color: 'var(--text2)', marginBottom: '2rem' }}>{track.description}</p>

          <div className={styles.modulesGrid}>
            {track.modules.map((mod) => (
              <Link href={`/dashboard/module/${mod.id}`} key={mod.id} className={styles.moduleCard}>
                <div className={styles.moduleIcon} style={{ borderColor: mod.color || '#fff', color: mod.color || '#fff' }}>
                  <BookOpen />
                </div>

                <div className={styles.moduleInfo}>
                  <h3 className={styles.moduleTitle}>{mod.title}</h3>
                  <p className={styles.moduleDesc}>{mod.description}</p>
                </div>

                <div className={styles.moduleFooter}>
                  <div className={styles.stats}>
                    <div className={styles.statBadge}>
                      <Terminal size={14} />
                      <span>{mod.labs.length} Labs</span>
                    </div>
                  </div>
                  <button className={styles.actionBtn}>
                    Explorar
                  </button>
                </div>
              </Link>
            ))}

            {track.modules.length === 0 && (
              <div style={{ color: 'var(--text3)', fontStyle: 'italic' }}>
                Nenhum módulo disponível nesta trilha de momento.
              </div>
            )}
          </div>
        </div>
      ))}

      {(!tracks || tracks.length === 0) && (
        <div style={{ color: 'var(--text2)' }}>
          Nenhuma trilha disponível de momento. Aguarda que o professor adicione conteúdos.
        </div>
      )}
    </div>
  )
}
