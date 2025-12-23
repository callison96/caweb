# Deployment Checklist

Use this checklist when deploying your portfolio blog to production.

## Pre-Deployment

### Content Review
- [ ] Updated content/_index.md with real bio and information
- [ ] Replaced sample blog posts with real content (or removed drafts)
- [ ] Updated portfolio projects with actual work
- [ ] Added real profile photo (or kept placeholder)
- [ ] Verified all social media links are correct

### Configuration
- [ ] Updated `baseURL` in hugo.yaml to match production domain
- [ ] Set `HUGO_ENV=production` in build environment
- [ ] Verified site title and description are correct
- [ ] Checked all menu items link to correct pages
- [ ] Removed or updated placeholder author information

### Content Quality
- [ ] All blog posts have `draft: false` for published content
- [ ] All dates are in YYYY-MM-DD format
- [ ] Meta descriptions are unique for each page
- [ ] Images are optimized (<500KB each)
- [ ] No broken internal links

### Testing Locally
- [ ] Run `hugo server` and verify site loads
- [ ] Test search functionality
- [ ] Check mobile responsive layout (resize browser)
- [ ] Verify 404 page works (visit /nonexistent)
- [ ] Test all navigation links
- [ ] Run `hugo --gc --minify` and verify build succeeds

## Netlify Deployment

### Initial Setup
- [ ] Created Netlify account at https://app.netlify.com
- [ ] Connected GitHub/GitLab/Bitbucket account
- [ ] Selected repository to deploy

### Build Configuration
- [ ] Verified build command: `hugo --gc --minify`
- [ ] Verified publish directory: `public`
- [ ] Set environment variable: `HUGO_VERSION=0.153.1`
- [ ] netlify.toml is committed to repository

### Deploy
- [ ] Clicked "Deploy site" button
- [ ] Waited for build to complete (~1-2 minutes)
- [ ] Checked build logs for errors
- [ ] Visited temporary Netlify URL to test

### Post-Deploy Testing
- [ ] Homepage loads correctly
- [ ] Blog section works
- [ ] Portfolio section works
- [ ] Search functionality works
- [ ] Images load properly
- [ ] Navigation between sections works
- [ ] 404 page displays for invalid URLs

## Custom Domain (Optional)

### Domain Configuration
- [ ] Purchased domain from registrar (Namecheap, Google Domains, etc.)
- [ ] Added custom domain in Netlify: Site Settings → Domain management
- [ ] Chosen primary domain (www vs non-www)

### DNS Setup (Choose One)

#### Option A: Netlify DNS (Recommended)
- [ ] Copied Netlify nameservers from domain settings
- [ ] Updated nameservers at domain registrar
- [ ] Waited for DNS propagation (up to 24 hours)
- [ ] Verified DNS with: `dig yourdomain.com`

#### Option B: External DNS
- [ ] Added CNAME record: `www` → `yoursite.netlify.app`
- [ ] Added A record: `@` → `75.2.60.5`
- [ ] Waited for DNS propagation
- [ ] Verified DNS with: `dig yourdomain.com`

### HTTPS
- [ ] Enabled HTTPS in Netlify (automatic after DNS)
- [ ] Verified SSL certificate is active
- [ ] Enabled "Force HTTPS" redirect
- [ ] Tested https://yourdomain.com loads

## SEO & Analytics

### Search Engines
- [ ] Submitted sitemap to Google Search Console
  - URL: https://yourdomain.com/sitemap.xml
- [ ] Submitted site to Bing Webmaster Tools
- [ ] Created robots.txt (Hugo generates automatically)

### Analytics (Optional)
- [ ] Added Google Analytics or Plausible tracking code
- [ ] Verified tracking works (visit site, check analytics)
- [ ] Updated privacy policy if using analytics

### Social Media
- [ ] Tested Open Graph by sharing on Facebook/LinkedIn
- [ ] Tested Twitter Card by sharing on Twitter
- [ ] Verified preview images display correctly

## Post-Launch

### Communication
- [ ] Updated README.md with live site URL
- [ ] Announced launch on social media
- [ ] Added site to portfolio/resume
- [ ] Shared with friends and colleagues

### Monitoring
- [ ] Set up Netlify notifications for failed builds
- [ ] Bookmarked Netlify dashboard
- [ ] Scheduled monthly content review

### Content Planning
- [ ] Created editorial calendar for blog posts
- [ ] Planned next portfolio project to add
- [ ] Set reminder to update CV annually

## Troubleshooting

### Build Fails
1. Check build logs in Netlify dashboard
2. Verify Hugo version matches local
3. Test build locally: `hugo --gc --minify`
4. Check for syntax errors in templates

### Site Displays Blank Page
1. Verify baseURL matches deployed domain
2. Check browser console for JavaScript errors
3. Verify public/ directory has content
4. Check Content-Security-Policy headers

### Images Not Loading
1. Confirm images are in static/images/
2. Verify paths start with /images/ (not ./images/)
3. Check browser network tab for 404s
4. Ensure images are committed to Git

### Search Not Working
1. Verify /index.json is accessible
2. Check browser console for Fuse.js errors
3. Verify CDN link in head.html is correct
4. Clear browser cache and retry

### Domain Not Resolving
1. Verify DNS records are correct
2. Wait 24-48 hours for DNS propagation
3. Use `dig yourdomain.com` to check DNS
4. Contact domain registrar support if needed

## Success Criteria

Your deployment is successful when:
- ✅ Site loads at production URL
- ✅ All pages render correctly
- ✅ Search functionality works
- ✅ Mobile layout is responsive
- ✅ HTTPS is enabled and forced
- ✅ Lighthouse score is 85+ (if measured)
- ✅ No console errors in browser
- ✅ Social media previews work

## Rollback Plan

If something goes wrong:
1. Netlify keeps all previous deploys
2. Go to Deploys tab in dashboard
3. Find last working deploy
4. Click "Publish deploy" to rollback
5. Fix issue locally, then redeploy

---

**🚀 Ready to deploy? Start with the Pre-Deployment section above!**
