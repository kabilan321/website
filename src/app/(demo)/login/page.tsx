import type { Metadata } from 'next'

import { AuthForms } from '@/components/ecozynth/AuthForms'
import { Container } from '@/components/ecozynth/ui/layout'

export const metadata: Metadata = { title: 'Login' }

export default function LoginPage() {
  return (
    <Container className="py-10 sm:py-16">
      <h1 className="sr-only">Login or register</h1>
      <AuthForms initialTab="login" />
    </Container>
  )
}
