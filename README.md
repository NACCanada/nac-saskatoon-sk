# New Apostolic Church Canada - Landing Page

A beautiful, responsive landing page for New Apostolic Church Canada with embedded Vimeo videos and a modern blue-themed design optimized for GitHub Pages.

## Features

- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- 🎥 **Vimeo Integration** - Easy-to-update embedded video sections
- 🎨 **Modern Blue Theme** - Professional design with gradient backgrounds
- ⚡ **Performance Optimized** - Fast loading with smooth animations
- 🌐 **GitHub Pages Ready** - Deployed automatically via GitHub Pages

## Getting Started

### Deploying to GitHub Pages

1. **Create a new repository** on GitHub
2. **Upload these files** to your repository:
   - `index.html`
   - `styles.css`  
   - `script.js`
   - `README.md`

3. **Enable GitHub Pages**:
   - Go to your repository settings
   - Scroll down to "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

4. **Your site will be available at**: `https://[your-username].github.io/[repository-name]`

### Customizing Content

#### Adding Your Vimeo Videos

1. Get your Vimeo video IDs from the video URLs
2. Replace the placeholder URLs in `index.html`:
   ```html
   <!-- Replace YOUR_VIDEO_ID_1 with actual Vimeo video ID -->
   <iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_1" ...>
   ```

#### Updating Contact Information

Edit the contact section in `index.html`:
```html
<div class="contact-item">
    <h4>Address</h4>
    <p>New Apostolic Church Canada<br>
    [Your Address Here]<br>
    Canada</p>
</div>
```

#### Adding Your Logo

Replace the placeholder image section in `index.html` with your church logo or image.

## File Structure

```
github-nac-pages/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js          # JavaScript for animations and interactions
└── README.md          # This documentation file
```

## Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with gradients, flexbox, and grid
- **JavaScript** - Smooth scrolling and scroll animations
- **Google Fonts** - Open Sans typography
- **Vimeo Player** - Embedded video integration

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+  
- ✅ Safari 12+
- ✅ Edge 79+

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues or questions regarding this website, please create an issue in this repository.