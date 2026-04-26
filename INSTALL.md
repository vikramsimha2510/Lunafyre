# LunaFyre - Installation Guide

Complete step-by-step installation instructions for LunaFyre.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required
- **Node.js** (version 18 or higher)
  - Check: `node --version`
  - Download: https://nodejs.org/

- **npm** (comes with Node.js)
  - Check: `npm --version`

### Optional (but recommended)
- **Git** (for version control)
  - Check: `git --version`
  - Download: https://git-scm.com/

- **VS Code** (or your preferred code editor)
  - Download: https://code.visualstudio.com/

---

## 🚀 Installation Steps

### Step 1: Get the Project

**Option A: If you have the project files**
```bash
# Navigate to the project directory
cd lunafyre
```

**Option B: If cloning from Git**
```bash
# Clone the repository
git clone <repository-url>
cd lunafyre
```

---

### Step 2: Install Dependencies

```bash
npm install
```

**What this does:**
- Installs Vite (build tool)
- Installs Vitest (testing framework)
- Installs Lucide (icon library)
- Installs fast-check (property-based testing)
- Installs jsdom (DOM testing environment)

**Expected output:**
```
added 150 packages, and audited 151 packages in 15s

23 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

**Troubleshooting:**
- If you get permission errors, try: `sudo npm install` (Mac/Linux)
- If you get network errors, check your internet connection
- If you get version conflicts, delete `node_modules` and `package-lock.json`, then try again

---

### Step 3: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**What this does:**
- Starts Vite development server
- Opens your browser automatically
- Enables hot module replacement (instant updates)
- Watches for file changes

**Your browser should open to:** `http://localhost:3000`

---

### Step 4: Verify Installation

#### Check the Homepage
- ✅ You should see the LunaFyre hero section
- ✅ Animations should be smooth
- ✅ Navigation should be visible at the top

#### Test Theme Toggle
- ✅ Click the sun/moon icon in the navigation
- ✅ Theme should switch smoothly
- ✅ Preference should persist on page refresh

#### Test Secret Admin Panel
1. Press `Shift + Ctrl + M`
2. Enter password: `soulXitachi`
3. You should be redirected to the admin panel

#### Test Navigation
- ✅ Click through all pages (Home, Services, Portfolio, Process, Blog, Contact)
- ✅ All pages should load without errors

---

## 🧪 Run Tests (Optional)

### Run all tests once:
```bash
npm test
```

**Expected output:**
```
✓ src/tests/form.test.js (11 tests)
✓ src/tests/portfolio.test.js (10 tests)
✓ src/tests/form.pbt.test.js (8 tests)
✓ src/tests/portfolio.pbt.test.js (10 tests)
✓ src/tests/data.pbt.test.js (8 tests)

Test Files  5 passed (5)
     Tests  47 passed (47)
  Start at  10:30:00
  Duration  1.2s
```

### Run tests in watch mode:
```bash
npm run test:watch
```

This will re-run tests automatically when you change files.

---

## 📦 Build for Production (Optional)

### Create production build:
```bash
npm run build
```

**Expected output:**
```
vite v5.0.0 building for production...
✓ 150 modules transformed.
dist/index.html                   5.2 kB
dist/assets/index-a1b2c3d4.js    45.3 kB │ gzip: 15.2 kB
dist/assets/index-e5f6g7h8.css   12.1 kB │ gzip: 3.4 kB
✓ built in 2.5s
```

**What this does:**
- Minifies JavaScript and CSS
- Optimizes assets
- Creates production-ready files in `dist/` folder
- Tree-shakes unused code

### Preview production build:
```bash
npm run preview
```

Opens production build at `http://localhost:4173`

---

## 🛠️ Development Workflow

### Typical workflow:
1. Start dev server: `npm run dev`
2. Make changes to files
3. See changes instantly in browser (hot reload)
4. Run tests: `npm test`
5. Build for production: `npm run build`

### File watching:
Vite automatically watches these files:
- All `.html` files
- All `.js` files in `src/`
- All `.css` files in `src/`

Changes trigger instant browser updates (no manual refresh needed).

