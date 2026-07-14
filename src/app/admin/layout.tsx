import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, Book, Terminal, Settings, LogOut, Users, Waypoints, GraduationCap } from 'lucide-react'
import { getServerSession } from 'next-auth'
import ThemeToggle from '@/components/ThemeToggle'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const profile = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { role: true, displayName: true }
  })

  if (profile?.role !== 'teacher') redirect('/dashboard')

  return (
    <div className="app-layout" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      {/* Sidebar */}
      <aside className="app-sidebar">
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--blue)' }}>Admin Portal</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text2)', marginTop: '0.2rem' }}>Prof. {profile.displayName || 'Admin'}</p>
        </div>

        <nav className="app-sidebar-nav">
          <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s', background: 'rgba(255,255,255,0.03)' }}>
            <LayoutDashboard size={18} />
            Visão Geral
          </Link>
          <Link href="/admin/areas" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <GraduationCap size={18} />
            Cursos (Áreas)
          </Link>
          <Link href="/admin/tracks" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <Waypoints size={18} />
            Trilhas (Domínios)
          </Link>
          <Link href="/admin/enrollments" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <Users size={18} />
            Inscrições nos Cursos
          </Link>
          <Link href="/admin/modules" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <Book size={18} />
            Módulos (Aulas)
          </Link>
          <Link href="/admin/labs" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <Terminal size={18} />
            Labs & Simulador
          </Link>
          <Link href="/admin/quizzes" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <Settings size={18} />
            Provas & Quizzes
          </Link>
          <Link href="/admin/students" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s' }}>
            <Users size={18} />
            Alunos & Desempenho
          </Link>
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ThemeToggle />
          </div>
          <form action="/api/auth/signout" method="post">
            <button type="submit" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: 'transparent', border: '1px solid var(--red)', color: 'var(--red)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontWeight: 'bold' }}>
              <LogOut size={16} />
              Terminar Sessão
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  )
}
