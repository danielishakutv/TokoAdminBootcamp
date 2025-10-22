# 📋 COMMAND CHEAT SHEET - bcapi.patriots.ng

## Quick Reference for Common Tasks

---

## 🔐 CONNECTION

### SSH into VPS
```bash
ssh bcapi@144.91.105.22
# Password: kgsR3R3qZ97PXAfe2v52M3pip
```

### Upload Files from Windows
```powershell
# From Windows PowerShell in project directory
scp -r backend\* bcapi@144.91.105.22:/home/bcapi/public_html/
```

---

## 🐍 PYTHON ENVIRONMENT

### Activate Virtual Environment
```bash
cd /home/bcapi/public_html
source venv/bin/activate
```

### Install/Update Dependencies
```bash
cd /home/bcapi/public_html
source venv/bin/activate
pip install -r requirements.txt
```

---

## 🚀 APPLICATION CONTROL

### Start Application (in screen)
```bash
screen -S bootcamp-api
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Press: Ctrl+A then D (to detach)
```

### View Running Application
```bash
screen -r bootcamp-api
# Press: Ctrl+A then D (to detach without stopping)
```

### Stop Application
```bash
screen -r bootcamp-api
# Press: Ctrl+C (to stop)
exit
```

### List All Screen Sessions
```bash
screen -ls
```

### Kill Stuck Screen Session
```bash
screen -X -S bootcamp-api quit
```

---

## 🔍 MONITORING & TESTING

### Test API Locally (on VPS)
```bash
curl http://localhost:8000/auth/testing
curl http://localhost:8000/admin/students
curl http://localhost:8000/courses/
```

### Test API via Domain
```bash
curl https://bcapi.patriots.ng/auth/testing
curl https://bcapi.patriots.ng/admin/overview
```

### Check if Application is Running
```bash
ps aux | grep uvicorn
lsof -i :8000
curl http://localhost:8000
```

---

## 🗄️ DATABASE

### Connect to MySQL
```bash
mysql -u bcapi -p
# Password: tDUWC4Z1zAFMzBRaej7z7VhVR
```

### Common MySQL Commands
```sql
-- Show all databases
SHOW DATABASES;

-- Use your database
USE bcapi_bootcamp;

-- Show tables
SHOW TABLES;

-- Check table structure
DESCRIBE users;
DESCRIBE courses;

-- View data
SELECT * FROM users LIMIT 10;
SELECT * FROM courses;

-- Exit
EXIT;
```

### Quick Database Check
```bash
mysql -u bcapi -p bcapi_bootcamp -e "SHOW TABLES;"
```

---

## 📝 FILE EDITING

### Edit .env File
```bash
nano /home/bcapi/public_html/.env
# Save: Ctrl+X, Y, Enter
```

### Edit main.py (CORS)
```bash
nano /home/bcapi/public_html/main.py
# Save: Ctrl+X, Y, Enter
```

### View File Contents
```bash
cat /home/bcapi/public_html/.env
cat /home/bcapi/public_html/main.py
```

---

## 🔧 TROUBLESHOOTING

### Port Already in Use
```bash
# Find what's using port 8000
lsof -i :8000

# Kill specific process
kill -9 <PID>

# Or use different port
uvicorn main:app --host 0.0.0.0 --port 8001
```

### Check Python Errors
```bash
cd /home/bcapi/public_html
source venv/bin/activate
python3 -c "import main"
python3 main.py
```

### Test Imports
```bash
cd /home/bcapi/public_html
source venv/bin/activate
python3 -c "from fastapi import FastAPI; print('FastAPI OK')"
python3 -c "import sqlalchemy; print('SQLAlchemy OK')"
python3 -c "import pymysql; print('PyMySQL OK')"
```

### View Requirements
```bash
cat /home/bcapi/public_html/requirements.txt
```

---

## 🔄 UPDATE APPLICATION

### Pull Latest Code (if using git)
```bash
cd /home/bcapi/public_html
git pull origin main
```

