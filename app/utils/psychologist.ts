const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function formatPrice(price: number) {
  return priceFormatter.format(price)
}

export function formatMeetingFormats(formats: readonly string[]) {
  return ['Онлайн', 'Очно']
    .filter(format => formats.includes(format))
    .map((format, index) => index === 0 ? format : format.toLowerCase())
    .join(' и ')
}
