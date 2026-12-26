import { Building2, Calendar, Check, Stethoscope } from 'lucide-react'
import PageHero from '@/components/PageHero'

const phases = [
  {
    name: 'Phase 0',
    icon: Calendar,
    when: 'Now to Fall 2025',
    title: 'Launch Preparation',
    steps: [
      { text: 'Prepare clinic space at 7Hills' },
      { text: 'Acquire medical equipment and supplies' },
      { text: 'Establish EMR system (EPIC access)' },
      { text: 'Secured 501(c)(3) nonprofit status', done: true },
      { text: 'Recruit volunteer medical students' },
      { text: 'Partner with local physicians and dentists' },
      { text: 'Secure in-kind donations' },
      { text: 'Build volunteer network' },
    ],
  },
  {
    name: 'Phase I',
    icon: Stethoscope,
    when: '6 months to 1 year',
    title: 'Clinic Operations',
    steps: [
      { text: 'Begin core medical and dental services' },
      { text: 'Host skin cancer screening events' },
      { text: 'Organize health education presentations' },
      { text: 'Build referral networks with local specialists' },
      { text: 'Establish acute care treatment center' },
      { text: 'Partnered with city transportation routes', done: true },
      { text: 'Create seamless patient referral system' },
      { text: 'Coordinate with partner healthcare providers' },
    ],
  },
  {
    name: 'Phase II',
    icon: Building2,
    when: '1-2 years',
    title: 'Long-Term Expansion',
    steps: [
      { text: 'Expand mental health care and therapy services' },
      { text: 'Develop transitional housing programs' },
      { text: 'Work with city on future development' },
      { text: 'Create unified health and housing support' },
      { text: 'Comprehensive medical and dental care' },
      { text: 'Strengthen healthcare referral network' },
      { text: 'Establish sustainable healing environment' },
      { text: 'Promote dignity and long-term recovery' },
    ],
  },
] as { name: string; icon: typeof Calendar; when: string; title: string; steps: { text: string; done?: boolean }[] }[]

export default function VisionPage() {
  return (
    <div className="min-h-screen bg-paper">
      <PageHero title="Our 10-year vision">
        Our goal: combine healthcare, housing, and job training to help people get back on their feet.
        Starting in Northwest Arkansas, expanding nationwide.
      </PageHero>

      <section className="section-padding">
        <div className="container-padding mx-auto max-w-7xl">
          <h2 className="heading-lg text-gray-900">Our action plan</h2>
          <p className="body-md mt-4 text-gray-600">Our plan from launch to full impact in three phases.</p>

          <ol className="mt-10 divide-y divide-gray-300 border-y border-gray-300 md:mt-14">
            {phases.map(({ name, icon: Icon, when, title, steps }) => (
              <li key={name} className="grid gap-6 py-10 lg:grid-cols-3 lg:gap-8 lg:py-14">
                <div className="flex gap-4">
                  <Icon className="mt-1 h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className="heading-md text-gray-900">{name}</h3>
                    <p className="mt-1 font-semibold text-orange-700">{when}</p>
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <h4 className="text-xl font-semibold text-gray-900">{title}</h4>
                  <ul className="mt-4 grid gap-x-8 gap-y-3 text-gray-600 md:grid-cols-2">
                    {steps.map((step) => (
                      <li key={step.text} className="flex items-start gap-3">
                        {step.done ? (
                          <Check className="-ml-1 -mr-1 mt-1 h-4 w-4 flex-shrink-0 text-orange-600" strokeWidth={3} aria-label="Done:" />
                        ) : (
                          <span className="mr-0.5 mt-[.6em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-500" />
                        )}
                        {step.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
