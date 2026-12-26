import Image from 'next/image'
import PageHero from '@/components/PageHero'
import { MapPin, Shield, Stethoscope, Users } from 'lucide-react'

const team = [
  { name: 'Noah Collins', role: 'Board President', photo: '/team/Noah_Collins.jpg', focus: 'center' },
  { name: 'Grace Wood', role: 'Secretary', photo: '/team/Grace Wood.jpeg', focus: 'center 20%' },
  { name: 'Anna Thurlby', role: 'Vice President', photo: '/team/Anna Thurlby.jpeg', focus: 'center' },
  { name: 'Blake Young', role: 'Chief Information Officer', photo: '/team/Blake Young.jpeg', focus: 'center' },
  { name: 'Luke Thurlby', role: 'Director of Outreach and Director of Transportation', photo: '/team/Luke Thurlby.jpeg', focus: 'center' },
  { name: 'David Harris', role: 'Clinic Development and Research Coordinator', photo: '/team/David_Harris.jpg', focus: 'center' },
  { name: 'Kevin Zhao', role: 'Clinical Operations Manager', photo: '/team/Kevin_Zhao.jpg', focus: 'center 20%' },
  { name: 'Ty Wagner', role: 'Director of Finance', photo: '/team/Ty_Wagner.jpg', focus: 'center 30%' },
]

export default function About() {
  return (
    <div className="min-h-screen">
      <PageHero title="Your healthcare network">
        We provide comprehensive healthcare to unhoused populations in Northwest Arkansas.
        We also help patients navigate insurance enrollment and connect with established healthcare
        providers through our network.
      </PageHero>

      {/* Mission & Vision */}
      <section className="section-padding bg-paper">
        <div className="container-padding mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
          <h2 className="heading-lg text-gray-900 mb-4">
            Our Mission
          </h2>
          <p className="body-md text-gray-600">
            We serve as a healthcare center located at 7Hills with the aim of treating acute medical, dental, and mental health issues 
            for unhoused populations. We provide immediate care and establish a comprehensive referral network for 
            patients who need ongoing or specialized treatment.
          </p>
          </div>
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <Stethoscope className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900">Acute Care Treatment</h3>
                <p className="text-gray-600">
                  We provide immediate treatment for acute medical, dental, and mental health issues for those experiencing homelessness and lacking insurance coverage.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Users className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900">Comprehensive Referral Network</h3>
                <p className="text-gray-600">
                  When care needs exceed our scope, we connect patients with specialists and community healthcare providers for ongoing treatment and support.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Shield className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900">Insurance Navigation Assistance</h3>
                <p className="text-gray-600">
                  We help eligible patients enroll in insurance programs and connect insured patients with appropriate providers in our network.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership with 7Hills */}
      <section className="section-padding bg-gray-100">
        <div className="max-w-7xl mx-auto container-padding">
          <div>
            <div className="professional-card p-6 md:p-10 lg:p-12">
              <h2 className="heading-lg mb-6 text-gray-900">
                  Our Partnership with 7Hills
                </h2>
              <div className="space-y-4 text-gray-600">
                <p className="body-md">
                  Restoring Hope Clinic has partnered with <span className="font-semibold text-gray-900">7Hills</span> to 
                  provide comprehensive medical, dental, and mental health care to unhoused populations in Fayetteville.
                </p>
                <p className="body-md">
                  We are located within the <span className="font-semibold text-gray-900">Walker Family Residential Housing Center</span>, 
                  operating from one of their transitional housing units. This strategic partnership allows us to serve those who need care most, 
                  right where they are rebuilding their lives.
                </p>
                <div className="flex items-start gap-3 mt-6 border-t border-gray-200 pt-6">
                  <MapPin className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-medium text-gray-700">
                    Located at 7Hills Walker Family Residential Housing Center, Fayetteville, AR
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Board Section */}
      <section className="section-padding bg-paper">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              Meet the Team!
            </h2>
            <p className="body-md text-gray-600">
              Restoring Hope Clinic Student Board of Directors (Volunteer Medical Students)
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-y-12">
            {team.map((person) => (
              <div key={person.name}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-200">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 300px"
                    className="object-cover"
                    style={{ objectPosition: person.focus }}
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-gray-900">{person.name}</h3>
                <p className="mt-1 text-sm leading-snug text-gray-600 md:text-base">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
} 