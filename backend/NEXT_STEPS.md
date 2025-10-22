# ✅ NEXT STEPS - Deployment to bcapi.patriots.ng

## 📋 What's Been Updated

I've customized the deployment documentation specifically for your VPS setup:

### Your Configuration:
- **Domain**: bcapi.patriots.ng
- **VPS IP**: 144.91.105.22
- **SSH User**: bcapi
- **Deployment Path**: /home/bcapi/public_html
- **Database**: bcapi / bcapi_bootcamp
- **Isolation**: Only bcapi.patriots.ng - other domains will NOT be touched

---

## 🚀 START HERE - Next Steps

### 1️⃣ **Upload Backend Files** (5 minutes)

Open PowerShell on your Windows machine:

```powershell
cd C:\Users\USER\TokoAdminBootcamp
scp -r backend\* bcapi@144.91.105.22:/home/bcapi/public_html/
```
Password: `kgsR3R3qZ97PXAfe2v52M3pip`

---

### 2️⃣ **Follow the Quick Start Guide** (20-30 minutes)

Open and follow: **QUICK_START_bcapi.md**

This guide has all commands pre-configured for your setup. Just copy-paste!

Key steps:
1. ✅ Upload files (step 1 above)
2. ✅ SSH into VPS
3. ✅ Set up Python virtual environment
4. ✅ Create/verify database
5. ✅ Configure .env file
6. ✅ Test locally
7. ✅ Set up persistent process (screen)
8. ✅ Configure Virtualmin proxy
9. ✅ Enable SSL
10. ✅ Test API

---

### 3️⃣ **Use the Checklist to Track Progress**

Open: **DEPLOYMENT_CHECKLIST.md**

Check off each item as you complete it. All details are pre-filled for your VPS.

---

## 📁 Updated Files for Your Setup

1. **QUICK_START_bcapi.md** ⭐ **START HERE**
   - Step-by-step guide with your exact VPS details
   - Copy-paste commands ready to use
   - Specific to bcapi.patriots.ng

2. **DEPLOYMENT_CHECKLIST.md** 
   - Track your progress
   - All your VPS details pre-filled
   - Isolated deployment instructions

3. **API_ENDPOINTS.md**
   - Complete API reference
   - Use after deployment

4. **FRONTEND_INTEGRATION.md**
   - For connecting React frontend
   - Use after API is live

---

## 🎯 Quick Command Summary

### Upload Files
```powershell
# From Windows PowerShell
scp -r backend\* bcapi@144.91.105.22:/home/bcapi/public_html/
```

### Connect to VPS
```bash
ssh bcapi@144.91.105.22
# Password: kgsR3R3qZ97PXAfe2v52M3pip
```

### Set Up Environment
```bash
cd /home/bcapi/public_html
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Configure .env
```bash
nano .env
```
Add:
```env
DATABASE_URL=mysql+pymysql://bcapi:tDUWC4Z1zAFMzBRaej7z7VhVR@localhost/bcapi_bootcamp
SECRET_KEY=<generate-with-generate_secret_key.py>
CLOUDINARY_CLOUD_NAME=dvxcdjnst
CLOUDINARY_API_KEY=175426423172199
CLOUDINARY_API_SECRET=bJajtaEp6M0gfqw_Bc63dMw6gxs
```

### Run Application
```bash
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Use Screen (Keep Running)
```bash
screen -S bootcamp-api
cd /home/bcapi/public_html
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
# Press Ctrl+A then D to detach
```

---

## ⚠️ Important Notes

### Domain Isolation
- ✅ Only bcapi.patriots.ng will be affected
- ✅ Other domains on your VPS are safe
- ✅ Deployment is in /home/bcapi/public_html
- ✅ No system-wide changes

### Virtualmin Configuration
When configuring proxy in Virtualmin:
1. **Select ONLY bcapi.patriots.ng** from dropdown
2. Do NOT touch other virtual servers
3. Add proxy configuration ONLY to bcapi.patriots.ng server block

### No Root Access Needed
- ✅ Everything runs as user 'bcapi'
- ✅ Using screen instead of systemd
- ✅ User-level Python virtual environment
- ✅ Existing database credentials

---

## 🧪 Testing After Deployment

### Test Locally on VPS
```bash
curl http://localhost:8000/auth/testing
curl http://localhost:8000/admin/students
```

### Test Via Domain
```bash
curl https://bcapi.patriots.ng/auth/testing
```

### Test in Browser
- https://bcapi.patriots.ng/docs (Interactive API docs)
- https://bcapi.patriots.ng/admin/overview

### Verify Isolation
- Check your other domains still work
- Visit other sites hosted on 144.91.105.22

---

## 📞 If You Get Stuck

### Check These First:
1. **Application running?**
   ```bash
   ps aux | grep uvicorn
   curl http://localhost:8000
   ```

2. **Database connection?**
   ```bash
   mysql -u bcapi -p bcapi_bootcamp
   ```

3. **Environment file?**
   ```bash
   cat /home/bcapi/public_html/.env
   ```

4. **Screen session?**
   ```bash
   screen -ls
   screen -r bootcamp-api
   ```

### Common Issues:

**Port 8000 in use:**
```bash
lsof -i :8000
# Use different port: uvicorn main:app --port 8001
```

**Database error:**
```bash
# Verify database exists
mysql -u bcapi -p
SHOW DATABASES;
```

**CORS errors:**
```bash
# Update main.py origins list
nano /home/bcapi/public_html/main.py
```

---

## 🎉 What You'll Have After Deployment

✅ **Backend API**: https://bcapi.patriots.ng
✅ **Interactive Docs**: https://bcapi.patriots.ng/docs
✅ **API Documentation**: https://bcapi.patriots.ng/redoc
✅ **All Endpoints Working**: Students, Courses, Assignments, Certificates
✅ **Other Domains**: Unaffected and working normally
✅ **Database**: bcapi_bootcamp with all tables
✅ **SSL**: HTTPS enabled
✅ **Persistent**: Runs in background via screen

---

## 📚 Documentation Guide

**For Deployment:**
1. **QUICK_START_bcapi.md** ← **Start here!**
2. DEPLOYMENT_CHECKLIST.md ← Track progress
3. DEPLOYMENT_GUIDE.md ← Detailed reference

**For Development:**
1. API_ENDPOINTS.md ← API reference
2. FRONTEND_INTEGRATION.md ← React integration
3. README.md ← Project overview

---

## 🔐 Security Reminders

Before going live:
- [ ] Generate new SECRET_KEY (use generate_secret_key.py)
- [ ] Update CORS in main.py to only your domains
- [ ] Enable HTTPS in Virtualmin
- [ ] Test all endpoints work correctly
- [ ] Verify other domains still work

---

## ⏱️ Estimated Time

- File upload: 5 minutes
- Environment setup: 10 minutes
- Configuration: 10 minutes
- Virtualmin setup: 5 minutes
- Testing: 5 minutes

**Total: ~35 minutes**

---

## 🎯 Your Mission

1. Open **QUICK_START_bcapi.md**
2. Follow step-by-step (commands are ready!)
3. Check off items in **DEPLOYMENT_CHECKLIST.md**
4. Test at https://bcapi.patriots.ng/docs

**You're ready to deploy! Good luck! 🚀**

---

**Questions?** Check the troubleshooting sections in the guides or review logs in screen session.
