import { prisma } from '@/lib/prisma'
import { Users } from 'lucide-react'

export default async function StudentsAdminPage() {
  const students = await prisma.user.findMany({
    where: { role: 'student' },
    orderBy: { xp: 'desc' }
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Users size={28} color="var(--blue)" />
        Alunos Registados
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Gestão de alunos e progresso na academia.</p>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Nome</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Email</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>Nível</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--text2)' }}>XP Total</th>
            </tr>
          </thead>
          <tbody>
            {students?.map(student => (
              <tr key={student.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500' }}>{student.displayName || 'Sem Nome'}</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text2)' }}>{student.email}</td>
                <td style={{ padding: '1rem 1.5rem' }}>{student.level}</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--yellow)', fontWeight: 'bold' }}>{student.xp}</td>
              </tr>
            ))}
            {(!students || students.length === 0) && (
              <tr>
                <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text3)' }}>Nenhum aluno encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
