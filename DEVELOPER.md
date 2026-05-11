# DRIVE IN STYLE - Developer Guide

## Architecture Overview

This is a Next.js 15 application with a focus on high-performance animations and luxury aesthetics. The site is built with the following principles:

1. **Component-Driven** - Reusable, isolated components
2. **Animation-First** - Every interaction is carefully choreographed
3. **Performance-Optimized** - GPU-accelerated animations, lazy loading
4. **Type-Safe** - Full TypeScript support throughout
5. **Accessible** - WCAG compliant with reduced motion support

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with global setup
│   ├── page.tsx            # Home page (combines all sections)
│   └── globals.css         # Global styles and keyframe animations
├── components/
│   ├── LoadingScreen.tsx   # Animated loading overlay
│   ├── Footer.tsx          # Footer component
│   ├── providers/
│   │   └── SmoothScroll.tsx # Lenis integration
│   └── sections/
│       ├── HeroSection.tsx
│       ├── ServicesSection.tsx
│       ├── GallerySection.tsx
│       ├── AboutSection.tsx
│       ├── TestimonialsSection.tsx
│       └── ContactSection.tsx
├── hooks/
│   ├── useAnimations.ts    # GSAP + Framer Motion hooks
│   └── useMouseEffects.ts  # Mouse interaction hooks
├── utils/
│   ├── animations.ts       # Animation constants and helpers
│   └── constants.ts        # App-wide constants
└── public/
    └── (images, fonts, etc.)
```

## Key Concepts

### 1. Animation Architecture

All animations follow a consistent pattern:

```typescript
// Scroll-triggered reveal
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  Content
</motion.div>
```

### 2. Custom Hooks Pattern

Animation logic is encapsulated in custom hooks for reusability:

```typescript
const ref = useRevealAnimation();
// Element will animate on scroll
<div ref={ref}>Content</div>
```

### 3. Color System

Colors are defined in `tailwind.config.js` and accessible via class names:

```jsx
className="bg-luxury-neon-blue text-luxury-accent-white"
```

### 4. Responsive Design

Uses Tailwind's responsive prefixes:

```jsx
<h1 className="text-4xl md:text-6xl lg:text-8xl">
  Responsive Heading
</h1>
```

## Common Patterns

### Hero Pattern

```typescript
export default function MySection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background Animation */}
      <motion.div
        animate={{ /* animation */ }}
        className="absolute inset-0"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial="..." whileInView="...">
          <h2>Section Title</h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid">
          {/* Items */}
        </div>
      </div>
    </section>
  );
}
```

### Card Pattern

```typescript
function Card({ data, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-dark p-6 rounded-lg hover-lift"
    >
      {/* Content */}
    </motion.div>
  );
}
```

## Adding New Sections

To add a new section:

1. Create a new file in `src/components/sections/`
2. Follow the existing pattern with imports
3. Use `motion` from Framer Motion for animations
4. Add to `src/app/page.tsx`

Example:

```typescript
'use client';

import { motion } from 'framer-motion';

export default function NewSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 bg-luxury-dark">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Your content */}
      </div>
    </section>
  );
}
```

## Adding New Components

Reusable components go in `src/components/`:

```typescript
'use client';

import { motion } from 'framer-motion';

interface Props {
  title: string;
  description: string;
}

export default function CustomComponent({ title, description }: Props) {
  return (
    <motion.div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
}
```

## Animation Guidelines

### Scroll Animations

Use `whileInView` for viewport-triggered animations:

```typescript
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
```

### Hover Effects

Use `whileHover` for interactive feedback:

```typescript
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

### Continuous Animations

Use `animate` with `repeat: Infinity` for continuous effects:

```typescript
animate={{ rotate: 360 }}
transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
```

### Staggered Animations

Use `transition.staggerChildren` for sequential animations:

```typescript
const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};
```

## Performance Tips

1. **Use GPU Acceleration**
   ```jsx
   className="gpu-accelerated" // has transform: translateZ(0)
   ```

2. **Lazy Load Components**
   ```typescript
   dynamic(() => import('@/components/sections/HeavySection'), {
     loading: () => <div>Loading...</div>,
   });
   ```

3. **Optimize Images**
   - Use Next.js Image component
   - Use WebP/AVIF formats
   - Set width/height props

4. **Avoid Excessive Animations**
   - Don't animate every element
   - Use `prefers-reduced-motion` media query
   - Limit simultaneous animations

5. **Memoize Components**
   ```typescript
   const MemoizedComponent = memo(Component);
   ```

## Styling Guidelines

### CSS Classes to Use

- **Glass Effect**: `glass-dark` or `glass`
- **Glow Effects**: `glow-neon-blue`, `glow-neon-purple`
- **Hover Lift**: `hover-lift`
- **GPU Acceleration**: `gpu-accelerated`
- **Text Styles**: `gradient-text`, `glow-text`

### Custom CSS

Global CSS is in `src/app/globals.css`. Add component-specific styles there if needed.

## Theming

The site uses a dark luxury theme. To change:

1. Edit `tailwind.config.js` `colors` section
2. Update `src/app/globals.css` CSS variables
3. Test across all sections

## Accessibility

The site includes:

- Reduced motion support via `prefers-reduced-motion`
- Proper heading hierarchy
- Color contrast compliance
- Keyboard navigation support
- ARIA labels where appropriate

## Testing Checklist

- [ ] All pages load without errors
- [ ] Animations run smoothly (60fps)
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] No console errors
- [ ] Images load correctly
- [ ] Forms submit properly
- [ ] Links work correctly
- [ ] Accessibility features work

## Deployment Checklist

1. Update contact information
2. Update social media links
3. Add real images to gallery
4. Configure email service
5. Update meta tags
6. Set up analytics
7. Configure CDN
8. Test production build

## Useful Commands

```bash
# Development
npm run dev

# Build
npm run build

# Production server
npm start

# Linting
npm run lint

# Type checking
npx tsc --noEmit
```

## Troubleshooting

### Animations Not Working
- Check if component is wrapped with `<motion>`
- Verify `initial` and animation props
- Check z-index conflicts

### Scrolling Issues
- Verify Lenis is initialized
- Check overflow properties
- Test on different browsers

### Performance Issues
- Use React DevTools Profiler
- Check animation FPS
- Reduce animation complexity
- Enable production build optimization

## Future Enhancements

See README.md for planned features and enhancements.

## Support

For questions or issues:
1. Check existing documentation
2. Review similar sections
3. Test in development
4. Review browser console for errors

---

**Last Updated**: 2024
**Version**: 1.0.0
