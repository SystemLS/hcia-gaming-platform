'use client'

import { useEffect, useState } from 'react'

export default function SidebarOverlay() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const checkState = () => {
      setIsOpen(document.body.classList.contains('sidebar-open'))
    }
    
    const observer = new MutationObserver(checkState)
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    
    return () => observer.disconnect()
  }, [])

  if (!isOpen) return null

  return (
    <div 
      className="mobile-sidebar-overlay"
      onClick={() => document.body.classList.remove('sidebar-open')}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 999,
        backdropFilter: 'blur(2px)'
      }}
    />
  )
}
