/** Window event that opens the login / register popup (listened to by AuthModal). */
export const OPEN_AUTH_EVENT = 'ecozynth:open-auth'

export type AuthTab = 'login' | 'register'

export const openAuth = (tab: AuthTab = 'login') =>
  window.dispatchEvent(new CustomEvent<AuthTab>(OPEN_AUTH_EVENT, { detail: tab }))
