# Authentication System Guide

## Overview
The h100 restaurant website includes a secure authentication system for admin users with protected signup and password reset functionality.

## Features

### 1. Protected Admin Registration
Admin account creation is protected by a registration key system to prevent unauthorized access.

**How it works:**
- New admins must provide a valid registration key during signup
- The registration key is stored as an environment variable
- Default key: `h100-admin-2024` (should be changed in production)

**Setup:**
1. Add the registration key to your environment variables:
   \`\`\`env
   NEXT_PUBLIC_ADMIN_REGISTRATION_KEY=your-secure-key-here
   \`\`\`
2. Share this key only with authorized personnel
3. Change the key periodically for security

**User Flow:**
1. Navigate to `/auth/signup`
2. Enter the admin registration key
3. Fill in personal details (name, email, password)
4. Receive email verification
5. Verify email to activate account

### 2. Password Reset Flow
Users can reset their password if forgotten through a secure email-based flow.

**How it works:**
- User requests password reset via email
- Supabase sends a secure reset link (expires in 1 hour)
- User clicks link and sets new password
- Automatically redirected to login

**User Flow:**
1. Navigate to `/auth/login`
2. Click "Forgot password?" link
3. Enter email address
4. Check email for reset link
5. Click link to open reset page
6. Enter and confirm new password
7. Redirected to login page

### 3. Email Configuration
The system uses Supabase Auth for email delivery.

**Required Environment Variables:**
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=your-site-url
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/admin
\`\`\`

**Supabase Email Templates:**
Configure these in your Supabase dashboard under Authentication > Email Templates:

1. **Confirm Signup Template:**
   - Subject: "Confirm your h100 admin account"
   - Redirect URL: `{{ .SiteURL }}/admin`

2. **Reset Password Template:**
   - Subject: "Reset your h100 admin password"
   - Redirect URL: `{{ .SiteURL }}/auth/reset-password`

## Security Best Practices

### Registration Key Management
1. **Change Default Key:** Never use the default key in production
2. **Use Strong Keys:** Minimum 16 characters, mix of letters, numbers, symbols
3. **Rotate Regularly:** Change the key every 3-6 months
4. **Secure Distribution:** Share keys through secure channels only
5. **Monitor Usage:** Track signup attempts in Supabase dashboard

### Password Policies
- Minimum 6 characters (enforced)
- Recommend: 12+ characters with mixed case, numbers, symbols
- Password confirmation required
- Passwords never stored in plain text (handled by Supabase)

### Email Security
- Reset links expire after 1 hour
- One-time use tokens
- Email verification required for new accounts
- Rate limiting on password reset requests

## Admin Routes

### Public Routes
- `/auth/login` - Admin login page
- `/auth/signup` - Protected admin registration
- `/auth/forgot-password` - Request password reset
- `/auth/reset-password` - Set new password (requires token)

### Protected Routes
- `/admin` - Admin dashboard (requires authentication)
- `/admin/menu-items` - Manage menu items
- `/admin/categories` - Manage categories

## Troubleshooting

### Common Issues

**1. "Invalid registration key" error**
- Verify the key matches `NEXT_PUBLIC_ADMIN_REGISTRATION_KEY`
- Check for typos or extra spaces
- Ensure environment variable is set correctly

**2. Password reset email not received**
- Check spam/junk folder
- Verify email address is correct
- Check Supabase email settings
- Ensure email templates are configured

**3. Reset link expired**
- Request a new reset link
- Links expire after 1 hour for security

**4. Cannot access admin pages**
- Verify email is confirmed
- Check if logged in (session active)
- Clear browser cache and cookies
- Try logging out and back in

## Development vs Production

### Development
- Use default registration key for testing
- Email redirects to localhost
- Debug mode enabled in Supabase

### Production
- **MUST** change registration key
- Update all redirect URLs to production domain
- Enable email rate limiting
- Configure custom email templates
- Set up monitoring and alerts

## API Endpoints

The authentication system uses Supabase Auth APIs:

- `supabase.auth.signUp()` - Create new account
- `supabase.auth.signInWithPassword()` - Login
- `supabase.auth.signOut()` - Logout
- `supabase.auth.resetPasswordForEmail()` - Request reset
- `supabase.auth.updateUser()` - Update password

## Next Steps

1. **Change Registration Key:** Update `NEXT_PUBLIC_ADMIN_REGISTRATION_KEY`
2. **Configure Emails:** Set up custom email templates in Supabase
3. **Test Flow:** Complete full signup and reset flow
4. **Document Key:** Store registration key securely
5. **Train Admins:** Share this guide with admin users

## Support

For issues or questions:
1. Check Supabase Auth logs in dashboard
2. Review browser console for errors
3. Verify environment variables are set
4. Contact system administrator
