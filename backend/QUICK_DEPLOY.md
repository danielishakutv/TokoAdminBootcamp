# Quick Deployment Checklist

## Pre-Deployment Checklist

- [ ] VPS server ready with root/sudo access
- [ ] Domain/subdomain DNS configured (A record pointing to VPS IP)
- [ ] Webmin/Virtualmin installed (optional)
- [ ] MySQL/MariaDB installed or available
- [ ] SSH access to server configured

## Deployment Steps

### 1. Upload Files to VPS

**Option A: Using Git**
```bash
ssh user@your-vps-ip
sudo mkdir -p /var/www/bootcamp-api
cd /var/www/bootcamp-api
git clone https://github.com/yourusername/TokoAdminBootcamp.git .
cd backend
```

**Option B: Using SCP from your local machine**
```powershell
# From your local machine (in PowerShell)
scp -r C:\Users\USER\TokoAdminBootcamp\backend user@your-vps-ip:/tmp/
# Then on server:
ssh user@your-vps-ip
sudo mv /tmp/backend/* /var/www/bootcamp-api/
```

### 2. Run Deployment Script (Automated)

```bash
cd /var/www/bootcamp-api
sudo chmod +x deploy.sh
sudo ./deploy.sh
```

**OR** Follow Manual Steps in `DEPLOYMENT_GUIDE.md`

### 3. Configure Environment

Edit `.env` file:
```bash
sudo nano /var/www/bootcamp-api/.env
```

Update these values:
- `DATABASE_URL`: Your MySQL connection string
- `SECRET_KEY`: Generate new secret key
- Frontend URL in `main.py` CORS settings

### 4. Set Up Database

```bash
sudo mysql -u root -p
```

```sql
CREATE DATABASE bootcamp_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'bootcamp_user'@'localhost' IDENTIFIED BY 'SecurePassword123!';
GRANT ALL PRIVILEGES ON bootcamp_db.* TO 'bootcamp_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 5. Start Service

```bash
sudo systemctl restart bootcamp-api
sudo systemctl status bootcamp-api
```

### 6. Configure SSL (HTTPS)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d api.yourdomain.com
```

### 7. Test API

```bash
# Test locally
curl http://localhost:8000/auth/testing

# Test via domain
curl https://api.yourdomain.com/auth/testing

# View interactive docs
# Open in browser: https://api.yourdomain.com/docs
```

## Post-Deployment

### Update Frontend Configuration

In `bootcamp-conduit` project, create/update `.env`:

```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

### Update CORS in Backend

Edit `backend/main.py` and add your frontend domain:

```python
origins = [
    "https://yourdomain.com",
    "https://www.yourdomain.com",
    "http://localhost:5173",
]
```

Then restart:
```bash
sudo systemctl restart bootcamp-api
```

## Monitoring

### View Logs
```bash
# Application logs
sudo journalctl -u bootcamp-api -f

# Nginx logs
sudo tail -f /var/log/nginx/bootcamp-api-access.log
sudo tail -f /var/log/nginx/bootcamp-api-error.log
```

### Restart Service
```bash
sudo systemctl restart bootcamp-api
```

### Check Service Status
```bash
sudo systemctl status bootcamp-api
```

## Common Issues & Solutions

### Service won't start
```bash
# Check logs
sudo journalctl -u bootcamp-api -n 50 --no-pager

# Common fixes:
# 1. Check .env file exists and has correct values
# 2. Verify database connection
# 3. Check file permissions
sudo chown -R www-data:www-data /var/www/bootcamp-api
```

### Database connection error
```bash
# Test MySQL connection
mysql -u bootcamp_user -p bootcamp_db

# Verify DATABASE_URL in .env matches:
# mysql+pymysql://bootcamp_user:password@localhost/bootcamp_db
```

### CORS errors from frontend
```bash
# Edit main.py and add your frontend domain
sudo nano /var/www/bootcamp-api/main.py

# Restart service
sudo systemctl restart bootcamp-api
```

### Port already in use
```bash
# Check what's using port 8000
sudo lsof -i :8000

# Kill the process or change port in service file
```

## API Endpoints Summary

Once deployed, your API will be available at `https://api.yourdomain.com`

Key endpoints:
- **GET** `/admin/overview` - Dashboard statistics
- **GET** `/admin/students` - All students
- **GET** `/courses/` - All courses
- **POST** `/courses/` - Create course
- **GET** `/assignments/` - All assignments
- **GET** `/certificates/` - All certificates
- **POST** `/auth/testing` - Test endpoint

Full documentation: See `API_ENDPOINTS.md`

Interactive docs: `https://api.yourdomain.com/docs`

## Updating the Application

```bash
cd /var/www/bootcamp-api
git pull origin main
source venv/bin/activate
pip install -r requirements.txt --upgrade
sudo systemctl restart bootcamp-api
```

## Security Checklist

- [ ] Changed default SECRET_KEY in .env
- [ ] Strong MySQL password configured
- [ ] HTTPS/SSL enabled with Let's Encrypt
- [ ] Firewall configured (UFW or iptables)
- [ ] Only necessary ports open (80, 443, 22)
- [ ] SSH key authentication enabled (password auth disabled)
- [ ] Regular backups configured for database
- [ ] CORS origins restricted to your domains only

## Need Help?

1. Check logs: `sudo journalctl -u bootcamp-api -f`
2. Review `DEPLOYMENT_GUIDE.md` for detailed instructions
3. Check `API_ENDPOINTS.md` for endpoint documentation
4. Test with interactive docs at `/docs`
