'use client'

import React, { useTransition } from 'react'
import { Button } from './ui/button'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { LuLogOut } from 'react-icons/lu'
import { logoutAction } from '@/actions/auth'
import { Loader2 } from 'lucide-react'

const LogoutButton = () => {
  const router = useRouter()
  const [loading, startLoading] = useTransition()

  const logout = async () => {
    const response = await logoutAction()

    if (response.success) {
      toast.success('Tu sesión se ha cerrado correctamente')
      router.push('/login')
      router.refresh()
    } else {
      toast.error('Error de autenticación', {
        description: response.message,
      })
    }
  }

  return (
    <Button
      variant="link"
      size="icon"
      onClick={() => startLoading(() => logout())}
      title="Cerrar sesión"
      aria-describedby="Cerrar sesión"
    >
      {loading ? <Loader2 /> : <LuLogOut />}
    </Button>
  )
}

export default LogoutButton
