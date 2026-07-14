'use client'

import styles from './TopBar.module.css'
import Link from 'next/link'
import { Server, LogOut, User } from 'lucide-react'
import { signOut } from 'next-auth/react'
import ThemeToggle from '@/components/ThemeToggle'
import SidebarToggle from '@/components/SidebarToggle'

interface TopBarProps {
  user: {
    display_name: string
    xp: number
    level: number
    role: string
  }
  isLabView?: boolean
}

export default function TopBar({ user, isLabView = false }: TopBarProps) {
  
  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' })
  }

  return (
    <header className={styles.topbar} style={{ 
      justifyContent: 'space-between',
      borderBottom: '1px solid var(--border)'
    }}>
      
      {/* Mostrar Logótipo apenas se estiver no Laboratório (Sidebar oculta) */}
      {isLabView ? (
        <div className={styles.left}>
          <Server className={styles.logo} />
          <span className={styles.title}>HCIA Academy</span>
        </div>
      ) : (
        <div className="mobile-sidebar-toggle-wrapper">
          <SidebarToggle />
        </div>
      )}

      {/* Controlos de Conta / Sessão */}
      <div className={styles.right}>
        <Link href="/dashboard/profile" className={styles.playerChip} style={{ textDecoration: 'none', background: 'rgba(0,0,0,0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
          <User size={14} />
          {user.display_name}
        </Link>
        <ThemeToggle />
        <button onClick={handleLogout} className={styles.logoutBtn} title="Sair do Sistema">
          <LogOut size={14} />
          Sair
        </button>
      </div>
    </header>
  )
}
