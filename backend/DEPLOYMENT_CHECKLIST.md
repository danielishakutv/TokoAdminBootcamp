# VPS Deployment Checklist

## Before You Start
- [ ] VPS server IP address: 144.91.105.22
- [ ] Domain/subdomain configured: bcapi.patriots.ng
- [ ] SSH credentials ready 
    IP Address: 144.91.105.22
    username: bcapi
    password: kgsR3R3qZ97PXAfe2v52M3pip

- [ ] MySQL root password ready (or will create during setup) 
    username: bcapi
    password: tDUWC4Z1zAFMzBRaej7z7VhVR

## Step-by-Step Deployment

### 1. Prepare Your VPS
```bash
ssh root@144.91.105.22
```

- [ ] Connected to VPS successfully
- [ ] Update system: `apt update && apt upgrade -y`

### 2. Upload Backend Files

Choose one method:

**Method A: Git (Recommended)**
- [ ] Navigate to deployment directory: `cd /home/bcapi/public_html`
- [ ] Clone repository (if not already done)
- [ ] Copy/move backend files to `/home/bcapi/public_html`

**Method B: SCP from Windows (Recommended for your setup)**
```powershell
# From PowerShell on your local machine
scp -r C:\Users\USER\TokoAdminBootcamp\backend\* bcapi@144.91.105.22:/home/bcapi/public_html/
```
- [ ] Files uploaded successfully to /home/bcapi/public_html/

### 3. Manual Setup (Since you're using non-root user 'bcapi')

⚠️ **IMPORTANT**: The automated deploy.sh requires root access. Follow manual steps instead.

```bash
cd /home/bcapi/public_html
```

- [ ] In correct directory: /home/bcapi/public_html
- [ ] Backend files are present

### 4. Set Up Python Virtual Environment

```bash
cd /home/bcapi/public_html
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

- [ ] Virtual environment created
- [ ] Dependencies installed successfully
- [ ] No errors in installation

### 5. Configure Database

**Using your existing MySQL user:**
- Database: bcapi (or create new one if needed)
- Username: bcapi
- Password: tDUWC4Z1zAFMzBRaej7z7VhVR

```bash
# Test MySQL connection
mysql -u bcapi -p
# Password: tDUWC4Z1zAFMzBRaej7z7VhVR
```

```sql
# Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS bcapi_bootcamp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
SHOW DATABASES;
EXIT;
```

- [ ] Database exists or created
- [ ] Can connect successfully

### 6. Configure Environment Variables

```bash
cd /home/bcapi/public_html
nano .env
```

Update with these values:
```env
DATABASE_URL=mysql+pymysql://bcapi:tDUWC4Z1zAFMzBRaej7z7VhVR@localhost/bcapi_bootcamp
SECRET_KEY=<generate-new-secret-key>
CLOUDINARY_CLOUD_NAME=dvxcdjnst
CLOUDINARY_API_KEY=175426423172199
CLOUDINARY_API_SECRET=bJajtaEp6M0gfqw_Bc63dMw6gxs
```

Generate SECRET_KEY:
```bash
python3 generate_secret_key.py
```

- [ ] .env file created
- [ ] DATABASE_URL configured: mysql+pymysql://bcapi:tDUWC4Z1zAFMzBRaej7z7VhVR@localhost/bcapi_bootcamp
- [ ] SECRET_KEY generated and added
- [ ] Save and exit (Ctrl+X, Y, Enter)

### 7. Update CORS Settings

```bash
nano /home/bcapi/public_html/main.py
```

Add your frontend domain to the origins list. Find the `origins` list and update:
```python
origins = [
    "https://bcapi.patriots.ng",
    "https://patriots.ng",  # Add your main frontend domain
    "http://localhost:5173",  # Keep for local development
]
```

- [ ] Frontend domain added to CORS origins
- [ ] Save and exit

### 8. Test the Application Locally

```bash
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000
```

Open another terminal and test:
```bash
curl http://localhost:8000/auth/testing
curl http://localhost:8000/admin/students
```

- [ ] Application starts without errors
- [ ] Test endpoints respond
- [ ] Press Ctrl+C to stop the test server

### 9. Configure Domain via Virtualmin

⚠️ **IMPORTANT**: Configure ONLY for bcapi.patriots.ng - do not touch other domains!

**Via Virtualmin Web Interface:**

1. **Access Virtualmin**: https://144.91.105.22:10000

2. **Select the bcapi.patriots.ng virtual server** (should already exist)

3. **Configure Proxy Pass:**
   - Go to: **Services → Configure Website → Edit Directives**
   - Find the server block for bcapi.patriots.ng
   - Add this location block INSIDE the server block:

```nginx
location / {
    proxy_pass http://127.0.0.1:8000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
    
    # Timeouts for file uploads
    proxy_connect_timeout 300s;
    proxy_send_timeout 300s;
    proxy_read_timeout 300s;
}

# Increase upload size
client_max_body_size 100M;
```

4. **Save and Apply**

- [ ] Virtualmin accessed
- [ ] bcapi.patriots.ng virtual server selected (NOT other domains)
- [ ] Proxy configuration added
- [ ] Configuration saved
- [ ] Nginx reloaded successfully

### 10. Set Up Systemd Service (or use alternative)

⚠️ Since you're using user 'bcapi', you may need admin help for systemd, OR use alternative methods.

**Option A: Ask admin to set up systemd service**
```bash
# As root user, create: /etc/systemd/system/bcapi-bootcamp.service
# Use the bootcamp-api.service file as template, but update paths to /home/bcapi/public_html
```

**Option B: Use screen or tmux to keep it running (temporary solution)**
```bash
# Install screen if not available
sudo apt install screen -y

