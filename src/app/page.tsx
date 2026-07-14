'use client'

import styles from './page.module.css'
import { LogIn, UserPlus, KeyRound, ArrowLeft } from 'lucide-react'
import { register, recoverPassword } from './auth/actions'
import { useState, Suspense, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

function AuthContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const view = searchParams.get('view') || 'login' // 'login' | 'register' | 'forgot'
  const errorParam = searchParams.get('error')
  const msgParam = searchParams.get('msg')
  
  const [error, setError] = useState<string | null>(errorParam)
  const [msg, setMsg] = useState<string | null>(msgParam)
  const [role, setRole] = useState('student')

  useEffect(() => {
    setTimeout(() => {
      setError(searchParams.get('error'))
      setMsg(searchParams.get('msg'))
    }, 0)
  }, [searchParams])

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    })

    if (result?.error) {
      setError("Credenciais inválidas ou erro no servidor")
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  const handleGoogleLogin = async () => {
    setError('Login via Google temporariamente indisponível no ambiente local.')
  }

  const navigateTo = (newView: string) => {
    setError(null)
    setMsg(null)
    router.push(`/?view=${newView}`)
  }

  return (
    <div className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>HCIA-Datacom</h1>
        <p className={styles.subtitle}>
          Plataforma híbrida de aprendizagem de redes e terminais VRP.
        </p>
        
        {error && <div style={{ background: 'rgba(255, 61, 87, 0.1)', color: 'var(--red)', padding: '0.8rem', borderRadius: '4px', fontSize: '0.85rem', marginTop: '15px', border: '1px solid var(--red)' }}>{error}</div>}
        {msg && <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: 'var(--green)', padding: '0.8rem', borderRadius: '4px', fontSize: '0.85rem', marginTop: '15px', border: '1px solid var(--green)' }}>{msg}</div>}
      </div>

      {view === 'login' && (
        <>
          <form onSubmit={handleLogin} className={styles.authForm}>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">Email Corporativo</label>
              <input type="email" id="email" name="email" className={styles.input} placeholder="engenheiro@empresa.com" required />
            </div>

            <div className={styles.inputGroup}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className={styles.label} htmlFor="password">Palavra-Passe</label>
                <button type="button" onClick={() => navigateTo('forgot')} style={{ background: 'none', border: 'none', color: 'var(--blue)', fontSize: '0.75rem', cursor: 'pointer', padding: 0 }}>Esqueceu-se?</button>
              </div>
              <input type="password" id="password" name="password" className={styles.input} placeholder="••••••••" required />
            </div>

            <button type="submit" className={styles.btnPrimary}>
              <LogIn size={18} />
              Entrar no Sistema
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text2)' }}>
            Ainda não tem conta? <button type="button" onClick={() => navigateTo('register')} style={{ background: 'none', border: 'none', color: 'var(--blue)', fontWeight: 'bold', cursor: 'pointer' }}>Registe-se aqui</button>
          </div>

          <div className={styles.divider}>OU</div>

          <button type="button" className={styles.btnGoogle} onClick={handleGoogleLogin}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continuar com Google
          </button>
        </>
      )}

      {view === 'register' && (
        <>
          <form action={register} className={styles.authForm}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Tipo de Conta</label>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text)' }}>
                  <input type="radio" name="role" value="student" checked={role === 'student'} onChange={() => setRole('student')} />
                  Aluno
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text)' }}>
                  <input type="radio" name="role" value="teacher" checked={role === 'teacher'} onChange={() => setRole('teacher')} />
                  Professor
                </label>
              </div>
            </div>

            {role === 'teacher' && (
              <div className={styles.inputGroup}>
                <label className={styles.label} style={{ color: 'var(--gold)' }}>Atenção Professor</label>
                <div style={{ background: 'rgba(255, 215, 0, 0.1)', border: '1px solid var(--gold)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: 'var(--text2)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                  A tua conta será criada com o estado <strong>Pendente</strong>. Terás de aguardar a aprovação do Super Administrador do sistema para poderes aceder ao Painel e criar os teus cursos.
                </div>
              </div>
            )}

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="name">Nome Completo</label>
              <input type="text" id="name" name="name" className={styles.input} placeholder="O teu nome" required />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input type="email" id="email" name="email" className={styles.input} placeholder="email@exemplo.com" required />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="password">Palavra-Passe</label>
              <input type="password" id="password" name="password" className={styles.input} placeholder="••••••••" required minLength={6} />
            </div>

            <button type="submit" className={styles.btnPrimary}>
              <UserPlus size={18} />
              Criar Conta
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button type="button" onClick={() => navigateTo('login')} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
              <ArrowLeft size={14} /> Voltar ao Login
            </button>
          </div>
        </>
      )}

      {view === 'forgot' && (
        <>
          <div style={{ color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            Insere o teu email abaixo para receberes um link de recuperação.
          </div>
          
          <form action={recoverPassword} className={styles.authForm}>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">Email da Conta</label>
              <input type="email" id="email" name="email" className={styles.input} placeholder="email@exemplo.com" required />
            </div>

            <button type="submit" className={styles.btnPrimary}>
              <KeyRound size={18} />
              Enviar Link
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button type="button" onClick={() => navigateTo('login')} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
              <ArrowLeft size={14} /> Voltar ao Login
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <main className={styles.container}>
      <video autoPlay loop muted playsInline className={styles.videoBackground}>
        <source src="https://cdn.pixabay.com/video/2020/03/19/33890-400705295_large.mp4" type="video/mp4" />
      </video>
      <div className={styles.overlay} />
      
      <Suspense fallback={<div className={styles.content} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}><div className={styles.loader}>A carregar...</div></div>}>
        <AuthContent />
      </Suspense>
    </main>
  )
}
