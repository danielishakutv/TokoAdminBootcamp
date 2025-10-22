# Quick Start Deployment Guide for bcapi.patriots.ng

## Your VPS Details
- **IP Address**: 144.91.105.22
- **Domain**: bcapi.patriots.ng
- **SSH User**: bcapi
- **Password**: kgsR3R3qZ97PXAfe2v52M3pip
- **Deployment Path**: /home/bcapi/public_html
- **Database User**: bcapi
- **Database Password**: tDUWC4Z1zAFMzBRaej7z7VhVR

⚠️ **IMPORTANT**: This deployment is ISOLATED to bcapi.patriots.ng only. Other domains on your VPS will NOT be affected.

---

## Step-by-Step Deployment

### Step 1: Upload Files from Windows to VPS

Open PowerShell on your Windows machine:

```powershell
# Navigate to your project
cd C:\Users\USER\TokoAdminBootcamp

# Upload backend files to VPS
scp -r backend\* bcapi@144.91.105.22:/home/bcapi/public_html/

# When prompted, enter password: kgsR3R3qZ97PXAfe2v52M3pip
```

### Step 2: Connect to VPS

```powershell
ssh bcapi@144.91.105.22
# Password: kgsR3R3qZ97PXAfe2v52M3pip
```

### Step 3: Set Up Python Environment

```bash
# Navigate to deployment directory
cd /home/bcapi/public_html

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install dependencies
pip install -r requirements.txt
```

### Step 4: Set Up Database

```bash
# Connect to MySQL
mysql -u bcapi -p
# Password: tDUWC4Z1zAFMzBRaej7z7VhVR
```

In MySQL:
```sql
CREATE DATABASE IF NOT EXISTS bcapi_bootcamp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
SHOW DATABASES;
EXIT;
```

### Step 5: Configure Environment Variables

```bash
cd /home/bcapi/public_html

# Generate SECRET_KEY
python3 generate_secret_key.py
# Copy the output SECRET_KEY

# Create .env file
nano .env
```

Add this content (replace SECRET_KEY with generated one):
```env
DATABASE_URL=mysql+pymysql://bcapi:tDUWC4Z1zAFMzBRaej7z7VhVR@localhost/bcapi_bootcamp
SECRET_KEY=6yYgZcC-RcMoyssYAmGnFs4Fyo1mAWqbD2vFXaEzRP0
CLOUDINARY_CLOUD_NAME=dvxcdjnst
CLOUDINARY_API_KEY=175426423172199
CLOUDINARY_API_SECRET=bJajtaEp6M0gfqw_Bc63dMw6gxs
```

Save with: `Ctrl+X`, then `Y`, then `Enter`

### Step 6: Update CORS Settings

```bash
nano main.py
```

Find the `origins` list and update it:
```python
origins = [
    "https://bcapi.patriots.ng",
    "https://patriots.ng",  # Your frontend domain
    "http://localhost:5173",
    # Add other allowed domains
]
```

Save with: `Ctrl+X`, then `Y`, then `Enter`

### Step 7: Test Locally

```bash
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000
```

Open another terminal and test:
```bash
ssh bcapi@144.91.105.22
curl http://localhost:8000/auth/testing
curl http://localhost:8000/admin/studentsbootcamp
```

If working, press `Ctrl+C` to stop.

### Step 8: Set Up Persistent Process with Screen

```bash
# Install screen (if not available, you may need sudo)
# If you get permission error, ask your VPS admin or skip to alternative

# Start screen session
screen -S bootcamp-api

# Navigate to directory
cd /home/bcapi/public_html

# Activate virtual environment
source venv/bin/activate

# Start application with 4 workers
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# Detach from screen: Press Ctrl+A, then press D
# This keeps it running in background

# To reattach later: screen -r bootcamp-api
```

### Step 9: Configure Virtualmin Proxy

1. **Open Virtualmin** in your browser:
   - URL: https://144.91.105.22:10000
   - Login with your admin credentials

2. **Select Virtual Server**:
   - From dropdown, select **bcapi.patriots.ng** (BE CAREFUL - only this domain!)

3. **Configure Proxy**:
   - Go to: **Services → Configure Website**
   - Click: **Edit Directives**
   - Find the `server` block for bcapi.patriots.ng
   - Add this INSIDE the server block:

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
    proxy_connect_timeout 300s;
    proxy_send_timeout 300s;
    proxy_read_timeout 300s;
}

