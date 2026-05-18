export function isExternalHttpUrl(href: string): boolean {
  return /^https?:\/\//i.test(href.trim())
}
