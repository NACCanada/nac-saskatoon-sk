# New Apostolic Church Canada - Landing Page

## Project Overview
A responsive church website with embedded Vimeo videos and modern blue-themed design, optimized for GitHub Pages deployment with Digital Ocean hosting support.

## Technology Stack
- **Frontend**: HTML5, CSS3, vanilla JavaScript
- **Development Server**: Express.js (Node.js)
- **Fonts**: Google Fonts (Open Sans)
- **Videos**: Vimeo player integration
- **Deployment**: GitHub Pages or Digital Ocean with nginx

## Key Files
- `index.html` - Main page with hero section and video grid
- `styles.css` - Complete styling with blue gradient theme  
- `script.js` - Interactive features and animations
- `server.js` - Express development server with security headers
- `deploy.sh` - Automated Digital Ocean deployment script
- `nginx.conf` - Production nginx configuration

## Development Commands
```bash
# Install dependencies
npm install

# Start local development server
npm start
# or
npm run dev

# Test (just shows success message)
npm test
```

## Local Development
- Server runs at: http://localhost:3000
- Automatically opens browser on macOS
- Includes security headers and custom 404/500 pages
- Static file serving with proper MIME types

## Key Features
- Responsive design for all devices
- Smooth scrolling navigation
- Header opacity effects on scroll
- Video item animations using Intersection Observer
- Mobile menu functionality
- Security headers and HTTPS ready
- Custom error pages

## Current Status
- ✅ Hero section now features Vimeo livestream: https://vimeo.com/event/4850684
- ✅ Responsive design for livestream embed (800px desktop, mobile optimized)
- ✅ Updated hero messaging for live service focus

## Customization Still Needed
- Replace placeholder Vimeo video IDs in video section (lines 55, 63, 71)
- Update contact information 
- Add church logo/images
- Update social media links in footer

## Deployment Options
1. **GitHub Pages**: Upload files to repo, enable Pages in settings
2. **Digital Ocean**: Run `./deploy.sh` script for automated setup

## File Structure
```
github-nac-pages/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js          # JavaScript for animations and interactions
├── server.js          # Development server
├── package.json       # Node.js dependencies
├── deploy.sh          # Digital Ocean deployment script
├── nginx.conf         # Production web server config
├── 404.html          # Custom 404 page
├── README.md         # Project documentation
├── LOCAL_TESTING.md  # Local development guide
└── DIGITAL_OCEAN_SETUP.md # Deployment guide
```