# Testing Email Functionality

## Quick Test Steps

1. **Create `.env.local` file** in the root directory with:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   CONTACT_EMAIL=your-email@gmail.com
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Navigate to the contact page:**
   - Go to `http://localhost:3000/contact`

4. **Fill out the form:**
   - Enter your name
   - Enter your email
   - Enter a subject
   - Enter a message

5. **Submit the form:**
   - Click "Send Message"
   - You should see a loading spinner
   - Wait for success/error message

6. **Check for errors:**
   - If you see an error message, check the browser console (F12)
   - Check the terminal/console where the dev server is running
   - Common issues:
     - Missing environment variables
     - Incorrect SMTP credentials
     - Network/firewall blocking SMTP

## Common Error Messages

### "Email service is not configured"
- **Solution:** Make sure `.env.local` exists and has all required variables

### "Failed to connect to email server"
- **Solution:** Check your SMTP_HOST and SMTP_PORT settings
- For Gmail, make sure you're using an App Password, not your regular password

### "Invalid login" or "Authentication failed"
- **Solution:** 
  - For Gmail: Generate a new App Password at https://myaccount.google.com/apppasswords
  - Make sure 2-Step Verification is enabled
  - Use the 16-character app password (no spaces)

### "Connection timeout"
- **Solution:** 
  - Check your firewall settings
  - Try port 465 with `SMTP_SECURE=true` for SSL
  - Verify your network allows SMTP connections

## Debugging

1. **Check browser console** (F12 → Console tab) for client-side errors
2. **Check server console** (terminal running `npm run dev`) for API errors
3. **Verify environment variables** are loaded:
   - Restart the dev server after creating/updating `.env.local`
   - Make sure there are no typos in variable names

## Success Indicators

✅ Form shows "Sending..." with spinner  
✅ Success message appears: "Thank you for your message! I'll get back to you as soon as possible."  
✅ Form fields are cleared  
✅ Email appears in your inbox (check spam folder too)  
✅ Email has professional formatting with all form data

