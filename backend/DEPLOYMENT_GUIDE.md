# Backend Deployment Guide for VPS (Webmin/Virtualmin)

## Prerequisites
- VPS with root/sudo access
- Webmin/Virtualmin installed
- Domain/subdomain configured (e.g., api.yourdomain.com)
- MySQL/MariaDB database
- Python 3.9 or higher

## Step 1: Prepare Your VPS

### 1.1 Install Python and Dependencies
```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv -y
sudo apt install mysql-server libmysqlclient-dev -y
```

### 1.2 Create Application Directory
```bash
sudo mkdir -p /var/www/bootcamp-api
sudo chown -R $USER:$USER /var/www/bootcamp-api
```

## Step 2: Upload Backend Files

### Option A: Using Git (Recommended)
```bash
cd /var/www/bootcamp-api
git clone <your-repo-url> .
# Or if already cloned:
git pull origin main
```

### Option B: Using SCP/SFTP
Upload the entire `backend` folder to `/var/www/bootcamp-api/`

## Step 3: Set Up Python Virtual Environment

```bash
cd /var/www/bootcamp-api
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

## Step 4: Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
cd /var/www/bootcamp-api
nano .env
```

Add the following (modify with your actual values):

```env
DATABASE_URL=mysql+pymysql://username:password@localhost/bootcamp_db
SECRET_KEY=your-super-secret-key-here-change-this
CLOUDINARY_CLOUD_NAME=dvxcdjnst
CLOUDINARY_API_KEY=175426423172199
CLOUDINARY_API_SECRET=bJajtaEp6M0gfqw_Bc63dMw6gxs
```

**Important**: Change the `SECRET_KEY` to a random secure string!

## Step 5: Set Up MySQL Database

### 5.1 Create Database (via Webmin or CLI)

**Via MySQL CLI:**
```bash
sudo mysql -u root -p
```

```sql
CREATE DATABASE bootcamp_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'bootcamp_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON bootcamp_db.* TO 'bootcamp_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Via Webmin:**
1. Go to Servers → MySQL Database Server
2. Create a new database: `bootcamp_db`
3. Create a new user: `bootcamp_user` with password
4. Grant all privileges on `bootcamp_db`

### 5.2 Run Database Migrations
```bash
cd /var/www/bootcamp-api
source venv/bin/activate
# If you have alembic migrations:
# alembic upgrade head
# Or create tables manually by running your app once
```

## Step 6: Create Systemd Service

Create a service file to run FastAPI automatically:

```bash
sudo nano /etc/systemd/system/bootcamp-api.service
```

Add the following content:

```ini
[Unit]
Description=Bootcamp FastAPI Application
After=network.target

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=/var/www/bootcamp-api
Environment="PATH=/var/www/bootcamp-api/venv/bin"
ExecStart=/var/www/bootcamp-api/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### Set permissions and start service:
```bash
sudo chown -R www-data:www-data /var/www/bootcamp-api
sudo chmod -R 755 /var/www/bootcamp-api
sudo systemctl daemon-reload
sudo systemctl enable bootcamp-api
sudo systemctl start bootcamp-api
sudo systemctl status bootcamp-api
```

## Step 7: Configure Nginx (via Virtualmin)

### Option A: Via Virtualmin Web Interface

1. **Create Virtual Server:**
   - Go to Virtualmin → Create Virtual Server
   - Domain name: `api.yourdomain.com`
   - Create the server

2. **Configure Proxy:**
   - Go to Virtualmin → Select your domain → Services → Configure Website
   - Edit Directives → Add to the server block:

```nginx
location / {
    proxy_pass http://127.0.0.1:8000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

3. **Apply configuration and restart Nginx**

### Option B: Manual Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/bootcamp-api
```

Add:

```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Optional: serve static files directly
    # location /uploads {
    #     alias /var/www/bootcamp-api/uploads;
    # }
}
```

Enable and test:
```bash
sudo ln -s /etc/nginx/sites-available/bootcamp-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## Step 8: Enable HTTPS with Let's Encrypt

### Via Virtualmin (Easiest):
1. Go to Server Configuration → SSL Certificate
2. Select "Let's Encrypt"
3. Request certificate
4. Enable "Redirect HTTP to HTTPS"

### Via Certbot (Manual):
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d api.yourdomain.com
sudo systemctl reload nginx
```

## Step 9: Update CORS Origins

Edit `main.py` and add your frontend domain to the `origins` list:

```python
origins = [
    "https://yourdomain.com",
    "https://www.yourdomain.com",
    "http://localhost:5173",
    # Add your production frontend URL
]
```

Then restart the service:
```bash
sudo systemctl restart bootcamp-api
```

## Step 10: Test Your API

```bash
# Test locally
curl http://localhost:8000/auth/testing

# Test via domain
curl https://api.yourdomain.com/auth/testing
```

## Monitoring & Maintenance

### View Logs
```bash
# Service logs
sudo journalctl -u bootcamp-api -f

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Restart Service
```bash
sudo systemctl restart bootcamp-api
```

### Update Application
```bash
cd /var/www/bootcamp-api
git pull origin main
source venv/bin/activate
pip install -r requirements.txt --upgrade
sudo systemctl restart bootcamp-api
```

## Firewall Configuration

```bash
# Allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Allow SSH (if not already)
sudo ufw allow 22/tcp

# Enable firewall
sudo ufw enable
```

## Your API Endpoint

Once deployed, your API will be available at:
- **Production**: `https://api.yourdomain.com`
- **API Docs**: `https://api.yourdomain.com/docs`
- **Alternative Docs**: `https://api.yourdomain.com/redoc`

## Troubleshooting

### Service won't start:
```bash
sudo journalctl -u bootcamp-api -n 50 --no-pager
```

### Database connection errors:
- Check `.env` file DATABASE_URL
- Verify MySQL is running: `sudo systemctl status mysql`
- Test connection: `mysql -u bootcamp_user -p bootcamp_db`

### Permission errors:
```bash
sudo chown -R www-data:www-data /var/www/bootcamp-api
sudo chmod -R 755 /var/www/bootcamp-api
```

### Nginx proxy errors:
- Check if FastAPI is running: `curl http://localhost:8000`
- Test Nginx config: `sudo nginx -t`
- Check Nginx logs: `sudo tail -f /var/log/nginx/error.log`
