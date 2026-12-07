import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'blue' | 'dark'

const styles: Record<Variant, string> = {
  primary: 'bg-orange text-navy hover:bg-[#ffbd66] shadow-[0_10px_30px_-10px_rgba(247,173,80,0.65)]',
  blue: 'bg-brand text-white hover:bg-brand-400 shadow-[0_10px_30px_-12px_rgba(0,71,187,0.7)]',
  dark: 'bg-navy text-white hover:bg-navy-800',
  ghost: 'bg-white/5 text-white ring-1 ring-inset ring-white/20 hover:bg-white/10 backdrop-blur',
}

export function Button({
  href,
  children,
  variant = 'primary',
  icon,
  className = '',
  external,
  onClick,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  className?: string
  external?: boolean
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[15px] font-semibold transition-[background-color,transform,box-shadow] duration-300 active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      {icon}
      <span className="relative">{children}</span>
      <span className="relative grid size-6 place-items-center overflow-hidden rounded-full bg-black/10">
        <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-6 group-hover:translate-x-6" />
        <ArrowUpRight className="absolute size-3.5 -translate-x-6 translate-y-6 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </a>
  )
}

export function WhatsAppIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02C2.6 6.86 6.84 2.62 12.05 2.62c2.53 0 4.9.99 6.69 2.78a9.37 9.37 0 0 1 2.77 6.68c0 5.21-4.24 9.42-9.46 9.42m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.69 5.8.69 12.06c0 2 .52 3.95 1.52 5.67L.6 23.3l5.7-1.5a11.33 11.33 0 0 0 5.75 1.46h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  )
}

export function InstagramIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}
