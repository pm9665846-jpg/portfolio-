import { NextResponse } from 'next/server'

// Test endpoint to check SMTP configuration
export async function GET() {
  const config = {
    SMTP_HOST: process.env.SMTP_HOST || 'NOT SET',
    SMTP_PORT: process.env.SMTP_PORT || 'NOT SET',
    SMTP_SECURE: process.env.SMTP_SECURE || 'NOT SET',
    SMTP_USER: process.env.SMTP_USER || 'NOT SET',
    SMTP_PASSWORD: process.env.SMTP_PASSWORD ? '***SET***' : 'NOT SET',
    CONTACT_EMAIL: process.env.CONTACT_EMAIL || 'NOT SET',
  }

  const issues: string[] = []
  
  // Check for common mistakes
  if (config.SMTP_HOST.includes('@')) {
    issues.push(`❌ SMTP_HOST is set to "${config.SMTP_HOST}" - it should be a server hostname like "smtp.gmail.com", not an email address!`)
  }
  
  if (config.SMTP_HOST === 'NOT SET') {
    issues.push('❌ SMTP_HOST is not set')
  } else if (!config.SMTP_HOST.includes('smtp.')) {
    issues.push(`⚠️ SMTP_HOST is "${config.SMTP_HOST}" - make sure this is correct (usually starts with "smtp.")`)
  }
  
  if (config.SMTP_USER === 'NOT SET') {
    issues.push('❌ SMTP_USER is not set')
  }
  
  if (config.SMTP_PASSWORD === 'NOT SET') {
    issues.push('❌ SMTP_PASSWORD is not set')
  }

  const isConfigured = issues.length === 0

  return NextResponse.json({
    status: isConfigured ? '✅ Configuration looks good!' : '❌ Issues found',
    configuration: config,
    issues: issues,
    fixInstructions: !isConfigured ? {
      correctFormat: {
        SMTP_HOST: 'smtp.gmail.com',
        SMTP_PORT: '587',
        SMTP_SECURE: 'false',
        SMTP_USER: 'your-email@gmail.com',
        SMTP_PASSWORD: 'your-app-password',
        CONTACT_EMAIL: 'your-email@gmail.com',
      },
      steps: [
        '1. Open .env.local in your project root',
        '2. Make sure SMTP_HOST=smtp.gmail.com (NOT your email address)',
        '3. Set SMTP_USER to your email address',
        '4. Set SMTP_PASSWORD to your Gmail App Password',
        '5. Save the file and restart your dev server (Ctrl+C then npm run dev)',
      ]
    } : null
  })
}

