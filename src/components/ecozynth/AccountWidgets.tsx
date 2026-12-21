'use client'

import { useRouter } from 'next/navigation'

import { logout, useAuth } from '@/demo/state/auth'
import { toast } from '@/demo/state/toast'

import { Button } from './ui/Button'

/** "Hello, name" greeting (dummy user, or a default name when logged out). */
export const AccountGreeting = () => {
  const user = useAuth()
  return <p className="text-lg">Hello, {user?.name ?? 'Demo Customer'}</p>
}

export const LogoutButton = () => {
  const router = useRouter()
  return (
    <Button
      onClick={() => {
        logout()
        toast.info('Logged out')
        router.push('/login')
      }}
      variant="outline"
    >
      Log out
    </Button>
  )
}

/** Toast-only button for actions that exist only in the final site. */
export const ComingSoonButton = ({
  label,
  message = 'Available in final site',
}: {
  label: string
  message?: string
}) => (
  <Button onClick={() => toast.info(message)} variant="outline">
    {label}
  </Button>
)

/** Small text actions on a saved address card. Demo: they show a toast. */
export const AddressActions = ({ isDefault }: { isDefault: boolean }) => {
  const soon = () => toast.info('Address editing is available in the final site')
  const actions = ['Edit', 'Delete', ...(isDefault ? [] : ['Set as default'])]
  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-3">
      {actions.map((label) => (
        <button
          className={
            'min-h-11 text-sm font-semibold hover:underline lg:min-h-9 ' +
            (label === 'Delete' ? 'text-danger' : 'text-brand-green-dark')
          }
          key={label}
          onClick={soon}
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  )
}
