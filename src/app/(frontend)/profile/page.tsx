import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { headers } from 'next/headers'
import LogoutButton from '@/components/LogoutButton'
import Link from 'next/link'

const ProfilePage = async () => {
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: await headers() })

  if (!user) {
    return (
      <div className="grid h-full min-h-[90dvh] place-items-center">
        <p>
          No autenticado{' '}
          <Link href="/login" className="underline">
            Iniciar sesión
          </Link>
        </p>
      </div>
    )
  }

  return (
    <div className="grid h-full min-h-[90dvh] place-items-center">
      <div className="flex items-center gap-6">
        <p>Hola {user?.name}, bienvenido a tu perfil</p>
        <LogoutButton />
      </div>
    </div>
  )
}

export default ProfilePage
