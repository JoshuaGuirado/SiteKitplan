import { useState, type FormEvent } from 'react'
import { MapPin, Send } from 'lucide-react'
import { Fade } from './ui/Fade'
import { Button, InstagramIcon, WhatsAppIcon } from './ui/Button'
import { SITE, whatsappLink } from '../lib/config'
import { onAnchorClick } from '../lib/smooth'

const servicesOpts = ['Plano de corte', 'Corte sob medida', 'Usinagem CNC', 'Fitagem de bordas', 'Portas provençais', 'Puxador cava', 'Móveis orgânicos', 'Usinagens especiais']
const perfis = ['Marceneiro autônomo', 'Marcenaria', 'Loja de planejados', 'Empresa moveleira', 'Outro']

const field =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-brand'

export function Contact() {
  const [chosen, setChosen] = useState<string[]>(['Corte sob medida'])

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const lines = [
      'Olá, Kitplan! Vim pelo site e quero solicitar um orçamento.',
      '',
      `*Nome:* ${d.get('nome')}`,
      d.get('empresa') ? `*Empresa:* ${d.get('empresa')}` : '',
      d.get('cidade') ? `*Cidade:* ${d.get('cidade')}` : '',
      `*Perfil:* ${d.get('perfil')}`,
      chosen.length ? `*Serviços:* ${chosen.join(', ')}` : '',
      d.get('mensagem') ? `\n*Sobre o projeto:* ${d.get('mensagem')}` : '',
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section id="contato" className="section bg-brand text-white">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Fade className="text-center lg:pt-6 lg:text-left">
          <h2 className="h2 text-balance">
            Você projeta. <span className="text-orange">A Kitplan prepara.</span> Você monta.
          </h2>
          <p className="lead mx-auto mt-5 max-w-[460px] text-white/85 lg:mx-0">
            Conte rapidinho sobre o seu projeto. A mensagem já vai pronta para o nosso WhatsApp comercial e respondemos com o orçamento.
          </p>

          <ul className="mx-auto mt-10 max-w-[360px] space-y-2 text-left lg:mx-0">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/10">
                <WhatsAppIcon className="size-6 shrink-0" />
                <span>
                  <span className="block text-[13px] text-white/65">WhatsApp comercial</span>
                  <span className="block font-semibold">Chamar no WhatsApp</span>
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/10">
                <InstagramIcon className="size-6 shrink-0" />
                <span>
                  <span className="block text-[13px] text-white/65">Instagram</span>
                  <span className="block font-semibold">{SITE.instagramHandle}</span>
                </span>
              </a>
            </li>
            <li>
              <a href="#localizacao" onClick={onAnchorClick} className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/10">
                <MapPin className="size-6 shrink-0" />
                <span>
                  <span className="block text-[13px] text-white/65">Fábrica</span>
                  <span className="block font-semibold">{SITE.address}</span>
                </span>
              </a>
            </li>
          </ul>
        </Fade>

        <Fade delay={0.1}>
          <form onSubmit={submit} className="rounded-2xl bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] sm:p-9">
            <h3 className="display text-[22px] text-navy">Solicite seu orçamento</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold text-navy">Seu nome *</span>
                <input name="nome" required className={field} placeholder="Ex.: João Silva" autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold text-navy">Empresa / marcenaria</span>
                <input name="empresa" className={field} placeholder="Ex.: Marcenaria Silva" autoComplete="organization" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold text-navy">Cidade</span>
                <input name="cidade" className={field} placeholder="Ex.: Maringá" autoComplete="address-level2" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold text-navy">Você é</span>
                <select name="perfil" className={field} defaultValue="Marcenaria">
                  {perfis.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 text-[13.5px] font-semibold text-navy">O que você precisa?</legend>
              <div className="flex flex-wrap gap-2">
                {servicesOpts.map((s) => {
                  const on = chosen.includes(s)
                  return (
                    <button
                      type="button"
                      key={s}
                      aria-pressed={on}
                      onClick={() => setChosen((c) => (on ? c.filter((x) => x !== s) : [...c, s]))}
                      className={`rounded-lg border px-3.5 py-2 text-[14px] font-medium transition-colors ${
                        on ? 'border-brand bg-brand text-white' : 'border-line text-navy hover:border-navy/40'
                      }`}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <label className="mt-5 block">
              <span className="mb-1.5 block text-[13.5px] font-semibold text-navy">Sobre o projeto</span>
              <textarea name="mensagem" rows={4} className={`${field} resize-none`} placeholder="Ex.: cozinha + 2 dormitórios, MDF branco 18mm, tenho o plano de corte pronto." />
            </label>

            <Button type="submit" variant="orange" className="mt-6 w-full" icon={<Send className="size-[17px]" />}>
              Enviar pelo WhatsApp
            </Button>
            <p className="mt-3 text-center text-[13px] text-muted">Ao enviar, abrimos uma conversa no WhatsApp com a sua mensagem preenchida.</p>
          </form>
        </Fade>
      </div>
    </section>
  )
}
