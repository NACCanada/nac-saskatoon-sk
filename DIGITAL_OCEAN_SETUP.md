# New Apostolic Church Canada - Digital Ocean Deployment Guide

A complete guide to deploy the NAC Canada website on a Digital Ocean droplet with nginx, SSL, and optimal performance.

## 🚀 Quick Deployment

### Prerequisites
- Digital Ocean account
- Domain name (optional but recommended)
- SSH access to your droplet

### One-Command Deployment

1. **Create a Digital Ocean Droplet**
   - Choose Ubuntu 22.04 LTS
   - Minimum: $4/month Basic droplet (1GB RAM, 1 vCPU)
   - Recommended: $6/month (1GB RAM, 1 vCPU, 25GB SSD)
   - Add your SSH key during creation

2. **Upload Files and Deploy**
   ```bash
   # Upload files to your droplet
   scp -r * root@YOUR_DROPLET_IP:~/nac-website/
   
   # SSH into your droplet
   ssh root@YOUR_DROPLET_IP
   
   # Navigate to website directory
   cd ~/nac-website
   
   # Run the deployment script
   ./deploy.sh
   ```

3. **Follow the prompts**
   - Enter your domain name when asked
   - Wait for SSL certificate setup (ensure DNS is pointed first)

## 📋 Manual Deployment Steps

If you prefer to understand each step:

### Step 1: Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y nginx certbot python3-certbot-nginx ufw git curl
```

### Step 2: Website Files
```bash
# Create website directory
sudo mkdir -p /var/www/nac-canada
sudo chown -R $USER:$USER /var/www/nac-canada
sudo chmod -R 755 /var/www/nac-canada

# Copy your website files
cp index.html styles.css script.js /var/www/nac-canada/
```

### Step 3: Nginx Configuration
```bash
# Copy nginx configuration
sudo cp nginx.conf /etc/nginx/sites-available/nac-canada

# Update domain name in config (replace 'your-domain.com' with actual domain)
sudo nano /etc/nginx/sites-available/nac-canada

# Enable the site
sudo ln -s /etc/nginx/sites-available/nac-canada /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default

# Test and restart nginx
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### Step 4: Firewall Setup
```bash
# Configure UFW firewall
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

### Step 5: SSL Certificate (Optional but Recommended)
```bash
# Make sure your domain DNS is pointing to the droplet IP first!
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Enable auto-renewal
sudo systemctl enable certbot.timer
```

## 🌐 DNS Configuration

Before running SSL setup, configure your domain's DNS:

### A Records
```
Type    Name    Value               TTL
A       @       YOUR_DROPLET_IP     3600
A       www     YOUR_DROPLET_IP     3600
```

### CNAME Record (Alternative to www A record)
```
Type     Name    Value           TTL
A        @       YOUR_DROPLET_IP 3600
CNAME    www     @               3600
```

## ✏️ Customization

### Update Vimeo Videos
Edit `/var/www/nac-canada/index.html`:
```html
<!-- Replace YOUR_VIDEO_ID_1 with actual Vimeo video ID -->
<iframe src="https://player.vimeo.com/video/123456789" ...>
```

### Update Contact Information
Edit the contact section in `/var/www/nac-canada/index.html`:
```html
<div class="contact-item">
    <h4>Address</h4>
    <p>New Apostolic Church Canada<br>
    123 Your Street<br>
    City, Province, Postal Code</p>
</div>
```

### Add Images/Logo
1. Upload images to `/var/www/nac-canada/images/`
2. Update HTML to reference your images
3. Replace the placeholder image section

## 🔧 Maintenance

### Update Website Content
```bash
# SSH into your droplet
ssh root@YOUR_DROPLET_IP

# Edit files directly
nano /var/www/nac-canada/index.html

# Or upload new files
scp new-file.html root@YOUR_DROPLET_IP:/var/www/nac-canada/
```

### Renew SSL Certificate
```bash
# Test renewal (certificates auto-renew)
sudo certbot renew --dry-run

# Manual renewal if needed
sudo certbot renew
```

### Check Service Status
```bash
# Check nginx status
sudo systemctl status nginx

# Check SSL certificate status
sudo certbot certificates

# View nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## 📊 Performance Optimization

The nginx configuration includes:
- ✅ **Gzip compression** for faster loading
- ✅ **Static file caching** (1 year for assets)
- ✅ **Security headers** for protection
- ✅ **HTTP/2 support** for modern browsers
- ✅ **SSL optimization** with modern protocols

## 🛡️ Security Features

- **Firewall configured** (only SSH, HTTP, HTTPS open)
- **SSL/TLS encryption** with Let's Encrypt
- **Security headers** (XSS protection, frame options, etc.)
- **Hidden file protection** (.htaccess, .git, etc.)
- **Modern SSL ciphers** and protocols only

## 💰 Estimated Costs

### Digital Ocean Droplet Options:
- **Basic ($4/month)**: 512MB RAM, 1 vCPU, 10GB SSD
- **Recommended ($6/month)**: 1GB RAM, 1 vCPU, 25GB SSD  
- **Enhanced ($12/month)**: 1GB RAM, 1 vCPU, 50GB SSD

### Additional Costs:
- **Domain name**: $10-15/year (if you don't have one)
- **Backup snapshots**: $1.20/month (20% of droplet cost)

## 🆘 Troubleshooting

### Website Not Loading
```bash
# Check nginx status
sudo systemctl status nginx

# Check if nginx is listening
sudo netstat -tlnp | grep nginx

# Test nginx config
sudo nginx -t
```

### SSL Issues
```bash
# Check certificate status
sudo certbot certificates

# Check DNS propagation
nslookup yourdomain.com
```

### Permission Issues
```bash
# Fix website file permissions
sudo chown -R www-data:www-data /var/www/nac-canada
sudo chmod -R 755 /var/www/nac-canada
```

## 📞 Support

For technical issues with this deployment:
1. Check the troubleshooting section above
2. Review nginx error logs: `sudo tail -f /var/log/nginx/error.log`
3. Ensure your domain DNS is properly configured

---

**🎉 Your New Apostolic Church Canada website will be live and secure with this setup!**