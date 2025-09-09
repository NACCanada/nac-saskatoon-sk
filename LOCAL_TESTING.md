# Local Testing Guide - NAC Canada Website

This guide shows you how to test the New Apostolic Church Canada website locally before deploying to Digital Ocean.

## 🚀 Quick Start Options

### Option 1: Python Server (Recommended - No Dependencies)
```bash
# Run the Python development server
python3 local-server.py
```
- **URL**: http://localhost:8080
- **Requirements**: Python 3 (pre-installed on macOS/Linux)
- **Features**: Custom 404 handling, auto-opens browser

### Option 2: Node.js Server (Advanced Features)
```bash
# Install dependencies
npm install

# Start the development server
npm start
```
- **URL**: http://localhost:3000
- **Requirements**: Node.js installed
- **Features**: Express server, security headers, better error handling

### Option 3: Simple Python HTTP Server
```bash
# Basic Python server (minimal features)
python3 -m http.server 8000
```
- **URL**: http://localhost:8000
- **Requirements**: Python 3 only
- **Features**: Basic file serving

## 🔧 Setting Up Your Environment

### For Python Server (Option 1)
No setup required! Python 3 comes pre-installed on macOS and most Linux systems.

### For Node.js Server (Option 2)
1. **Install Node.js** from https://nodejs.org/ (if not already installed)
2. **Install dependencies**:
   ```bash
   npm install
   ```

## 📁 File Structure
Your local testing directory should contain:
```
nac-canada-website/
├── index.html              # Main website
├── styles.css              # Styling
├── script.js               # JavaScript functionality
├── local-server.py         # Python development server
├── server.js               # Node.js development server
├── package.json            # Node.js configuration
├── nginx.conf              # Production nginx config
├── deploy.sh               # Digital Ocean deployment
└── README.md               # Documentation
```

## 🧪 Testing Checklist

### Visual Testing
- [ ] **Home page loads properly**
- [ ] **Blue theme displays correctly**
- [ ] **Navigation menu works**
- [ ] **Smooth scrolling functions**
- [ ] **Responsive design** (resize browser window)

### Mobile Testing
- [ ] **Open browser developer tools** (F12)
- [ ] **Toggle device toolbar** (mobile view)
- [ ] **Test different screen sizes**:
  - iPhone SE (375px)
  - iPad (768px)
  - Desktop (1200px+)

### Content Testing
- [ ] **All sections visible**: Hero, Videos, About, Contact
- [ ] **Vimeo video placeholders** show correctly
- [ ] **Contact information** displays properly
- [ ] **Footer social links** are present

### Performance Testing
- [ ] **Page loads quickly** (under 2 seconds)
- [ ] **Images/assets load properly**
- [ ] **No console errors** (check browser developer tools)
- [ ] **CSS and JS files load correctly**

### Error Page Testing
- [ ] **Visit non-existent page**: http://localhost:8080/nonexistent
- [ ] **404 page displays** with proper styling
- [ ] **Return Home button** works

## 🔍 Browser Developer Tools

### Opening Developer Tools
- **Chrome/Edge**: F12 or Ctrl+Shift+I (Cmd+Option+I on Mac)
- **Firefox**: F12 or Ctrl+Shift+I (Cmd+Option+I on Mac)
- **Safari**: Cmd+Option+I (enable in Safari → Preferences → Advanced)

### What to Check
1. **Console Tab**: No red error messages
2. **Network Tab**: All files load successfully (green status codes)
3. **Elements Tab**: HTML structure is correct
4. **Mobile Simulation**: Test responsive design

## 🐛 Common Issues & Solutions

### Server Won't Start
```bash
# Check if port is already in use
lsof -i :8080  # For Python server
lsof -i :3000  # For Node.js server

# Kill existing process if needed
kill -9 <PID>
```

### Files Not Loading
- **Ensure all files are in the same directory**
- **Check file permissions**: `ls -la`
- **Verify file names match exactly** (case-sensitive)

### CSS Not Applying
- **Check browser console** for CSS loading errors
- **Hard refresh**: Ctrl+F5 (Cmd+Shift+R on Mac)
- **Check CSS file path** in index.html

### JavaScript Not Working
- **Check browser console** for JavaScript errors
- **Ensure script.js loads** in Network tab
- **Verify script tag** in index.html

### Vimeo Videos Not Showing
- **Expected behavior**: Shows placeholder iframes
- **To test with real videos**: Replace `YOUR_VIDEO_ID_1` with actual Vimeo ID
- **Check console** for iframe loading errors

## 📱 Mobile Testing Tips

### Using Browser DevTools
1. **Open Developer Tools** (F12)
2. **Click mobile/tablet icon** (top-left in Chrome)
3. **Select device** from dropdown
4. **Test different orientations**

### Real Device Testing
1. **Find your computer's IP address**:
   ```bash
   # macOS/Linux
   ifconfig | grep inet
   
   # Windows
   ipconfig
   ```
2. **Start server with your IP**:
   ```bash
   # Python server on all interfaces
   python3 -c "import http.server; import socketserver; socketserver.TCPServer(('0.0.0.0', 8080), http.server.SimpleHTTPRequestHandler).serve_forever()"
   ```
3. **Visit on mobile device**: http://YOUR_IP:8080

## 🚀 Ready for Production?

Once local testing is complete:

### Pre-Deployment Checklist
- [ ] **All content updated** (remove placeholder text)
- [ ] **Vimeo video IDs added**
- [ ] **Contact information updated**
- [ ] **Images/logo added** (if applicable)
- [ ] **No console errors**
- [ ] **Mobile responsive design works**
- [ ] **All links functional**

### Next Steps
1. **Upload files** to Digital Ocean droplet
2. **Run deployment script**: `./deploy.sh`
3. **Configure domain name**
4. **Test live website**

## 💡 Development Tips

### Live Editing
- **Edit HTML/CSS/JS files** in your favorite editor
- **Refresh browser** to see changes
- **Use browser inspector** to test CSS changes

### File Watching (Advanced)
For auto-refresh on file changes, consider using:
- **Live Server** VS Code extension
- **Browser-sync** npm package
- **Python watchdog** library

### Performance Testing
```bash
# Test loading speed
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:8080

# Where curl-format.txt contains:
#     time_namelookup:  %{time_namelookup}\n
#      time_connect:  %{time_connect}\n
#   time_appconnect:  %{time_appconnect}\n
#       time_total:  %{time_total}\n
```

---

**🎉 Happy testing! Your website will be ready for a smooth Digital Ocean deployment.**