---

## 📁 Project Structure Overview

```
lunafyre/
├── index.html              ← Homepage
├── services.html           ← Services page
├── portfolio.html          ← Portfolio page
├── process.html            ← Process page
├── blog.html              ← Blog page
├── contact.html           ← Contact page
├── admin.html             ← Admin panel
├── package.json           ← Dependencies & scripts
├── vite.config.js         ← Vite configuration
├── vitest.config.js       ← Test configuration
├── src/
│   ├── main.js            ← Entry point
│   ├── style.css          ← All styles
│   ├── *.js               ← Feature modules
│   └── tests/             ← Test files
└── dist/                  ← Production build (after npm run build)
```

---

## 🔧 Configuration Files

### package.json
Defines dependencies and scripts:
```json
{
  "scripts": {
    "dev": "vite",              // Start dev server
    "build": "vite build",      // Build for production
    "preview": "vite preview",  // Preview production build
    "test": "vitest run",       // Run tests once
    "test:watch": "vitest"      // Run tests in watch mode
  }
}
```

### vite.config.js
Configures Vite build tool:
- Multi-page setup (all HTML files)
- Port 3000 for dev server
- Auto-open browser

### vitest.config.js
Configures testing:
- jsdom environment (for DOM testing)
- Coverage reporting
- Global test utilities

---

## 🐛 Troubleshooting

### Issue: Port 3000 already in use
**Solution:**
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- --port 3001
```

### Issue: Module not found errors
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Vite not found
**Solution:**
```bash
# Install Vite globally
npm install -g vite

# Or use npx
npx vite
```

### Issue: Tests failing
**Solution:**
```bash
# Make sure all dependencies are installed
npm install

# Clear cache
npm cache clean --force

# Reinstall
npm install
```

### Issue: Browser not opening automatically
**Solution:**
- Manually open `http://localhost:3000` in your browser
- Or disable auto-open in `vite.config.js`

### Issue: Hot reload not working
**Solution:**
- Check if files are being saved
- Restart dev server: `Ctrl+C` then `npm run dev`
- Clear browser cache

---

## 🎯 Next Steps After Installation

### 1. Explore the Site
- Visit all pages
- Try the theme toggle
- Test the contact form
- Access the admin panel (`Shift + Ctrl + M`)

### 2. Customize Content
- Use admin panel to add your projects
- Edit hero text in admin settings
- Add your blog posts

### 3. Customize Design
- Edit colors in `src/style.css`
- Change fonts
- Adjust spacing

### 4. Deploy
- See `DEPLOYMENT.md` for deployment instructions
- Recommended: Vercel or Netlify

---

## 📚 Additional Resources

### Documentation
- `README.md` - Complete project overview
- `QUICKSTART.md` - 5-minute quick start
- `DEPLOYMENT.md` - Deployment guide
- `FEATURES.md` - Feature showcase
- `PROJECT_SUMMARY.md` - Detailed breakdown

### External Resources
- [Vite Documentation](https://vitejs.dev/)
- [Vitest Documentation](https://vitest.dev/)
- [Lucide Icons](https://lucide.dev/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## ✅ Installation Checklist

Before you start developing, verify:

- [ ] Node.js 18+ installed
- [ ] npm installed
- [ ] Project dependencies installed (`npm install`)
- [ ] Dev server starts successfully (`npm run dev`)
- [ ] Homepage loads in browser
- [ ] Theme toggle works
- [ ] Admin panel accessible (`Shift + Ctrl + M`)
- [ ] All pages navigate correctly
- [ ] Tests pass (`npm test`)
- [ ] Production build works (`npm run build`)

---

## 🎉 You're Ready!

If all checks pass, you're ready to start developing with LunaFyre!

**Quick Commands Reference:**
```bash
npm run dev        # Start development
npm test           # Run tests
npm run build      # Build for production
npm run preview    # Preview production build
```

**Admin Access:**
- Keyboard: `Shift + Ctrl + M`
- Password: `soulXitachi`

---

**Need help?** Check the other documentation files or open an issue.

**Happy coding! 🔥**
