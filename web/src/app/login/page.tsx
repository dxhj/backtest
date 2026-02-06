'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'
import { translateError } from '@/lib/error-translations'
// Importação da animação Lottie
import homeElementAnimationData from '@/lib/animations/home-element.json'

// Dynamic import do Lottie para evitar problemas de SSR
const Lottie = dynamic(() => import('lottie-react'), { 
  ssr: false,
  loading: () => <div className="w-[400px] h-[400px] flex items-center justify-center"><div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div></div>
})

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Debug: verificar se a animação foi carregada
    if (homeElementAnimationData) {
      console.log('✅ Animação carregada:', {
        version: homeElementAnimationData.v,
        width: homeElementAnimationData.w,
        height: homeElementAnimationData.h,
        frames: homeElementAnimationData.op
      })
    } else {
      console.error('❌ Animação não foi carregada!')
    }
  }, [])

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
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
        {/* Animation Section */}
        <div className="hidden md:flex items-center justify-center min-h-[500px] w-full">
          <div className="relative w-full max-w-lg h-[500px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <div className="relative z-10 flex items-center justify-center w-full h-full">
              {mounted && homeElementAnimationData ? (
                <div 
                  className="flex items-center justify-center"
                  style={{ 
                    width: '462px', 
                    height: '532px',
                    minWidth: '462px',
                    minHeight: '532px'
                  }}
                >
                  <Lottie
                    animationData={homeElementAnimationData}
                    loop={true}
                    autoplay={true}
                    style={{ 
                      width: '462px', 
                      height: '532px',
                      display: 'block'
                    }}
                  />
                </div>
              ) : (
                <div 
                  className="flex items-center justify-center bg-gray-100/50 rounded-lg"
                  style={{ width: '462px', height: '532px' }}
                >
                  {mounted ? (
                    <p className="text-gray-600 text-sm">Carregando animação...</p>
                  ) : (
                    <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Login Form Section */}
        <div className="w-full max-w-md mx-auto space-y-8 rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-xl border border-white/20">
          <div className="flex items-center justify-center gap-3">
            <div className="text-center w-full">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Bem-vindo de volta
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Acesse o sistema de indicadores de performance
              </p>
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
            className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Entrando...
              </span>
            ) : (
              'Entrar'
            )}
          </Button>
        </form>
        </div>
      </div>
    </div>
  )
}

