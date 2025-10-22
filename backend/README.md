# Bootcamp Admin API - Backend

FastAPI-based backend for managing bootcamp courses, students, assignments, and certificates.

## 📁 Project Structure

```
backend/
├── main.py                 # FastAPI application entry point
├── requirements.txt        # Python dependencies
├── .env                   # Environment variables (create from .env.example)
├── .env.example           # Example environment configuration
├── database/
│   └── database.py        # Database configuration
├── models/                # SQLAlchemy models
├── routes/                # API route handlers
│   ├── auth.py
│   ├── courses.py
│   ├── students.py
│   ├── assignments.py
│   ├── certificates.py
│   ├── overview.py
│   └── announcement.py
└── schemas/               # Pydantic schemas
```

## 🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.9+
- MySQL/MariaDB
- pip

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd TokoAdminBootcamp/backend
```

2. **Create virtual environment**
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

5. **Set up database**
```sql
CREATE DATABASE bootcamp_db;
CREATE USER 'bootcamp_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON bootcamp_db.* TO 'bootcamp_user'@'localhost';
```

6. **Run the application**
```bash
uvicorn main:app --reload
```

The API will be available at:
- **API**: http://localhost:8000
- **Interactive Docs**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

## 📚 Documentation

### Deployment
- **[QUICK_DEPLOY.md](QUICK_DEPLOY.md)** - Quick deployment checklist
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Comprehensive deployment guide for VPS
- **[deploy.sh](deploy.sh)** - Automated deployment script

### API Documentation
- **[API_ENDPOINTS.md](API_ENDPOINTS.md)** - Complete API endpoint reference
- **[FRONTEND_INTEGRATION.md](FRONTEND_INTEGRATION.md)** - TypeScript types and integration examples

### Configuration Files
- **[.env.example](.env.example)** - Environment variables template
- **[bootcamp-api.service](bootcamp-api.service)** - Systemd service file
- **[nginx-config.conf](nginx-config.conf)** - Nginx reverse proxy configuration

## 🔑 API Endpoints Summary

| Category | Method | Endpoint | Description |
|----------|--------|----------|-------------|
| **Auth** | POST | `/auth/testing` | Test endpoint |
| **Dashboard** | GET | `/admin/overview` | Dashboard statistics |
| **Students** | GET | `/admin/students` | All students |
| **Courses** | GET | `/courses/` | All courses |
| | GET | `/courses/{id}` | Single course |
| | POST | `/courses/` | Create course |
| | PUT | `/courses/{id}` | Update course |
| | DELETE | `/courses/{id}` | Delete course |
| **Assignments** | GET | `/assignments/` | All assignments |
| | POST | `/assignments/` | Create assignment |
| | GET | `/assignments/submissions` | All submissions |
| | PUT | `/assignments/grade/{id}` | Grade submission |
| **Certificates** | GET | `/certificates/` | All certificates |
| | POST | `/certificates/upload` | Upload certificate |

For complete documentation, see [API_ENDPOINTS.md](API_ENDPOINTS.md)

## 🌐 Deployment to VPS

### Quick Deploy

1. **Upload files to VPS**
```bash
scp -r backend user@your-vps:/var/www/bootcamp-api/
```

2. **Run deployment script**
```bash
ssh user@your-vps
cd /var/www/bootcamp-api
sudo chmod +x deploy.sh
sudo ./deploy.sh
```

3. **Configure environment**
```bash
sudo nano /var/www/bootcamp-api/.env
```

4. **Enable HTTPS**
```bash
sudo certbot --nginx -d api.yourdomain.com
```

For detailed instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

### Your API will be available at:
- **Production**: `https://api.yourdomain.com`
- **API Docs**: `https://api.yourdomain.com/docs`

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
DATABASE_URL=mysql+pymysql://user:password@localhost/bootcamp_db
SECRET_KEY=your-secret-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### CORS Configuration

Update `main.py` with your frontend domain:

```python
origins = [
    "https://yourdomain.com",
    "http://localhost:5173",
]
```

## 📦 Dependencies

Main dependencies:
- **FastAPI** - Web framework
- **Uvicorn** - ASGI server
- **SQLAlchemy** - ORM
- **PyMySQL** - MySQL driver
- **python-jose** - JWT handling
- **passlib** - Password hashing
- **cloudinary** - File uploads
- **python-multipart** - Form data handling

See [requirements.txt](requirements.txt) for complete list.

## 🔐 Security

- JWT-based authentication (SECRET_KEY configuration)
- Password hashing with Argon2
- CORS restrictions
- Input validation with Pydantic
- SQL injection protection via SQLAlchemy

**Important**: Change `SECRET_KEY` in production!

```bash
# Generate secure key
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

## 🧪 Testing

Test the API endpoints:

```bash
# Test endpoint
curl http://localhost:8000/auth/testing

# Get students
curl http://localhost:8000/admin/students

# Get courses
curl http://localhost:8000/courses/
```

Or use the interactive docs at `http://localhost:8000/docs`

## 📊 Monitoring

### View Logs (Production)
```bash
sudo journalctl -u bootcamp-api -f
```

### Restart Service
```bash
sudo systemctl restart bootcamp-api
```

### Check Status
```bash
sudo systemctl status bootcamp-api
```

## 🔄 Updating

```bash
cd /var/www/bootcamp-api
git pull origin main
source venv/bin/activate
pip install -r requirements.txt --upgrade
sudo systemctl restart bootcamp-api
```

## 🤝 Frontend Integration

For integrating with your React/TypeScript frontend, see [FRONTEND_INTEGRATION.md](FRONTEND_INTEGRATION.md)

Example:
```typescript
import { API_BASE_URL } from '@/config/api';

const courses = await fetch(`${API_BASE_URL}/courses/`)
  .then(res => res.json());
```

## 📝 Database Schema

Main tables:
- **users** - User accounts (students, admins)
- **courses** - Course information
- **modules** - Course modules
- **submodules** - Module content
- **enrollments** - Student course enrollments
- **assignments** - Course assignments
- **submissions** - Student submissions
- **certificates** - Course certificates

## 🐛 Troubleshooting

### Common Issues

**Database connection error**
```bash
# Check MySQL is running
sudo systemctl status mysql
# Verify DATABASE_URL in .env
```

**Service won't start**
```bash
# Check logs
sudo journalctl -u bootcamp-api -n 50
# Verify file permissions
sudo chown -R www-data:www-data /var/www/bootcamp-api
```

**CORS errors**
```bash
# Add frontend domain to main.py origins list
# Restart service
sudo systemctl restart bootcamp-api
```

## 📞 Support

For issues or questions:
1. Check documentation files in this directory
2. View logs: `sudo journalctl -u bootcamp-api -f`
3. Test endpoints: Visit `/docs` for interactive documentation

## 📄 License

[Your License Here]

## 👥 Authors

[Your Name/Team]

---

**Note**: Replace `api.yourdomain.com` with your actual domain in all configuration files before deployment.
