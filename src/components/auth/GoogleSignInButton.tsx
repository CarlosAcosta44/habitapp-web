'use client'

import { useEffect, useRef, useState } from 'react'
import { loginWithGoogleAction, linkGoogleAccountAction } from '@/actions/auth.actions'

interface GoogleCredentialResponse {
  credential?: string
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string
    callback: (response: GoogleCredentialResponse) => void
  }) => void
  renderButton: (
    parent: HTMLElement,
    options: {
      theme?: 'outline' | 'filled_blue' | 'filled_black'
      size?: 'large' | 'medium' | 'small'
      text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
      shape?: 'rectangular' | 'pill' | 'circle' | 'square'
      width?: number
      locale?: string
    },
  ) => void
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId
      }
    }
  }
}

interface GoogleSignInButtonProps {
  mode?: 'signin' | 'signup' | 'link'
  theme?: 'outline' | 'filled_blue' | 'filled_black'
  width?: number
  onError?: (message: string) => void
  onLinked?: () => void
}

const GSI_SCRIPT_ID = 'google-identity-services-script'

function resolveButtonText(mode: 'signin' | 'signup' | 'link'): 'signup_with' | 'continue_with' {
  return mode === 'signup' ? 'signup_with' : 'continue_with'
}

export function GoogleSignInButton({
  mode = 'signin',
  theme = 'filled_black',
  width = 340,
  onError,
  onLinked,
}: Readonly<GoogleSignInButtonProps>) {
  const buttonContainerRef = useRef<HTMLDivElement>(null)
  const [submitting, setSubmitting] = useState(false)
  const [gsiReady, setGsiReady] = useState(false)
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID

  useEffect(() => {
    if (!clientId || !buttonContainerRef.current) return

    let cancelled = false

    const handleCredential = async (response: GoogleCredentialResponse) => {
      if (!response.credential) {
        onError?.('Google no devolvió un token de identidad válido.')
        return
      }
      setSubmitting(true)
      if (mode === 'link') {
        const result = await linkGoogleAccountAction(response.credential)
        setSubmitting(false)
        if (result?.error) {
          onError?.(result.error)
        } else {
          onLinked?.()
        }
        return
      }
      const result = await loginWithGoogleAction(response.credential)
      if (result?.error) {
        onError?.(result.error)
        setSubmitting(false)
      }
    }

    const renderGoogleButton = () => {
      if (cancelled || !buttonContainerRef.current) return
      const googleId = window.google?.accounts?.id
      if (!googleId) return

      googleId.initialize({
        client_id: clientId,
        callback: handleCredential,
      })

      buttonContainerRef.current.innerHTML = ''
      googleId.renderButton(buttonContainerRef.current, {
        theme,
        size: 'large',
        shape: 'pill',
        text: resolveButtonText(mode),
        width,
        locale: 'es',
      })
      setGsiReady(true)
    }

    if (window.google?.accounts?.id) {
      renderGoogleButton()
      return () => {
        cancelled = true
      }
    }

    let script = document.getElementById(GSI_SCRIPT_ID) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = GSI_SCRIPT_ID
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }

    script.addEventListener('load', renderGoogleButton)
    const pollInterval = globalThis.setInterval(() => {
      if (window.google?.accounts?.id) {
        globalThis.clearInterval(pollInterval)
        renderGoogleButton()
      }
    }, 250)

    return () => {
      cancelled = true
      globalThis.clearInterval(pollInterval)
      script?.removeEventListener('load', renderGoogleButton)
    }
  }, [clientId, mode, theme, width, onError, onLinked])

  if (!clientId) {
    return (
      <button
        type="button"
        onClick={() =>
          onError?.(
            'Configura NEXT_PUBLIC_GOOGLE_CLIENT_ID para habilitar el acceso con Google.',
          )
        }
        className="w-full flex items-center justify-center py-3 bg-[#1e2536] hover:bg-slate-700 transition-colors rounded-[1rem] text-slate-300 gap-3 font-medium"
      >
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z" />
        </svg>
        Continuar con Google
      </button>
    )
  }

  return (
    <div className="w-full flex flex-col items-center">
      {!gsiReady && (
        <div className="w-full flex items-center justify-center py-3 bg-[#1e2536] rounded-full text-slate-300 text-sm font-medium animate-pulse">
          Cargando botón de Google...
        </div>
      )}
      <div
        ref={buttonContainerRef}
        className={`w-full flex justify-center min-h-[44px] ${submitting ? 'opacity-60 pointer-events-none' : ''}`}
      />
      {submitting && (
        <p className="text-xs text-slate-400 mt-2">
          {mode === 'link' ? 'Vinculando cuenta de Google...' : 'Verificando cuenta de Google...'}
        </p>
      )}
    </div>
  )
}
