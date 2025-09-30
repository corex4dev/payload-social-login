'use client'

import React, { useEffect } from 'react'
import { toast } from 'sonner'
import { Toaster } from './ui/sonner'

export type NotifierType = 'error' | 'success' | 'info'

interface Props {
  type: NotifierType
  title: string
  description?: string
}

const ClientNotifier = ({ type, description, title }: Props) => {
  useEffect(() => {
    switch (type) {
      case 'error':
        toast.error(title, { description: description })
        break
      case 'info':
        toast.info(title, { description: description })
        break
      case 'success':
        toast.success(title, { description: description })
        break
    }
  }, [])

  return <Toaster closeButton />
}

export default ClientNotifier
