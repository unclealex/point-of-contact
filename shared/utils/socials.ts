export const socialNetworks = ['telegram', 'vk', 'instagram', 'whatsapp', 'youtube', 'facebook', 'ok'] as const

export type SocialNetwork = typeof socialNetworks[number]

export const socialNetworkNames: Record<SocialNetwork, string> = {
  telegram: 'Telegram',
  vk: 'ВКонтакте',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
  youtube: 'YouTube',
  facebook: 'Facebook',
  ok: 'Одноклассники',
}

export function getMetaDisclaimer(socials: readonly { network: SocialNetwork }[]) {
  const names = [...new Set(
    socials
      .map(social => social.network)
      .filter((network): network is 'instagram' | 'facebook' => network === 'instagram' || network === 'facebook')
      .map(network => socialNetworkNames[network]),
  )]
  if (!names.length) return ''

  const verb = names.length > 1 ? 'принадлежат' : 'принадлежит'
  return `${names.join(' и ')} ${verb} Meta, деятельность которой признана экстремистской и запрещена в России.`
}
