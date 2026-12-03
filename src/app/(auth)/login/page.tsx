'use client'

import { Suspense, useState } from 'react'
import { loginAction } from '@/actions/auth.actions'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { AuthSplitContainer } from '@/components/auth/AuthSplitContainer'
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton'
import { Eye, EyeOff } from 'lucide-react'

function OAuthErrorAlert() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')
  const message = searchParams.get('message')

  if (!error && !message) return null

  return (
    <>
      {error && (
        <div className="p-3 mb-5 rounded-xl bg-red-500/10 text-red-400 text-sm font-medium border border-red-500/20">
          {error}
        </div>
      )}
      {message && (
        <div className="p-3 mb-5 rounded-xl bg-green-500/10 text-green-400 text-sm font-medium border border-green-500/20">
          {message}
        </div>
      )}
    </>
  )
}

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(event.currentTarget)
    const result = await loginAction(formData)
    
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
    // Si no hay error, loginAction hizo redirect y el componente se desmontará
  }

  return (
    <AuthSplitContainer 
      title="Bienvenido<br/>de nuevo"
      subtitle="Sigue cultivando tus hábitos.<br/>Tu historia continúa hoy."
    >
      <div className="flex flex-col w-full max-w-sm mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">
          Iniciar sesión
        </h2>

        <Suspense fallback={null}>
          <OAuthErrorAlert />
        </Suspense>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 text-red-400 text-sm font-medium border border-red-500/20">
              {error}
            </div>
          )}

          <div className="space-y-1.5 flex flex-col">
            <label htmlFor="login-email" className="text-[13px] italic text-slate-400">
              Correo electrónico
            </label>
            <input 
              id="login-email"
              type="email" 
              name="email" 
              required 
              className="w-full px-4 py-3.5 rounded-[1.125rem] bg-[#1e2536] border-none text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium placeholder:text-slate-500"
              placeholder="ejemplo@habit.app"
            />
          </div>

          <div className="space-y-1.5 flex flex-col relative">
            <div className="flex justify-between items-center w-full">
              <label htmlFor="login-password" className="text-[13px] italic text-slate-400">
                Contraseña
              </label>
              <Link href="/forgot-password" className="text-[13px] text-slate-400 hover:text-indigo-400 transition-colors">
                ¿Olvidé mi contraseña?
              </Link>
            </div>
            <div className="relative">
              <input 
                id="login-password"
                type={showPassword ? 'text' : 'password'} 
                name="password" 
                required 
                className="w-full px-4 py-3.5 pr-12 rounded-[1.125rem] bg-[#1e2536] border-none text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium tracking-widest placeholder:tracking-normal placeholder:text-slate-500"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors p-1"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3.5 pt-4 bg-[#818cf8] hover:bg-[#6366f1] text-[#111827] rounded-[1.125rem] font-bold text-[15px] transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700/50"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-[#0b0f19] px-4 text-slate-500">O INICIA SESIÓN CON</span>
          </div>
        </div>

        <div className="mb-8">
          <GoogleSignInButton mode="signin" onError={setError} />
        </div>

        <p className="text-center text-[14px] text-slate-400 pt-2">
          ¿No tienes cuenta? <Link href="/register" className="text-pink-400 font-semibold hover:text-pink-300 transition-colors">Créala aquí</Link>
        </p>
      </div>
    </AuthSplitContainer>
  )
}
