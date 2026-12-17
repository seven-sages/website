const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: '\'',
  nbsp: ' '
}

/** Text of CMS rich text, without tags and with spaces collapsed. */
export function plainText(html?: string | null) {
  return (html ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#\d+|#x[\da-f]+|\w+);/gi, (entity, code: string) => {
      if (code.startsWith('#')) {
        const point = code[1]?.toLowerCase() === 'x' ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1))
        return Number.isNaN(point) ? entity : String.fromCodePoint(point)
      }
      return ENTITIES[code.toLowerCase()] ?? entity
    })
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Shortens text for a meta description. Search engines show about 160
 * characters, so longer text is cut at the last full sentence that fits, or
 * at a word with an ellipsis.
 */
export function metaDescription(text?: string | null, max = 160) {
  const clean = plainText(text)

  if (clean.length <= max) {
    return clean || undefined
  }

  const cut = clean.slice(0, max - 1)
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '))

  if (sentenceEnd > max * 0.5) {
    return cut.slice(0, sentenceEnd + 1)
  }

  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–-]+$/, '')}…`
}
