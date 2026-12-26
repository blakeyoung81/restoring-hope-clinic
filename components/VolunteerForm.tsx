'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const volunteerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'ZIP code is required'),
  roles: z.array(z.string()).min(1, 'Please select at least one role'),
  availability: z.array(z.string()).min(1, 'Please select your availability'),
  experience: z.string().optional(),
  motivation: z.string().min(10, 'Please tell us why you want to volunteer'),
  references: z.string().optional(),
})

type VolunteerFormData = z.infer<typeof volunteerSchema>

const volunteerRoles = [
  'Medical Assistant',
  'Dental Assistant',
  'Reception/Check-in',
  'Pharmacy Assistant',
  'Translator',
  'Maintenance/Facilities',
  'Community Outreach',
  'Event Planning',
  'Grant Writing',
  'Social Media/Marketing',
  'Undergraduate - Event Assistant',
  'Undergraduate - Fundraising Support',
  'Undergraduate - Provider Outreach',
  'Undergraduate - Social Media Support',
  'Undergraduate Admin - Patient Check-in Lead',
  'Undergraduate Admin - Administrative Assistant',
  'Undergraduate Admin - Data Entry',
  'Undergraduate Admin - Appointment Scheduling',
  'Medical Student - Clinical Assistant',
  'Medical Student - Patient Assessment Support',
  'Medical Student - Medical Documentation',
  'Medical Student - Provider Liaison',
  'Other'
]

const availabilityOptions = [
  'Monday Morning',
  'Monday Afternoon',
  'Tuesday Morning',
  'Tuesday Afternoon',
  'Wednesday Morning',
  'Wednesday Afternoon',
  'Thursday Morning',
  'Thursday Afternoon',
  'Friday Morning',
  'Friday Afternoon',
  'Saturday Morning',
  'Saturday Afternoon',
  'Weekends Only',
  'Evenings',
  'As Needed'
]

export default function VolunteerForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<VolunteerFormData>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      roles: [],
      availability: [],
    },
  })

  const watchedRoles = watch('roles')
  const watchedAvailability = watch('availability')

  const onSubmit = async (data: VolunteerFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/volunteer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setSubmitMessage('Thank you for your application! We\'ll be in touch soon.')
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
      <div className="max-w-2xl mx-auto p-6 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center">
          <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
          <div>
            <h3 className="text-lg font-medium text-green-800">
              Application Submitted!
            </h3>
            <p className="text-green-700 mt-1">
              {submitMessage}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto space-y-6">
      {submitStatus === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            <p className="text-red-700">{submitMessage}</p>
          </div>
        </div>
      )}

      {/* Personal Information */}
      <div className="professional-card p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
              First Name *
            </label>
            <input
              id="firstName"
                    {...register('firstName')}
              type="text"
              className={cn(
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
                errors.firstName ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
              Last Name *
            </label>
            <input
              id="lastName"
                    {...register('lastName')}
              type="text"
              className={cn(
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
                errors.lastName ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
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
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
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
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
                errors.phone ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
            Address *
          </label>
          <input
            id="address"
                    {...register('address')}
            type="text"
            className={cn(
              'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
              errors.address ? 'border-red-300' : 'border-gray-300'
            )}
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
              City *
            </label>
            <input
              id="city"
                    {...register('city')}
              type="text"
              className={cn(
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
                errors.city ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
              State *
            </label>
            <input
              id="state"
                    {...register('state')}
              type="text"
              className={cn(
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
                errors.state ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.state && (
              <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">
              ZIP Code *
            </label>
            <input
              id="zipCode"
                    {...register('zipCode')}
              type="text"
              className={cn(
                'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
                errors.zipCode ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.zipCode && (
              <p className="mt-1 text-sm text-red-600">{errors.zipCode.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Volunteer Preferences */}
      <div className="professional-card p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Volunteer Preferences
        </h3>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Volunteer Roles (select all that interest you) *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {volunteerRoles.map((role) => (
              <label key={role} className="flex min-h-[44px] items-center">
                <input
                  {...register('roles')}
                  type="checkbox"
                  value={role}
                  className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">{role}</span>
              </label>
            ))}
          </div>
          {errors.roles && (
            <p className="mt-1 text-sm text-red-600">{errors.roles.message}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Availability (select all that apply) *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {availabilityOptions.map((option) => (
              <label key={option} className="flex min-h-[44px] items-center">
                <input
                  {...register('availability')}
                  type="checkbox"
                  value={option}
                  className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
          {errors.availability && (
            <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
            Relevant Experience (optional)
          </label>
          <textarea
            id="experience"
                    {...register('experience')}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary"
            placeholder="Tell us about any relevant experience you have..."
          />
        </div>

        <div className="mb-6">
          <label htmlFor="motivation" className="block text-sm font-medium text-gray-700 mb-1">
            Why do you want to volunteer with us? *
          </label>
          <textarea
            id="motivation"
                    {...register('motivation')}
            rows={4}
            className={cn(
              'w-full px-4 py-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary',
              errors.motivation ? 'border-red-300' : 'border-gray-300'
            )}
            placeholder="Share your motivation for volunteering..."
          />
          {errors.motivation && (
            <p className="mt-1 text-sm text-red-600">{errors.motivation.message}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="references" className="block text-sm font-medium text-gray-700 mb-1">
            References (optional)
          </label>
          <textarea
            id="references"
                    {...register('references')}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary"
            placeholder="Please provide contact information for 2-3 references..."
          />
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
              Submitting...
            </>
          ) : (
            'Submit Application'
          )}
        </button>
      </div>
    </form>
  )
} 