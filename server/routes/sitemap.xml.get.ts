export default defineEventHandler(async (event) => {
  const origin = getSiteOrigin(useRuntimeConfig(event).public.siteUrl)
  if (!origin) {
    throw createError({ statusCode: 404, statusMessage: 'Sitemap is not configured' })
  }

  const profiles = await queryCollection(event, 'psychologists')
    .select('path', 'noindex')
    .order('path', 'ASC')
    .all()
  const paths = ['/', ...profiles.filter(profile => !profile.noindex).map(profile => profile.path)]
  const entries = paths.map((path) => {
    const url = new URL(path, origin).href.replaceAll('&', '&amp;')
    return `  <url><loc>${url}</loc></url>`
  })

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n')
})
