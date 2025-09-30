import React from 'react'
import './styles.css'
import Link from 'next/link'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body className="dark">
        <nav className="p-6 flex justify-center">
          <ul className="flex gap-4 items-center text-lg">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/profile">Profile</Link>
            </li>
            <li>
              <Link href="/login">Login</Link>
            </li>
          </ul>
        </nav>
        <main>{children}</main>

        <Toaster closeButton />
      </body>
    </html>
  )
}
