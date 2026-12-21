/** Window event that opens the website chat (listened to by ChatLauncher). */
export const OPEN_CHAT_EVENT = 'ecozynth:open-chat'

export const openChat = () => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))
