import { ARKANSAS_H, ARKANSAS_PATH, ARKANSAS_W, FAYETTEVILLE } from '@/lib/arkansas'

/** The outline of Arkansas with a lantern light at Fayetteville. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`-20 -20 ${ARKANSAS_W + 40} ${ARKANSAS_H + 40}`} fill="none" aria-hidden="true">
      <path d={ARKANSAS_PATH} fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="44" strokeLinejoin="round" />
      <circle cx={FAYETTEVILLE.x + 90} cy={FAYETTEVILLE.y + 75} r="185" fill="#f0b266" fillOpacity=".35" />
      <circle cx={FAYETTEVILLE.x + 90} cy={FAYETTEVILLE.y + 75} r="98" fill="#e6993f" />
    </svg>
  )
}