# Start application in screen
screen -S bootcamp-api
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# Press Ctrl+A then D to detach
# Reattach with: screen -r bootcamp-api
```

**Option C: Use supervisor (user-level process manager)**
```bash
pip install supervisor
# Configure supervisor to run uvicorn
```

- [ ] Application running method chosen
- [ ] Application is running on port 8000

### 11. Enable HTTPS/SSL via Virtualmin

**Via Virtualmin:**
1. Go to: **Server Configuration → SSL Certificate**
2. Select: **Let's Encrypt**
3. Request certificate for: bcapi.patriots.ng
4. Enable: **Redirect HTTP to HTTPS**

- [ ] SSL certificate obtained
- [ ] HTTPS enabled
- [ ] HTTP redirects to HTTPS

### 12. Test Your API

```bash
# Test locally on VPS
curl http://localhost:8000/auth/testing

# Test via domain
curl https://bcapi.patriots.ng/auth/testing
```

**From your browser:**
- https://bcapi.patriots.ng/docs
- https://bcapi.patriots.ng/admin/students

- [ ] Local test successful (http://localhost:8000)
- [ ] Domain test successful (https://bcapi.patriots.ng)
- [ ] Can access interactive docs at https://bcapi.patriots.ng/docs
- [ ] Other domains on VPS still working (not affected)

### 13. Verify Firewall (Usually already configured on shared VPS)

```bash
# Check if firewall is configured (may need sudo)
sudo ufw status
```

Firewall should already allow:
- [ ] Port 22 (SSH)
- [ ] Port 80 (HTTP)
- [ ] Port 443 (HTTPS)
- [ ] Port 8000 should only be accessible locally (not externally)

### 14. Frontend Integration

In your `bootcamp-conduit` project:

- [ ] Create/update `.env` file
- [ ] Set `VITE_API_BASE_URL=https://bcapi.patriots.ng`
- [ ] Update API calls to use new base URL
- [ ] Test frontend connection to API

## Verification Tests

Test all endpoints work at https://bcapi.patriots.ng:

- [ ] GET `/admin/overview` - Dashboard data
- [ ] GET `/admin/students` - Student list
- [ ] GET `/courses/` - Course list
- [ ] GET `/assignments/` - Assignment list
- [ ] GET `/certificates/` - Certificate list
- [ ] Interactive docs work at `/docs`

**Verify isolation:**
- [ ] Other domains on VPS are still working
- [ ] Only bcapi.patriots.ng serves the API
- [ ] No interference with other sites

## Post-Deployment

### Monitor Logs

If using screen:
```bash
screen -r bootcamp-api
# View live output
# Ctrl+A then D to detach again
```

If using systemd (after admin setup):
```bash
sudo journalctl -u bcapi-bootcamp -f
```

### If Something Goes Wrong

**Application won't start:**
```bash
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000
# Check error messages
```

**Database connection error:**
```bash
mysql -u bcapi -p bcapi_bootcamp
# Password: tDUWC4Z1zAFMzBRaej7z7VhVR
# Verify .env DATABASE_URL: mysql+pymysql://bcapi:tDUWC4Z1zAFMzBRaej7z7VhVR@localhost/bcapi_bootcamp
```

**CORS errors from frontend:**
```bash
nano /home/bcapi/public_html/main.py
# Add frontend domain to origins
# Restart application
```

**Port 8000 already in use:**
```bash
# Find what's using the port
lsof -i :8000
# Or use a different port in your startup command
uvicorn main:app --host 0.0.0.0 --port 8001
# Update Virtualmin proxy_pass to use new port
```

## Important Notes

✅ **Your API Endpoints:**
- Production: `https://bcapi.patriots.ng`
- API Docs: `https://bcapi.patriots.ng/docs`
- ReDoc: `https://bcapi.patriots.ng/redoc`
- Deployment Path: `/home/bcapi/public_html`

🔐 **Security:**
- [ ] Changed default SECRET_KEY
- [ ] Using strong MySQL password
- [ ] HTTPS enabled
- [ ] Firewall configured
- [ ] CORS restricted to your domains only

📝 **Backup:**
- [ ] Database backup strategy in place
- [ ] Regular backups scheduled

## Need Help?

1. Check logs: `journalctl -u bootcamp-api -f`
2. Review DEPLOYMENT_GUIDE.md
3. Check API_ENDPOINTS.md for endpoint reference
4. Test with interactive docs at `/docs`

---

**Deployment Date:** October 22, 2025
**Deployed By:** Abdullahi
**Domain:** bcapi.patriots.ng
**VPS IP:** 144.91.105.22
**SSH User:** bcapi
**Deployment Path:** /home/bcapi/public_html

## Completion

- [ ] ✅ Deployment completed successfully
- [ ] ✅ All tests passing
- [ ] ✅ Frontend connected and working
- [ ] ✅ Monitoring in place
- [ ] ✅ Backups configured

**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Completed | ⬜ Issues

**Notes:**
_________________________________________________
_________________________________________________
_________________________________________________
