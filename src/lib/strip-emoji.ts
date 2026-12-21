/** Emoji and their joiners. ©, ® and ™ count as pictographic in Unicode, so they are kept. */
const EMOJI = /(?![©®™])\p{Extended_Pictographic}|\u{FE0F}|\u{200D}|[\u{1F3FB}-\u{1F3FF}]/gu

/** Removes emoji from a string and tidies the spaces left behind. */
export const stripEmoji = (text: string): string =>
  text
    .replace(EMOJI, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/^[ \t]+|[ \t]+$/gm, '')

/** Removes emoji from every string inside a value (used on chat replies from the backend). */
export const stripEmojiDeep = <T>(value: T): T => {
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string') return stripEmoji(v)
    if (Array.isArray(v)) return v.map(walk)
    if (v && typeof v === 'object')
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
    return v
  }
  return walk(value) as T
}
