#!/bin/bash

# New Apostolic Church Canada - Digital Ocean Deployment Script
# This script sets up the website on a fresh Ubuntu droplet

set -e  # Exit on any error

echo "🚀 Starting NAC Canada Website Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Get domain name from user
read -p "Enter your domain name (e.g., naccanada.org): " DOMAIN_NAME
if [ -z "$DOMAIN_NAME" ]; then
    echo -e "${RED}Domain name is required!${NC}"
    exit 1
fi

echo -e "${BLUE}Setting up website for domain: $DOMAIN_NAME${NC}"

# Update system
echo -e "${YELLOW}📦 Updating system packages...${NC}"
sudo apt update && sudo apt upgrade -y

# Install required packages
echo -e "${YELLOW}📦 Installing nginx, certbot, and other dependencies...${NC}"
sudo apt install -y nginx certbot python3-certbot-nginx ufw git curl

# Create website directory
echo -e "${YELLOW}📁 Creating website directory...${NC}"
sudo mkdir -p /var/www/nac-canada
sudo chown -R $USER:$USER /var/www/nac-canada
sudo chmod -R 755 /var/www/nac-canada

# Copy website files
echo -e "${YELLOW}📄 Copying website files...${NC}"
cp index.html /var/www/nac-canada/
cp styles.css /var/www/nac-canada/
cp script.js /var/www/nac-canada/

# Create 404 error page
cat > /var/www/nac-canada/404.html << 'EOF'
<!DOCTYPE html>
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
</html>
EOF

# Create 50x error page
cat > /var/www/nac-canada/50x.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Server Error - New Apostolic Church Canada</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container" style="text-align: center; padding: 5rem 0;">
        <h1 style="color: #1e3c72; font-size: 3rem; margin-bottom: 1rem;">Server Error</h1>
        <p style="margin-bottom: 2rem;">We're experiencing technical difficulties. Please try again later.</p>
        <a href="/" class="cta-button">Return Home</a>
    </div>
</body>
</html>
EOF

# Configure nginx
echo -e "${YELLOW}🔧 Configuring nginx...${NC}"
sudo cp nginx.conf /etc/nginx/sites-available/nac-canada

# Update domain name in nginx config
sudo sed -i "s/your-domain.com/$DOMAIN_NAME/g" /etc/nginx/sites-available/nac-canada

# Enable the site
sudo ln -sf /etc/nginx/sites-available/nac-canada /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test nginx configuration
echo -e "${YELLOW}🧪 Testing nginx configuration...${NC}"
sudo nginx -t

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Nginx configuration test failed!${NC}"
    exit 1
fi

# Restart nginx
echo -e "${YELLOW}🔄 Restarting nginx...${NC}"
sudo systemctl restart nginx
sudo systemctl enable nginx

# Configure firewall
echo -e "${YELLOW}🛡️ Configuring firewall...${NC}"
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
echo "y" | sudo ufw enable

# Get SSL certificate
echo -e "${YELLOW}🔒 Setting up SSL certificate...${NC}"
echo -e "${BLUE}Note: Make sure your domain DNS is pointing to this server's IP address!${NC}"
read -p "Press Enter when your domain is ready, or 'n' to skip SSL setup: " SKIP_SSL

if [ "$SKIP_SSL" != "n" ]; then
    sudo certbot --nginx -d $DOMAIN_NAME -d www.$DOMAIN_NAME --non-interactive --agree-tos --email admin@$DOMAIN_NAME
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ SSL certificate installed successfully!${NC}"
        
        # Set up auto-renewal
        sudo systemctl enable certbot.timer
        echo -e "${GREEN}✅ SSL auto-renewal enabled!${NC}"
    else
        echo -e "${YELLOW}⚠️ SSL setup failed, but website is still accessible via HTTP${NC}"
    fi
else
    echo -e "${YELLOW}⚠️ Skipping SSL setup. Website will be available via HTTP only.${NC}"
fi

# Final status check
echo -e "${YELLOW}🔍 Checking service status...${NC}"
sudo systemctl status nginx --no-pager -l

echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
echo -e "${GREEN}Your website is now available at:${NC}"
if [ "$SKIP_SSL" != "n" ]; then
    echo -e "${GREEN}  • https://$DOMAIN_NAME${NC}"
    echo -e "${GREEN}  • https://www.$DOMAIN_NAME${NC}"
fi
echo -e "${GREEN}  • http://$DOMAIN_NAME${NC}"
echo -e "${GREEN}  • http://www.$DOMAIN_NAME${NC}"

echo -e "${BLUE}📋 Next steps:${NC}"
echo -e "${BLUE}  1. Update the Vimeo video IDs in /var/www/nac-canada/index.html${NC}"
echo -e "${BLUE}  2. Update contact information in the HTML file${NC}"
echo -e "${BLUE}  3. Add your church logo/images if needed${NC}"
echo -e "${BLUE}  4. Test the website thoroughly${NC}"

echo -e "${YELLOW}📁 Website files are located at: /var/www/nac-canada${NC}"
echo -e "${YELLOW}📄 Nginx config is at: /etc/nginx/sites-available/nac-canada${NC}"