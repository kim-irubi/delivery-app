'use server'

import { prisma } from '@/lib/prisma'
import { createSession, deleteSession } from '@/lib/session'
import bcrypt from 'bcryptjs'
import { redirect } from 'next/navigation'

export type AuthState = {
  error?: string
  success?: boolean
} | undefined

export async function signup(state: AuthState, formData: FormData): Promise<AuthState> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!name || !email || !password) {
    return { error: '모든 필드를 입력해주세요.' }
  }

  if (password.length < 6) {
    return { error: '비밀번호는 6자 이상이어야 합니다.' }
  }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return { error: '이미 사용 중인 이메일입니다.' }
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  })

  await createSession(user.id, user.email, user.name, false)
  redirect('/')
}

export async function login(state: AuthState, formData: FormData): Promise<AuthState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: '이메일과 비밀번호를 입력해주세요.' }
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return { error: '이메일 또는 비밀번호가 올바르지 않습니다.' }
  }

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    return { error: '이메일 또는 비밀번호가 올바르지 않습니다.' }
  }

  await createSession(user.id, user.email, user.name, user.isAdmin)
  redirect('/')
}

export async function logout() {
  await deleteSession()
  redirect('/auth/login')
}
