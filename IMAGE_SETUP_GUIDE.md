# Image Setup Guide

## 📁 Directory Structure

```
Online Course Website/
├── index.html
├── style.css
├── script.js
├── logo.webp (Place your logo here)
├── hero.png (Place hero section image here)
├── images/
│   ├── slider1.jpg (Hero slider background 1)
│   ├── slider2.jpg (Hero slider background 2)
│   ├── slider3.jpg (Hero slider background 3)
│   ├── course1.jpg (JavaScript course thumbnail)
│   ├── course2.jpg (React course thumbnail)
│   ├── course3.jpg (Python/Data Science course thumbnail)
│   ├── course4.jpg (AWS course thumbnail)
│   ├── course5.jpg (Web Developer Bootcamp thumbnail)
│   ├── course6.jpg (Machine Learning course thumbnail)
│   ├── course7.jpg (CSS/Sass course thumbnail)
│   └── course8.jpg (Docker/Kubernetes course thumbnail)
```

## 🎨 Image Requirements

### Logo
- **File**: `logo.webp`
- **Size**: 42px height (height is auto-scaled, width maintains aspect ratio)
- **Format**: WebP or PNG
- **Location**: Root directory

### Hero Section Image
- **File**: `hero.png`
- **Size**: Recommended 550px width, any height (will maintain aspect ratio)
- **Format**: PNG or JPG
- **Location**: Root directory
- **Description**: Student/professional image for the hero section

### Hero Slider Images
- **Files**: `images/slider1.jpg`, `slider2.jpg`, `slider3.jpg`
- **Size**: 1920x700px (or similar aspect ratio)
- **Format**: JPG
- **Location**: `images/` folder
- **Description**: Full-screen background images that rotate every 4 seconds
- **Note**: These images will have a dark overlay (45% opacity) applied

### Course Thumbnails
- **Files**: `images/course1.jpg` through `course8.jpg`
- **Size**: Minimum 300x180px (displayed at 100% width, 180px height)
- **Format**: JPG
- **Location**: `images/` folder
- **Description**: Course preview/thumbnail images

## 🎯 Gradient Fallbacks

If you don't have images yet, each course card has a beautiful gradient background:
1. Course 1: Purple gradient
2. Course 2: Pink-Red gradient
3. Course 3: Blue gradient
4. Course 4: Green gradient
5. Course 5: Orange-Yellow gradient
6. Course 6: Cyan-Purple gradient
7. Course 7: Light-Pink gradient
8. Course 8: Orange-Red gradient

## 📸 How to Add Images

1. Create or download images for each section
2. Place them in the correct location as shown in the directory structure
3. The site will automatically display them
4. If images don't load, the gradient backgrounds will show as fallback

## 🔄 Slider Animation

The hero slider automatically rotates through all 3 images every 4 seconds with a smooth fade transition.

## 💡 Tips

- Use high-quality images for better user experience
- Optimize images for web (compress them to reduce file size)
- Keep consistent aspect ratios for course thumbnails
- Use tools like TinyPNG or ImageOptim to compress images
- Consider using a service like Unsplash or Pexels for free high-quality images

## ⚙️ Changing Slider Speed

To change the hero slider animation speed:
1. Open `script.js`
2. Find the line: `}, 4000);`
3. Change `4000` to your desired milliseconds (e.g., `5000` = 5 seconds)
