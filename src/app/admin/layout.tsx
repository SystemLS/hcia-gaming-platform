import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, Book, Terminal, Settings, LogOut, Users, Waypoints, GraduationCap, Server, ArrowLeft } from 'lucide-react'
import { getServerSession } from 'next-auth'
import ThemeToggle from '@/components/ThemeToggle'
import SidebarToggle from '@/components/SidebarToggle'
import SidebarOverlay from '@/components/SidebarOverlay'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession()
  if (!session?.user?.email) redirect('/')

  const profile = await prisma.user.findUnique({
    where: { email: session.user.email as string },
    select: { role: true, displayName: true }
  })

  if (profile?.role !== 'teacher' && profile?.role !== 'admin') redirect('/dashboard')

  return (
    <div className="app-layout" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <SidebarOverlay />
      {/* Sidebar */}
      <aside className="app-sidebar">
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none', color: 'var(--text)' }}>
            <Server size={24} color="var(--blue)" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>HCIA Academy</h2>
          </Link>
          <p style={{ fontSize: '0.8rem', color: 'var(--text2)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ color: 'var(--blue)' }}>Painel Admin</span> - Prof. {profile.displayName || 'Admin'}
          </p>
        </div>

        <nav className="app-sidebar-nav">
          <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text2)', textDecoration: 'none', transition: 'background 0.2s', marginBottom: '1rem', border: '1px solid var(--border)', background: 'var(--bg3)' }}>
            <ArrowLeft size={18} />
            Voltar ao Dashboard
          </Link>

          <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text)', textDecoration: 'none', transition: 'background 0.2s', background: 'rgba(255,255,255,0.03)' }}>
            <LayoutDashboard size={18} />
            Visão Geral
          </Link>
          
          {profile?.role === 'admin' && (
            <Link href="/admin/teachers" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', color: 'var(--gold)', textDecoration: 'none', transition: 'background 0.2s', background: 'rgba(255, 215, 0, 0.05)', borderLeft: '2px solid var(--gold)' }}>
              <Users size={18} />
              Aprovar Professores
            </Link>
          )}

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
          <form action="/api/auth/signout" method="post">
            <button type="submit" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: 'transparent', border: '1px solid var(--red)', color: 'var(--red)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontWeight: 'bold' }}>
              <LogOut size={16} />
              Terminar Sessão
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content wrapper */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* TopBar do Admin */}
        <header style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <SidebarToggle />
            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }} className="mobile-only-title">Painel de Administração</span>
          </div>
          <ThemeToggle />
        </header>

        <main style={{ flex: 1, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