client_max_body_size 100M;
```

4. **Save and Apply**

### Step 10: Enable SSL (if not already enabled)

In Virtualmin (for bcapi.patriots.ng only):
1. Go to: **Server Configuration → SSL Certificate**
2. Select: **Let's Encrypt**
3. Request certificate for: **bcapi.patriots.ng**
4. Enable: **Redirect HTTP to HTTPS**

### Step 11: Test Your API

From your VPS:
```bash
curl https://bcapi.patriots.ng/auth/testing
curl https://bcapi.patriots.ng/admin/students
```

From your browser:
- https://bcapi.patriots.ng/docs
- https://bcapi.patriots.ng/admin/overview

### Step 12: Verify Other Domains Still Work

Check your other domains on the VPS to ensure they're not affected:
- Visit other websites hosted on 144.91.105.22
- Confirm they still load normally

---

## Managing Your Application

### Start Application (if stopped)
```bash
ssh bcapi@144.91.105.22
screen -S bootcamp-api
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Press Ctrl+A then D to detach
```

### View Running Application
```bash
ssh bcapi@144.91.105.22
screen -r bootcamp-api
# Press Ctrl+A then D to detach without stopping
```

### Stop Application
```bash
ssh bcapi@144.91.105.22
screen -r bootcamp-api
# Press Ctrl+C to stop
exit  # Exit screen
```

### Check if Application is Running
```bash
ssh bcapi@144.91.105.22
curl http://localhost:8000/auth/testing
# Or
ps aux | grep uvicorn
```

### Update Application
```bash
ssh bcapi@144.91.105.22
cd /home/bcapi/public_html

# If using git
git pull origin main

# Or upload new files via SCP from Windows:
# scp -r backend\* bcapi@144.91.105.22:/home/bcapi/public_html/

# Restart application
screen -r bootcamp-api
# Press Ctrl+C to stop
source venv/bin/activate
pip install -r requirements.txt --upgrade
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Press Ctrl+A then D to detach
```

---

## Frontend Integration

Update your `bootcamp-conduit/.env`:

```env
VITE_API_BASE_URL=https://bcapi.patriots.ng
```

Example API calls:
```typescript
const API_BASE_URL = 'https://bcapi.patriots.ng';

// Fetch students
const students = await fetch(`${API_BASE_URL}/admin/students`)
  .then(res => res.json());

// Fetch courses
const courses = await fetch(`${API_BASE_URL}/courses/`)
  .then(res => res.json());
```

---

## Troubleshooting

### Application won't start
```bash
cd /home/bcapi/public_html
source venv/bin/activate
python3 -c "import main"  # Check for syntax errors
uvicorn main:app --host 0.0.0.0 --port 8000  # See error messages
```

### Database connection error
```bash
# Test connection
mysql -u bcapi -p bcapi_bootcamp
# Password: tDUWC4Z1zAFMzBRaej7z7VhVR

# Check .env file
cat /home/bcapi/public_html/.env
# Ensure: DATABASE_URL=mysql+pymysql://bcapi:tDUWC4Z1zAFMzBRaej7z7VhVR@localhost/bcapi_bootcamp
```

### Port 8000 already in use
```bash
# Find what's using port 8000
lsof -i :8000

# Kill the process or use different port
uvicorn main:app --host 0.0.0.0 --port 8001
# Update Virtualmin proxy_pass to http://127.0.0.1:8001
```

### CORS errors
```bash
nano /home/bcapi/public_html/main.py
# Add your frontend domain to origins list
# Restart application
```

### Can't access via domain
- Check Virtualmin proxy configuration
- Ensure application is running: `curl http://localhost:8000`
- Check nginx logs in Virtualmin
- Verify SSL certificate is valid

---

## API Endpoints

Once deployed at **https://bcapi.patriots.ng**:

- **GET** `/admin/overview` - Dashboard statistics
- **GET** `/admin/students` - All students
- **GET** `/courses/` - All courses
- **POST** `/courses/` - Create course
- **GET** `/assignments/` - All assignments
- **GET** `/certificates/` - All certificates
- **Interactive Docs**: https://bcapi.patriots.ng/docs

---

## Security Notes

✅ **Completed**:
- Credentials already set up
- Database user configured
- Deployment path isolated to /home/bcapi/public_html

⚠️ **TODO**:
- [ ] Generate new SECRET_KEY (don't use default)
- [ ] Update CORS to only allowed domains
- [ ] Enable HTTPS/SSL via Virtualmin
- [ ] Regular database backups

---

## Quick Commands Reference

```bash
# Connect to VPS
ssh bcapi@144.91.105.22

# View application
screen -r bootcamp-api

# Detach from screen
Ctrl+A, then D

# Test API locally
curl http://localhost:8000/auth/testing

# Test API via domain
curl https://bcapi.patriots.ng/auth/testing

# Connect to database
mysql -u bcapi -p bcapi_bootcamp

# Check running processes
ps aux | grep uvicorn
```

---

**Your API will be live at**: https://bcapi.patriots.ng
**Interactive Docs**: https://bcapi.patriots.ng/docs
