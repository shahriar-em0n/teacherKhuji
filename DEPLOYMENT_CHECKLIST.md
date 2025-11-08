# TeacherKhuji Deployment Checklist

Use this checklist to ensure a smooth deployment to production.

## Pre-Deployment

### Code Preparation
- [ ] All TypeScript errors resolved (`npm run type-check`)
- [ ] All tests passing (`npm test`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] No console errors in development
- [ ] All TODO comments addressed or documented
- [ ] Code reviewed and approved
- [ ] Git repository clean (no uncommitted changes)

### Supabase Configuration
- [ ] Supabase project created for production
- [ ] Database schema applied (`supabase/schema.sql`)
- [ ] RLS policies applied (`supabase/policies.sql`)
- [ ] All indexes created (verify in Supabase dashboard)
- [ ] Storage bucket `profile-photos` created and made public
- [ ] Storage bucket policies configured
- [ ] API keys copied (URL, anon key, service role key)
- [ ] Email auth configured in Supabase Auth settings
- [ ] At least one admin user created

### Environment Variables
- [ ] `.env.local` configured for local development
- [ ] Production environment variables prepared:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `NEXT_PUBLIC_APP_URL`
- [ ] Service role key kept secure (never committed to git)
- [ ] `.env.local` added to `.gitignore`

## Deployment to Vercel

### Initial Setup
- [ ] Code pushed to GitHub
- [ ] Vercel account created/logged in
- [ ] New project created in Vercel
- [ ] GitHub repository connected to Vercel

### Vercel Configuration
- [ ] Framework preset: Next.js (auto-detected)
- [ ] Build command: `npm run build` (auto-detected)
- [ ] Output directory: `.next` (auto-detected)
- [ ] Node.js version: 18.x or higher

### Environment Variables in Vercel
- [ ] `NEXT_PUBLIC_SUPABASE_URL` added
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` added
- [ ] `SUPABASE_SERVICE_ROLE_KEY` added
- [ ] `NEXT_PUBLIC_APP_URL` added (use Vercel preview URL first)
- [ ] All variables marked for Production, Preview, and Development

### First Deployment
- [ ] Click "Deploy" button
- [ ] Wait for build to complete (5-10 minutes)
- [ ] Check build logs for errors
- [ ] Deployment successful

## Post-Deployment Verification

### Basic Functionality
- [ ] Homepage loads without errors
- [ ] Navigation menu works
- [ ] All static pages load (about, etc.)
- [ ] Footer displays correctly

### Authentication
- [ ] Sign up page works
- [ ] Sign up creates user in Supabase Auth
- [ ] Email confirmation works (if enabled)
- [ ] Sign in page works
- [ ] Sign out works
- [ ] Protected routes redirect to sign in

### Teacher Features
- [ ] Create teacher profile works
- [ ] Profile photo upload works
- [ ] View profile page works
- [ ] Edit profile works
- [ ] Profile updates save correctly

### Search & Discovery
- [ ] Search page loads
- [ ] Search returns results (if teachers exist)
- [ ] Filters work correctly
- [ ] Pagination works
- [ ] Teacher cards display correctly
- [ ] Teacher detail page loads

### Contact System
- [ ] Contact form validates inputs
- [ ] Contact request submits successfully
- [ ] Rate limiting works (test with same phone number)
- [ ] WhatsApp links open correctly

### Admin Features
- [ ] Admin can access /admin
- [ ] Non-admins redirected from /admin
- [ ] Teacher list loads
- [ ] Verify/unverify works
- [ ] Activate/deactivate works
- [ ] Delete works

### Performance
- [ ] Lighthouse score > 80 (Performance)
- [ ] Lighthouse score > 90 (Accessibility)
- [ ] Lighthouse score > 90 (Best Practices)
- [ ] Lighthouse score > 90 (SEO)
- [ ] Pages load in < 3 seconds
- [ ] Images optimized and load quickly
- [ ] No layout shift issues

### Security
- [ ] HTTPS enabled (automatic with Vercel)
- [ ] Security headers present (check DevTools Network tab)
- [ ] Service role key NOT visible in browser
- [ ] API routes require authentication where needed
- [ ] RLS policies working (test unauthorized access)
- [ ] XSS prevention working (test with `<script>` tags)

### Mobile Testing
- [ ] Test on actual mobile device or DevTools mobile view
- [ ] All pages responsive
- [ ] Touch interactions work
- [ ] Forms usable on mobile
- [ ] Images scale correctly

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Post-Launch

### Monitoring Setup
- [ ] Vercel Analytics enabled
- [ ] Error tracking configured (optional: Sentry)
- [ ] Uptime monitoring configured (optional: UptimeRobot)
- [ ] Performance monitoring enabled

### Documentation
- [ ] Update `NEXT_PUBLIC_APP_URL` with final production URL
- [ ] Document any custom configuration
- [ ] Update README with production URL
- [ ] Create user documentation if needed
- [ ] Document admin procedures

### Backup & Recovery
- [ ] Database backup strategy in place (Supabase auto-backups)
- [ ] Understand Supabase restore process
- [ ] Test database restore in staging environment
- [ ] Document disaster recovery plan

### Communication
- [ ] Stakeholders notified of launch
- [ ] Support email/contact configured
- [ ] Social media accounts created (optional)
- [ ] Marketing materials prepared (optional)

## Ongoing Maintenance

### Weekly
- [ ] Check error logs in Vercel
- [ ] Check Supabase logs for errors
- [ ] Review user feedback/support requests
- [ ] Monitor uptime and performance

### Monthly
- [ ] Review and update dependencies
- [ ] Check for security updates
- [ ] Review and optimize database queries
- [ ] Clean up old test data
- [ ] Review and update documentation

### Quarterly
- [ ] Security audit
- [ ] Performance optimization review
- [ ] Feature usage analysis
- [ ] User satisfaction survey
- [ ] Plan new features based on feedback

## Rollback Plan

If critical issues occur:

1. **Immediate rollback in Vercel:**
   - Go to Vercel project → Deployments
   - Find previous working deployment
   - Click "..." menu → "Promote to Production"

2. **Database rollback (if needed):**
   - Supabase keeps automatic backups
   - Contact Supabase support for restore
   - Or use Supabase CLI for point-in-time recovery

3. **Communication:**
   - Notify users of issues
   - Provide estimated time to resolution
   - Post-mortem after issue resolved

## Emergency Contacts

- **Vercel Support:** https://vercel.com/support
- **Supabase Support:** https://supabase.com/support
- **GitHub Issues:** [Your repository issues URL]
- **Team Lead:** [Contact information]
- **DevOps:** [Contact information]

## Notes

Add any deployment-specific notes here:

- 
- 
- 

---

**Date Completed:** _______________
**Deployed By:** _______________
**Production URL:** _______________
**Supabase Project ID:** _______________
