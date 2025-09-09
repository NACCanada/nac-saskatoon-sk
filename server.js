#!/usr/bin/env node
/**
 * New Apostolic Church Canada - Node.js Development Server
 * Express server for local testing with live reload capabilities
 */

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

// Middleware for security headers (matching production)
app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
});

// Serve static files
app.use(express.static(__dirname, {
    // Cache static assets for development
    maxAge: '1d',
    setHeaders: (res, path) => {
        // Set proper MIME types
        if (path.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        } else if (path.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        }
    }
}));

// Custom 404 handler
app.use((req, res, next) => {
    const custom404Path = path.join(__dirname, '404.html');
    
    // Check if custom 404 page exists
    if (fs.existsSync(custom404Path)) {
        res.status(404).sendFile(custom404Path);
    } else {
        // Fallback 404 page
        res.status(404).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Page Not Found - New Apostolic Church Canada</title>
                <link rel="stylesheet" href="/styles.css">
            </head>
            <body>
                <div class="container" style="text-align: center; padding: 5rem 0;">
                    <h1 style="color: #1e3c72; font-size: 3rem; margin-bottom: 1rem;">404</h1>
                    <h2 style="color: #1e3c72; margin-bottom: 1rem;">Page Not Found</h2>
                    <p style="margin-bottom: 2rem;">The page you're looking for doesn't exist.</p>
                    <a href="/" class="cta-button">Return Home</a>
                </div>
            </body>
            </html>
        `);
    }
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Server Error - New Apostolic Church Canada</title>
            <link rel="stylesheet" href="/styles.css">
        </head>
        <body>
            <div class="container" style="text-align: center; padding: 5rem 0;">
                <h1 style="color: #1e3c72; font-size: 3rem; margin-bottom: 1rem;">500</h1>
                <h2 style="color: #1e3c72; margin-bottom: 1rem;">Server Error</h2>
                <p style="margin-bottom: 2rem;">We're experiencing technical difficulties. Please try again later.</p>
                <a href="/" class="cta-button">Return Home</a>
            </div>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, HOST, () => {
    console.log('🚀 NAC Canada Local Development Server');
    console.log(`📁 Serving files from: ${__dirname}`);
    console.log(`🌐 Server running at: http://${HOST}:${PORT}`);
    console.log('🔧 Press Ctrl+C to stop the server');
    console.log('');
    
    // Check if required files exist
    const requiredFiles = ['index.html', 'styles.css', 'script.js'];
    const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(__dirname, file)));
    
    if (missingFiles.length > 0) {
        console.log(`❌ Missing required files: ${missingFiles.join(', ')}`);
        console.log('Please ensure all website files are in the same directory as this server.');
    } else {
        console.log('✅ All required files found');
        
        // Try to open browser (optional)
        const open = require('child_process').exec;
        const url = `http://${HOST}:${PORT}`;
        
        // Detect OS and open browser
        const command = process.platform === 'darwin' ? 'open' : 
                       process.platform === 'win32' ? 'start' : 'xdg-open';
        
        open(`${command} ${url}`, (error) => {
            if (error) {
                console.log(`🌍 Please manually open: ${url}`);
            } else {
                console.log(`🌍 Opening ${url} in your browser...`);
            }
        });
    }
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n✅ Server stopped gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n✅ Server stopped by user');
    process.exit(0);
});