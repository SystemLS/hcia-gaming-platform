'use server'


import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

// Login is now handled by next-auth on the client side,
// but we keep a placeholder or just remove it.
export async function login() {
  // Not used anymore. NextAuth signIn is used on client side.
}

export async function register(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const role = formData.get('role') as string

  // Removido o bloqueio por código estático. Professores agora vão para aprovação.

  try {
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      redirect('/?view=register&error=Email+já+está+em+uso')
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // Create user
    await prisma.user.create({
      data: {
        email,
        passwordHash,
        displayName: name,
        role: role === 'teacher' ? 'pending_teacher' : 'student'
      }
    })
  } catch (error: any) {
    console.error('Registration error:', error)
    redirect('/?view=register&error=Erro+ao+criar+conta')
  }

  // Redirect to login with a success message
  redirect('/?msg=Conta+criada+com+sucesso.+Faça+login.')
}

export async function recoverPassword() {
  // TODO: Implement custom password recovery flow with Prisma/Nodemailer if needed.
  redirect('/?view=forgot&error=Recuperação+indisponível+temporariamente.')
}

export async function loginWithGoogle() {
  // Handled by NextAuth provider if configured
}
