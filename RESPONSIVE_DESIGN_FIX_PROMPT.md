# COMPREHENSIVE RESPONSIVE DESIGN PROMPT FOR CLAUDE CODE
## FIX ALL SCREEN RESOLUTIONS

**CRITICAL:** Website must work perfectly on ALL screen sizes:
- 320px (small phone)
- 375px (iPhone SE)
- 480px (mobile)
- 768px (tablet)
- 1024px (laptop)
- 1200px (desktop)
- 1400px+ (ultra-wide)

---

## 🎯 CORE PRINCIPLE: MOBILE-FIRST

Build for mobile FIRST, then enhance for larger screens.
Not: "Make desktop, shrink for mobile"
YES: "Make mobile perfect, enhance for desktop"

---

## 📱 RESPONSIVE BREAKPOINTS (STANDARD)

```css
/* Mobile First Approach */

/* Extra Small: 320px - 374px (small phones) */
@media (min-width: 320px) { }

/* Small: 375px - 479px (phones) */
@media (min-width: 375px) { }

/* Mobile: 480px - 767px (larger phones) */
@media (min-width: 480px) { }

/* Tablet: 768px - 1023px */
@media (min-width: 768px) { }

/* Laptop: 1024px - 1199px */
@media (min-width: 1024px) { }

/* Desktop: 1200px - 1399px */
@media (min-width: 1200px) { }

/* Ultra-wide: 1400px+ */
@media (min-width: 1400px) { }
```

---

## 🔴 CRITICAL FIXES BY SECTION

### **HERO SECTION - ALL BREAKPOINTS**

**320px - 374px (Small Phone):**
```css
@media (max-width: 374px) {
  .hero-section {
    min-height: auto;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 2rem 0.75rem;
  }

  .hero-heading {
    font-size: 28px;
    line-height: 1.3;
    margin-bottom: 1rem;
  }

  .hero-label {
    font-size: 12px;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .hero-subheading {
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  .hero-stats {
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    font-size: 12px;
  }

  .hero-cta-container {
    flex-direction: column;
    width: 100%;
    margin-top: 1.5rem;
    gap: 0.75rem;
  }

  .hero-cta-primary,
  .hero-cta-secondary {
    width: 100%;
    padding: 0.65rem 1rem;
    font-size: 13px;
  }

  .hero-right {
    display: none; /* Hide shield on very small phones */
  }
}
```

**375px - 479px (Phone):**
```css
@media (min-width: 375px) and (max-width: 479px) {
  .hero-section {
    min-height: auto;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 2rem 1rem;
  }

  .hero-heading {
    font-size: 32px;
    line-height: 1.4;
    max-width: 100%;
    width: 100%;
  }

  .hero-subheading {
    font-size: 15px;
    line-height: 1.7;
    max-width: 100%;
  }

  .hero-stats {
    flex-direction: column;
    gap: 0.75rem;
    font-size: 13px;
  }

  .hero-cta-container {
    flex-direction: column;
    width: 100%;
  }

  .hero-cta-primary,
  .hero-cta-secondary {
    width: 100%;
    font-size: 14px;
  }

  .hero-right {
    min-height: 300px;
  }
}
```

**480px - 767px (Large Mobile/Small Tablet):**
```css
@media (min-width: 480px) and (max-width: 767px) {
  .hero-section {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2.5rem 1.5rem;
  }

  .hero-heading {
    font-size: 36px;
    line-height: 1.4;
    max-width: 100%;
  }

  .hero-subheading {
    font-size: 15px;
    line-height: 1.7;
  }

  .hero-cta-container {
    flex-direction: column;
  }

  .hero-cta-primary,
  .hero-cta-secondary {
    width: 100%;
  }

  .hero-right {
    min-height: 350px;
  }
}
```

**768px - 1023px (Tablet):**
```css
@media (min-width: 768px) and (max-width: 1023px) {
  .hero-section {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    padding: 3rem 2rem;
  }

  .hero-heading {
    font-size: 40px;
    line-height: 1.4;
  }

  .hero-right {
    min-height: 400px;
  }
}
```

