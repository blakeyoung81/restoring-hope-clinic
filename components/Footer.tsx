import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import LogoMark from '@/components/LogoMark'
import { CLINIC_ADDRESS, CLINIC_EMAIL, DIRECTIONS_URL } from '@/lib/clinic'

const links = [
  { name: 'Home', href: '/' },
  { name: 'Get care', href: '/get-care' },
  { name: 'About', href: '/about' },
  { name: 'Volunteer', href: '/volunteer' },
  { name: 'Partner', href: '/partner' },
  { name: 'Donate', href: '/donate' },
]

export default function Footer() {
  return (
    <footer className="bg-night text-cream">
      <div className="container-padding mx-auto max-w-7xl pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 lg:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-lg font-semibold">
              <LogoMark className="h-10 w-11 flex-shrink-0" />
              Restoring Hope Clinic
            </div>
            <p className="heading-md mt-6">Restoring hope, one patient at a time.</p>
            <div className="mt-4 flex flex-col items-start text-cream/85">
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-3 hover:text-lantern-light">
                <MapPin className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {CLINIC_ADDRESS}
              </a>
              <a href={`mailto:${CLINIC_EMAIL}`} className="flex min-h-[44px] items-center gap-3 hover:text-lantern-light">
                <Mail className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {CLINIC_EMAIL}
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-12">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="flex min-h-[44px] items-center hover:text-lantern-light">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-12 text-sm text-cream/70">© {new Date().getFullYear()} Restoring Hope Clinic, a 501(c)(3) nonprofit.</p>
      </div>
    </footer>
  )
}
