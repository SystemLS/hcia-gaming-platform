'use client'

import { Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function SidebarToggle() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Escutar cliques fora ou fechamentos do overlay
    const checkState = () => {
      setIsOpen(document.body.classList.contains('sidebar-open'))
    }
    
    // MutationObserver para observar a classe no body
    const observer = new MutationObserver(checkState)
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    document.body.classList.toggle('sidebar-open')
  }

  return (
    <button 
      onClick={toggle}
      className="mobile-sidebar-toggle"
      style={{
        background: 'transparent',
        border: 'none',
        color: 'var(--text)',
        cursor: 'pointer',
        padding: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001
      }}
      aria-label="Alternar Menu"
    >
      {isOpen ? <X size={24} /> : <Menu size={24} />}
    </button>
  )
}
