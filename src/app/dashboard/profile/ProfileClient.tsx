'use client'

import { useState } from 'react'
import { updateProfile } from './actions'
import { User, Lock, Mail, Shield, Award, Terminal, FileText, CheckCircle2 } from 'lucide-react'

interface ProfileClientProps {
  initialName: string;
  email: string;
  stats: {
    level: number;
    xp: number;
    createdAt: string;
    labsCompleted: number;
    quizzesCompleted: number;
    passedExams: number;
    totalExams: number;
  };
}

export default function ProfileClient({ initialName, email, stats }: ProfileClientProps) {
  const [displayName, setDisplayName] = useState(initialName)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    setError('')

    if (newPassword && newPassword !== confirmPassword) {
      setError('A nova palavra-passe e a confirmação não coincidem.')
      return
    }

    if (newPassword && !currentPassword) {
      setError('Precisas de inserir a tua palavra-passe atual para definir uma nova.')
      return
    }

    setLoading(true)
    const res = await updateProfile({ displayName, currentPassword, newPassword })
    setLoading(false)

    if (res.success) {
      setMessage(res.message)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } else {
      setError(res.message || 'Erro ao atualizar perfil')
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'start' }}>
      
      {/* Formulário de Configurações */}
      <div style={{ background: 'var(--bg2)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <User size={20} />
          Informações Pessoais
        </h2>

        {message && <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: 'var(--green)', padding: '1rem', borderRadius: '4px', marginBottom: '1rem', border: '1px solid var(--green)' }}>{message}</div>}
        {error && <div style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', padding: '1rem', borderRadius: '4px', marginBottom: '1rem', border: '1px solid var(--red)' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text2)', fontSize: '0.9rem' }}>E-mail (Inalterável)</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg3)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border2)', color: 'var(--text3)' }}>
              <Mail size={16} />
              {email}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontSize: '0.9rem' }}>Nome de Apresentação</label>
            <input 
              type="text" 
              value={displayName} 
              onChange={e => setDisplayName(e.target.value)}
              placeholder="Ex: João Silva"
              style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)' }}
            />
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1rem 0' }} />

          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Lock size={20} />
            Segurança
          </h2>
          <p style={{ color: 'var(--text3)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Deixa em branco se não quiseres alterar a tua palavra-passe.</p>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontSize: '0.9rem' }}>Palavra-passe Atual</label>
            <input 
              type="password" 
              value={currentPassword} 
              onChange={e => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontSize: '0.9rem' }}>Nova Palavra-passe</label>
              <input 
                type="password" 
                value={newPassword} 
                onChange={e => setNewPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontSize: '0.9rem' }}>Confirmar Nova Palavra-passe</label>
              <input 
                type="password" 
                value={confirmPassword} 
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)' }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              background: 'var(--blue)',
              color: '#000',
              padding: '1rem',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 'bold',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '1rem',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'A guardar...' : 'Guardar Alterações'}
          </button>
        </form>
      </div>

      {/* Estatísticas Académicas */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        <div style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--text2)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={16} /> 
            Estatuto da Conta
          </h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--gold)', marginBottom: '0.5rem' }}>
            Nível {stats.level}
          </div>
          <div style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>
            <strong>{stats.xp}</strong> XP Acumulado
          </div>
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border2)', fontSize: '0.85rem', color: 'var(--text3)' }}>
            Membro desde {new Date(stats.createdAt).toLocaleDateString('pt-PT')}
          </div>
        </div>

        <div style={{ background: 'var(--bg2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--text2)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={16} /> 
            Progresso Académico
          </h3>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ background: 'rgba(64, 196, 255, 0.1)', color: 'var(--blue)', padding: '0.5rem', borderRadius: '50%' }}>
                <Terminal size={16} />
              </div>
              <div style={{ flex: 1, fontSize: '0.9rem' }}>Labs Concluídos</div>
              <strong style={{ color: 'var(--blue)' }}>{stats.labsCompleted}</strong>
            </li>
            
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ background: 'rgba(255, 215, 0, 0.1)', color: 'var(--yellow)', padding: '0.5rem', borderRadius: '50%' }}>
                <FileText size={16} />
              </div>
              <div style={{ flex: 1, fontSize: '0.9rem' }}>Quizzes Concluídos</div>
              <strong style={{ color: 'var(--yellow)' }}>{stats.quizzesCompleted}</strong>
            </li>

            <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: 'var(--green)', padding: '0.5rem', borderRadius: '50%' }}>
                <CheckCircle2 size={16} />
              </div>
              <div style={{ flex: 1, fontSize: '0.9rem' }}>Exames Aprovados</div>
              <strong style={{ color: 'var(--green)' }}>{stats.passedExams}/{stats.totalExams}</strong>
            </li>
          </ul>
        </div>

      </div>
    </div>
  )
}
