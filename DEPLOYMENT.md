# LunaFyre - Deployment Guide

Complete guide for deploying LunaFyre to various hosting platforms.

## 🚀 Pre-Deployment Checklist

Before deploying, ensure you've completed these steps:

### 1. Security & Configuration
- [ ] Change admin password in `src/secret.js`
- [ ] Update contact email in `contact.html`
- [ ] Remove or secure any sensitive data
- [ ] Test the production build locally

### 2. Content Updates
- [ ] Replace all placeholder content with real data
- [ ] Add real portfolio projects via admin panel
- [ ] Update social media links in footer
- [ ] Verify all internal links work correctly

### 3. Testing
- [ ] Run `npm test` - all tests should pass
- [ ] Test on multiple browsers (Chrome, Firefox, Safari)
- [ ] Test on mobile devices
- [ ] Verify admin panel works correctly
- [ ] Test contact form validation

### 4. Build Production Version
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 📦 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Zero configuration for Vite projects
- Automatic HTTPS
- Global CDN
- Free tier available

**Steps:**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts:
   - Link to existing project or create new
   - Confirm settings
   - Deploy!

**Or use Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel auto-detects Vite
4. Click "Deploy"

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

---

### Option 2: Netlify

**Why Netlify?**
- Simple drag-and-drop deployment
- Form handling built-in
- Free tier with custom domains

**Steps:**

1. Build the project:
```bash
npm run build
```

2. **Via Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

3. **Via Netlify Dashboard:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist/` folder
   - Or connect your Git repository

**Netlify Configuration:**

Create `netlify.toml` in project root:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Form Integration:**
Update contact form in `contact.html`:
```html
<form data-contact-form netlify>
  <!-- Netlify will handle form submissions -->
</form>
```

---

### Option 3: GitHub Pages

**Why GitHub Pages?**
- Free hosting for public repositories
- Easy integration with GitHub
- Custom domain support

**Steps:**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/lunafyre"
}
```

3. Deploy:
```bash
npm run deploy
```

4. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Select `gh-pages` branch
   - Save

**Custom Domain:**
- Add `CNAME` file to `public/` folder with your domain
- Update DNS records to point to GitHub Pages

---

### Option 4: Cloudflare Pages

**Why Cloudflare Pages?**
- Blazing fast global CDN
- Unlimited bandwidth
- Free SSL

**Steps:**

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect your Git repository
3. Configure build settings:
   - Build command: `npm run build`
   - Build output: `dist`
4. Deploy!

---

### Option 5: AWS S3 + CloudFront

**Why AWS?**
- Enterprise-grade infrastructure
- Full control over configuration
- Scalable for high traffic

**Steps:**

1. Build the project:
```bash
npm run build
```

2. Create S3 bucket:
```bash
aws s3 mb s3://lunafyre-website
```

3. Upload files:
```bash
aws s3 sync dist/ s3://lunafyre-website --delete
```

4. Enable static website hosting:
```bash
aws s3 website s3://lunafyre-website --index-document index.html
```

5. Set up CloudFront distribution for HTTPS and CDN

---

## 🔧 Post-Deployment Configuration

### 1. Set Up Analytics

**Google Analytics:**
Add to `<head>` of all HTML files:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

**Plausible (Privacy-friendly):**
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

### 2. Connect Contact Form

**Option A: FormSpree**
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <!-- Your form fields -->
</form>
```

**Option B: Netlify Forms**
Add `netlify` attribute to form tag (if using Netlify)

**Option C: Custom Backend**
Update `src/form.js` `submitForm()` function to POST to your API

### 3. Set Up Custom Domain

**DNS Configuration:**
```
Type    Name    Value
A       @       [Your hosting IP]
CNAME   www     [Your hosting domain]
```

**SSL Certificate:**
Most modern hosts (Vercel, Netlify, Cloudflare) provide automatic SSL.

### 4. SEO Optimization

**Add to each HTML file:**
```html
<meta name="description" content="Your page description">
<meta property="og:title" content="LunaFyre - Ignite the Impossible">
<meta property="og:description" content="Your description">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
```

**Create `robots.txt` in `public/` folder:**
```
User-agent: *
Allow: /
Disallow: /admin.html

Sitemap: https://yourdomain.com/sitemap.xml
```

**Create `sitemap.xml`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/services.html</loc>
    <priority>0.8</priority>
  </url>
  <!-- Add all pages -->
</urlset>
```

## 🔒 Security Best Practices

### 1. Admin Panel Security

**Production Recommendations:**
- Implement proper authentication (OAuth, JWT)
- Use environment variables for sensitive data
- Add rate limiting to prevent brute force
- Consider moving admin to a separate subdomain

**Quick Fix for Now:**
Change password in `src/secret.js` to something unique and strong.

### 2. Content Security Policy

Add to HTML `<head>`:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;">
```

### 3. HTTPS Only

Ensure your hosting provider enforces HTTPS. Add redirect rule if needed.

## 📊 Monitoring & Maintenance

### Performance Monitoring
- Use [PageSpeed Insights](https://pagespeed.web.dev/)
- Monitor with [GTmetrix](https://gtmetrix.com/)
- Set up [Uptime Robot](https://uptimerobot.com/) for downtime alerts

### Regular Updates
```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Backup Strategy
- Keep Git repository up to date
- Export localStorage data from admin panel regularly
- Consider database backup if you add backend

## 🚨 Troubleshooting

### Issue: 404 on Page Refresh
**Solution:** Configure server to redirect all routes to `index.html`

For Netlify, add to `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Issue: Assets Not Loading
**Solution:** Check base path in `vite.config.js`:
```javascript
export default defineConfig({
  base: '/', // or '/your-subdirectory/' if not at root
})
```

### Issue: Admin Panel Not Working
**Solution:** 
- Check browser console for errors
- Verify localStorage is enabled
- Clear browser cache and try again

## 📈 Scaling Considerations

### High Traffic Optimization
1. Enable CDN (most hosts include this)
2. Implement lazy loading for images
3. Add service worker for offline support
4. Consider moving to a database for admin data

### Adding Backend
When you outgrow localStorage:
1. Set up a backend API (Node.js, Python, etc.)
2. Replace localStorage calls with API calls
3. Add proper authentication
4. Implement database (PostgreSQL, MongoDB, etc.)

## ✅ Deployment Verification

After deployment, verify:
- [ ] All pages load correctly
- [ ] Navigation works on all pages
- [ ] Theme toggle works
- [ ] Contact form validation works
- [ ] Admin panel accessible (test the secret key)
- [ ] Mobile responsive on real devices
- [ ] HTTPS is working
- [ ] Custom domain resolves correctly
- [ ] Analytics tracking works

## 🎉 You're Live!

Congratulations! Your LunaFyre website is now live.

**Next Steps:**
1. Share your website URL
2. Monitor analytics
3. Gather user feedback
4. Iterate and improve

---

**Need help?** Check the main README.md or open an issue.

**Happy deploying! 🚀🔥**
