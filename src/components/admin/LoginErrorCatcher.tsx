'use client'

import React, { useEffect } from 'react'
import { toast } from '@payloadcms/ui'
import { useSearchParams } from 'next/navigation'

const loginErrors: Record<string, string> = {
  google_oauth_error: 'Error al iniciar sesión con Google',
  sign_up_not_allowed:
    'Tu correo no está registrado y el registro en esta interfaz no está permitido',
}

const LoginErrorCatcher = () => {
  const params = useSearchParams()

  useEffect(() => {
    setTimeout(() => {
      const error = params.get('error')
      if (error) {
        toast.error(loginErrors[error] ?? 'Ocurrió un error inesperado')
      }
    }, 1000)
  }, [params])

  return <></>
}

export default LoginErrorCatcher
