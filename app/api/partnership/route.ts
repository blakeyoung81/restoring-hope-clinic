import { NextRequest, NextResponse } from 'next/server'
import { sendWebhookNotification, formatFormDataForEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Send email notification to restoringhopeclinic@gmail.com
    const emailSent = await sendWebhookNotification('Partnership Application', data)
    
    if (emailSent) {
      console.log('Partnership application email notification sent successfully')
    } else {
      console.log('Partnership application email notification failed, but continuing...')
    }
    
    // Log the data for debugging
    console.log('Partnership application received:', data)
    
    // Here you would typically also:
    // 1. Validate the data
    // 2. Save to database
    // 3. Integrate with CRM/form service
    
    return NextResponse.json({ 
      success: true, 
      message: 'Partnership application submitted successfully' 
    })
  } catch (error) {
    console.error('Error processing partnership application:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
} 