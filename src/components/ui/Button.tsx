import type { ReactNode } from 'react'

type Variant = 'orange' | 'blue' | 'navy' | 'light' | 'outline-light' | 'outline-dark'

const styles: Record<Variant, string> = {
  orange: 'bg-orange text-navy hover:bg-orange-600',
  blue: 'bg-brand text-white hover:bg-brand-700',
  navy: 'bg-navy text-white hover:bg-navy-900',
  light: 'bg-white text-navy hover:bg-paper',
  'outline-light': 'text-white ring-1 ring-inset ring-white/50 hover:bg-white hover:text-navy',
  'outline-dark': 'text-navy ring-1 ring-inset ring-navy/25 hover:bg-navy hover:text-white',
}

type Props = {
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  className?: string
  href?: string
  external?: boolean
  onClick?: (e: React.MouseEvent<HTMLElement>) => void
  type?: 'button' | 'submit'
}

export function Button({ href, children, variant = 'orange', icon, className = '', external, onClick, type = 'button' }: Props) {
  const cls = `inline-flex h-12 items-center justify-center gap-2.5 rounded-xl px-6 text-[15px] font-semibold transition-colors duration-200 active:translate-y-px ${styles[variant]} ${className}`
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {icon}
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {icon}
      {children}
    </button>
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
