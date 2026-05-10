# Suvora Frontend - Production Deployment Quick Start

## Quick Deploy to Netlify

### 1. Set Environment Variable
Before deploying, make sure to set in Netlify dashboard:
```
API_BASE_URL = https://your-backend-api.com
```

### 2. Deploy Option A: GitHub Connection
1. Push code to GitHub
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish dir: `.next`
5. Add environment variables
6. Deploy

### 3. Deploy Option B: Netlify CLI
```bash
netlify deploy --prod
```

### 4. Set Environment Variables via CLI
```bash
netlify env:set API_BASE_URL "https://your-backend-api.com"
```

## Verification Checklist
- [ ] Home page loads (no white screen)
- [ ] Page refresh doesn't show 404
- [ ] Login form works
- [ ] API calls reach backend
- [ ] Responsive on mobile
- [ ] No console errors

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| White screen | Check `API_BASE_URL` env var |
| 404 on refresh | Verify `_redirects` file exists |
| API fails | Check `API_BASE_URL` is correct |
| Images don't load | Check image paths |
| Styles missing | Hard refresh (Ctrl+Shift+R) |

## Full Documentation
See `NETLIFY_DEPLOYMENT.md` for complete guide
