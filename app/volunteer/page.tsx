'use client'

import { useEffect, useRef, useState } from 'react'
import PageHero from '@/components/PageHero'
import { GraduationCap, Stethoscope, Users, X } from 'lucide-react'
import VolunteerForm from '@/components/VolunteerForm'

const volunteerRoles = [
  {
    id: 'medical',
    title: 'Medical Volunteers',
    description: 'Licensed healthcare professionals providing direct patient care',
    requirements: ['Current medical license', 'Malpractice insurance'],
    timeCommitment: '4+ hours per month',
    positions: ['Physicians', 'Nurse Practitioners', 'Registered Nurses', 'Medical Assistants']
  },
  {
    id: 'dental',
    title: 'Dental Volunteers',
    description: 'Dental professionals providing oral healthcare services',
    requirements: ['Current dental license', 'Malpractice insurance'],
    timeCommitment: '4+ hours per month',
    positions: ['Dentists', 'Dental Hygienists', 'Dental Assistants']
  },
  {
    id: 'translation',
    title: 'Translation Services',
    description: 'Help bridge language barriers for our diverse patient population',
    requirements: ['Fluency in English + another language'],
    timeCommitment: '2+ hours per month',
    positions: ['Spanish Interpreters', 'Other Language Interpreters']
  },
  {
    id: 'support',
    title: 'General Support',
    description: 'Various support roles to keep our clinic running smoothly',
    requirements: ['Reliable transportation'],
    timeCommitment: '2+ hours per month',
    positions: ['Maintenance', 'Cleaning', 'Event Planning', 'Community Outreach']
  },
  {
    id: 'clinic-partnership',
    title: 'Clinic Partnership Coordinator',
    description: 'Help build relationships with local healthcare providers and clinics',
    requirements: ['Experience in healthcare or community outreach'],
    timeCommitment: '3+ hours per month',
    positions: ['Partnership Coordinator', 'Referral Network Builder', 'Community Liaisons']
  },
  {
    id: 'undergraduate',
    title: 'Undergraduate Volunteers',
    description: 'Undergraduate students who help with clinic events, fundraising initiatives, and community outreach efforts',
    requirements: ['Currently enrolled undergraduate student', 'Reliable and professional demeanor'],
    timeCommitment: '2+ hours per month',
    positions: ['Event Assistant', 'Fundraising Support', 'Provider Outreach', 'Social Media Support']
  },
  {
    id: 'undergraduate-admin',
    title: 'Undergraduate Administrative Support',
    description: 'Undergraduate students who lead patient check-ins, manage clinic operations, and provide essential administrative support',
    requirements: ['Currently enrolled undergraduate student', 'Strong communication skills', 'Detail-oriented'],
    timeCommitment: '3+ hours per month',
    positions: ['Patient Check-in Lead', 'Administrative Assistant', 'Data Entry', 'Appointment Scheduling']
  },
  {
    id: 'medical-student',
    title: 'Medical Student Volunteers',
    description: 'Medical students who assist with patient care, work closely with physicians, and take on advanced clinical responsibilities',
    requirements: ['Currently enrolled medical student', 'Medical school verification', 'Professional demeanor'],
    timeCommitment: '4+ hours per month',
    positions: ['Clinical Assistant', 'Patient Assessment Support', 'Medical Documentation', 'Provider Liaison']
  }
]

/** "Current medical license, malpractice insurance" */
const list = (items: string[]) => {
  const text = items.join(', ').toLowerCase().replace('english', 'English')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const groups = [
  { title: 'Licensed medical and dental volunteers', icon: Stethoscope, ids: ['medical', 'dental'] },
  { title: 'Undergraduate and medical students', icon: GraduationCap, ids: ['undergraduate', 'undergraduate-admin', 'medical-student'] },
  { title: 'Community support', icon: Users, ids: ['translation', 'support', 'clinic-partnership'] },
]

export default function VolunteerPage() {
  const [showForm, setShowForm] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!showForm) return
    const opener = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShowForm(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [showForm])

  return (
    <div className="min-h-screen bg-paper">
      <PageHero title="Volunteer with us" actions={
          <button type="button" onClick={() => setShowForm(true)} className="btn-lantern">
            Apply to volunteer
          </button>
        }>
        Join our compassionate team of volunteers and help us provide quality healthcare
        to those who need it most. Every hour you give makes a difference in our community.
      </PageHero>

      <section className="section-padding bg-paper">
        <div className="container-padding mx-auto max-w-7xl">
          <h2 className="heading-lg text-gray-900">Volunteer opportunities</h2>
          <p className="body-md mt-4 max-w-3xl text-gray-600">
            Whether you're a healthcare professional, student, or community member, we have meaningful volunteer
            opportunities that match your skills and schedule.
          </p>

          {groups.map(({ title, icon: Icon, ids }) => (
            <div key={title} className="mt-12 md:mt-16">
              <h3 className="heading-md flex items-start gap-3 text-gray-900">
                <Icon className="mt-0.5 h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                {title}
              </h3>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {volunteerRoles.filter((role) => ids.includes(role.id)).map((role) => (
                  <div key={role.id} className="professional-card p-6">
                    <h4 className="text-xl font-semibold leading-snug text-gray-900">{role.title}</h4>
                    <p className="mt-1 text-sm font-semibold text-orange-700">{role.timeCommitment}</p>
                    <p className="mt-3 text-gray-600">{role.description}</p>
                    <dl className="mt-5 space-y-3 border-t border-gray-200 pt-5 text-sm">
                      <div>
                        <dt className="font-semibold text-gray-900">You need</dt>
                        <dd className="mt-0.5 text-gray-600">{list(role.requirements)}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-gray-900">Positions</dt>
                        <dd className="mt-0.5 text-gray-600">{list(role.positions)}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <button type="button" onClick={() => setShowForm(true)} className="btn-primary mt-12 w-full sm:w-auto">
            Apply to volunteer
          </button>
        </div>
      </section>

      {/* Questions Section */}
      <section className="section-padding bg-gray-100">
        <div className="max-w-7xl mx-auto container-padding">
          <h2 className="heading-lg text-gray-900 mb-4">
            Questions About Volunteering?
          </h2>
          <p className="body-md text-gray-600 ">
            Contact us at <a href="mailto:restoringhopeclinic@gmail.com" className="text-blue-600 hover:text-blue-700 underline">restoringhopeclinic@gmail.com</a> to learn more.
          </p>
        </div>
      </section>

      {showForm && (
        <div role="dialog" aria-modal="true" aria-labelledby="volunteer-form-title" className="fixed inset-0 z-50 flex justify-center sm:items-center sm:p-6">
          <div className="absolute inset-0 bg-night/70" onClick={() => setShowForm(false)} />
          <div className="relative w-full overflow-y-auto overscroll-contain bg-paper sm:max-h-full sm:max-w-3xl sm:rounded-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gray-200 bg-paper px-5 py-3 sm:px-8">
              <h2 id="volunteer-form-title" className="heading-md text-gray-900">Volunteer application</h2>
              <button
                ref={closeButton}
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close"
                className="-mr-2.5 flex h-11 w-11 flex-shrink-0 touch-manipulation items-center justify-center rounded-full text-gray-700"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pt-6">
              <VolunteerForm />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
