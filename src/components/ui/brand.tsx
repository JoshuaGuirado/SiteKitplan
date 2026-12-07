export function Logo({ variant = 'azul', className }: { variant?: 'azul' | 'branco'; className?: string }) {
  const src = variant === 'branco' ? '/brand/logo-branco.svg' : '/brand/logo-azul.svg'
  return <img src={src} alt="Kitplan" className={className} width={1083} height={364} draggable={false} />
}
