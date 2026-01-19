# ⚡ QUICK FIX - Copy & Paste This

## Step 1: Open `.env.local` file
Located in: `C:\Users\Mishra Nidhi\OneDrive\Desktop\next js\my-next-app\.env.local`

## Step 2: Replace ALL content with this:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=pm9665846@gmail.com
SMTP_PASSWORD=YOUR_APP_PASSWORD_HERE
CONTACT_EMAIL=pm9665846@gmail.com
```

## Step 3: Replace `YOUR_APP_PASSWORD_HERE` with your actual Gmail App Password

**To get your App Password:**
1. Go to: https://myaccount.google.com/apppasswords
2. If prompted, enable 2-Step Verification first
3. Select "Mail" → "Other (Custom name)"
4. Type: "Next.js Portfolio"
5. Click "Generate"
6. Copy the 16-character password (looks like: `abcd efgh ijkl mnop`)
7. Paste it in `.env.local` (you can remove spaces or keep them)

## Step 4: Save the file

## Step 5: Restart your dev server
1. Press `Ctrl+C` in the terminal to stop the server
2. Run: `npm run dev`
3. Wait for it to start

## Step 6: Test the form
1. Go to: http://localhost:3000/contact
2. Fill out the form
3. Click "Send Message"
4. You should see a success message! ✅

---

## ❌ Common Mistakes to Avoid:

- ❌ `SMTP_HOST=pm9665846@gmail.com` ← WRONG! Use `smtp.gmail.com`
- ❌ Using your regular Gmail password ← Use App Password instead
- ❌ Forgetting to restart the server after changing `.env.local`
- ❌ Having spaces or quotes around values in `.env.local`

## ✅ Correct Format:

```env
SMTP_HOST=smtp.gmail.com
SMTP_USER=pm9665846@gmail.com
SMTP_PASSWORD=abcdefghijklmnop
```

No quotes, no spaces (except in the password if Gmail gives you spaces).

