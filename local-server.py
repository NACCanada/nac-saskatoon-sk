#!/usr/bin/env python3
"""
New Apostolic Church Canada - Local Development Server
Simple HTTP server for local testing
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

# Configuration
PORT = 8080
HOST = 'localhost'

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler with better MIME types and error handling"""
    
    def end_headers(self):
        # Add CORS headers for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def guess_type(self, path):
        """Ensure proper MIME types"""
        mimetype = super().guess_type(path)
        if path.endswith('.css'):
            return 'text/css'
        elif path.endswith('.js'):
            return 'application/javascript'
        return mimetype
    
    def do_GET(self):
        """Handle GET requests with custom 404"""
        if self.path != '/' and not os.path.exists(self.path[1:]):
            # Custom 404 handling
            if os.path.exists('404.html'):
                self.path = '/404.html'
        super().do_GET()

def create_404_page():
    """Create a custom 404 page if it doesn't exist"""
    if not os.path.exists('404.html'):
        with open('404.html', 'w') as f:
            f.write('''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Not Found - New Apostolic Church Canada</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container" style="text-align: center; padding: 5rem 0;">
        <h1 style="color: #1e3c72; font-size: 3rem; margin-bottom: 1rem;">404</h1>
        <h2 style="color: #1e3c72; margin-bottom: 1rem;">Page Not Found</h2>
        <p style="margin-bottom: 2rem;">The page you're looking for doesn't exist.</p>
        <a href="/" class="cta-button">Return Home</a>
    </div>
</body>
</html>''')

def main():
    """Start the local development server"""
    # Change to the directory containing this script
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Create 404 page if needed
    create_404_page()
    
    # Check if required files exist
    required_files = ['index.html', 'styles.css', 'script.js']
    missing_files = [f for f in required_files if not os.path.exists(f)]
    
    if missing_files:
        print(f"❌ Missing required files: {', '.join(missing_files)}")
        print("Please ensure all website files are in the same directory as this script.")
        return
    
    # Start server
    with socketserver.TCPServer((HOST, PORT), CustomHTTPRequestHandler) as httpd:
        print(f"🚀 NAC Canada Local Development Server")
        print(f"📁 Serving files from: {os.getcwd()}")
        print(f"🌐 Server running at: http://{HOST}:{PORT}")
        print(f"🔧 Press Ctrl+C to stop the server")
        print()
        
        # Try to open browser
        try:
            url = f"http://{HOST}:{PORT}"
            print(f"🌍 Opening {url} in your browser...")
            webbrowser.open(url)
        except Exception as e:
            print(f"⚠️  Could not open browser automatically: {e}")
            print(f"Please manually open: http://{HOST}:{PORT}")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print(f"\n✅ Server stopped by user")
            httpd.shutdown()

if __name__ == "__main__":
    main()