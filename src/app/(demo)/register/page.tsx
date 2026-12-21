import type { Metadata } from 'next'

import { AuthForms } from '@/components/ecozynth/AuthForms'
import { Container } from '@/components/ecozynth/ui/layout'

export const metadata: Metadata = { title: 'Register' }

export default function RegisterPage() {
  return (
    <Container className="py-10 sm:py-16">
      <h1 className="sr-only">Create an account</h1>
      <AuthForms initialTab="register" />
    </Container>
  )
}
