'use client'

import React, { useTransition } from 'react'
import { Button } from '@payloadcms/ui'
import { FcGoogle } from 'react-icons/fc'
import { googleAuthorize } from '@/actions/auth'
import { Loader2 } from 'lucide-react'

const SocialLogin = () => {
  const [loading, startLoading] = useTransition()

  return (
    <div>
      <hr style={{ width: '60%' }} />
      <Button
        onClick={() =>
          startLoading(async () => {
            await googleAuthorize('admin')
          })
        }
        icon={<FcGoogle />}
        iconPosition="left"
        buttonStyle="secondary"
        size="large"
        id="socialButton"
        disabled={loading}
      >
        {!loading ? (
          <span>Iniciar con Google</span>
        ) : (
          <span className="flex items-center gap-2">
            Preparando redirección... <Loader2 className="animate-spin" size={18} />
          </span>
        )}
      </Button>
    </div>
  )
}

export default SocialLogin
