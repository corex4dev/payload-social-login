import ClientNotifier, { NotifierType } from '@/components/ClientNotifier'
import SocialLoginButton from '@/components/SocialLoginButton'
import React from 'react'

interface Props {
  searchParams: Promise<{
    'account-verified'?: string
    error?: string
  }>
}

const loginErrors: Record<string, string> = {
  verification: 'Error al verificar tu correo electrónico',
  google_oauth_error: 'Error al iniciar sesión con Google',
  sign_up_not_allowed:
    'Tu correo no está registrado y el registro en esta interfaz no está permitido',
}

const LoginPage = async ({ searchParams: searchParamsPromise }: Props) => {
  const searchParams = await searchParamsPromise

  let textNotify = null
  let notifyType: NotifierType = 'success'
  if ('account-verified' in searchParams) {
    if (searchParams['account-verified'] === 'true') {
      textNotify = 'Cuenta verificada. Ya puedes iniciar sesión'
    } else {
      notifyType = 'error'
      textNotify = 'Correo electrónico no verificado'
    }
  }

  if ('error' in searchParams && searchParams.error) {
    textNotify = loginErrors[searchParams.error] ?? 'Ocurrió un error inesperado'
    notifyType = 'error'
  }

  return (
    <div className="grid h-full min-h-[90dvh] place-items-center">
      <SocialLoginButton />
      {textNotify && <ClientNotifier title={textNotify} type={notifyType} />}
    </div>
  )
}

export default LoginPage
