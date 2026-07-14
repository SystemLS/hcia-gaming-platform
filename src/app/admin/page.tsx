import { prisma } from '@/lib/prisma'
import { BookOpen, Users, TerminalSquare, Settings2, Waypoints } from 'lucide-react'

export default async function AdminOverviewPage() {
  // Fetch basic stats
  const studentCount = await prisma.user.count({ where: { role: 'student' } })
  const tracksCount = await prisma.track.count()
  const modulesCount = await prisma.module.count()
  const labsCount = await prisma.lab.count()

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Visão Geral</h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Resumo da plataforma de aprendizagem (HCIA e Além).</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        
        {/* Stat Card 1 */}
        <div style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(64, 196, 255, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: 'var(--blue)' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', lineHeight: '1' }}>{studentCount || 0}</div>
            <div style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>Alunos Registados</div>
          </div>
        </div>

        {/* Stat Card Tracks */}
        <div style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(156, 39, 176, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: '#9c27b0' }}>
            <Waypoints size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', lineHeight: '1' }}>{tracksCount || 0}</div>
            <div style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>Trilhas / Domínios</div>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(0, 230, 118, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: 'var(--green)' }}>
            <BookOpen size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', lineHeight: '1' }}>{modulesCount || 0}</div>
            <div style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>Módulos Ativos</div>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(255, 215, 64, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: 'var(--yellow)' }}>
            <TerminalSquare size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', lineHeight: '1' }}>{labsCount || 0}</div>
            <div style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>Laboratórios Práticos</div>
          </div>
        </div>

      </div>

      <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Settings2 size={18} color="var(--blue)" />
          Ações Rápidas & Novidades
        </h2>
        <p style={{ color: 'var(--text2)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          A plataforma agora suporta múltiplas Trilhas (ex: Redes, Programação). O Simulador de Terminal foi atualizado para suportar expressões regulares (ex: &quot;sys&quot; em vez de obrigatoriamente &quot;system-view&quot;), aumentando o realismo.
        </p>
      </div>
    </div>
  )
}
