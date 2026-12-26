import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendWebhookNotification, sendVolunteerConfirmation } from '@/lib/email'

// Validation schema for volunteer form
const volunteerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string()
    .min(10, 'Phone number must be at least 10 digits')
    .refine((val) => {
      const digitsOnly = val.replace(/\D/g, '')
      return digitsOnly.length >= 10
    }, 'Phone number must contain at least 10 digits'),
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

export async function POST(request: NextRequest) {
  let body: any = null

  try {
    body = await request.json()

    const validatedData = volunteerSchema.parse(body)

    console.log('Volunteer application received:', validatedData)

    const emailSent = await sendWebhookNotification('Volunteer Application', validatedData)
    if (!emailSent) {
      console.error('⚠️ WARNING: Email notification failed for volunteer application')
    } else {
      console.log('✅ Volunteer application email notification sent successfully to restoringhopeclinic@gmail.com')
    }

    const confirmationSent = await sendVolunteerConfirmation(validatedData)
    if (!confirmationSent) {
      console.error('⚠️ WARNING: Confirmation email failed for volunteer application')
    } else {
      console.log('✅ Confirmation email sent successfully to', validatedData.email)
    }

    return NextResponse.json(
      {
        message: 'Volunteer application submitted successfully!',
        id: `vol_${Date.now()}`
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation errors:', error.errors)
      console.error('Received data:', body)
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: error.errors.map(err => ({
            path: err.path,
            message: err.message,
            code: err.code
          }))
        },
        { status: 400 }
      )
    }

    console.error('Volunteer API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
