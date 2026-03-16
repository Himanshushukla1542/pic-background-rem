# 🎨 PicBackground Remover Website

A beautiful, modern, and colorful website for removing image backgrounds with advanced 3D visuals and animations.

## 🌟 Features

### Visual Design
- ✨ **3D Text Effects** - Deep shadows and layered text with floating animation
- 🌈 **Colorful Gradients** - Rainbow, sunset, ocean, fire, mint, and gold gradients
- 🎭 **Glassmorphism** - Frosted glass effect cards with blur and saturation
- 🔮 **Animated Background** - Floating gradient orbs with color shifting
- ⭐ **Sparkle Effects** - Animated particles and sparkles
- 💎 **3D Buttons** - Colorful buttons with glow and hover effects

### Functionality
- 📤 **Drag & Drop Upload** - Easy image upload
- 🖼️ **Side-by-side Preview** - Compare original and processed images
- ⚡ **Real-time Processing** - Live progress indicator
- 💾 **One-click Download** - Save results instantly
- 📱 **Fully Responsive** - Works on all devices

## 🚀 Quick Start

### Option 1: Run the Batch File (Easiest)
```bash
# Double-click this file or run from command line:
run.bat
```

### Option 2: Manual Setup

**Step 1: Install Dependencies**
```bash
cd website
pip install -r requirements.txt
```

**Step 2: Run the Server**
```bash
python server.py
```

**Step 3: Open in Browser**
Navigate to: **http://localhost:5000**

## 📁 Files

```
website/
├── index.html          # Main website page
├── styles.css          # Colorful CSS styles (1300+ lines)
├── script.js           # Interactive functionality
├── server.py           # Flask backend server
├── test.html           # Test page to verify CSS works
├── run.bat             # Easy run script for Windows
├── requirements.txt    # Python dependencies
└── README.md           # This file
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | #6366f1 | Main brand color |
| Secondary | #ec4899 | Pink accent |
| Accent | #06b6d4 | Cyan highlights |
| Orange | #f97316 | Warm accents |
| Yellow | #eab308 | Gold effects |
| Green | #22c55e | Success states |
| Purple | #a855f7 | Royal accents |

## 🧪 Test the Website

If the main website isn't showing colors, first test with:
**http://localhost:5000/test.html**

This will verify that:
- ✓ Server is running
- ✓ CSS styles are loading
- ✓ Animations are working
- ✓ Gradients are applied

## 🛠️ Troubleshooting

### No colors/styles showing?
1. Make sure server is running: `python server.py`
2. Check browser console for errors (F12)
3. Try the test page: `http://localhost:5000/test.html`
4. Clear browser cache (Ctrl + Shift + Delete)

### Port already in use?
Edit `server.py` and change the port number:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Changed to 5001
```

## 📊 Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Python 3, Flask
- **AI Processing:** rembg (background removal)
- **Image Processing:** Pillow (PIL)
- **Styling:** Custom CSS with advanced effects

## 🎯 Usage

1. **Upload Image** - Click or drag & drop your image
2. **Remove Background** - Click the "Remove Background" button
3. **Download** - Save your image with transparent background

## 📸 Supported Formats

- PNG (recommended)
- JPG/JPEG
- WEBP
- BMP

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serve main website |
| `/test.html` | GET | Test page |
| `/remove-background` | POST | Remove background from image |
| `/health` | GET | Server health check |

---

**Made with ❤️ and lots of colorful gradients!**
