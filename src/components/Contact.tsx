import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { MapPin, Send } from 'lucide-react'
import { SplitWords, Reveal, EASE } from './ui/motion'
import { Selo } from './ui/brand'
import { InstagramIcon, WhatsAppIcon } from './ui/Button'
import { SITE, whatsappLink } from '../lib/config'

const services = ['Corte sob medida', 'Usinagem CNC', 'Fitagem de bordas', 'Organização e embalagem']
const profiles = ['Marceneiro autônomo', 'Marcenaria', 'Loja de planejados', 'Empresa moveleira', 'Outro']

const field =
  'w-full rounded-xl bg-paper px-4 py-3.5 text-[15px] text-ink placeholder:text-muted/70 ring-1 ring-black/5 outline-none transition focus:bg-white focus:ring-2 focus:ring-brand'

export function Contact() {
  const [form, setForm] = useState({ nome: '', empresa: '', cidade: '', perfil: profiles[1], msg: '' })
  const [picked, setPicked] = useState<string[]>(['Corte sob medida'])

  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const lines = [
      'Olá, Kitplan! Vim pelo site e gostaria de um orçamento.',
      '',
      `*Nome:* ${form.nome}`,
      form.empresa && `*Empresa/Marcenaria:* ${form.empresa}`,
      form.cidade && `*Cidade:* ${form.cidade}`,
      `*Perfil:* ${form.perfil}`,
      picked.length > 0 && `*Serviços:* ${picked.join(', ')}`,
      form.msg && `*Projeto:* ${form.msg}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contato" className="relative overflow-hidden bg-orange py-28 sm:py-32">
      {/* selos decorativos */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-16 -left-16 opacity-25"
        animate={{ rotate: [0, 8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Selo className="size-64" bg="#ffffff" fg="#F7AD50" />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-10 opacity-20"
        animate={{ rotate: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Selo className="size-80" bg="#0047BB" fg="#F7AD50" />
      </motion.div>

      <div className="container-x relative">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal>
            <span className="eyebrow text-navy">
              <span className="h-px w-6 bg-navy" /> Solicite seu orçamento <span className="h-px w-6 bg-navy" />
            </span>
          </Reveal>
          <SplitWords
            as="h2"
            text="Você projeta. A Kitplan prepara. Você monta."
            highlight={['Kitplan', 'prepara']}
            highlightClass="text-brand"
            className="display mt-5 text-[clamp(2rem,4.4vw,3.6rem)] text-navy"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-relaxed text-navy/75">
              Conte rapidinho sobre o seu projeto. A mensagem já vai pronta para o nosso WhatsApp comercial.
            </p>
          </Reveal>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1, ease: EASE }}
          className="mx-auto mt-12 grid max-w-[860px] gap-4 rounded-[2rem] bg-white p-6 shadow-[0_50px_100px_-40px_rgba(10,26,63,0.55)] sm:grid-cols-2 sm:p-9"
        >
          <label className="grid gap-2">
            <span className="text-[13px] font-semibold text-navy">Seu nome *</span>
            <input required className={field} placeholder="Ex.: João Silva" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="text-[13px] font-semibold text-navy">Empresa / marcenaria</span>
            <input className={field} placeholder="Ex.: Marcenaria Silva" value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="text-[13px] font-semibold text-navy">Cidade</span>
            <input className={field} placeholder="Ex.: Maringá" value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="text-[13px] font-semibold text-navy">Você é</span>
            <select className={field} value={form.perfil} onChange={(e) => setForm({ ...form, perfil: e.target.value })}>
              {profiles.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>

          <fieldset className="grid gap-2 sm:col-span-2">
            <legend className="mb-2 text-[13px] font-semibold text-navy">O que você precisa?</legend>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => {
                const on = picked.includes(s)
                return (
                  <motion.button
                    type="button"
                    key={s}
                    onClick={() => toggle(s)}
                    whileTap={{ scale: 0.95 }}
                    aria-pressed={on}
                    className={`rounded-full px-4 py-2 text-[14px] font-medium ring-1 transition-colors duration-300 ${
                      on ? 'bg-brand text-white ring-brand' : 'bg-white text-navy/75 ring-black/10 hover:ring-brand/40'
                    }`}
                  >
                    {s}
                  </motion.button>
                )
              })}
            </div>
          </fieldset>

          <label className="grid gap-2 sm:col-span-2">
            <span className="text-[13px] font-semibold text-navy">Sobre o projeto</span>
            <textarea
              rows={4}
              className={`${field} resize-none`}
              placeholder="Ex.: cozinha + 2 dormitórios, MDF branco 18mm, tenho o plano de corte pronto."
              value={form.msg}
              onChange={(e) => setForm({ ...form, msg: e.target.value })}
            />
          </label>

          <div className="flex flex-col items-center gap-4 pt-2 sm:col-span-2">
            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-navy px-7 py-4 text-[15.5px] font-semibold text-white transition-colors hover:bg-brand sm:w-auto"
            >
              <WhatsAppIcon className="size-5 text-orange" />
              Enviar pelo WhatsApp
              <Send className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </button>
            <p className="text-center text-[12.5px] text-muted">Ao enviar, abriremos uma conversa no WhatsApp com a sua mensagem preenchida.</p>
          </div>
        </motion.form>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3 text-[14px]">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy/10 px-4 py-2.5 font-medium text-navy transition-colors hover:bg-navy hover:text-white">
            <WhatsAppIcon className="size-4" /> WhatsApp comercial
          </a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy/10 px-4 py-2.5 font-medium text-navy transition-colors hover:bg-navy hover:text-white">
            <InstagramIcon className="size-4" /> {SITE.instagramHandle}
          </a>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy/10 px-4 py-2.5 font-medium text-navy transition-colors hover:bg-navy hover:text-white">
            <MapPin className="size-4" /> {SITE.city}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
