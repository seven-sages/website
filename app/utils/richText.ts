/**
 * The CMS editor writes inline font sizes and alignment, and blank paragraphs
 * as spacers: drop them so the page's own type and spacing apply.
 */
export function cleanRichText(html: string) {
  return html
    .replace(/\sstyle="[^"]*"/g, '')
    .replace(/<p[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/g, '')
}
