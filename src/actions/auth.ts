'use server'

import { Config, User } from '@/payload-types'
import { redirect } from 'next/navigation'
import configPromise from '@/payload.config'
import { cookies } from 'next/headers'
import { getCookieExpiration, getFieldsToSign, getPayload, jwtSign, PayloadRequest } from 'payload'
import { addSessionToUser } from 'payload/shared'
import { logout } from '@payloadcms/next/auth'

export const googleAuthorize = async (origin: 'admin' | 'front' = 'front') => {
  const params = new URLSearchParams()
  params.append('client_id', process.env.GOOGLE_CLIENT_ID!)
  params.append('redirect_uri', `${process.env.NEXT_PUBLIC_SERVER_URL!}/api/auth/callback/google`)
  params.append('response_type', 'code')
  params.append('prompt', 'consent')
  params.append('state', origin)
  params.append(
    'scope',
    'openid https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile',
  )

  redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
}

export const loginWith = async (user: User, req: PayloadRequest) => {
  const cookieStore = await cookies()
  const payload = await getPayload({ config: configPromise })
  const userWithCollection: Config['user'] = {
    ...user,
    collection: 'users',
  }

  const collectionConfig = payload.collections[userWithCollection.collection].config

  if (!collectionConfig.auth) {
    throw new Error('Collection is not used for auth')
  }

  const secret = payload.secret

  const fieldsToSignArgs: Parameters<typeof getFieldsToSign>[0] = {
    collectionConfig,
    email: userWithCollection.email!,
    user: userWithCollection,
  }

  const { sid } = await addSessionToUser({
    collectionConfig,
    payload,
    req,
    user: userWithCollection,
  })

  if (sid) {
    fieldsToSignArgs.sid = sid
  }

  const fieldsToSign = getFieldsToSign(fieldsToSignArgs)

  const { token } = await jwtSign({
    fieldsToSign,
    secret,
    tokenExpiration: collectionConfig.auth.tokenExpiration,
  })

  const name = `${payload.config.cookiePrefix}-token`
  const expires = getCookieExpiration({ seconds: collectionConfig.auth.tokenExpiration })

  cookieStore.set({
    name,
    value: token,
    expires,
    httpOnly: true,
    domain: collectionConfig.auth.cookies.domain ?? undefined,
    secure: collectionConfig.auth.cookies.secure,
  })
}

export const logoutAction = async (): Promise<{
  message: string
  success: boolean
}> => {
  try {
    return await logout({ config: configPromise })
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Ups... Ha ocurrido un error',
    }
  }
}
