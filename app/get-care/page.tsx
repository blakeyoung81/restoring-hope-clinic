import PageHero from '@/components/PageHero'
import { DIRECTIONS_URL } from '@/lib/clinic'
import { Stethoscope, Heart, Brain, Calendar, CheckCircle, Users, MapPin } from 'lucide-react'

export default function GetCarePage() {
  return (
    <div className="min-h-screen bg-paper">
      <PageHero title="Healthcare without barriers" actions={
          <a className="btn-lantern" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Get directions
          </a>
        }>
        We host monthly clinical events at 7Hills for our unhoused neighbors.
        No appointment, no ID and no insurance needed. Just come and receive care.
      </PageHero>

      {/* How It Works - Simple */}
      <section className="section-padding bg-paper">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="body-md text-gray-600">
              It's simple: We schedule monthly clinical events. You show up and receive care.
            </p>
          </div>

          <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-3">
            <div className="flex gap-4 md:block">
              <Calendar className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900 md:mt-4">We Schedule Events</h3>
                <p className="text-gray-600">Monthly clinical events at 7Hills</p>
              </div>
            </div>
            <div className="flex gap-4 md:block">
              <Users className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900 md:mt-4">You Show Up</h3>
                <p className="text-gray-600">No appointment or ID required</p>
              </div>
            </div>
            <div className="flex gap-4 md:block">
              <Stethoscope className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900 md:mt-4">Receive Care</h3>
                <p className="text-gray-600">Medical, dental, and mental health services</p>
              </div>
            </div>
          </div>

          <div className="professional-card p-6 md:p-10">
            <h3 className="heading-md mb-5 text-gray-900">What to know</h3>
            <ul className="grid gap-4 md:grid-cols-2">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700"><strong>No sign-up needed.</strong> Just come to our monthly events</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700"><strong>No ID required.</strong> We're here to help, no paperwork barriers</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700"><strong>Focused on unhoused neighbors.</strong> Priority for those experiencing homelessness</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700"><strong>Completely free.</strong> No cost for any services</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-gray-100">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              Services Available
            </h2>
            <p className="body-md text-gray-600">
              At each monthly event, we provide:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="professional-card p-6">
              <Stethoscope className="h-8 w-8 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mb-1 text-xl font-semibold text-gray-900 md:mt-4">Medical Care</h3>
              <p className="text-gray-600">
                Treatment for acute illnesses, chronic conditions, prescriptions, and referrals to specialists
              </p>
            </div>
            <div className="professional-card p-6">
              <Heart className="h-8 w-8 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mb-1 text-xl font-semibold text-gray-900 md:mt-4">Dental Care</h3>
              <p className="text-gray-600">
                Cleanings, exams, emergency dental care, and referrals for x-rays, extractions, and dentures
              </p>
            </div>
            <div className="professional-card p-6">
              <Brain className="h-8 w-8 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mb-1 text-xl font-semibold text-gray-900 md:mt-4">Mental Health</h3>
              <p className="text-gray-600">
                Counseling, crisis support, and mental wellness resources
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 