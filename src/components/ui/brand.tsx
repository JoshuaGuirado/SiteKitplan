/**
 * Formas oficiais da marca (extraídas dos SVGs do manual).
 * - BADGE: o "cartão" inclinado do logotipo horizontal
 * - SELO: o selo do "K"
 * Os <clipPath> com objectBoundingBox permitem recortar imagens nessas formas.
 */

export const BADGE_PATH =
  'M1082.68,58.44v156.17c0,82.6-66.96,149.56-149.57,149.56H0L47.21,99.04C57.41,41.73,107.24,0,165.44,0h858.79c32.28,0,58.45,26.16,58.45,58.44Z'

export const SELO_BG_PATH =
  'M429.89,68.56C322.63,46.06,215.38,23.55,108.13,1.05c-32.01-6.72-62.32,19.53-66.99,57.99C27.43,172.12,13.71,289.96,0,412.57c143.3-30.07,286.59-60.13,429.89-90.2,27.56-5.78,47.67-34.41,47.67-67.87v-118.06c0-33.46-20.1-62.09-47.67-67.87Z'

export const SELO_K_PATH =
  'M354.37,283.11l-63.7,10.15-46.84-54.91-.73.36c-12.58,4.21-24.12,6.12-36.72,6.21l-3.39,62.09-79.81,12.48,17.13-226.42,73.71,11.44-3.83,72.67c44.96-.76,75.17-24.76,78.23-60.99l54.33,8.84c0,48.41-31.75,75.3-44.3,85.75l55.91,72.33Z'

export function BrandClipDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <clipPath id="clip-badge" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.000923633, 0.002745895)" d={BADGE_PATH} />
        </clipPath>
        <clipPath id="clip-selo" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.002094021, 0.002423830)" d={SELO_BG_PATH} />
        </clipPath>
      </defs>
    </svg>
  )
}

export function Selo({
  className,
  bg = '#F7AD50',
  fg = '#0047BB',
}: {
  className?: string
  bg?: string
  fg?: string
}) {
  return (
    <svg viewBox="0 0 477.55 412.57" className={className} aria-hidden>
      <path fill={bg} d={SELO_BG_PATH} />
      <path fill={fg} d={SELO_K_PATH} />
    </svg>
  )
}

export function Logo({ variant = 'azul', className }: { variant?: 'azul' | 'branco' | 'poli'; className?: string }) {
  const src = variant === 'branco' ? '/brand/logo-branco.svg' : variant === 'poli' ? '/brand/logo-poli-azul.svg' : '/brand/logo-azul.svg'
  return <img src={src} alt="Kitplan" className={className} width={1083} height={364} draggable={false} />
}

/** Linhas finas arredondadas — grafismo usado nos posts da marca. */
export function FrameLines({ className, color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden preserveAspectRatio="none">
      <path d="M2 140V40C2 19 19 2 40 2H170" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      <path d="M398 260V360C398 381 381 398 360 398H230" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
