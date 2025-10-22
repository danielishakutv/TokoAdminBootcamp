#!/bin/bash

# Bootcamp API Deployment Script
# This script automates the deployment process on your VPS

set -e  # Exit on error

echo "🚀 Starting Bootcamp API Deployment..."

# Configuration
APP_DIR="/var/www/bootcamp-api"
SERVICE_NAME="bootcamp-api"
DOMAIN="api.yourdomain.com"  # Change this to your actual domain

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    print_error "Please run as root or with sudo"
    exit 1
fi

# Step 1: Install dependencies
print_info "Installing system dependencies..."
apt update
apt install -y python3 python3-pip python3-venv nginx mysql-server libmysqlclient-dev

# Step 2: Create application directory
print_info "Creating application directory..."
mkdir -p $APP_DIR
cd $APP_DIR

# Step 3: Set up virtual environment
print_info "Setting up Python virtual environment..."
python3 -m venv venv
source venv/bin/activate

# Step 4: Install Python packages
print_info "Installing Python packages..."
pip install --upgrade pip
pip install -r requirements.txt

# Step 5: Create .env file if it doesn't exist
if [ ! -f "$APP_DIR/.env" ]; then
    print_warning ".env file not found. Creating from .env.example..."
    if [ -f "$APP_DIR/.env.example" ]; then
        cp .env.example .env
        print_warning "Please edit $APP_DIR/.env with your actual configuration!"
    else
        print_error ".env.example not found. Please create .env manually."
    fi
fi

# Step 6: Set up systemd service
print_info "Setting up systemd service..."
if [ -f "bootcamp-api.service" ]; then
    cp bootcamp-api.service /etc/systemd/system/$SERVICE_NAME.service
    systemctl daemon-reload
    systemctl enable $SERVICE_NAME
    print_info "Service enabled: $SERVICE_NAME"
else
    print_error "bootcamp-api.service file not found"
fi

# Step 7: Set permissions
print_info "Setting file permissions..."
chown -R www-data:www-data $APP_DIR
chmod -R 755 $APP_DIR

# Step 8: Configure Nginx
print_info "Configuring Nginx..."
if [ -f "nginx-config.conf" ]; then
    # Replace domain placeholder
    sed "s/api.yourdomain.com/$DOMAIN/g" nginx-config.conf > /etc/nginx/sites-available/$SERVICE_NAME
    
    # Enable site
    ln -sf /etc/nginx/sites-available/$SERVICE_NAME /etc/nginx/sites-enabled/
    
    # Test configuration
    nginx -t
    
    print_info "Nginx configured for domain: $DOMAIN"
else
    print_error "nginx-config.conf file not found"
fi

# Step 9: Configure firewall
print_info "Configuring firewall..."
ufw allow 'Nginx Full'
ufw allow 22/tcp  # SSH
ufw --force enable

# Step 10: Start services
print_info "Starting services..."
systemctl start $SERVICE_NAME
systemctl restart nginx

# Step 11: Check status
print_info "Checking service status..."
if systemctl is-active --quiet $SERVICE_NAME; then
    print_info "✅ Service is running!"
else
    print_error "❌ Service failed to start. Check logs with: journalctl -u $SERVICE_NAME -n 50"
fi

# Final instructions
echo ""
echo "=========================================="
print_info "Deployment completed!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Edit .env file with your database credentials:"
echo "   nano $APP_DIR/.env"
echo ""
echo "2. Set up MySQL database:"
echo "   mysql -u root -p"
echo "   CREATE DATABASE bootcamp_db;"
echo "   CREATE USER 'bootcamp_user'@'localhost' IDENTIFIED BY 'password';"
echo "   GRANT ALL PRIVILEGES ON bootcamp_db.* TO 'bootcamp_user'@'localhost';"
echo ""
echo "3. Update main.py with your frontend domain in CORS origins"
echo ""
echo "4. Restart the service:"
echo "   systemctl restart $SERVICE_NAME"
echo ""
echo "5. Enable HTTPS with Let's Encrypt:"
echo "   certbot --nginx -d $DOMAIN"
echo ""
echo "6. Access your API at:"
echo "   http://$DOMAIN/docs"
echo ""
echo "Monitor logs:"
echo "   journalctl -u $SERVICE_NAME -f"
echo ""
echo "=========================================="
