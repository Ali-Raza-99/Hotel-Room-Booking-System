# Suvora Frontend - Netlify Deployment Guide

## Overview
This is a Next.js 13 frontend application for the Suvora Hotel Room Booking System, optimized for deployment on Netlify.

## Prerequisites
- Node.js 18.17.0 or higher
- npm or yarn package manager
- Netlify account (https://www.netlify.com/)
- Git repository

## Project Structure
```
frontend/
├── pages/              # Next.js pages
├── components/         # React components
├── utils/              # Utility functions
├── styles/             # Global styles
├── hooks/              # Custom React hooks
├── store/              # Redux store configuration
├── public/             # Static assets
├── next.config.js      # Next.js configuration
├── netlify.toml        # Netlify deployment config
├── _redirects          # URL redirects for SPA routing
└── .env.example        # Environment variables example
```

## Pre-Deployment Checklist

### 1. Update API Configuration
- [ ] Update `API_BASE_URL` in Netlify environment variables
- [ ] Verify API endpoint is publicly accessible
- [ ] Test API authentication (if required)
- [ ] Verify CORS headers are properly configured on backend

### 2. Environment Variables
Copy `.env.example` to `.env.local` locally and set:
```bash
cp .env.example .env.local
```

Required variables:
- `API_BASE_URL`: Your backend API URL (e.g., https://api.yourdomain.com)

Optional variables:
- `NEXT_PUBLIC_APP_NAME`: Application name (defaults to 'Suvora')
- `NEXT_PUBLIC_ANALYTICS_ID`: Analytics tracking ID
- `SENTRY_DSN`: Error tracking URL

### 3. Build Verification
Test the build locally:
```bash
npm install
npm run build
npm run start
```

Visit `http://localhost:3000` and verify:
- [ ] Home page loads without white screen
- [ ] Navigation links work correctly
- [ ] Page refreshes don't cause 404 errors
- [ ] Login/Registration forms load properly
- [ ] API calls reach the backend

## Deployment Steps

### Method 1: GitHub Integration (Recommended)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Prepare Suvora frontend for Netlify deployment"
   git push origin main
   ```

2. **Connect Netlify to GitHub**
   - Go to https://app.netlify.com/
   - Click "Connect a Git repository"
   - Select "GitHub" as provider
   - Authorize Netlify to access your GitHub account
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18.17.0

4. **Set Environment Variables**
   In Netlify dashboard:
   - Go to Site settings → Build & deploy → Environment
   - Add `API_BASE_URL` with your backend URL
   - Add any other required variables

5. **Deploy**
   - Click "Deploy site"
   - Monitor the build process
   - Check the deployment logs for errors

### Method 2: Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Link your local project**
   ```bash
   netlify link
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Configure environment variables**
   ```bash
   netlify env:set API_BASE_URL "https://your-api-url.com"
   ```

## Post-Deployment Testing

### Functional Tests
- [ ] Visit homepage - should load without white screen
- [ ] Navigate to Rooms page - verify room list loads
- [ ] Refresh any page - should not get 404 error
- [ ] Click navbar links - should navigate correctly
- [ ] Login with test account - should redirect to profile
- [ ] Test logout - should return to home

### Performance Tests
- [ ] Check Core Web Vitals in Lighthouse
- [ ] Verify images load quickly
- [ ] Check for console errors (F12)
- [ ] Test on mobile device
- [ ] Test on different browsers (Chrome, Firefox, Safari)

### API Integration Tests
- [ ] Verify API calls are reaching the backend
- [ ] Check response times
- [ ] Test authentication flows
- [ ] Verify error handling displays properly
- [ ] Check network requests in Dev Tools

### Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile browsers

## Configuration Files Explained

### netlify.toml
- **Build settings**: Specifies build command and publish directory
- **Redirects**: Handles SPA routing (/* → /index.html)
- **Headers**: Security headers and caching rules
- **Environment**: Node version configuration

### _redirects
- SPA fallback routing for client-side navigation
- Alternative to netlify.toml redirects

### next.config.js
- **reactStrictMode**: Strict development checks
- **publicRuntimeConfig**: Client-side accessible variables
- **Image optimization**: Handles remote images
- **Headers**: CORS configuration
- **Rewrites**: API routing rules

## Troubleshooting

### White Screen / Blank Page
**Symptoms**: Page loads but shows nothing
**Solutions**:
1. Check browser console (F12) for errors
2. Verify `API_BASE_URL` is correctly set
3. Check network tab for failed API calls
4. Verify `.next` folder exists in build
5. Check build logs in Netlify dashboard

### 404 Errors on Page Refresh
**Symptoms**: Refreshing a page shows 404
**Solutions**:
1. Verify `_redirects` file is present
2. Verify `netlify.toml` redirects are configured
3. Check publishing directory is `.next`
4. Rebuild and redeploy site

### API Connection Failures
**Symptoms**: API calls fail, CORS errors in console
**Solutions**:
1. Verify `API_BASE_URL` environment variable is set
2. Check backend API is accessible publicly
3. Verify CORS headers on backend
4. Test API endpoint directly in browser
5. Check network requests in Dev Tools

### Styling Issues / CSS Not Loading
**Symptoms**: Page loads but styling is missing
**Solutions**:
1. Check CSS cache headers
2. Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R)
3. Clear Netlify cache in dashboard
4. Verify CSS files are in `.next` directory
5. Check for CSS import errors in console

### Redux State Not Persisting
**Symptoms**: Redux state clears on refresh
**Solutions**:
1. Verify `redux-persist` is properly configured
2. Check localStorage is enabled in browser
3. Clear browser cache and try again
4. Check browser console for storage errors

### Build Failures
**Symptoms**: Deployment fails, build errors in logs
**Solutions**:
1. Check all dependencies are in package.json
2. Verify Node version matches (18.17.0+)
3. Run `npm run build` locally to reproduce
4. Fix any TypeScript or linting errors
5. Check for missing environment variables

### Images Not Loading
**Symptoms**: Image placeholders show but not actual images
**Solutions**:
1. Verify image paths are correct
2. Check image paths in `next.config.js`
3. Test image URLs directly
4. Verify Next.js Image optimization settings
5. Check image file types are supported

## Environment Variables Reference

```bash
# Required
API_BASE_URL=https://api.yourdomain.com

# Optional
NODE_ENV=production
NEXT_PUBLIC_APP_NAME=Suvora

# Analytics (if used)
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id

# Error Tracking (if used)
SENTRY_DSN=https://your-sentry-url@sentry.io/project-id

# Contact Information (if used)
NEXT_PUBLIC_SUPPORT_EMAIL=support@suvora.com
NEXT_PUBLIC_CONTACT_PHONE=+1-800-SUVORA
```

## Performance Optimization

### Already Configured
- ✅ Next.js 13 with SWC compiler (faster builds)
- ✅ Image optimization
- ✅ CSS-in-JS with styled-components
- ✅ Redux for state management
- ✅ Lazy loading components (React.lazy)

### Additional Recommendations
- Monitor Core Web Vitals in Netlify Analytics
- Use Lighthouse for performance audits
- Enable Netlify's built-in caching
- Consider using CDN for assets
- Implement progressive image loading

## Monitoring & Logging

### Netlify Dashboard
- Monitor deployment history
- View build logs
- Check site analytics
- Monitor performance metrics

### Application Logging
- Check browser console (F12)
- Use Redux DevTools for state debugging
- Monitor network requests
- Use Sentry for production error tracking (if configured)

## Common Mistakes to Avoid

1. ❌ Not updating `API_BASE_URL` for production
2. ❌ Hardcoding API URLs instead of using environment variables
3. ❌ Not testing page refreshes locally before deployment
4. ❌ Forgetting to add `_redirects` or `netlify.toml`
5. ❌ Not setting correct Node version in build settings
6. ❌ Committing `.env.local` to git
7. ❌ Not testing on mobile devices
8. ❌ Assuming same API works for dev and production
9. ❌ Not clearing cache after fixes
10. ❌ Not monitoring application errors in production

## Rollback Procedure

If deployment causes issues:

1. Go to Netlify dashboard
2. Click "Deploys"
3. Select previous successful deployment
4. Click "Publish deploy"
5. Site will immediately revert to previous version

## Support & Resources

- Next.js Documentation: https://nextjs.org/docs
- Netlify Documentation: https://docs.netlify.com/
- Ant Design: https://ant.design/
- Redux: https://redux.js.org/
- Axios: https://axios-http.com/

## Additional Notes

- This app is a Next.js 13 application optimized for Netlify
- All environment-specific configurations should be done via Netlify UI
- The `_redirects` file handles SPA routing for client-side navigation
- Static assets are cached aggressively for better performance
- API calls are proxied to your backend URL set in environment variables

---

**Last Updated**: 2024
**Application Name**: Suvora
**Version**: v0.0.1
