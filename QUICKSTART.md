# LunaFyre - Quick Start Guide

Get up and running with LunaFyre in under 5 minutes.

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The site will open at `http://localhost:3000`

## 🎯 What to Explore First

### 1. Homepage
- Visit `http://localhost:3000`
- See the animated hero section with glowing effects
- Scroll to see reveal animations
- Try the theme toggle (sun/moon icon in nav)

### 2. Portfolio Page
- Click "Portfolio" in navigation
- Use the filter buttons (All, Web, Branding, Products)
- Hover over project cards to see overlays

### 3. Contact Form
- Click "Contact" in navigation
- Try submitting with invalid data to see validation
- Fill out correctly to see success animation

### 4. Secret Admin Panel 🔐
**This is the coolest feature!**

1. Press `Shift + Ctrl + M` on any page
2. Enter password: `soulXitachi`
3. Explore the admin dashboard:
   - Add/edit/delete portfolio projects
   - Manage blog posts
   - Update site settings

All changes persist in localStorage!

## 🎨 Customization Quick Tips

### Change Brand Colors
Edit `src/style.css` line 10-15:
```css
--color-primary: #FF4D00;    /* Your primary color */
--color-secondary: #FFB800;  /* Your secondary color */
--color-accent: #7B61FF;     /* Your accent color */
```

### Add Your Own Projects
Two ways:
1. **Via Admin Panel** (recommended): Use the secret admin panel
2. **Via Code**: Edit `src/data.js` and add to the `projects` array

### Change Hero Text
Two ways:
1. **Via Admin Panel**: Settings tab in admin
2. **Via Code**: Edit `index.html` lines with hero content

## 🧪 Run Tests
```bash
npm test
```

See all unit tests and property-based tests pass!

## 📦 Build for Production
```bash
npm run build
```

Output will be in `dist/` folder, ready to deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

## 🎓 Learning the Codebase

### Key Files to Understand
1. **`src/main.js`** - Entry point, initializes everything
2. **`src/data.js`** - Data management with localStorage
3. **`src/admin.js`** - Admin panel logic
4. **`src/secret.js`** - Secret panel unlock mechanism
5. **`src/style.css`** - Complete design system

### Architecture Pattern
- **Modular JS**: Each feature in its own file
- **Data Layer**: Centralized in `data.js` with localStorage
- **No Framework**: Pure vanilla JS for maximum performance
- **CSS Variables**: Easy theming and customization

## 🐛 Troubleshooting

### Icons Not Showing?
Make sure you ran `npm install` - Lucide icons are a dependency.

### Admin Panel Not Opening?
- Make sure you're pressing `Shift + Ctrl + M` (not Cmd on Mac)
- Try refreshing the page
- Check browser console for errors

### Styles Look Broken?
- Clear browser cache
- Make sure Vite dev server is running
- Check for CSS syntax errors in `src/style.css`

### Tests Failing?
- Run `npm install` to ensure all dev dependencies are installed
- Check Node.js version (18+ required)

## 🚢 Deployment Checklist

Before deploying to production:

- [ ] Change admin password in `src/secret.js`
- [ ] Update contact email in `contact.html`
- [ ] Add real social media links in footer
- [ ] Replace placeholder project data with real projects
- [ ] Test on mobile devices
- [ ] Run `npm run build` and test the production build
- [ ] Set up analytics (Google Analytics, Plausible, etc.)
- [ ] Configure domain and SSL certificate

## 📚 Next Steps

1. **Customize Content**: Replace all placeholder text with your brand
2. **Add Real Projects**: Use admin panel to add your portfolio
3. **Write Blog Posts**: Add your first blog post via admin
4. **Connect Form**: Integrate contact form with email service (FormSpree, Netlify Forms, etc.)
5. **Add Analytics**: Track visitors and conversions
6. **SEO Optimization**: Add meta tags, sitemap, robots.txt

## 💡 Pro Tips

- **Theme Toggle**: Users' theme preference is saved in localStorage
- **Admin Session**: Lasts 24 hours, no need to re-login constantly
- **Mobile Menu**: Hamburger menu appears on screens < 768px
- **Smooth Scroll**: All anchor links have smooth scrolling
- **Keyboard Accessible**: Try navigating with Tab key

## 🆘 Need Help?

Check the full `README.md` for detailed documentation.

---

**Happy building! 🔥**

*Remember: Press `Shift + Ctrl + M` and use password `soulXitachi` to access the admin panel!*
