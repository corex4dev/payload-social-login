import { loginWith } from '@/actions/auth'
import { getUserByEmail, GoogleUser } from '@/actions/users'
import { Endpoint, PayloadRequest } from 'payload'

const errorRedirectMap = {
  admin: '/admin/login',
  front: '/login',
}

export const googleAuthCallbackEndpoint: Endpoint = {
  path: '/auth/callback/google',
  method: 'get',
  handler: async (req: PayloadRequest) => {
    const error = req.query.error
    const origin = (req.query.state as 'admin' | 'front') || 'front'

    if (error) {
      console.log(error)
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=google_oauth_error`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    const code = req.query.code
    if (!code || typeof code !== 'string') {
      console.log(error)
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=google_oauth_error`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    const paramsToken = new URLSearchParams()
    paramsToken.append('code', code)
    paramsToken.append('client_id', process.env.GOOGLE_CLIENT_ID!)
    paramsToken.append('client_secret', process.env.GOOGLE_CLIENT_SECRET!)
    paramsToken.append('grant_type', 'authorization_code')
    paramsToken.append(
      'redirect_uri',
      `${process.env.NEXT_PUBLIC_SERVER_URL!}/api/auth/callback/google`,
    )

    const tokenRes = await fetch(`https://accounts.google.com/o/oauth2/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: paramsToken.toString(),
    })

    if (!tokenRes.ok) {
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=google_oauth_error`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    const body = await tokenRes.json()
    const { access_token } = body

    const userRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    })

    if (!userRes.ok) {
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=google_oauth_error`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    const googleUser: GoogleUser = await userRes.json()

    if (!googleUser || !googleUser.email) {
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=google_oauth_error`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    const { user } = await getUserByEmail(googleUser, origin === 'front')

    if (!user) {
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=sign_up_not_allowed`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    if (!user._verified) {
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?account-verified=false`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    try {
      await loginWith(user, req)
    } catch (error) {
      console.log(error)
      return Response.redirect(
        new URL(
          `${errorRedirectMap[origin]}?error=google_oauth_error`,
          process.env.NEXT_PUBLIC_SERVER_URL,
        ),
      )
    }

    return Response.redirect(
      new URL(origin === 'front' ? '/profile' : '/admin', process.env.NEXT_PUBLIC_SERVER_URL),
    )
  },
}

export default [googleAuthCallbackEndpoint]
