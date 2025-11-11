# Deployment Guide

This guide covers deploying the h100 Restaurant website to various platforms.

## 🚀 Vercel Deployment (Recommended)

Vercel provides the best experience for Next.js applications with automatic deployments and optimizations.

### Prerequisites
- GitHub account
- Vercel account
- Supabase project set up

### Steps

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project settings

3. **Environment Variables**
   Add these environment variables in Vercel dashboard:
   \`\`\`
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   SUPABASE_JWT_SECRET=your_supabase_jwt_secret
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=https://your-domain.vercel.app/auth/callback
   \`\`\`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at `https://your-project.vercel.app`

### Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Update `NEXT_PUBLIC_SITE_URL` environment variable

## 🐳 Docker Deployment

### Dockerfile
\`\`\`dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
\`\`\`

### Docker Compose
\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}
      - SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_ROLE_KEY}
      - SUPABASE_JWT_SECRET=${SUPABASE_JWT_SECRET}
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      - NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
    env_file:
      - .env.local
\`\`\`

## ☁️ Other Platforms

### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Enable Next.js runtime

### Railway
1. Connect GitHub repository
2. Add environment variables
3. Deploy automatically

### DigitalOcean App Platform
1. Create new app from GitHub
2. Configure build settings
3. Add environment variables
4. Deploy

## 🗄️ Database Setup

### Supabase Setup
1. Create new Supabase project
2. Go to SQL Editor
3. Run scripts in order:
   - `scripts/001_create_categories.sql`
   - `scripts/002_create_menu_items.sql`
   - `scripts/003_create_admin_profiles.sql`
   - `scripts/004_seed_sample_data.sql`

### Authentication Configuration
1. Go to Authentication → Settings
2. Configure Site URL: `https://your-domain.com`
3. Add redirect URLs:
   - `https://your-domain.com/auth/callback`
   - `http://localhost:3000/auth/callback` (for development)

## 🔒 Security Checklist

### Pre-deployment
- [ ] Environment variables are set correctly
- [ ] Database RLS policies are enabled
- [ ] Authentication is properly configured
- [ ] HTTPS is enabled
- [ ] Sensitive data is not in repository

### Post-deployment
- [ ] Test authentication flow
- [ ] Verify admin panel access
- [ ] Check all pages load correctly
- [ ] Test theme switching
- [ ] Verify mobile responsiveness

## 📊 Monitoring

### Vercel Analytics
- Automatically enabled for Vercel deployments
- View performance metrics in Vercel dashboard

### Custom Analytics
Add Google Analytics or other tracking:
\`\`\`tsx
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics gaId="GA_MEASUREMENT_ID" />
      </body>
    </html>
  )
}
\`\`\`

## 🚨 Troubleshooting

### Common Issues

**Build Errors**
- Check Node.js version (18+)
- Clear `.next` folder and rebuild
- Verify all dependencies are installed

**Authentication Issues**
- Verify Supabase URLs and keys
- Check redirect URLs configuration
- Ensure RLS policies are correct

**Database Connection**
- Verify Supabase project is active
- Check environment variables
- Test database connection

**Theme Not Working**
- Verify ThemeProvider is wrapped correctly
- Check CSS variables are loaded
- Test in different browsers

### Getting Help
- Check Vercel deployment logs
- Review Supabase logs
- Check browser console for errors
- Review Next.js documentation