**1024px - 1199px (Laptop):**
```css
@media (min-width: 1024px) and (max-width: 1199px) {
  .hero-section {
    grid-template-columns: 1.1fr 1fr;
    gap: 3rem;
    padding: 4rem 2rem;
  }

  .hero-heading {
    font-size: 44px;
  }
}
```

**1200px+ (Desktop & Ultra-wide):**
```css
@media (min-width: 1200px) {
  .hero-section {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    padding: 5rem 2rem;
  }

  .hero-heading {
    font-size: 48px;
  }
}
```

---

### **SERVICES SECTION - ALL BREAKPOINTS**

**320px - 479px (Small Mobile):**
```css
@media (max-width: 479px) {
  .services-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 0 0.75rem;
  }

  .service-card {
    min-height: 280px;
    padding: 1.25rem;
  }

  .service-icon {
    font-size: 36px;
    margin-bottom: 0.75rem;
  }

  .service-title {
    font-size: 15px;
    min-height: 40px;
    margin-bottom: 0.75rem;
  }

  .service-button {
    font-size: 12px;
    padding: 0.6rem 1rem;
  }
}
```

**480px - 767px (Mobile):**
```css
@media (min-width: 480px) and (max-width: 767px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    padding: 0 1rem;
  }

  .service-card {
    min-height: 300px;
    padding: 1.5rem;
  }

  .service-title {
    font-size: 16px;
  }

  .service-button {
    font-size: 13px;
  }
}
```

**768px - 1023px (Tablet):**
```css
@media (min-width: 768px) and (max-width: 1023px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    padding: 0 1.5rem;
  }

  .service-card {
    min-height: 320px;
  }
}
```

**1024px - 1199px (Laptop):**
```css
@media (min-width: 1024px) and (max-width: 1199px) {
  .services-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
  }

  .service-card {
    min-height: 330px;
  }
}
```

**1200px+ (Desktop):**
```css
@media (min-width: 1200px) {
  .services-grid {
    grid-template-columns: repeat(5, 1fr);
    gap: 1.5rem;
  }

  .service-card {
    min-height: 340px;
  }
}
```

---

### **GLOBAL RESPONSIVE FIXES (ALL SECTIONS)**

**Container & Content:**
```css
/* Base (Mobile First) */
body {
  overflow-x: hidden;
  width: 100%;
}

.section-container {
  max-width: 100%;
  padding: 2rem 1rem;
  margin: 0 auto;
}

/* Tablet */
@media (min-width: 768px) {
  .section-container {
    padding: 3rem 1.5rem;
    max-width: 95%;
  }
}

/* Laptop */
@media (min-width: 1024px) {
  .section-container {
    padding: 4rem 2rem;
    max-width: 90%;
  }
}

/* Desktop */
@media (min-width: 1200px) {
  .section-container {
    padding: 4rem 2rem;
    max-width: 1400px;
  }
}
```

**Typography Scaling:**
```css
/* Base sizes - mobile */
h1 {
  font-size: 28px;
}

h2 {
  font-size: 22px;
}

h3 {
  font-size: 18px;
}

p {
  font-size: 14px;
  line-height: 1.6;
}

/* Tablet */
@media (min-width: 768px) {
  h1 { font-size: 36px; }
  h2 { font-size: 28px; }
  h3 { font-size: 20px; }
  p { font-size: 15px; line-height: 1.7; }
}

/* Desktop */
@media (min-width: 1200px) {
  h1 { font-size: 48px; }
  h2 { font-size: 36px; }
  h3 { font-size: 24px; }
  p { font-size: 16px; line-height: 1.8; }
}
```

**Button Scaling:**
```css
/* Base - mobile */
button {
  padding: 0.65rem 1rem;
  font-size: 13px;
  border-radius: 6px;
}

/* Tablet */
@media (min-width: 768px) {
  button {
    padding: 0.75rem 1.5rem;
    font-size: 14px;
    border-radius: 8px;
  }
}

/* Desktop */
@media (min-width: 1200px) {
  button {
    padding: 0.875rem 2rem;
    font-size: 16px;
    border-radius: 8px;
  }
}
```

