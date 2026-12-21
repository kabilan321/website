/** Window event that opens the side cart (listened to by CartDrawer). */
export const OPEN_CART_EVENT = 'ecozynth:open-cart'

export const openCart = () => window.dispatchEvent(new CustomEvent(OPEN_CART_EVENT))
