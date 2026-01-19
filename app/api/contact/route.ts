import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Email template function
const createEmailTemplate = (data: {
  name: string
  email: string
  subject: string
  message: string
}) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Form Submission</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
    <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5; padding: 20px;">
        <tr>
            <td align="center">
                <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #0d9488 0%, #059669 50%, #0891b2 100%); padding: 40px 30px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">
                                New Contact Form Submission
                            </h1>
                            <p style="margin: 10px 0 0 0; color: rgba(255, 255, 255, 0.9); font-size: 16px;">
                                You have received a new message from your portfolio website
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px 30px;">
                            <table role="presentation" style="width: 100%; border-collapse: collapse;">
                                <!-- Name -->
                                <tr>
                                    <td style="padding: 15px 0; border-bottom: 1px solid #e5e7eb;">
                                        <table role="presentation" style="width: 100%; border-collapse: collapse;">
                                            <tr>
                                                <td style="width: 120px; vertical-align: top; padding-right: 20px;">
                                                    <strong style="color: #374151; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Name:</strong>
                                                </td>
                                                <td style="color: #111827; font-size: 16px; font-weight: 500;">
                                                    ${data.name}
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                
                                <!-- Email -->
                                <tr>
                                    <td style="padding: 15px 0; border-bottom: 1px solid #e5e7eb;">
                                        <table role="presentation" style="width: 100%; border-collapse: collapse;">
                                            <tr>
                                                <td style="width: 120px; vertical-align: top; padding-right: 20px;">
                                                    <strong style="color: #374151; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Email:</strong>
                                                </td>
                                                <td style="color: #111827; font-size: 16px;">
                                                    <a href="mailto:${data.email}" style="color: #0d9488; text-decoration: none; font-weight: 500;">
                                                        ${data.email}
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                
                                <!-- Subject -->
                                <tr>
                                    <td style="padding: 15px 0; border-bottom: 1px solid #e5e7eb;">
                                        <table role="presentation" style="width: 100%; border-collapse: collapse;">
                                            <tr>
                                                <td style="width: 120px; vertical-align: top; padding-right: 20px;">
                                                    <strong style="color: #374151; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Subject:</strong>
                                                </td>
                                                <td style="color: #111827; font-size: 16px; font-weight: 500;">
                                                    ${data.subject}
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                
                                <!-- Message -->
                                <tr>
                                    <td style="padding: 20px 0 0 0;">
                                        <strong style="color: #374151; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 12px;">Message:</strong>
                                        <div style="background-color: #f9fafb; border-left: 4px solid #0d9488; padding: 20px; border-radius: 6px; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">
${data.message}
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                            <p style="margin: 0; color: #6b7280; font-size: 13px; line-height: 1.6;">
                                This email was sent from your portfolio contact form.<br>
                                <span style="color: #9ca3af;">Time: ${new Date().toLocaleString('en-US', { 
                                    weekday: 'long', 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric', 
                                    hour: '2-digit', 
                                    minute: '2-digit',
                                    timeZoneName: 'short'
                                })}</span>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
  `
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Check if SMTP configuration exists
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error('SMTP configuration missing. Please set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD in .env.local')
      return NextResponse.json(
        { 
          error: 'Email service is not configured. Please contact the administrator.',
          message: 'SMTP configuration is missing. Please check your environment variables.'
        },
        { status: 500 }
      )
    }

    // Validate SMTP_HOST - it should not be an email address
    if (process.env.SMTP_HOST && process.env.SMTP_HOST.includes('@')) {
      const currentHost = process.env.SMTP_HOST
      const currentUser = process.env.SMTP_USER || 'your-email@gmail.com'
      console.error(`SMTP_HOST is set to "${currentHost}" (an email address). It should be the SMTP server hostname.`)
      return NextResponse.json(
        { 
          error: 'Invalid SMTP configuration',
          message: `SMTP_HOST is currently set to "${currentHost}" which is an email address. It should be the server hostname like "smtp.gmail.com". Your email address "${currentUser}" should be in SMTP_USER instead. Please update your .env.local file: SMTP_HOST=smtp.gmail.com`
        },
        { status: 500 }
      )
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Verify transporter configuration
    try {
      await transporter.verify()
    } catch (verifyError: any) {
      console.error('SMTP verification failed:', verifyError)
      
      // Provide more helpful error messages
      let errorMessage = verifyError.message || 'Failed to connect to email server.'
      
      if (verifyError.code === 'EDNS' || verifyError.code === 'EBADNAME') {
        errorMessage = 'Invalid SMTP hostname. Please check your SMTP_HOST setting. For Gmail, use: smtp.gmail.com'
      } else if (verifyError.code === 'EAUTH') {
        errorMessage = 'Authentication failed. Please check your SMTP_USER and SMTP_PASSWORD. For Gmail, make sure you\'re using an App Password, not your regular password.'
      } else if (verifyError.code === 'ETIMEDOUT' || verifyError.code === 'ECONNREFUSED') {
        errorMessage = 'Connection failed. Please check your SMTP_HOST and SMTP_PORT settings, and ensure your firewall allows SMTP connections.'
      }
      
      return NextResponse.json(
        { 
          error: 'Email service configuration error',
          message: errorMessage
        },
        { status: 500 }
      )
    }

    // Email options
    const mailOptions = {
      from: `"${name}" <${process.env.SMTP_USER}>`,
      replyTo: email,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: `Portfolio Contact: ${subject}`,
      html: createEmailTemplate({ name, email, subject, message }),
      text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
Sent from your portfolio contact form at ${new Date().toLocaleString()}
      `.trim(),
    }

    // Send email
    try {
      const info = await transporter.sendMail(mailOptions)
      console.log('Email sent successfully:', info.messageId)
      
      return NextResponse.json(
        {
          success: true,
          message: 'Email sent successfully',
          messageId: info.messageId,
        },
        { status: 200 }
      )
    } catch (sendError: any) {
      console.error('Error sending email:', sendError)
      return NextResponse.json(
        {
          error: 'Failed to send email',
          message: sendError.message || 'An unexpected error occurred while sending the email',
        },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Error in contact API:', error)
    
    // Handle JSON parsing errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid request data', message: 'Please check your form data' },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      {
        error: 'Failed to process request',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    )
  }
}

