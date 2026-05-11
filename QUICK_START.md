# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: See the Magic
Scroll through the site and witness the cinematic animations, smooth scrolling, and luxury aesthetic.

---

## 📝 What You Get

### Out of the Box ✅
- ✅ Fully animated landing page
- ✅ 8 service cards with hover effects
- ✅ Masonry gallery with filters
- ✅ Timeline with counters
- ✅ Testimonial carousel
- ✅ Contact form with validation
- ✅ Smooth scrolling throughout
- ✅ Mobile-responsive design
- ✅ Production-ready code
- ✅ TypeScript support

---

## 🎨 Customization Quick Tips

### Update Your Business Info
**File**: `src/utils/constants.ts`

```typescript
export const SITE_NAME = 'YOUR BRAND NAME';
export const CONTACT = {
  PHONE: 'YOUR PHONE',
  EMAIL: 'YOUR EMAIL',
};
```

### Change Colors
**File**: `tailwind.config.js`

```javascript
colors: {
  'luxury': {
    'neon': {
      'blue': '#YOUR_COLOR',
    }
  }
}
```

### Add Services
**File**: `src/components/sections/ServicesSection.tsx`

```typescript
const services = [
  {
    id: 1,
    title: 'Your Service',
    description: 'Service description',
    icon: '🎯',
  },
  // ...
];
```

### Update Gallery
**File**: `src/components/sections/GallerySection.tsx`

```typescript
const gallery = [
  {
    id: 1,
    title: 'Your Project',
    category: 'Category',
    color: 'blue',
  },
  // ...
];
```

---

## 🌐 Deployment (Choose One)

### Option 1: Vercel (Recommended - 2 minutes)
1. Push code to GitHub
2. Go to vercel.com
3. Click "New Project"
4. Select your GitHub repo
5. Click "Deploy"
6. Done! 🎉

### Option 2: Netlify (2 minutes)
1. Build the project: `npm run build`
2. Go to netlify.com
3. Drag & drop the `out` folder
4. Done! 🎉

### Option 3: Docker (Production)
```bash
docker build -t drive-in-style .
docker run -p 3000:3000 drive-in-style
```

---

## ⚡ Performance Tips

1. **Optimize Images**
   - Keep under 500KB each
   - Use WebP format
   - Test at various sizes

2. **Enable Caching**
   - Use Vercel's automatic optimization
   - Set cache headers

3. **Monitor Performance**
   - Use Lighthouse (Chrome DevTools)
   - Target: 90+ score

---

## 🛠️ Common Tasks

### Add a New Section
1. Create file in `src/components/sections/`
2. Build component with Framer Motion
3. Add to `src/app/page.tsx`

### Connect Email Service
1. Sign up at EmailJS or SendGrid
2. Get API keys
3. Create `/api/contact` endpoint
4. Connect in ContactSection

### Add Analytics
1. Add to `_app.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

---

## 🐛 Troubleshooting

### "Module not found" error
```bash
npm install
npm run dev
```

### Animations not smooth
- Clear browser cache
- Use production build: `npm run build && npm start`
- Check for performance issues with DevTools

### White screen
- Check browser console (F12)
- Verify all imports are correct
- Try hard refresh (Ctrl+Shift+R)

---

## 📚 Documentation

- **README.md** - Project overview
- **DEVELOPER.md** - Technical details
- **Quick Start** - This file

---

## 🎯 Next Steps

1. **Customize**: Update colors, content, contact info
2. **Add Content**: Upload your gallery images
3. **Test**: Check all pages on mobile/desktop
4. **Deploy**: Choose your hosting platform
5. **Monitor**: Set up analytics

---

## 💡 Pro Tips

- Use Chrome DevTools Lighthouse for performance audits
- Test on real mobile devices
- Use placeholder images from Unsplash while developing
- Create backups before major changes
- Monitor Core Web Vitals

---

## 📞 Support

For quick help:
1. Check the documentation in repo
2. Review similar components
3. Test in development mode
4. Check browser console for errors

---

**You're all set! Build something amazing! 🚀**

For detailed info, check `README.md` and `DEVELOPER.md`
