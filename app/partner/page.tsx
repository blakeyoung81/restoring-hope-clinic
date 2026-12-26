'use client'

import { useState } from 'react'
import PageHero from '@/components/PageHero'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Users, Stethoscope, Heart, CheckCircle, Loader2, AlertCircle, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const partnershipSchema = z.object({
  organizationName: z.string().min(1, 'Organization name is required'),
  contactPerson: z.string().min(1, 'Contact person is required'),
  title: z.string().min(1, 'Title is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  organizationType: z.string().min(1, 'Please select organization type'),
  services: z.array(z.string()).min(1, 'Please select at least one service'),
  currentCapacity: z.string().min(1, 'Please describe your current capacity'),
  partnership_interest: z.string().min(1, 'Please select partnership interest'),
  description: z.string().min(20, 'Please provide a detailed description'),
  availability: z.string().min(1, 'Please describe your availability'),
})

type PartnershipFormData = z.infer<typeof partnershipSchema>

const organizationTypes = [
  'Medical Clinic',
  'Dental Practice',
  'Mental Health Practice',
  'Specialty Clinic',
  'Community Health Center',
  'Hospital',
  'Nonprofit Organization',
  'Educational Institution',
  'Other'
]

const serviceTypes = [
  'Primary Care',
  'Dental Care',
  'Mental Health Services',
  'Specialty Care',
  'Laboratory Services',
  'Radiology/Imaging',
  'Pharmacy Services',
  'Physical Therapy',
  'Nutrition Counseling',
  'Case Management',
  'Translation Services',
  'Transportation',
  'Other'
]

const partnershipInterests = [
  'Patient Referrals',
  'Accept Referrals from Us',
  'Joint Programs',
  'Resource Sharing',
  'Professional Development',
  'Community Outreach',
  'Emergency Backup',
  'All of the Above'
]

export default function PartnerPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<PartnershipFormData>({
    resolver: zodResolver(partnershipSchema),
    defaultValues: {
      services: [],
    },
  })

  const watchedServices = watch('services')

  const onSubmit = async (data: PartnershipFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/partnership', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setSubmitMessage('Thank you for your interest! We\'ll be in touch soon to discuss partnership opportunities.')
        reset()
      } else {
        setSubmitStatus('error')
        setSubmitMessage(result.error || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setSubmitStatus('error')
      setSubmitMessage('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto p-8 bg-green-50 border border-green-200 rounded-lg text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            Partnership Application Submitted!
          </h2>
          <p className="text-green-700 mb-6">
            {submitMessage}
          </p>
          <button
            onClick={() => setSubmitStatus('idle')}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper">
      <PageHero title="Partner with us">
        Join our healthcare network serving Northwest Arkansas. Together we can create seamless
        care pathways and expand access to quality healthcare for underserved patients.
      </PageHero>

      {/* Partnership Benefits */}
      <section className="section-padding bg-gray-100">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              Why Partner With Us?
            </h2>
            <p className="body-md text-gray-600">
              As a central healthcare coordination hub, we facilitate patient referrals, care transitions, and resource sharing 
              to create a comprehensive safety net for underserved populations across Northwest Arkansas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200">
              <Users className="h-8 w-8 mb-4 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-semibold text-gray-900 mb-2 text-xl">Quality Patient Referrals</h3>
              <p className="text-gray-600">
                Receive pre-screened patients who need your specialized services, with complete medical histories and coordinated care plans to ensure successful outcomes.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200">
              <Stethoscope className="h-8 w-8 mb-4 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-semibold text-gray-900 mb-2 text-xl">Collaborative Care Network</h3>
              <p className="text-gray-600">
                Join a coordinated network of healthcare professionals working together to provide comprehensive, continuous care for shared patients.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200">
              <Heart className="h-8 w-8 mb-4 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-semibold text-gray-900 mb-2 text-xl">Community Impact</h3>
              <p className="text-gray-600">
                Expand your practice's community impact by serving underserved populations and contributing to a comprehensive healthcare safety net in Northwest Arkansas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Partners (logos) */}
      <section className="section-padding bg-paper">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-3">Current Partners</h2>
            <p className="body-md text-gray-600">We're actively building partnerships with healthcare providers across Northwest Arkansas.</p>
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            <p className="heading-md text-gray-900">7Hills Homeless Center</p>
            <p className="heading-md text-gray-900">Welcome Health</p>
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section className="section-padding bg-paper">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="heading-lg text-gray-900 mb-4">
              Partnership Application
            </h2>
            <p className="body-md text-gray-600">
              Tell us about your organization and how we can work together to better serve our community.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                  <p className="text-red-700">{submitMessage}</p>
                </div>
              </div>
            )}

            {/* Organization Information */}
            <div className="professional-card p-5 sm:p-8">
              <h3 className="heading-md text-gray-900 mb-6">
                Organization Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="organizationName" className="block text-sm font-medium text-gray-700 mb-1">
                    Organization Name *
                  </label>
                  <input
                    id="organizationName"
                    {...register('organizationName')}
                    type="text"
                    className={cn(
                      'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      errors.organizationName ? 'border-red-300' : 'border-gray-300'
                    )}
                  />
                  {errors.organizationName && (
                    <p className="mt-1 text-sm text-red-600">{errors.organizationName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="organizationType" className="block text-sm font-medium text-gray-700 mb-1">
                    Organization Type *
                  </label>
                  <select
                    id="organizationType"
                    {...register('organizationType')}
                    className={cn(
                      'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      errors.organizationType ? 'border-red-300' : 'border-gray-300'
                    )}
                  >
                    <option value="">Select type...</option>
                    {organizationTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.organizationType && (
                    <p className="mt-1 text-sm text-red-600">{errors.organizationType.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Person *
                  </label>
                  <input
                    id="contactPerson"
                    {...register('contactPerson')}
                    type="text"
                    className={cn(
                      'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      errors.contactPerson ? 'border-red-300' : 'border-gray-300'
                    )}
                  />
                  {errors.contactPerson && (
                    <p className="mt-1 text-sm text-red-600">{errors.contactPerson.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Title/Position *
                  </label>
                  <input
                    id="title"
                    {...register('title')}
                    type="text"
                    className={cn(
                      'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      errors.title ? 'border-red-300' : 'border-gray-300'
                    )}
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    {...register('email')}
                    type="email"
                    className={cn(
                      'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      errors.email ? 'border-red-300' : 'border-gray-300'
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    {...register('phone')}
                    type="tel"
                    className={cn(
                      'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      errors.phone ? 'border-red-300' : 'border-gray-300'
                    )}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Services and Partnership Details */}
            <div className="professional-card p-5 sm:p-8">
              <h3 className="heading-md text-gray-900 mb-6">
                Services and Partnership Details
              </h3>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Services You Provide (select all that apply) *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {serviceTypes.map((service) => (
                    <label key={service} className="flex min-h-[44px] items-center">
                      <input
                        {...register('services')}
                        type="checkbox"
                        value={service}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{service}</span>
                    </label>
                  ))}
                </div>
                {errors.services && (
                  <p className="mt-1 text-sm text-red-600">{errors.services.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="partnership_interest" className="block text-sm font-medium text-gray-700 mb-1">
                  Partnership Interest *
                </label>
                <select
                  id="partnership_interest"
                    {...register('partnership_interest')}
                  className={cn(
                    'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    errors.partnership_interest ? 'border-red-300' : 'border-gray-300'
                  )}
                >
                  <option value="">Select your primary interest...</option>
                  {partnershipInterests.map((interest) => (
                    <option key={interest} value={interest}>{interest}</option>
                  ))}
                </select>
                {errors.partnership_interest && (
                  <p className="mt-1 text-sm text-red-600">{errors.partnership_interest.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="currentCapacity" className="block text-sm font-medium text-gray-700 mb-1">
                  Current Capacity and Patient Volume *
                </label>
                <textarea
                  id="currentCapacity"
                    {...register('currentCapacity')}
                  rows={3}
                  className={cn(
                    'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    errors.currentCapacity ? 'border-red-300' : 'border-gray-300'
                  )}
                  placeholder="Describe your current patient capacity, typical volume, and ability to accept new patients..."
                />
                {errors.currentCapacity && (
                  <p className="mt-1 text-sm text-red-600">{errors.currentCapacity.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  How would you like to partner with us? *
                </label>
                <textarea
                  id="description"
                    {...register('description')}
                  rows={4}
                  className={cn(
                    'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    errors.description ? 'border-red-300' : 'border-gray-300'
                  )}
                  placeholder="Describe your vision for partnership, what you can offer, and what you hope to gain from working together..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-1">
                  Availability and Scheduling *
                </label>
                <textarea
                  id="availability"
                    {...register('availability')}
                  rows={3}
                  className={cn(
                    'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    errors.availability ? 'border-red-300' : 'border-gray-300'
                  )}
                  placeholder="Describe your hours of operation, scheduling process, and availability for partnership activities..."
                />
                {errors.availability && (
                  <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>
                )}
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    Submit application
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
} 