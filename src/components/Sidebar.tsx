'use client'

import styles from './Sidebar.module.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Server, Compass, Trophy, FileText, User, GraduationCap, Waypoints, BookOpen, Users, Key, LogOut } from 'lucide-react'
import { signOut } from 'next-auth/react'
import { calculateLevelData } from '@/lib/levelLogic'

interface SidebarProps {
  user: {
    display_name: string
    xp: number
    level: number
    role: string
  }
}

export default function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname()
  const { level, xpIntoCurrentLevel, xpForNextLevel, progressPercent } = calculateLevelData(user.xp)

  const isTeacher = user.role === 'teacher'

  return (
    <aside className={styles.sidebar}>
      {/* Logo Area */}
      <div className={styles.logoArea}>
        <Server size={28} className={styles.logoIcon} />
        <span className={styles.logoText}>HCIA Academy</span>
      </div>

      {/* User Progress Area */}
      <div className={styles.userCard}>
        <div className={styles.xpWrap}>
          <span className={styles.levelBadge}>LVL {level}</span>
          <div className={styles.xpTrack}>
            <div className={styles.xpFill} style={{ width: `${progressPercent}%` }} />
          </div>
          <span className={styles.xpLbl}>
            {xpIntoCurrentLevel} / {xpForNextLevel} XP
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={styles.navSection}>
        <div className={styles.sectionTitle}>Aprendizagem</div>
        <Link 
          href="/dashboard" 
          className={styles.navLink} 
          data-active={pathname === '/dashboard'}
        >
          <Compass size={18} /> Explorar Cursos
        </Link>
        <Link 
          href="/dashboard/exam" 
          className={styles.navLink} 
          data-active={pathname === '/dashboard/exam'}
        >
          <FileText size={18} /> Exame Oficial
        </Link>
        <Link 
          href="/dashboard/leaderboard" 
          className={styles.navLink} 
          data-active={pathname === '/dashboard/leaderboard'}
        >
          <Trophy size={18} /> Rankings
        </Link>
      </nav>

      {/* Settings Navigation */}
      <nav className={styles.navSection}>
        <div className={styles.sectionTitle}>Conta</div>
        <Link 
          href="/dashboard/profile" 
          className={styles.navLink} 
          data-active={pathname === '/dashboard/profile'}
        >
          <User size={18} /> Perfil e Conta
        </Link>
      </nav>

      {/* Admin Panel (Teacher Only) */}
      {isTeacher && (
        <nav className={styles.navSection} style={{ marginTop: 'auto', paddingBottom: '2rem' }}>
          <div className={styles.sectionTitle} style={{ color: 'var(--red)' }}>Administração</div>
          <Link href="/admin/areas" className={`${styles.navLink} ${styles.adminLink}`}>
            <GraduationCap size={18} /> Gestão de Cursos
          </Link>
          <Link href="/admin/tracks" className={`${styles.navLink} ${styles.adminLink}`}>
            <Waypoints size={18} /> Trilhas (Domínios)
          </Link>
          <Link href="/admin/modules" className={`${styles.navLink} ${styles.adminLink}`}>
            <BookOpen size={18} /> Módulos & Labs
          </Link>
          <Link href="/admin/students" className={`${styles.navLink} ${styles.adminLink}`}>
            <Users size={18} /> Alunos e Progresso
          </Link>
          <Link href="/admin/enrollments" className={`${styles.navLink} ${styles.adminLink}`}>
            <Key size={18} /> Inscrições
          </Link>
        </nav>
      )}

      {/* Logout Button no fundo */}
      <div style={{ padding: '1.5rem', marginTop: isTeacher ? '0' : 'auto', borderTop: '1px solid var(--border)' }}>
        <button onClick={() => signOut({ callbackUrl: '/' })} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', padding: '0.8rem', borderRadius: 'var(--radius-sm)', background: 'transparent', border: '1px solid var(--red)', color: 'var(--red)', fontWeight: 'bold', cursor: 'pointer' }}>
          <LogOut size={18} />
          Terminar Sessão
        </button>
      </div>
    </aside>
  )
}
