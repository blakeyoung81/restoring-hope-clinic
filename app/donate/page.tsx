import PageHero from '@/components/PageHero'
import Link from 'next/link'
import { Heart, Users, TrendingUp, Shield } from 'lucide-react'
import DonationWidget from '@/components/DonationWidget'
import WishList from '@/components/WishList'

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-paper">
      <PageHero title="Support our mission" actions={
          <>
            <a href="#donation-form" className="btn-lantern">Donate now</a>
            <a href="#in-kind-donations" className="btn-ghost">See supply needs</a>
          </>
        }>
        Help us provide free healthcare to our unhoused neighbors. Every dollar makes a difference.
      </PageHero>

      {/* Clean Impact Stats */}
      <section className="section-padding bg-gray-100">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              Your Impact
            </h2>
            <p className="body-md text-gray-600">
              How your donations help our community
            </p>
          </div>
          
          <dl className="grid grid-cols-3 gap-4 border-t border-gray-300 pt-6 md:gap-8 md:pt-8">
            {[
              ['100%', 'Transparent fund usage'],
              ['Free', 'All care provided at no cost'],
              ['Fall', '2025 Start'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm leading-snug text-gray-600 md:text-lg">{label}</dt>
                <dd className="font-display text-3xl italic text-gray-900 md:text-6xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Clean Donation Form Section */}
      <section id="donation-form" className="section-padding bg-paper">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Donation Widget */}
            <div>
              <h2 className="heading-lg text-gray-900 mb-4">
                Make a Donation
              </h2>
              <p className="body-md text-gray-600 mb-8">
                Help us launch care in Fall 2025. We use Givebutter, a secure platform that accepts cards, PayPal, and Apple Pay.
              </p>
              
              <DonationWidget />
              
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600">
                <li className="flex items-center gap-1.5">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  Secure SSL encryption
                </li>
                <li>Tax-deductible</li>
                <li>501(c)(3) nonprofit</li>
              </ul>
            </div>

            {/* Clean Why Donate */}
            <div>
              <h3 className="heading-md text-gray-900 mb-8">
                Why Your Donation Matters
              </h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Heart className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Patient Care
                    </h4>
                    <p className="text-gray-600">
                      Funds go directly to healthcare services and medical supplies.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Users className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Community Help
                    </h4>
                    <p className="text-gray-600">
                      Supports unhoused families in Northwest Arkansas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <TrendingUp className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Launch Ready
                    </h4>
                    <p className="text-gray-600">
                      Help us open Fall 2025 with equipment and supplies.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Shield className="h-8 w-8 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Complete Transparency
                    </h4>
                    <p className="text-gray-600">
                      We provide quarterly spending reports showing exactly how donations are used to support our mission.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-100 rounded-2xl border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Monthly Giving Program
                </h4>
                <p className="text-gray-600 mb-4">
                  Join our monthly giving program for sustained impact. Monthly donors receive:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 flex-shrink-0 rounded-full bg-orange-500" />
                    Quarterly impact reports
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 flex-shrink-0 rounded-full bg-orange-500" />
                    Invitation to exclusive donor events
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 flex-shrink-0 rounded-full bg-orange-500" />
                    Recognition in our annual report
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 flex-shrink-0 rounded-full bg-orange-500" />
                    Tax-deductible receipts
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean In-Kind Donations */}
      <section id="in-kind-donations" className="section-padding bg-gray-100">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              In-Kind Donations
            </h2>
            <p className="body-md text-gray-600">
              We also accept donations of medical equipment, supplies, and professional services
            </p>
          </div>
          
          <WishList />
        </div>
      </section>

      {/* Clean Call to Action */}
      <section className="section-padding bg-night text-cream">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <h2 className="heading-lg mb-6">
            Ready to Make an Impact?
          </h2>
            <p className="body-lg text-white/90 mb-8">
              Every donation helps us start providing healthcare in Fall 2025.
            </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#donation-form" className="btn-lantern">Donate now</a>
            <Link href="/volunteer" className="btn-ghost">Volunteer instead</Link>
          </div>
        </div>
      </section>
    </div>
  )
} 