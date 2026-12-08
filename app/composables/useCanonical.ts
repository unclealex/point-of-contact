export function useCanonical(path: MaybeRefOrGetter<string>) {
  const { siteUrl } = useRuntimeConfig().public
  const origin = getSiteOrigin(siteUrl)
  if (!origin) return

  useHead(() => ({
    link: [{ rel: 'canonical', href: new URL(toValue(path), origin).href }],
  }))
}
