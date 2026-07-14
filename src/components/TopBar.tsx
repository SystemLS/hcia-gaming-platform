'use client'

import styles from './TopBar.module.css'
import Link from 'next/link'
import { Server, LogOut, User, Trophy, Home } from 'lucide-react'
import { signOut } from 'next-auth/react'
import ThemeToggle from '@/components/ThemeToggle'
import { calculateLevelData } from '@/lib/levelLogic'

interface TopBarProps {
  user: {
    display_name: string
    xp: number
    level: number
  }
}

export default function TopBar({ user }: TopBarProps) {
  
  const { level, xpIntoCurrentLevel, xpForNextLevel, progressPercent } = calculateLevelData(user.xp);

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' })
  }

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <Server className={styles.logo} />
        <span className={styles.title}>HCIA-Datacom Academy</span>
      </div>

      <div className={styles.center}>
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

      <div className={styles.right}>
        <Link href="/dashboard" style={{ color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginRight: '1rem', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 'bold' }}>
          <Home size={16} />
          Início
        </Link>
        <Link href="/dashboard/leaderboard" style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginRight: '1rem', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 'bold' }}>
          <Trophy size={16} />
          Ranking
        </Link>
        <Link href="/dashboard/profile" className={styles.playerChip} style={{ textDecoration: 'none' }}>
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