### Update via SCP (from Windows)
```powershell
scp -r backend\* bcapi@144.91.105.22:/home/bcapi/public_html/
```

### Restart After Update
```bash
# Stop old instance
screen -r bootcamp-api
# Press Ctrl+C

# Update dependencies
source venv/bin/activate
pip install -r requirements.txt --upgrade

# Restart
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Press Ctrl+A then D to detach
```

---

## 🌐 NGINX/VIRTUALMIN

### Test Nginx Configuration
```bash
sudo nginx -t
```

### Reload Nginx
```bash
sudo systemctl reload nginx
```

### View Nginx Logs
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

---

## 🔐 SECURITY

### Generate SECRET_KEY
```bash
cd /home/bcapi/public_html
python3 generate_secret_key.py
```

### Check File Permissions
```bash
ls -la /home/bcapi/public_html/
```

### Change File Permissions (if needed)
```bash
chmod 600 /home/bcapi/public_html/.env
chmod 755 /home/bcapi/public_html/
```

---

## 📊 SYSTEM INFO

### Check Disk Space
```bash
df -h
```

### Check Memory Usage
```bash
free -h
```

### Check Running Processes
```bash
ps aux | grep python
ps aux | grep uvicorn
```

### Check System Load
```bash
top
# Press 'q' to quit
```

---

## 🔗 URLS & ENDPOINTS

### API Base URL
```
https://bcapi.patriots.ng
```

### Interactive Documentation
```
https://bcapi.patriots.ng/docs
```

### Alternative Documentation
```
https://bcapi.patriots.ng/redoc
```

### Main Endpoints
```
GET  https://bcapi.patriots.ng/admin/overview
GET  https://bcapi.patriots.ng/admin/students
GET  https://bcapi.patriots.ng/courses/
POST https://bcapi.patriots.ng/courses/
GET  https://bcapi.patriots.ng/assignments/
GET  https://bcapi.patriots.ng/certificates/
```

---

## 🎨 FRONTEND INTEGRATION

### Environment Variable
```env
VITE_API_BASE_URL=https://bcapi.patriots.ng
```

### Example Fetch
```javascript
fetch('https://bcapi.patriots.ng/admin/students')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## 🆘 EMERGENCY COMMANDS

### Stop Everything on Port 8000
```bash
sudo lsof -t -i:8000 | xargs kill -9
```

### Kill All Python Processes (CAREFUL!)
```bash
pkill -f "uvicorn main:app"
```

### Remove All Screen Sessions
```bash
screen -ls | grep Detached | cut -d. -f1 | awk '{print $1}' | xargs kill
```

### Fresh Start
```bash
# Kill app
screen -X -S bootcamp-api quit

# Remove venv
rm -rf /home/bcapi/public_html/venv

# Recreate
cd /home/bcapi/public_html
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Restart
screen -S bootcamp-api
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Ctrl+A then D
```

---

## 💾 BACKUP

### Backup Database
```bash
mysqldump -u bcapi -p bcapi_bootcamp > backup_$(date +%Y%m%d).sql
```

### Backup .env
```bash
cp /home/bcapi/public_html/.env /home/bcapi/.env.backup
```

### Backup Entire Application
```bash
tar -czf bootcamp_backup_$(date +%Y%m%d).tar.gz /home/bcapi/public_html/
```

---

## 🔍 LOGS & DEBUGGING

### Python Errors
```bash
cd /home/bcapi/public_html
source venv/bin/activate
python3 -m uvicorn main:app --log-level debug
```

### Check Import Errors
```bash
cd /home/bcapi/public_html
source venv/bin/activate
python3 -c "from routes import auth, courses, students"
```

### Verbose Mode
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --log-level trace
```

---

**Quick Copy Template:**
```bash
# Standard startup sequence
ssh bcapi@144.91.105.22
cd /home/bcapi/public_html
source venv/bin/activate
screen -S bootcamp-api
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Ctrl+A, D to detach
```

---

**Print this for quick reference! 📄**
