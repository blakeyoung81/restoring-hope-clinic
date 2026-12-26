import Link from 'next/link'
import { ArrowRight, Brain, FileCheck, Stethoscope } from 'lucide-react'
import CragHero from '@/components/ui/crag-hero'
import FAQ from '@/components/FAQ'
import Newsletter from '@/components/Newsletter'
import { DIRECTIONS_URL } from '@/lib/clinic'

const services = [
  { icon: Stethoscope, title: 'Medical and dental', text: 'On-site acute care, with referrals to specialists when you need more.' },
  { icon: Brain, title: 'Mental health', text: 'Counseling, crisis support and someone to talk to.' },
  { icon: FileCheck, title: 'Insurance help', text: 'We help you enroll and find a provider who will see you.' },
]

const ways = [
  { title: 'Get care', text: 'Free medical, dental and mental health services.', href: '/get-care' },
  { title: 'Volunteer', text: 'For healthcare professionals, students and neighbors.', href: '/volunteer' },
  { title: 'Donate', text: 'Your gift pays for care and medical supplies.', href: '/donate' },
]

export default function Home() {
  return (
    <>
      <CragHero
        eyebrow="Free healthcare in Northwest Arkansas"
        words={['Restoring', 'hope']}
        reveal={
          <>
            <h2 className="heading-lg">Right here in Arkansas</h2>
            <p className="body-md mt-4 text-gray-600">
              Restoring Hope is based at 7Hills Homeless Center in Fayetteville, where our neighbors already come for help.
            </p>
            <a className="btn-primary mt-6" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </>
        }
      >
        <p className="body-md text-cream">
          Medical, dental and mental health care for unhoused families. Student-led, with physician oversight.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/get-care" className="btn-lantern flex-1 whitespace-nowrap">
            Get care
          </Link>
          <Link href="/volunteer" className="btn-ghost flex-1 whitespace-nowrap">
            Volunteer
          </Link>
        </div>
      </CragHero>

      <section className="section-padding bg-paper">
        <div className="container-padding mx-auto max-w-7xl">
          <h2 className="heading-lg max-w-3xl">Care that meets people where they are</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:mt-14">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 md:block">
                <Icon className="mt-1 h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-semibold md:mt-5">{title}</h3>
                  <p className="mt-2 text-gray-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-100">
        <div className="container-padding mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="heading-md">The problem: care in pieces</h2>
            <p className="body-md mt-4 text-gray-600">
              Northwest Arkansas has many healthcare providers, but they work in isolation. Patients get lost between
              clinics, referrals and specialists, and too many fall through the cracks.
            </p>
          </div>
          <div>
            <h2 className="heading-md">Our answer: one place to start</h2>
            <p className="body-md mt-4 text-gray-600">
              We treat what is urgent now, then stay with you. When you need care beyond what we offer, our referral
              partners take it from there and we coordinate the handoff.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-night text-cream">
        <div className="container-padding mx-auto max-w-7xl">
          <h2 className="heading-lg">Find your way in</h2>
          <div className="mt-8 divide-y divide-cream/20 border-y border-cream/20 lg:mt-12">
            {ways.map((way) => (
              <Link key={way.href} href={way.href} className="group flex items-center gap-5 py-6 transition-colors hover:text-lantern-light md:py-8">
                <span className="flex-1 md:grid md:grid-cols-2 md:items-baseline md:gap-8">
                  <span className="heading-lg block">{way.title}</span>
                  <span className="mt-1 block text-cream/80 md:text-lg">{way.text}</span>
                </span>
                <ArrowRight className="h-6 w-6 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <Newsletter />
    </>
  )
}
