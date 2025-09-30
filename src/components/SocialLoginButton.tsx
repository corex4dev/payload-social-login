'use client'
import React, { useState, useTransition } from 'react'
import { IconType } from 'react-icons/lib'
import { Button } from './ui/button'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import { FcGoogle } from 'react-icons/fc'
import { googleAuthorize } from '@/actions/auth'

interface Props {
  className?: string
}

const SocialLoginButton = ({ className }: Props) => {
  const [loading, startLoading] = useTransition()

  return (
    <Button
      onClick={() =>
        startLoading(async () => {
          await googleAuthorize('front')
        })
      }
      variant="outline"
      className={cn('flex gap-3 justify-center items-center', className)}
      id="socialButton"
      disabled={loading}
    >
      <FcGoogle />
      {!loading ? (
        <span>Iniciar con Google</span>
      ) : (
        <span className="flex items-center gap-2">
          Preparando redirección... <Loader2 className="animate-spin" size={18} />
        </span>
      )}
    </Button>
  )
}

export default SocialLoginButton
