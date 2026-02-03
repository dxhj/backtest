'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'
import { translateError } from '@/lib/error-translations'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/')
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post<{
        success: boolean
        data: { access_token: string }
      }>('/auth/login', {
        email,
        password,
      })

      if (response.data.success && response.data.data?.access_token) {
        localStorage.setItem('token', response.data.data.access_token)
        router.push('/')
      } else {
        setError('Erro ao fazer login. Verifique suas credenciais.')
      }
    } catch (err: any) {
      const rawMessage = err.response?.data?.message || err.message || 'Erro ao fazer login. Verifique suas credenciais.'
      setError(translateError(rawMessage))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-sm border border-gray-200">
        <div className="flex items-center justify-center gap-3">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Login</h1>
            {/* <p className="mt-2 text-sm text-gray-600">
              Acesse o sistema de indicadores de performance
            </p> */}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                placeholder="seu@email.com"
                disabled={loading}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Senha
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-3 text-sm text-red-800">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm"
            disabled={loading}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>
      </div>
    </div>
  )
}

