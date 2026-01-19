# Fix Your .env.local Configuration

## The Problem

You're getting this error:
```
SMTP verification failed: Error: queryA EBADNAME pm9665846@gmail.com
```

This means your `SMTP_HOST` is set to your email address instead of the SMTP server hostname.

## The Solution

Update your `.env.local` file with the correct values:

### ❌ WRONG Configuration:
```env
SMTP_HOST=pm9665846@gmail.com  # This is wrong!
SMTP_USER=pm9665846@gmail.com
SMTP_PASSWORD=your-password
```

### ✅ CORRECT Configuration:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=pm9665846@gmail.com
SMTP_PASSWORD=your-app-password
CONTACT_EMAIL=pm9665846@gmail.com
```

## Key Points:

1. **SMTP_HOST** = The mail server hostname (e.g., `smtp.gmail.com`)
   - NOT your email address
   - For Gmail: `smtp.gmail.com`
   - For Outlook: `smtp-mail.outlook.com`
   - For Yahoo: `smtp.mail.yahoo.com`

2. **SMTP_USER** = Your email address (e.g., `pm9665846@gmail.com`)

3. **SMTP_PASSWORD** = Your App Password (for Gmail)
   - NOT your regular Gmail password
   - Generate one at: https://myaccount.google.com/apppasswords
   - You need 2-Step Verification enabled first

## Complete .env.local Example for Gmail:

```env
# SMTP Server Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=pm9665846@gmail.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx
CONTACT_EMAIL=pm9665846@gmail.com
```

## Steps to Fix:

1. Open `.env.local` in your project root
2. Change `SMTP_HOST` from `pm9665846@gmail.com` to `smtp.gmail.com`
3. Make sure `SMTP_USER` is set to `pm9665846@gmail.com`
4. Make sure `SMTP_PASSWORD` is your Gmail App Password (16 characters, no spaces)
5. Save the file
6. **Restart your dev server** (stop with Ctrl+C and run `npm run dev` again)
7. Try submitting the form again

## If You Don't Have a Gmail App Password:

1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification (if not already enabled)
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and "Other (Custom name)"
5. Enter "Next.js Portfolio" as the name
6. Click "Generate"
7. Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)
8. Use it in `SMTP_PASSWORD` (you can include or remove spaces, both work)

## After Fixing:

- The error should be gone
- Form submission should work
- You'll receive emails at `pm9665846@gmail.com`

