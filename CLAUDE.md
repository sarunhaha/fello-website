# 🚀 Fello Website - Complete Development Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Quick Start](#quick-start)
3. [Architecture & Structure](#architecture--structure)
4. [Development Guide](#development-guide)
5. [Component Breakdown](#component-breakdown)
6. [Styling System](#styling-system)
7. [Assets Management](#assets-management)
8. [Customization Guide](#customization-guide)
9. [Performance Optimization](#performance-optimization)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)
12. [Future Enhancements](#future-enhancements)

---

## 🎯 Project Overview

### What is Fello?
Fello is a comprehensive community management platform designed for Thai organizations, associations, and alumni networks. It integrates with LINE for seamless communication and provides tools for member management, event organization, and community growth.

### Tech Stack
- **Framework**: React 18.2.0
- **Styling**: CSS Modules
- **Build Tool**: Create React App
- **Language**: JavaScript (ES6+)
- **Design Pattern**: Component-based architecture

### Key Features
- 📱 Fully responsive design (Desktop, Tablet, Mobile)
- 🎨 Modern UI with animations and transitions
- 🌏 Thai language interface
- ⚡ Performance optimized with lazy loading potential
- 🔧 Modular and maintainable code structure

---

## 🚀 Quick Start

### Prerequisites
```bash
# Check Node version (should be 14+)
node --version

# Check npm version (should be 6+)
npm --version
```

### Installation Steps

1. **Clone or navigate to project**
```bash
cd /Users/sarunseangsomboon/Documents/Projects/fello-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```
The app will open at `http://localhost:3001` (configured to use port 3001 to avoid conflicts)

4. **Build for production**
```bash
npm run build
```

### Available Scripts
```json
{
  "start": "PORT=3001 react-scripts start",  // Dev server on port 3001
  "build": "react-scripts build",            // Production build
  "test": "react-scripts test",              // Run tests
  "eject": "react-scripts eject"             // Eject from CRA (irreversible!)
}
```

**Note:** The project is configured to run on port 3001 instead of the default 3000. You can change this by:
- Editing the PORT value in `.env` file
- Or running with a custom port: `PORT=3002 npm start`

---

## 🏗 Architecture & Structure

### Directory Structure
```
fello-website/
│
├── public/
│   └── index.html                   # HTML template
│
├── src/
│   ├── assets/
│   │   └── images/                  # All SVG mockups
│   │       ├── logo.svg             # Main Fello logo
│   │       ├── hero-mockup.svg      # Hero section dashboard
│   │       ├── icon-*.svg           # Feature icons
│   │       ├── object-*.svg         # Partner logos
│   │       ├── mockup-*.svg         # Dashboard mockups
│   │       └── testimonial.svg      # User avatars
│   │
│   ├── App.js                       # Root component
│   ├── App.css                      # Global styles
│   ├── DesktopCouponMainPage.js     # Main landing page
│   ├── DesktopCouponMainPage.module.css  # Component styles
│   ├── index.js                     # Entry point
│   └── index.css                    # Base styles
│
├── package.json                     # Dependencies & scripts
├── README.md                        # Basic documentation
└── CLAUDE.md                        # This file - detailed guide
```

### Component Hierarchy
```
App
└── DesktopCouponMainPage
    ├── Header (Navigation)
    ├── Hero Section
    ├── Partners Logos
    ├── Features Section
    ├── Stats/Facts
    ├── Services Grid
    ├── Testimonials
    └── Footer
```

---

## 💻 Development Guide

### Component Structure

**DesktopCouponMainPage.js** - Main component containing:
```javascript
// Import pattern used
import { FunctionComponent, useCallback } from 'react';
import styles from './DesktopCouponMainPage.module.css';
import [images] from './assets/images/[name].svg';

// Component structure
const DesktopCouponMainPage = () => {
  // Event handlers
  const onPricingPlanTextClick = useCallback(() => {
    // Handle navigation
  }, []);

  return (
    // JSX structure with className={styles.className}
  );
};
```

### Key Sections Breakdown

1. **Header Navigation**
   - Logo display
   - Menu items: Pricing Plan, Contact
   - CTA button: "เริ่มใช้งานฟรี 30 วัน"

2. **Hero Section**
   - Main headline (48px font)
   - Subheadline description
   - Primary CTA button
   - Hero mockup image

3. **Social Proof**
   - 6 partner/client logos
   - Hover effects for engagement

4. **Features Section**
   - 3 numbered feature points
   - Visual mockups on the right
   - Progressive disclosure pattern

5. **Stats Section**
   - 3 key metrics (10,000+ users, 99% uptime, 4.9 rating)
   - Purple background for contrast

6. **Services Grid**
   - 6 service cards in 3x2 grid
   - Icon + title + description pattern
   - Hover elevation effects

7. **Testimonials**
   - 3 customer quotes
   - Avatar + quote + attribution

8. **Footer**
   - Company tagline
   - Social media links
   - Copyright information

---

## 🎨 Styling System

### CSS Module Approach

**Benefits:**
- Local scope prevents conflicts
- Explicit dependencies
- Dead code elimination
- Minification in production

### Design Tokens
```css
/* Color Palette */
--primary: #4F46E5;        /* Indigo */
--primary-hover: #4338CA;  /* Darker indigo */
--text-primary: #111827;   /* Near black */
--text-secondary: #6B7280; /* Gray */
--bg-light: #F9FAFB;       /* Light gray */
--bg-white: #FFFFFF;       /* Pure white */

/* Spacing System */
--spacing-xs: 8px;
--spacing-sm: 16px;
--spacing-md: 24px;
--spacing-lg: 32px;
--spacing-xl: 48px;
--spacing-2xl: 80px;

/* Typography */
--font-primary: 'Inter', -apple-system, sans-serif;
--font-size-hero: 48px;
--font-size-heading: 40px;
--font-size-subheading: 20px;
--font-size-body: 18px;
--font-size-small: 14px;
```

### Responsive Breakpoints
```css
/* Desktop First Approach */
@media (max-width: 1200px) { /* Laptop */ }
@media (max-width: 768px)  { /* Tablet */ }
@media (max-width: 480px)  { /* Mobile */ }
```

### Animation Classes
```css
/* Fade In Animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Hover Effects */
.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
```

---

## 🖼 Assets Management

### Current Mockup Images

| File | Purpose | Dimensions | Customization Notes |
|------|---------|------------|-------------------|
| logo.svg | Main brand logo | 120x40 | Replace with actual logo |
| hero-mockup.svg | Dashboard preview | 600x400 | Replace with actual screenshot |
| icon-members.svg | Members feature | 60x60 | Use brand colors |
| icon-event.svg | Events feature | 60x60 | Use brand colors |
| icon-message.svg | Messaging feature | 60x60 | Use brand colors |
| icon-line.svg | LINE social icon | 24x24 | Official LINE logo |
| object-[1-6].svg | Partner logos | 100x100 | Replace with real logos |
| mockup-dashboard.svg | Dashboard view | 400x300 | Replace with screenshots |
| mockup-event.svg | Event view | 300x200 | Replace with screenshots |
| testimonial.svg | User avatars | 80x80 | Replace with real photos |

### Image Replacement Guide

1. **Prepare new images**
   - Use same dimensions or adjust CSS
   - Optimize for web (use TinyPNG/SVGO)
   - Keep file names consistent

2. **Replace in folder**
```bash
# Navigate to images folder
cd src/assets/images/

# Replace files (keep same names)
cp ~/new-images/logo.png logo.svg
```

3. **Update imports if changing format**
```javascript
// If changing from SVG to PNG
import logoImage from './assets/images/logo.png';
```

---

## 🔧 Customization Guide

### 1. Changing Colors

Edit in `DesktopCouponMainPage.module.css`:
```css
/* Primary brand color */
.button {
  background: #4F46E5; /* Change this */
}

/* Text colors */
.manageYourProjects {
  color: #111827; /* Change this */
}
```

### 2. Updating Content

Edit text in `DesktopCouponMainPage.js`:
```javascript
// Change hero text
<p className={styles.p}>Your new headline here</p>

// Change descriptions
<div className={styles.withLotsOf}>Your description here</div>
```

### 3. Adding New Sections

```javascript
// Add after existing sections
<div className={styles.newSection}>
  <h2>New Feature</h2>
  <p>Description</p>
</div>
```

### 4. Modifying Layout

```css
/* Change from 3 columns to 2 */
.frameParent3 {
  grid-template-columns: repeat(2, 1fr); /* was 3 */
}
```

### 5. Adding Interactions

```javascript
// Add click handlers
const handleButtonClick = useCallback(() => {
  // Your logic here
  window.location.href = '/signup';
}, []);

// Apply to element
<div onClick={handleButtonClick}>Click me</div>
```

---

## ⚡ Performance Optimization

### Current Optimizations
- CSS Modules for smaller bundle
- SVG images for scalability
- Responsive images consideration
- CSS animations over JS

### Recommended Improvements

1. **Code Splitting**
```javascript
// Lazy load heavy components
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

// Use with Suspense
<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>
```

2. **Image Optimization**
```javascript
// Implement lazy loading
const LazyImage = ({ src, alt }) => {
  const [imageSrc, setImageSrc] = useState(placeholder);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setImageSrc(src);
  }, [src]);

  return <img src={imageSrc} alt={alt} />;
};
```

3. **Bundle Analysis**
```bash
# Install analyzer
npm install --save-dev webpack-bundle-analyzer

# Add to package.json
"analyze": "source-map-explorer 'build/static/js/*.js'"
```

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
```

### Netlify
```bash
# Build first
npm run build

# Drag 'build' folder to Netlify
```

### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json
"homepage": "https://username.github.io/fello-website",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

### Traditional Hosting
```bash
# Build
npm run build

# Upload 'build' folder contents to server via FTP/SFTP
```

---

## 🔍 Troubleshooting

### Common Issues & Solutions

**1. Port conflicts**
```bash
# Default port is 3001 (configured in .env and package.json)
# If 3001 is also in use:

# Option 1: Edit .env file
# Change PORT=3001 to PORT=3002

# Option 2: Run with custom port
PORT=3002 npm start

# Option 3: Kill process on specific port
lsof -ti:3001 | xargs kill -9
```

**2. Module not found errors**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**3. Images not loading**
```javascript
// Check import path
import logo from './assets/images/logo.svg'; // Correct
import logo from 'assets/images/logo.svg';  // Wrong (missing ./)
```

**4. CSS not applying**
```javascript
// Check className syntax
className={styles.button}  // Correct
className="button"         // Wrong for CSS modules
```

**5. Build fails**
```bash
# Check for errors
npm run build

# Common fixes:
# - Remove unused imports
# - Fix any TypeScript/PropTypes errors
# - Ensure all images exist
```

---

## 🚀 Future Enhancements

### Phase 1 - Foundation
- [x] Basic landing page
- [x] Responsive design
- [x] Thai language support
- [ ] Analytics integration (Google Analytics)
- [ ] SEO optimization
- [ ] Loading animations

### Phase 2 - Interactivity
- [ ] Smooth scroll navigation
- [ ] Form validation for contact
- [ ] Newsletter subscription
- [ ] Interactive pricing calculator
- [ ] Live chat widget

### Phase 3 - Advanced Features
- [ ] Multi-language support (EN/TH)
- [ ] Dark mode toggle
- [ ] Progressive Web App (PWA)
- [ ] Backend API integration
- [ ] User dashboard preview
- [ ] A/B testing framework

### Phase 4 - Scale
- [ ] Component library (Storybook)
- [ ] Unit tests (Jest/React Testing Library)
- [ ] E2E tests (Cypress)
- [ ] CI/CD pipeline
- [ ] Performance monitoring
- [ ] Error tracking (Sentry)

---

## 📝 Development Best Practices

### Code Style
1. Use functional components with hooks
2. Keep components small and focused
3. Extract reusable logic into custom hooks
4. Use semantic HTML elements
5. Follow consistent naming conventions

### Git Workflow
```bash
# Feature branch
git checkout -b feature/new-section

# Commit with clear messages
git add .
git commit -m "feat: add testimonials section"

# Push and create PR
git push origin feature/new-section
```

### Testing Checklist
- [ ] Desktop (1920x1080, 1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667, 390x844)
- [ ] Cross-browser (Chrome, Firefox, Safari, Edge)
- [ ] Accessibility (keyboard navigation, screen readers)
- [ ] Performance (Lighthouse score > 90)

---

## 📚 Resources

### Documentation
- [React Docs](https://react.dev/)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [Create React App](https://create-react-app.dev/)

### Design Resources
- [Tailwind Color Palette](https://tailwindcss.com/docs/customizing-colors)
- [Heroicons](https://heroicons.com/)
- [Undraw Illustrations](https://undraw.co/)

### Thai Language Resources
- [Thai Web Fonts](https://fonts.google.com/?subset=thai)
- [Thai UI Guidelines](https://www.thaibrowser.info/)

---

## 🤝 Support & Contact

### For Development Issues
1. Check this documentation first
2. Review error messages carefully
3. Search for similar issues online
4. Create detailed bug reports

### Project Information
- **Created**: September 22, 2025
- **Framework**: React 18.2.0
- **Author**: Development Team
- **License**: Private

---

## ✅ Quick Checklist for New Developers

### Day 1
- [ ] Read this entire document
- [ ] Run `npm install`
- [ ] Start dev server with `npm start`
- [ ] Familiarize with file structure
- [ ] Make a small text change and see it update

### Week 1
- [ ] Understand component structure
- [ ] Learn CSS modules pattern
- [ ] Replace one mockup image
- [ ] Add a new section
- [ ] Test responsive design

### Month 1
- [ ] Implement one new feature
- [ ] Optimize performance
- [ ] Set up deployment
- [ ] Create reusable components
- [ ] Document your changes

---

## 💡 Pro Tips

1. **Use React DevTools** for debugging component hierarchy
2. **Enable CSS source maps** in Chrome DevTools for easier styling
3. **Use Prettier** for consistent code formatting
4. **Install ESLint** for catching errors early
5. **Use React.memo()** for expensive components
6. **Implement error boundaries** for better error handling
7. **Use environment variables** for API keys
8. **Keep bundle size under 200KB** for optimal performance
9. **Test on real devices**, not just browser DevTools
10. **Document as you code**, not after

---

## 🎯 Final Notes

This project is set up for rapid development and easy customization. The modular structure allows for quick iterations and A/B testing. All mockup images are intentionally simple to allow for easy replacement with actual brand assets.

Remember: Good code is code that others (including future you) can understand and modify easily. Keep it simple, keep it clean, keep it documented.

**Happy Coding! 🚀**