---

## 🎯 TESTING CHECKLIST

Test on EVERY resolution:

**Mobile (DevTools):**
- [ ] 320px (iPhone SE)
- [ ] 375px (iPhone 12)
- [ ] 480px (Samsung)
- [ ] Text readable (no overflow)
- [ ] Buttons clickable (44px+ touch target)
- [ ] No horizontal scroll
- [ ] Images scale properly

**Tablet:**
- [ ] 768px (iPad)
- [ ] 1024px (iPad Pro)
- [ ] Layout stacks properly
- [ ] Cards align well
- [ ] Buttons sized right

**Desktop:**
- [ ] 1200px (laptop)
- [ ] 1400px (desktop)
- [ ] 1920px (ultra-wide)
- [ ] Grid layouts work
- [ ] Spacing looks premium

**Physical Devices:**
- [ ] Test on actual iPhone (375px)
- [ ] Test on actual Android (360px, 480px)
- [ ] Test on actual tablet
- [ ] Test on actual laptop

---

## 🔧 COMMON RESPONSIVE ISSUES & FIXES

**Issue: Text overflowing on mobile**
```css
p {
  word-break: break-word;
  overflow-wrap: break-word;
  max-width: 100%;
}
```

**Issue: Images too large on mobile**
```css
img {
  max-width: 100%;
  height: auto;
  display: block;
}
```

**Issue: Grid breaking on tablet**
```css
/* Instead of fixed 5 columns: */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}
```

**Issue: Buttons too small to tap on mobile**
```css
button {
  min-height: 44px; /* iOS minimum touch target */
  min-width: 44px;
  padding: 0.75rem 1rem;
}
```

**Issue: Horizontal scroll on mobile**
```css
body {
  overflow-x: hidden;
  width: 100vw; /* DON'T use this */
  width: 100%; /* USE THIS INSTEAD */
}

* {
  max-width: 100%; /* Prevent overflow */
}
```

---

## ✅ IMPLEMENTATION STRATEGY

**For Claude Code:**

1. Replace ALL existing media queries with the specifications above
2. Ensure mobile-first approach (base styles, then add @media)
3. Test at each breakpoint after changes
4. Fix any specific issues found during testing

**Code Structure:**
```css
/* Base (mobile) styles */
.element {
  font-size: 14px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

/* Tablet enhancement */
@media (min-width: 768px) {
  .element {
    font-size: 15px;
    padding: 1.5rem;
  }
}

/* Desktop enhancement */
@media (min-width: 1200px) {
  .element {
    font-size: 16px;
    padding: 2rem;
    flex-direction: row;
  }
}
```

---

## 📝 INSTRUCTIONS FOR CLAUDE CODE

```
My website is NOT responsive to all screen resolutions.
It breaks on some mobile, tablet, and desktop sizes.

I need comprehensive responsive design fixes for ALL breakpoints:
- 320px (small phone)
- 375px (iPhone)
- 480px (mobile)
- 768px (tablet)
- 1024px (laptop)
- 1200px (desktop)
- 1400px+ (ultra-wide)

Use MOBILE-FIRST approach:
1. Base styles for mobile
2. Add @media queries for larger screens
3. Enhance (not rebuild) for each breakpoint

Here's the complete responsive specification:

[PASTE THE ENTIRE PROMPT ABOVE]

Test on every resolution after building.
No breaking, no horizontal scroll, perfect scaling everywhere.
```

---

## ⏱️ TIME ESTIMATE

Build: **10-15 minutes**
Test: **10 minutes**
Deploy: **1 minute**

**Total: 20-25 minutes**

---

## 🚀 EXPECTED RESULT

Website works PERFECTLY on:
- ✅ 320px (small phone)
- ✅ 375px (iPhone SE)
- ✅ 480px (Samsung)
- ✅ 768px (iPad)
- ✅ 1024px (laptop)
- ✅ 1200px (desktop)
- ✅ 1400px+ (ultra-wide)

No text overflow. No horizontal scroll. Professional scaling everywhere.
