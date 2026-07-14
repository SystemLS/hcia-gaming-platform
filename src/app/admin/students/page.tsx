import { prisma } from '@/lib/prisma'
import { Users } from 'lucide-react'
import UserTableClient from './UserTableClient'

export default async function StudentsAdminPage() {
  const users = await prisma.user.findMany({
    orderBy: [
      { role: 'asc' },
      { xp: 'desc' }
    ]
  })

  return (
    <div style={{ padding: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Users size={28} color="var(--blue)" />
        Gestão de Utilizadores
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: '2.5rem' }}>Administração global de Alunos e Professores na plataforma.</p>

      <UserTableClient users={users} />
    </div>
  )
}
