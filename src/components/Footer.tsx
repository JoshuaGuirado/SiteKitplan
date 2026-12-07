import { Logo } from './ui/brand'
import { InstagramIcon, WhatsAppIcon } from './ui/Button'
import { NAV } from './Navbar'
import { SITE, whatsappLink } from '../lib/config'
import { onAnchorClick } from '../lib/smooth'

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo variant="branco" className="h-10 w-auto" />
          <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-white/65">
            Materiais cortados sob medida, organizados e embalados para marceneiros, lojistas e empresas do setor moveleiro.
          </p>
        </div>

        <div>
          <p className="text-[13px] font-bold tracking-wide text-white/45 uppercase">Navegação</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={onAnchorClick} className="text-white/80 transition-colors hover:text-orange">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[13px] font-bold tracking-wide text-white/45 uppercase">Contato</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-orange">
                <WhatsAppIcon className="size-[18px]" /> WhatsApp comercial
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-orange">
                <InstagramIcon className="size-[18px]" /> {SITE.instagramHandle}
              </a>
            </li>
            <li className="text-white/65">
              {SITE.address} · atendemos {SITE.region}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-[13px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Kitplan · Indústria moveleira · {SITE.city}</p>
          <p>Você projeta. A Kitplan prepara. Você monta.</p>
        </div>
      </div>
    </footer>
  )
}
