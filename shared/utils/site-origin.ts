export function getSiteOrigin(siteUrl: string) {
  try {
    const url = new URL(siteUrl)
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      return url.origin
    }
  } catch {
    return undefined
  }
}
