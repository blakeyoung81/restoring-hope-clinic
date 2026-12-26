// Email utility for form submissions - Gmail SMTP primary, Resend/Web3Forms fallback
import { Resend } from 'resend'
import nodemailer from 'nodemailer'

export interface EmailData {
  to: string
  subject: string
  html: string
  text?: string
}

const CLINIC_EMAIL = 'restoringhopeclinic@gmail.com'

// Gmail SMTP - most reliable, works without domain verification
async function getGmailTransporter() {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return null

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  })
  return transporter
}

async function sendViaGmail(
  to: string,
  subject: string,
  html: string,
  text: string,
  replyTo?: string
): Promise<boolean> {
  const transporter = await getGmailTransporter()
  if (!transporter) return false

  try {
    await transporter.sendMail({
      from: `"Restoring Hope Clinic" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html,
      text,
      replyTo: replyTo || CLINIC_EMAIL,
    })
    console.log('✅ Email sent via Gmail to', to)
    return true
  } catch (e) {
    console.error('Gmail send error:', e)
    return false
  }
}

// Lazy Resend client
function getResend() {
  const key = process.env.RESEND_API_KEY
  if (!key) return null
  return new Resend(key)
}

// Send via Web3Forms (server-side may require paid plan)
async function sendViaWeb3Forms(
  to: string,
  subject: string,
  message: string,
  replyTo?: string,
  fromName?: string
): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY
  if (!accessKey) return false

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        to,
        subject,
        message,
        from_name: fromName || 'Restoring Hope Clinic',
        email: replyTo || CLINIC_EMAIL,
      }),
    })
    const result = await response.json()
    const ok = response.ok && result.success === true
    if (ok) console.log('✅ Email sent via Web3Forms to', to)
    else console.error('Web3Forms failed:', result)
    return ok
  } catch (e) {
    console.error('Web3Forms error:', e)
    return false
  }
}

// Send email - tries Gmail first, then Resend, then Web3Forms
async function sendEmailTo(
  to: string,
  subject: string,
  html: string,
  text: string,
  replyTo?: string
): Promise<boolean> {
  // 1. Gmail (most reliable)
  if (await sendViaGmail(to, subject, html, text, replyTo)) return true

  // 2. Resend
  const resend = getResend()
  if (resend) {
    try {
      const result = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'Restoring Hope Clinic <onboarding@resend.dev>',
        to: [to],
        replyTo: replyTo || CLINIC_EMAIL,
        subject,
        html,
        text,
      })
      if (result.data) {
        console.log('✅ Email sent via Resend to', to)
        return true
      }
      console.error('Resend failed:', result.error)
    } catch (e) {
      console.error('Resend error:', e)
    }
  }

  // 3. Web3Forms (note: may only deliver to key's email, not arbitrary recipients)
  return sendViaWeb3Forms(to, subject, text, replyTo, 'Restoring Hope Clinic')
}

// Admin notification - full application details to clinic
export async function sendWebhookNotification(formType: string, data: any): Promise<boolean> {
  const emailContent = formatFormDataForEmail(formType, data)
  const emailHtml = formatFormDataForEmailHtml(formType, data)
  const subject = `New ${formType} - ${new Date().toLocaleDateString()}`
  const replyTo = data.email || 'noreply@restoringhopeclinic.org'

  console.log('=== SENDING ADMIN NOTIFICATION TO', CLINIC_EMAIL, '===')
  return sendEmailTo(CLINIC_EMAIL, subject, emailHtml, emailContent, replyTo)
}

// Volunteer confirmation - thank you to applicant + copy to clinic
export async function sendVolunteerConfirmation(volunteerData: any): Promise<boolean> {
  const volunteerEmail = volunteerData.email
  const volunteerName = `${volunteerData.firstName} ${volunteerData.lastName}`
  const applicationId = `vol_${Date.now()}`

  const confirmationText = `Dear ${volunteerData.firstName},

Thank you for your interest in volunteering with Restoring Hope Clinic!

We have successfully received your volunteer application. Our team will review your application and get back to you within 3-5 business days.

APPLICATION SUMMARY
-------------------
Name: ${volunteerName}
Email: ${volunteerData.email}
Phone: ${volunteerData.phone}
Address: ${volunteerData.address}, ${volunteerData.city}, ${volunteerData.state} ${volunteerData.zipCode}

Volunteer Roles: ${volunteerData.roles?.join(', ') || 'None selected'}
Availability: ${volunteerData.availability?.join(', ') || 'None selected'}

Application ID: ${applicationId}

NEXT STEPS
---------
1. Our team will review your application
2. We'll contact you via email or phone within 3-5 business days
3. If selected, we'll schedule an orientation session

If you have any questions in the meantime, please don't hesitate to contact us:
- Email: restoringhopeclinic@gmail.com

We're excited about the possibility of working together to serve our community!

Best regards,
The Restoring Hope Clinic Team

---
Restoring Hope Clinic
828 S Seven Hills Ct, Fayetteville, AR 72701
Opening Fall 2025`

  const confirmationHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
      <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h1 style="color: #2E5C8A; margin-bottom: 10px;">Thank You, ${volunteerData.firstName}!</h1>
        <p style="color: #666; font-size: 16px; line-height: 1.6;">
          Thank you for your interest in volunteering with <strong>Restoring Hope Clinic</strong>!
        </p>
        <p style="color: #666; font-size: 16px; line-height: 1.6;">
          We have successfully received your volunteer application. Our team will review your application and get back to you within <strong>3-5 business days</strong>.
        </p>
        <div style="background-color: #f3f8f9; padding: 20px; border-radius: 6px; margin: 20px 0;">
          <h2 style="color: #2E5C8A; font-size: 18px; margin-top: 0;">Application Summary</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Name:</td><td style="padding: 8px 0; color: #666;">${volunteerName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Email:</td><td style="padding: 8px 0; color: #666;">${volunteerData.email}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Phone:</td><td style="padding: 8px 0; color: #666;">${volunteerData.phone}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Address:</td><td style="padding: 8px 0; color: #666;">${volunteerData.address}, ${volunteerData.city}, ${volunteerData.state} ${volunteerData.zipCode}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Volunteer Roles:</td><td style="padding: 8px 0; color: #666;">${volunteerData.roles?.join(', ') || 'None selected'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Availability:</td><td style="padding: 8px 0; color: #666;">${volunteerData.availability?.join(', ') || 'None selected'}</td></tr>
          </table>
          <p style="margin-top: 15px; color: #666; font-size: 14px;"><strong>Application ID:</strong> ${applicationId}</p>
        </div>
        <div style="margin: 25px 0;">
          <h2 style="color: #2E5C8A; font-size: 18px;">Next Steps</h2>
          <ol style="color: #666; line-height: 1.8; padding-left: 20px;">
            <li>Our team will review your application</li>
            <li>We'll contact you via email or phone within 3-5 business days</li>
            <li>If selected, we'll schedule an orientation session</li>
          </ol>
        </div>
        <div style="background-color: #e8f4f5; padding: 15px; border-radius: 6px; margin: 20px 0;">
          <p style="margin: 0; color: #2E5C8A; font-weight: bold;">Questions?</p>
          <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
            Email: <a href="mailto:restoringhopeclinic@gmail.com" style="color: #5FB0B7;">restoringhopeclinic@gmail.com</a>
          </p>
        </div>
        <p style="color: #666; font-size: 16px; margin-top: 25px;">We're excited about the possibility of working together to serve our community!</p>
        <p style="color: #666; font-size: 14px; margin-top: 30px;">Best regards,<br><strong>The Restoring Hope Clinic Team</strong></p>
        <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
        <p style="color: #999; font-size: 12px; text-align: center; margin: 0;">Restoring Hope Clinic | 828 S Seven Hills Ct, Fayetteville, AR 72701</p>
      </div>
    </div>`

  const subject = 'Thank You for Your Volunteer Application - Restoring Hope Clinic'

  // 1. Send confirmation to volunteer
  const toVolunteer = await sendEmailTo(
    volunteerEmail,
    subject,
    confirmationHtml,
    confirmationText,
    CLINIC_EMAIL
  )
  if (!toVolunteer) {
    console.error('❌ Failed to send confirmation to volunteer:', volunteerEmail)
    return false
  }

  // 2. Send copy to clinic (so clinic gets both admin notification + confirmation copy)
  const toClinic = await sendEmailTo(
    CLINIC_EMAIL,
    `[Volunteer Confirmation Copy] ${subject}`,
    `<p style="color:#666;font-size:12px;">Copy of confirmation sent to ${volunteerEmail}</p>${confirmationHtml}`,
    `[Copy of confirmation sent to ${volunteerEmail}]\n\n${confirmationText}`,
    volunteerEmail
  )
  if (!toClinic) {
    console.error('⚠️ Failed to send confirmation copy to clinic (volunteer already received theirs)')
  }

  return true
}

// Format form data for email - clean plain text format
export function formatFormDataForEmail(formType: string, data: any): string {
  const timestamp = new Date().toLocaleString()
  let message = `NEW ${formType.toUpperCase()} SUBMISSION\n\nSubmitted: ${timestamp}\n\n============================================`

  if (formType === 'Partnership Application') {
    message += `

ORGANIZATION INFORMATION
------------------------
Organization: ${data.organizationName}
Type: ${data.organizationType}
Contact Person: ${data.contactPerson}
Title: ${data.title}
Email: ${data.email}
Phone: ${data.phone}

SERVICES & PARTNERSHIP DETAILS
------------------------------
Services: ${data.services?.join(', ') || 'None selected'}
Partnership Interest: ${data.partnership_interest}

Current Capacity:
${data.currentCapacity}

Partnership Description:
${data.description}

Availability:
${data.availability}`
  } else if (formType === 'Volunteer Application') {
    message += `

PERSONAL INFORMATION
-------------------
Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}
Address: ${data.address}, ${data.city}, ${data.state} ${data.zipCode}

VOLUNTEER DETAILS
----------------
Roles: ${data.roles?.join(', ') || 'None selected'}
Availability: ${data.availability?.join(', ') || 'None selected'}

Experience:
${data.experience || 'Not provided'}

Motivation:
${data.motivation}

References:
${data.references || 'Not provided'}`
  } else if (formType === 'Newsletter Signup') {
    message += `

NEWSLETTER SIGNUP
----------------
Email: ${data.email}`
  }

  message += `

============================================
This submission was received from the Restoring Hope Clinic website.
To reply, simply respond to this email.`
  return message.trim()
}

export function formatFormDataForEmailHtml(formType: string, data: any): string {
  const timestamp = new Date().toLocaleString()
  let html = `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
    <h2 style="color: #2E5C8A; border-bottom: 2px solid #5FB0B7; padding-bottom: 10px;">NEW ${formType.toUpperCase()} SUBMISSION</h2>
    <p style="color: #666; font-size: 14px;">Submitted: ${timestamp}</p>
    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">`

  if (formType === 'Partnership Application') {
    html += `<h3 style="color: #2E5C8A; margin-top: 20px;">Organization Information</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 5px; font-weight: bold;">Organization:</td><td style="padding: 5px;">${data.organizationName}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Type:</td><td style="padding: 5px;">${data.organizationType}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Contact Person:</td><td style="padding: 5px;">${data.contactPerson}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Title:</td><td style="padding: 5px;">${data.title}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Email:</td><td style="padding: 5px;">${data.email}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Phone:</td><td style="padding: 5px;">${data.phone}</td></tr>
      </table>
      <h3 style="color: #2E5C8A; margin-top: 20px;">Services & Partnership Details</h3>
      <p><strong>Services:</strong> ${data.services?.join(', ') || 'None selected'}</p>
      <p><strong>Partnership Interest:</strong> ${data.partnership_interest}</p>
      <p><strong>Current Capacity:</strong><br>${data.currentCapacity}</p>
      <p><strong>Partnership Description:</strong><br>${data.description}</p>
      <p><strong>Availability:</strong><br>${data.availability}</p>`
  } else if (formType === 'Volunteer Application') {
    html += `<h3 style="color: #2E5C8A; margin-top: 20px;">Personal Information</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 5px; font-weight: bold;">Name:</td><td style="padding: 5px;">${data.firstName} ${data.lastName}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Email:</td><td style="padding: 5px;">${data.email}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Phone:</td><td style="padding: 5px;">${data.phone}</td></tr>
        <tr><td style="padding: 5px; font-weight: bold;">Address:</td><td style="padding: 5px;">${data.address}, ${data.city}, ${data.state} ${data.zipCode}</td></tr>
      </table>
      <h3 style="color: #2E5C8A; margin-top: 20px;">Volunteer Details</h3>
      <p><strong>Roles:</strong> ${data.roles?.join(', ') || 'None selected'}</p>
      <p><strong>Availability:</strong> ${data.availability?.join(', ') || 'None selected'}</p>
      ${data.experience ? `<p><strong>Experience:</strong><br>${data.experience}</p>` : ''}
      <p><strong>Motivation:</strong><br>${data.motivation}</p>
      ${data.references ? `<p><strong>References:</strong><br>${data.references}</p>` : ''}`
  } else if (formType === 'Newsletter Signup') {
    html += `<h3 style="color: #2E5C8A; margin-top: 20px;">Newsletter Signup</h3>
      <p><strong>Email:</strong> ${data.email}</p>`
  }

  html += `<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
    <p style="color: #666; font-size: 12px;">This submission was received from the Restoring Hope Clinic website.<br>To reply, simply respond to this email.</p>
  </div>`
  return html
}
