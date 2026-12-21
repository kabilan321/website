'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { AuthForms } from '../AuthForms'
import { OPEN_AUTH_EVENT, type AuthTab } from './events'

/** Login / Register popup with a "Close" button under the box. Opened with openAuth(). */
export const AuthModal = () => {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<AuthTab>('login')
  // Bumped on every open so the forms start fresh.
  const [session, setSession] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const onOpen = (event: Event) => {
      setTab((event as CustomEvent<AuthTab>).detail ?? 'login')
      setSession((s) => s + 1)
      setOpen(true)
    }
    window.addEventListener(OPEN_AUTH_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_AUTH_EVENT, onOpen)
  }, [])

  // Close after a successful login, which moves to /account.
  const [openedOn, setOpenedOn] = useState(pathname)
  if (openedOn !== pathname) {
    setOpenedOn(pathname)
    if (open) setOpen(false)
  }

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex overflow-y-auto px-4 py-6 focus:outline-none"
        >
          {/* Clicking the dimmed area around the box closes it. */}
          <div aria-hidden className="fixed inset-0" onClick={() => setOpen(false)} />
          <div className="relative m-auto flex w-full max-w-[30rem] flex-col items-center gap-4">
            <div className="relative w-full max-w-[30rem] rounded-2xl bg-surface p-6 shadow-2xl sm:p-8">
              <Dialog.Title className="sr-only">
                {tab === 'login' ? 'Log in' : 'Create an account'}
              </Dialog.Title>
              <AuthForms framed={false} initialTab={tab} key={session} />
            </div>
            <Dialog.Close className="relative inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-5 text-sm font-semibold text-ink shadow-lg hover:bg-surface-alt">
              <X aria-hidden className="size-4" />
              Close
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
