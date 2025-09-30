'use server'

import { User } from '@/payload-types'
import config from '@/payload.config'
import { getPayload } from 'payload'
import randomstring from 'randomstring'

export type GoogleUser = {
  sub: string
  name: string
  given_name: string
  family_name: string
  picture: string
  email: string
  email_verified: boolean
}

export const getUserByEmail = async (
  data: Pick<GoogleUser, 'email' | 'name'> & Partial<GoogleUser>,
  allowSignUp?: boolean,
): Promise<{ user: User | null; created: boolean }> => {
  const payload = await getPayload({ config })
  const email = data.email

  const result = await payload.find({
    collection: 'users',
    depth: 1,
    page: 1,
    limit: 1,
    pagination: false,
    where: { email: { equals: email } },
  })

  let user
  let created = false
  if (result.docs.length === 0) {
    if (allowSignUp) {
      user = await createUser(data)
      created = true
    } else {
      user = null
    }
  } else {
    user = result.docs.at(0)!
  }

  return { user, created }
}

export const createUser = async (
  data: Pick<GoogleUser, 'email' | 'name'> & Partial<GoogleUser>,
) => {
  const payload = await getPayload({ config })
  const password = randomstring.generate({ length: 16, charset: ['alphanumeric', '*_-.'] })

  const user = await payload.create({
    collection: 'users',
    data: {
      email: data.email,
      password,
      _verified: !!data.email_verified,
      name: data.name,
    },
    disableVerificationEmail: !!data.email_verified,
  })

  await payload.sendEmail({
    to: data.email,
    subject: 'Cuenta creada',
    html: ` <!doctype html>
            <html>
              <body>
                <p>
                  Se ha creado una nueva cuenta para que puedas acceder a <Website>. Como tu cuenta fue creada con un proveedor social (Google), 
                  te hemos creado una contraseña temporal. Esto no afecta tu acceso al sistema.
                </p>
                <p>
                  Si deseas cambiar esta contraseña, puedes hacerlo en tu perfil una vez que completes tu registro o mediante la sección <i>"Olvidé mi contraseña"</i>.
                </p>
                <br>
                <hr></hr>
                <p>
                Tu contraseña temporal: <br> ${password}
                </p>
                <hr></hr>
                <br>
                <p>Una vez hayas verificado tu correo, podrás iniciar sesión.</p>
              </body>
            </html>`,
  })

  return user
}
