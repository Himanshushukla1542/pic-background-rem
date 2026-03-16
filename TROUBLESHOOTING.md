# 🔧 Troubleshooting Guide - PicBackground Remover

## ✅ Fixed Issues

### 1. **Login Required for Background Removal**
- ✅ Now checks if user is logged in before processing
- ✅ Opens login modal automatically if not authenticated
- ✅ Shows clear error message

### 2. **API URL Fixed**
- ✅ Changed from absolute (`http://localhost:5000/remove-background`) to relative (`/remove-background`)
- ✅ Added `credentials: 'same-origin'` for session cookies

### 3. **Better Error Handling**
- ✅ Specific error messages for different failures
- ✅ Console logging for debugging
- ✅ User-friendly notifications

## 🧪 How to Test

### Test Login/Signup:
1. Open http://localhost:5000
2. Click "👤 Login" button
3. Click "Sign Up" link
4. Create account (e.g., testuser / test@example.com / test123)
5. After signup, your avatar should appear in top-right

### Test Background Removal:
1. **Without login**: Try to remove background → Should show login prompt
2. **With login**: 
   - Login first
   - Upload image
   - Click "Remove Background"
   - Should process successfully

### Test User Menu:
1. Click your avatar (top-right)
2. Should see dropdown with:
   - Username and email
   - Images processed count
   - Account type
   - Logout button

## 🐛 Common Issues & Solutions

### Issue: "Get Started" button not working
**Solution:**
- Button should scroll to upload section
- Check browser console (F12) for errors
- Try clearing cache (Ctrl + Shift + Delete)

### Issue: Login modal not opening
**Solution:**
- Check if JavaScript is enabled
- Open browser console (F12) for errors
- Verify `loginBtn` element exists in HTML
- Check if `script.js` is loaded (look in Network tab)

### Issue: Can't remove background
**Solution:**
1. **Check if logged in** - Look for avatar in top-right
2. **Check server** - Visit http://localhost:5000/health
3. **Check console** - Press F12, look for errors
4. **Check file size** - Must be under 10MB
5. **Check file type** - Must be PNG, JPG, JPEG, WEBP, or BMP

### Issue: "Failed to remove background"
**Solutions:**
- Make sure server is running: `python server.py`
- Check if `users.db` exists in website folder
- Verify you're logged in
- Check network tab in browser DevTools (F12)
- Try the debug page: http://localhost:5000/debug.html

### Issue: Styles/colors not showing
**Solutions:**
- Hard refresh: Ctrl + F5
- Check if `styles.css` is loaded (F12 → Network tab)
- Clear browser cache
- Check CSS file path in HTML

### Issue: Database errors
**Solutions:**
```bash
# Delete old database and restart
cd "d:\New folder (2)\website"
del users.db
python server.py
```
Server will create new database automatically.

## 🔍 Debug Tools

### 1. Debug Console
Visit: http://localhost:5000/debug.html
- Shows server status
- Tests all APIs
- Runs diagnostic checks
- Activity log

### 2. Browser Console
Press F12 → Console tab
- Look for error messages
- Check for "PicBackground Remover Loading..." message
- Verify all elements are loaded

### 3. Network Tab
Press F12 → Network tab
- Check if API calls are being made
- Look for failed requests (red)
- Check response status codes

### 4. Test Page
Visit: http://localhost:5000/test.html
- Verifies CSS is working
- Tests animations
- Shows gradient effects

## 📋 Quick Checklist

Before reporting an issue, check:

- [ ] Server is running (`python server.py`)
- [ ] No errors in browser console (F12)
- [ ] JavaScript is enabled
- [ ] Logged in (avatar visible in top-right)
- [ ] Image file is valid (PNG/JPG, under 10MB)
- [ ] Debug page shows all green checkmarks

## 🆘 Still Having Issues?

### Step 1: Restart Everything
```bash
# Stop all Python processes
taskkill /F /IM python.exe

# Navigate to website folder
cd "d:\New folder (2)\website"

# Delete database (optional - resets users)
del users.db

# Start server
python server.py
```

### Step 2: Clear Browser Data
- Press Ctrl + Shift + Delete
- Clear cache and cookies
- Restart browser

### Step 3: Check Server Logs
Look at the terminal where server is running:
- Should show "✅ Database initialized"
- Should show "🌐 Open: http://localhost:5000"
- Look for any error messages

### Step 4: Test Individual Components

**Test Server:**
```bash
curl http://localhost:5000/health
```
Should return: `{"status": "healthy", "message": "Server is running"}`

**Test Database:**
```bash
curl -X POST http://localhost:5000/api/signup -H "Content-Type: application/json" -d "{\"username\":\"test\",\"email\":\"test@test.com\",\"password\":\"test123\"}"
```
Should create user or return "already exists" error.

**Test Frontend:**
- Open http://localhost:5000
- Press F12
- Check Console for errors
- Check Network for failed requests

## 📞 Error Messages Explained

| Error Message | Meaning | Solution |
|---------------|---------|----------|
| "Please login to remove backgrounds" | Not authenticated | Click Login and sign in |
| "Failed to remove background" | Server error | Check server is running |
| "File size exceeds 10MB" | Image too large | Compress or use smaller image |
| "File type not allowed" | Wrong format | Use PNG, JPG, JPEG, WEBP, or BMP |
| "Invalid credentials" | Wrong username/password | Check spelling or reset password |
| "Username or email already exists" | Duplicate account | Use different username/email or login |

## 🎯 Expected Behavior

### When Everything Works:
1. ✅ Page loads with colorful gradient background
2. ✅ "Login" button visible in navbar
3. ✅ Clicking "Get Started" scrolls to upload section
4. ✅ Clicking "Login" opens modal with form
5. ✅ Signup creates account successfully
6. ✅ After login, avatar appears in top-right
7. ✅ Clicking avatar shows dropdown menu
8. ✅ Upload image shows preview
9. ✅ "Remove Background" button processes image
10. ✅ Download button becomes enabled

## 💡 Tips

1. **Use Chrome or Edge** - Best compatibility
2. **Keep DevTools open** (F12) - See errors in real-time
3. **Use debug page** - Quick diagnostics
4. **Create test account** - For testing features
5. **Check server logs** - See API requests

---

**Last Updated:** March 16, 2026
**Version:** 2.0 with Authentication
