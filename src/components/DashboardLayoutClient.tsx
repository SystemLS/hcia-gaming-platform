'use client'

import { usePathname } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import SidebarOverlay from '@/components/SidebarOverlay'

interface DashboardLayoutClientProps {
  children: React.ReactNode
  user: {
    display_name: string
    xp: number
    level: number
    role: string
  }
}

export default function DashboardLayoutClient({ children, user }: DashboardLayoutClientProps) {
  const pathname = usePathname()
  
  // Esconder sidebar dentro do laboratório para dar 100% largura ao terminal
  const isLabView = pathname?.includes('/dashboard/lab/')

  if (isLabView) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--bg)' }}>
        <TopBar user={user} isLabView={true} />
        <main style={{ flex: 1, overflow: 'hidden' }}>
          {children}
        </main>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: 'var(--bg)', overflow: 'hidden' }}>
      <SidebarOverlay />
      <Sidebar user={user} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopBar user={user} isLabView={false} />
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
