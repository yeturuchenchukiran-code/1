# 🚀 Quick Start Guide - Online Course Website

## ✅ Current Status

Your website is fully functional with:
- ✨ **Modern Hero Section** with animated gradient background and slider support
- 📱 **Fully Responsive Design** (mobile, tablet, desktop)
- 🎨 **Beautiful Color Scheme** with gradient backgrounds
- 📚 **8 Course Cards** with professional styling
- 🏷️ **Category Section** with 4 categories
- 👣 **Professional Footer** with links
- 🔄 **Auto-rotating Hero Slider** (changes every 4 seconds)

## 📸 Adding Images

### Step 1: Prepare Your Images
1. Create or download images for:
   - Logo (400x200px recommended)
   - Hero image (550x400px recommended)
   - 3 Hero slider backgrounds (1920x700px recommended)
   - 8 Course thumbnails (300x180px minimum)

### Step 2: Place Images in Folders
```
images/
├── slider1.jpg
├── slider2.jpg
├── slider3.jpg
├── course1.jpg
├── course2.jpg
├── course3.jpg
├── course4.jpg
├── course5.jpg
├── course6.jpg
├── course7.jpg
├── course8.jpg

Root folder:
├── logo.webp
├── hero.png
```

### Step 3: Your Images Appear Automatically
No code changes needed! Just add the images and they'll appear.

## 🎯 Current Features

### Hero Section
- Smooth fade transitions between slider images
- Dark overlay for text readability
- Animated gradient background (fallback if no images)
- Call-to-action card with content

### Course Cards
- Each card has a unique gradient color
- Smooth hover animation (lift up + scale image)
- Course badge (Best Seller/New)
- Rating display with star emoji
- Price with discount calculation
- Book emoji placeholder when image missing

### Navigation
- Scrolling offer banner at top
- Search functionality layout
- Login/Sign up buttons
- Responsive menu

### Mobile Optimization
- **Desktop**: 4-column course grid
- **Tablet (768px)**: 2-column course grid
- **Mobile (480px)**: 1-column stacked layout
- Touch-friendly button sizes

## 🌐 Testing Locally

1. Open `index.html` in your browser
2. You should see:
   - Purple-pink gradient background (while waiting for hero slider images)
   - All course cards with unique gradient colors
   - Fully functional navigation

## 🎨 Customization

### Change Hero Slider Speed
Edit `script.js` line 5:
```javascript
}, 4000);  // Change 4000 to your desired milliseconds
```

### Change Colors
Edit `style.css` and search for:
- `.signup-btn` - Change `#6d28d9` to your desired color
- `.course-badge` - Change badge color

### Change Course Count
1. Add/remove `<div class="course-card">` blocks in HTML
2. The CSS will automatically apply gradient backgrounds to first 8 cards

## 📋 File Structure

```
Online Course Website/
├── index.html              ← Main page
├── style.css               ← All styling
├── script.js               ← Hero slider animation
├── logo.webp               ← Brand logo
├── hero.png                ← Hero section image
├── images/                 ← Course & slider images
│   ├── slider1.jpg
│   ├── slider2.jpg
│   ├── slider3.jpg
│   ├── course1.jpg
│   ├── course2.jpg
│   ├── course3.jpg
│   ├── course4.jpg
│   ├── course5.jpg
│   ├── course6.jpg
│   ├── course7.jpg
│   ├── course8.jpg
├── IMAGE_SETUP_GUIDE.md    ← Detailed image guide
└── QUICK_START.md          ← This file
```

## 🎓 Next Steps

1. ✅ Download or create course images
2. ✅ Place them in the correct folders
3. ✅ Open index.html in browser
4. ✅ View your professional course website!

## 💡 Pro Tips

- Use [Unsplash.com](https://unsplash.com) or [Pexels.com](https://pexels.com) for free high-quality images
- Compress images with [TinyPNG.com](https://tinypng.com) to reduce load times
- Keep consistent aspect ratios for course thumbnails
- Test on mobile using your browser's responsive design mode (F12 → Toggle device toolbar)

## 🐛 Troubleshooting

**Images not showing?**
- Check file names match exactly (case-sensitive on some systems)
- Ensure images are in correct folders
- Refresh your browser (Ctrl+R or Cmd+R)

**Slider not rotating?**
- Check that `script.js` is linked in HTML
- Open browser console (F12) to check for errors

**Colors look different?**
- This is normal! Gradients are applied as placeholders until images load
- Your images will display on top of these gradients

---

Made with ❤️ | Professional Online Course Platform
