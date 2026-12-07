/**
 * Configuração central do site.
 * Troque aqui o número de WhatsApp e os links oficiais da Kitplan.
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
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kitplan+Pai%C3%A7andu+PR',
}

export const DEFAULT_MESSAGE =
  'Olá, Kitplan! Vim pelo site e gostaria de solicitar um orçamento.'

export function whatsappLink(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}
