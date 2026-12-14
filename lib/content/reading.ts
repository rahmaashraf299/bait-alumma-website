/** Reading time in minutes (≈200 words per minute for Arabic and English body text), at least 1. */
export function readingMinutes(text: string) {
  const words = text.replace(/[#>*_`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
