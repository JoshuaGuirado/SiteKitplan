/**
 * Configuração central do site.
 * Troque aqui o número de WhatsApp, o endereço e os links oficiais da Kitplan.
 */
export const SITE = {
  name: 'Kitplan',
  // Formato internacional, só números: 55 + DDD + número  (ex.: 5544999999999)
  // TODO: confirmar o número oficial de WhatsApp comercial da Kitplan.
  whatsapp: '5544999999999',
  instagram: 'https://www.instagram.com/kitplanbr/',
  instagramHandle: '@kitplanbr',
  city: 'Paiçandu – PR',
  region: 'Maringá e região',
  // TODO: trocar pelo endereço completo (rua, número, bairro) para o mapa apontar o local exato.
  address: 'Paiçandu – PR',
  mapsQuery: 'Kitplan, Paiçandu - PR',
}

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&z=14&hl=pt-BR&output=embed`
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`

export const DEFAULT_MESSAGE = 'Olá, Kitplan! Vim pelo site e gostaria de solicitar um orçamento.'

export function whatsappLink(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}
