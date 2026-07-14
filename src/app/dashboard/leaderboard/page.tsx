import { prisma } from '@/lib/prisma'
import { Trophy, Medal, Award, ArrowLeft, GraduationCap } from 'lucide-react'
import Link from 'next/link'
import { calculateLevelData } from '@/lib/levelLogic'

export default async function LeaderboardPage() {
  // Buscar todas as áreas e os respetivos alunos inscritos e aprovados, ordenados por XP no curso
  const areas = await prisma.area.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'asc' },
    include: {
      enrollments: {
        where: { status: 'APPROVED' },
        orderBy: { xp: 'desc' },
        take: 50,
        include: {
          user: true
        }
      }
    }
  })

  return (
    <div style={{ padding: '2.5rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text2)', textDecoration: 'none', fontWeight: 'bold', background: 'var(--bg2)', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <ArrowLeft size={16} />
          Voltar ao Início
        </Link>
      </div>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <Trophy size={64} color="var(--gold)" style={{ margin: '0 auto 1rem' }} />
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text)' }}>Rankings por Curso</h1>
        <p style={{ color: 'var(--text2)' }}>Descobre os melhores alunos em cada área de formação.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {areas.map(area => (
          <div key={area.id} style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: `1px solid ${area.color || 'var(--border)'}`, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
            <div style={{ background: area.color ? `${area.color}20` : 'rgba(255,255,255,0.05)', padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <GraduationCap size={32} color={area.color || 'var(--text)'} />
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: area.color || 'var(--text)' }}>{area.title}</h2>
                <div style={{ fontSize: '0.9rem', color: 'var(--text2)' }}>{area.enrollments.length} alunos inscritos</div>
              </div>
            </div>

            <div>
              {area.enrollments.map((en, index) => {
                const u = en.user;
                const { level } = calculateLevelData(en.xp);
                return (
                  <div 
                    key={en.id} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '1.5rem', 
                      borderBottom: index < area.enrollments.length - 1 ? '1px solid var(--border)' : 'none',
                      background: index === 0 ? 'rgba(255, 215, 0, 0.05)' : index === 1 ? 'rgba(192, 192, 192, 0.05)' : index === 2 ? 'rgba(205, 127, 50, 0.05)' : 'transparent'
                    }}
                  >
                    <div style={{ width: '50px', fontWeight: 'bold', fontSize: '1.5rem', color: index === 0 ? 'var(--gold)' : index === 1 ? 'silver' : index === 2 ? '#cd7f32' : 'var(--text3)' }}>
                      #{index + 1}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {u.displayName || u.email.split('@')[0]}
                        {u.role === 'teacher' && <span style={{ fontSize: '0.7rem', background: 'var(--purple)', color: '#fff', padding: '0.2rem 0.5rem', borderRadius: '4px', textTransform: 'uppercase' }}>Prof</span>}
                      </div>
                      <div style={{ color: 'var(--text2)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                        Nível {level} • {en.xp} XP neste curso
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      {index === 0 && <Medal size={32} color="var(--gold)" />}
                      {index === 1 && <Medal size={32} color="silver" />}
                      {index === 2 && <Medal size={32} color="#cd7f32" />}
                      {index > 2 && <Award size={24} color="var(--text3)" />}
                    </div>
                  </div>
                )
              })}
              
              {area.enrollments.length === 0 && (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum aluno classificado neste curso.</div>
              )}
            </div>
          </div>
        ))}

        {areas.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum curso disponível.</div>
        )}
      </div>
    </div>
  )
}
