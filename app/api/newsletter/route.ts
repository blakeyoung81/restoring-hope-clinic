import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendWebhookNotification } from '@/lib/email'

// Validation schema for newsletter signup
const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validatedData = newsletterSchema.parse(body)
    
    // Send email notification to restoringhopeclinic@gmail.com
    const emailSent = await sendWebhookNotification('Newsletter Signup', validatedData)
    
    if (emailSent) {
      console.log('Newsletter signup email notification sent successfully')
    } else {
      console.log('Newsletter signup email notification failed, but continuing...')
    }
    
    // Log the data for debugging
    console.log('Newsletter signup received:', validatedData)
    
    // TODO: In a real application, you would also:
    // 1. Save to email marketing service (Mailchimp, ConvertKit, etc.)
    // 2. Send confirmation email to subscriber
    // 3. Add to CRM
    
    return NextResponse.json(
      { 
        message: 'Newsletter subscription successful!',
        id: `newsletter_${Date.now()}` // Simulate generated ID
      },
      { status: 201 }
    )
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation failed',
          details: error.errors 
        },
        { status: 400 }
      )
    }
    
    console.error('Newsletter API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
