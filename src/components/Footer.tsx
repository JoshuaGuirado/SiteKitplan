import { MapPin } from 'lucide-react'
import { Logo } from './ui/brand'
import { InstagramIcon, WhatsAppIcon } from './ui/Button'
import { SITE, whatsappLink } from '../lib/config'
import { onAnchorClick } from '../lib/smooth'

const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#para-quem', label: 'Para quem é' },
  { href: '#faq', label: 'Dúvidas' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 pt-20 pb-10 text-white">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Logo variant="azul" className="h-12 w-auto" />
          <p className="mt-6 max-w-[460px] text-[15px] leading-relaxed text-white/60">
            Materiais cortados sob medida, organizados e embalados para marceneiros, lojistas e empresas do setor moveleiro.
          </p>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[14px] text-white/70">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={onAnchorClick} className="transition-colors hover:text-orange">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-orange hover:text-navy">
              <WhatsAppIcon className="size-5" />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-orange hover:text-navy">
              <InstagramIcon className="size-5" />
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Localização" className="grid size-11 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-orange hover:text-navy">
              <MapPin className="size-5" />
            </a>
          </div>
        </div>

        {/* Wordmark gigante, sutil */}
        <p aria-hidden className="display mt-16 text-center text-[clamp(4rem,17vw,15rem)] leading-[0.8] text-white/[0.04] select-none">
          kitplan
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-[13px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Kitplan · Indústria moveleira · {SITE.city}</p>
          <p>Você projeta. A Kitplan prepara. Você monta.</p>
        </div>
      </div>
    </footer>
  )
}
