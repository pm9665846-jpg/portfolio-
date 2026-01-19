# Email Setup Guide

This guide will help you configure the email functionality for your contact form using Nodemailer and SMTP.

## Prerequisites

- Node.js and npm installed
- An email account (Gmail, Outlook, Yahoo, or custom SMTP)

## Installation

The required packages have already been installed:
- `nodemailer` - For sending emails
- `@types/nodemailer` - TypeScript types

## Configuration

### Step 1: Create Environment Variables File

Create a `.env.local` file in the root of your project (same level as `package.json`).

### Step 2: Configure SMTP Settings

Add the following environment variables to your `.env.local` file:

```env
# SMTP Server Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Contact Email (where you want to receive contact form submissions)
CONTACT_EMAIL=your-email@gmail.com
```

## Email Provider Setup

### Gmail Setup

1. **Enable 2-Step Verification:**
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification if not already enabled

2. **Generate App Password:**
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Other (Custom name)"
   - Enter "Next.js Portfolio" as the name
   - Click "Generate"
   - Copy the 16-character password (no spaces)

3. **Update `.env.local`:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=xxxx xxxx xxxx xxxx
   CONTACT_EMAIL=your-email@gmail.com
   ```

### Outlook/Hotmail Setup

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@outlook.com
SMTP_PASSWORD=your-password
CONTACT_EMAIL=your-email@outlook.com
```

### Yahoo Setup

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@yahoo.com
SMTP_PASSWORD=your-app-password
CONTACT_EMAIL=your-email@yahoo.com
```

**Note:** Yahoo also requires an App Password. Generate it from [Yahoo Account Security](https://login.yahoo.com/account/security).

### Custom SMTP Setup

For other email providers (like SendGrid, Mailgun, etc.), use their SMTP settings:

```env
SMTP_HOST=your-smtp-host.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-username
SMTP_PASSWORD=your-password
CONTACT_EMAIL=your-email@example.com
```

## Testing

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Navigate to the contact page:**
   - Go to `http://localhost:3000/contact` (or your contact page route)

3. **Fill out and submit the form:**
   - Enter your name, email, subject, and message
   - Click "Send Message"
   - You should see a success message

4. **Check your email:**
   - Check the inbox of the email address specified in `CONTACT_EMAIL`
   - You should receive a beautifully formatted email with the form submission

## Troubleshooting

### Error: "Invalid login" or "Authentication failed"

- **Gmail:** Make sure you're using an App Password, not your regular password
- **Other providers:** Verify your credentials are correct
- Check that 2-Step Verification is enabled (for Gmail/Yahoo)

### Error: "Connection timeout"

- Check your firewall settings
- Verify the SMTP host and port are correct
- Try using port 465 with `SMTP_SECURE=true` for SSL

### Error: "ECONNREFUSED"

- The SMTP server might be blocking your connection
- Try using a different port (465 for SSL, 587 for TLS)
- Check if your network allows SMTP connections

### Emails not being received

- Check your spam/junk folder
- Verify the `CONTACT_EMAIL` is correct
- Check server logs for any errors
- Ensure the email provider isn't blocking the emails

## Security Notes

- **Never commit `.env.local` to version control**
- The `.env.local` file is already in `.gitignore`
- Use App Passwords instead of regular passwords when possible
- Keep your SMTP credentials secure

## Production Deployment

When deploying to production (Vercel, Netlify, etc.):

1. Add the same environment variables in your hosting platform's dashboard
2. Go to your project settings → Environment Variables
3. Add each variable:
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_SECURE`
   - `SMTP_USER`
   - `SMTP_PASSWORD`
   - `CONTACT_EMAIL`

## Email Template

The email template is automatically generated with:
- Professional HTML design
- Responsive layout
- All form fields (name, email, subject, message)
- Timestamp
- Clean formatting

The template is located in `app/api/contact/route.ts` in the `createEmailTemplate` function.

## Support

If you encounter any issues:
1. Check the browser console for client-side errors
2. Check the server logs for API errors
3. Verify all environment variables are set correctly
4. Test with a different email provider if issues persist

