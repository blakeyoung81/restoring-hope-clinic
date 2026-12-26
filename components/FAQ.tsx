import { ChevronDown } from 'lucide-react'
import { CLINIC_EMAIL } from '@/lib/clinic'

const faqs = [
  {
    question: "How does Restoring Hope serve as a healthcare partnership hub?",
    answer: "We coordinate care between dozens of healthcare providers across Northwest Arkansas. Our hub model connects patients with the right specialists, manages referrals, and ensures comprehensive care pathways from primary care through specialty services."
  },
  {
    question: "How can my clinic become a partner?",
    answer: "Healthcare providers, clinics, and specialists can join our partnership network by visiting our Partner page and completing the partnership application. We work with all types of healthcare providers to create seamless referral pathways."
  },
  {
    question: "Who is eligible for services?",
    answer: "We primarily serve unhoused individuals in Northwest Arkansas. Our health network ensures that patients receive appropriate care regardless of ability to pay."
  },
  {
    question: "What services are available?",
    answer: "Through our partnership network, we coordinate comprehensive medical, dental, and mental health services. While we provide direct care at 7Hills, we also connect patients with specialists and services throughout our partner network."
  },
  {
    question: "When does the clinic launch?",
    answer: "We will begin providing care in Fall 2025 at 7Hills Homeless Center in Fayetteville, Arkansas. We're actively building our partnership network now to ensure comprehensive care coordination from day one."
  },
  {
    question: "How can I volunteer or get involved?",
    answer: "We offer volunteer opportunities for medical students, healthcare professionals, and community members. Visit our Volunteer page to learn about current opportunities and apply to join our team."
  }
]

export default function FAQ() {
  return (
    <section className="section-padding bg-paper">
      <div className="container-padding mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 className="heading-lg">Questions people ask</h2>
          <p className="body-md mt-4 text-gray-600">
            Don&apos;t see yours? Email{' '}
            <a href={`mailto:${CLINIC_EMAIL}`} className="break-words font-semibold text-blue-600 underline underline-offset-4">
              {CLINIC_EMAIL}
            </a>
          </p>
        </div>
        <div className="divide-y divide-gray-300 border-y border-gray-300">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer touch-manipulation list-none items-center justify-between gap-6 py-5 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="h-5 w-5 flex-shrink-0 text-orange-600 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-prose pb-6 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
