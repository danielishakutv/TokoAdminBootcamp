# 🔧 Quick Fix for MySQL Installation Error

## Problem
The `mysqlclient` package requires system libraries that need root access to install.

## Solution
Use the minimal requirements file that excludes packages you don't need.

---

## On Your VPS (you're already SSH'd in)

### Step 1: Use the Minimal Requirements File

```bash
cd /home/bcapi/public_html
source venv/bin/activate

# Install from minimal requirements (without problematic packages)
pip install -r requirements.minimal.txt
```

### Step 2: If that file doesn't exist, install packages manually

```bash
# Core packages only
pip install fastapi==0.116.1 uvicorn==0.35.0 sqlalchemy==2.0.43 pymysql==1.1.2 \
    python-jose==3.5.0 passlib==1.7.4 argon2-cffi==25.1.0 pydantic==2.11.7 \
    python-multipart==0.0.20 python-dotenv==1.1.1 cloudinary==1.44.1 \
    alembic==1.16.5 email-validator==2.3.0 cryptography==45.0.7 PyJWT==2.10.1
```

### Step 3: Test if it works

```bash
cd /home/bcapi/public_html
source venv/bin/activate
python3 -c "from fastapi import FastAPI; print('FastAPI OK')"
python3 -c "import sqlalchemy; print('SQLAlchemy OK')"
python3 -c "import pymysql; print('PyMySQL OK')"
python3 -c "import main; print('Main module OK')"
```

### Step 4: Try running the application

```bash
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000
```

Test in another terminal:
```bash
curl http://localhost:8000/auth/testing
```

If it works, press `Ctrl+C` and proceed to set up screen.

---

## Alternative: If you need all packages from requirements.txt

Ask your VPS admin to install system dependencies:

```bash
sudo apt update
sudo apt install -y pkg-config python3-dev default-libmysqlclient-dev build-essential
```

Then retry:
```bash
pip install -r requirements.txt
```

---

## What Packages Were Removed?

Removed because you don't need them for this project:
- `mysqlclient` (you're using PyMySQL instead)
- `Flask-MySQLdb` (you're using FastAPI, not Flask)
- `mysql-connector-python` (redundant, you have PyMySQL)
- Firebase, Google Cloud packages (not used in your code)
- Flask packages (you're using FastAPI)

---

## Continue with Deployment

Once packages are installed successfully, continue with the Quick Start guide at **Step 4** (Set Up Database).

---

## Need the minimal requirements file?

**From Windows PowerShell:**

```powershell
# Upload the new requirements file
scp backend\requirements.minimal.txt bcapi@144.91.105.22:/home/bcapi/public_html/
```

**Then on VPS:**

```bash
cd /home/bcapi/public_html
source venv/bin/activate
pip install -r requirements.minimal.txt
```
